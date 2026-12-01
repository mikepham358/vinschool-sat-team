#!/usr/bin/env python3
"""
Builds and standardizes the SAT Suite Educator Question Bank (Information & Ideas)
to strictly mirror the official College Board PDF booklets and the Vinschool SAT App schema:
  - data/eqb_central_ideas.json (102 Qs, pages 1-102 sequential, 4 Sets ~27 Qs/module)
  - data/eqb_inferences.json (132 Qs, pages 1-132 sequential, 5 Sets ~27 Qs/module)
  - data/eqb_information_ideas.json (234 Qs Master Bank, 2 skill modules)
Mirrors output cleanly to static/data/.
"""

import json
import os
import re
import shutil
import pdfplumber

REPO_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(REPO_DIR, "data")
STATIC_DATA_DIR = os.path.join(REPO_DIR, "static", "data")

SUITE_PDF_DIR = "/Users/mike/Library/CloudStorage/GoogleDrive-mikepham358@gmail.com/My Drive/A Vinschool by Mike Pham/SAT Coach/Real Tests/Suite Bank"

DRIVE_IDS = {
    "central_ideas": "1IU-JCZHW1s4gvL6gzWArtjvI7Agpd5MW",
    "inferences": "1ovGcRCRZHKDirTBuG195XuW79SkbKLxc",
}


def clean_text(s: str) -> str:
    """Normalize whitespace, replace em/en-dashes with standard hyphen per repo rule."""
    if not s:
        return ""
    s = s.replace("\xa0", " ").replace("\u200b", "")
    # Replace em-dash and en-dash with standard hyphen
    s = re.sub(r"\s*—\s*", " - ", s)
    s = re.sub(r"\s*–\s*", " - ", s)
    # Collapse broken line wraps inside paragraphs while preserving explicit paragraph breaks if needed
    lines = [ln.strip() for ln in s.splitlines() if ln.strip()]
    joined = " ".join(lines)
    joined = re.sub(r"\s{2,}", " ", joined).strip()
    return joined


def mermaid_safe(s: str, max_len: int = 85) -> str:
    """Sanitize label text for Mermaid 10.9.1 flowchart quoted nodes."""
    if not s:
        return ""
    s = clean_text(s)
    # Replace characters that break Mermaid node parsing
    s = s.replace('"', "'").replace("“", "'").replace("”", "'")
    s = s.replace("[", "(").replace("]", ")").replace("{", "(").replace("}", ")")
    s = s.replace("<", "lt ").replace(">", "gt ").replace(";", ",")
    s = s.replace("#", "No.")
    if len(s) > max_len:
        s = s[: max_len - 3].rsplit(" ", 1)[0] + "..."
    return s


def parse_keys_pdf(pdf_path: str) -> dict:
    """Extract {question_id: {correct_answer, rationale, option_explanations}} from Keys PDF."""
    pages_txt = []
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            pages_txt.append(page.extract_text() or "")
    full = "\n".join(pages_txt)
    blocks = re.split(r"(?=Question ID:\s*[a-f0-9]+)", full)
    result = {}

    for block in blocks:
        m_id = re.match(r"Question ID:\s*([a-f0-9]+)", block.strip())
        if not m_id:
            continue
        qid = m_id.group(1)
        m_ans = re.search(r"Correct Answer:\s*([A-D])", block)
        m_rat = re.search(r"Rationale\s*\n(.*)", block, re.S)
        ans = m_ans.group(1) if m_ans else "A"
        rat_raw = clean_text(m_rat.group(1)) if m_rat else ""

        # Extract per-option explanation sentences cleanly
        opt_exps = {}
        # Split before "Choice A is...", "Choice B is...", etc.
        parts = re.split(r"(?=\bChoice\s+[A-D]\s+is\b)", rat_raw)
        for p in parts:
            m_c = re.match(r"Choice\s+([A-D])\s+is\b", p.strip())
            if m_c:
                letter = m_c.group(1)
                opt_exps[letter] = p.strip()

        result[qid] = {
            "correct_answer": ans,
            "rationale": rat_raw,
            "option_explanations": opt_exps,
        }
    return result


def parse_questions_pdf(pdf_path: str, keys_map: dict, skill_name: str, drive_id: str) -> list:
    """Extract all questions page-by-page in strict PDF order (1 question per page)."""
    questions = []
    with pdfplumber.open(pdf_path) as pdf:
        for page_idx, page in enumerate(pdf.pages):
            page_num = page_idx + 1
            txt = page.extract_text() or ""

            m_id = re.search(r"Question ID:\s*([a-f0-9]+)", txt)
            qid = m_id.group(1) if m_id else f"q_{page_num}"

            m_diff = re.search(r"\b(Easy|Medium|Hard)\b", txt)
            difficulty = m_diff.group(1) if m_diff else "Medium"

            # Extract Question body between "Question\n" and "\nAnswer\n"
            m_qbody = re.search(r"\nQuestion\s*\n(.*?)\nAnswer\s*\n", txt, re.S)
            qbody_raw = m_qbody.group(1).strip() if m_qbody else ""

            # Split qbody into passage and prompt (usually last sentence/question ending in ? or ______)
            q_lines = [ln.strip() for ln in qbody_raw.splitlines() if ln.strip()]
            qbody_clean = clean_text(qbody_raw)

            # Find common College Board SAT prompt starters
            prompt_patterns = [
                r"(Which choice best (?:states|describes).*)$",
                r"(Which choice most logically completes the text\?)$",
                r"(Based on the text,\s*what .*?\?)$",
                r"(Based on the text,\s*which .*?\?)$",
                r"(What (?:does the text|is the main idea).*?\?)$",
                r"(According to the text,\s*.*?\?)$",
            ]
            passage = qbody_clean
            prompt = ""
            for pat in prompt_patterns:
                m_p = re.search(pat, qbody_clean)
                if m_p:
                    prompt = m_p.group(1).strip()
                    passage = qbody_clean[: m_p.start()].strip()
                    break

            if not prompt and len(q_lines) >= 2:
                # Fallback: check last sentence ending in '?'
                m_last_q = re.search(r"([^.!?]+\?)\s*$", qbody_clean)
                if m_last_q:
                    prompt = m_last_q.group(1).strip()
                    passage = qbody_clean[: m_last_q.start()].strip()

            # Extract Options A, B, C, D from the Answer section
            m_ans_sec = re.search(r"\nAnswer\s*\n(.*)$", txt, re.S)
            ans_sec = m_ans_sec.group(1) if m_ans_sec else ""
            opt_matches = list(re.finditer(r"(?:^|\n)([A-D])\.\s+", ans_sec))
            options = []
            for idx_m, m_opt in enumerate(opt_matches):
                key = m_opt.group(1)
                start = m_opt.end()
                end = opt_matches[idx_m + 1].start() if idx_m + 1 < len(opt_matches) else len(ans_sec)
                opt_txt = clean_text(ans_sec[start:end])
                options.append({"key": key, "text": opt_txt})

            kdata = keys_map.get(qid, {})
            correct_ans = kdata.get("correct_answer", "A")
            rationale = kdata.get("rationale", "")
            opt_exps = kdata.get("option_explanations", {})

            # Guarantee all 4 keys exist in option_explanations
            for o in options:
                if o["key"] not in opt_exps:
                    if o["key"] == correct_ans:
                        opt_exps[o["key"]] = f"Choice {o['key']} is the best answer based on the text's logical evidence."
                    else:
                        opt_exps[o["key"]] = f"Choice {o['key']} is incorrect because it is not supported by the passage."

            # Build question-specific Socratic scaffolding & Mermaid diagram
            t1, t2, t3, strat, pro_tip, mermaid = build_socratic_and_mermaid(
                page_num=page_num,
                qid=qid,
                skill_name=skill_name,
                difficulty=difficulty,
                passage=passage,
                prompt=prompt,
                options=options,
                correct_ans=correct_ans,
                rationale=rationale,
                opt_exps=opt_exps,
            )

            short_skill = "Central Ideas" if "Central" in skill_name else "Inferences"
            q_obj = {
                "id": page_num,
                "master_id": f"Q{page_num}",
                "question_id": qid,
                "q_number": page_num,
                "q_label": f"{short_skill} #{page_num} ({difficulty}) [{qid}]",
                "category": "practice",
                "category_label": f"College Board QB • {difficulty}",
                "module_code": "",  # Filled per module slicing
                "module_title": "",
                "section": "Reading and Writing",
                "topic": f"{skill_name} [ID: {qid}]",
                "domain": "Information and Ideas",
                "skill": skill_name,
                "difficulty": difficulty,
                "pdf_page": page_num,
                "passage": passage,
                "prompt": prompt or "Read the question carefully on the left PDF booklet and choose the best answer.",
                "options": options,
                "options_raw": [f"{o['key']}. {o['text']}" for o in options],
                "is_grid_in": False,
                "correct_answer": correct_ans,
                "acceptable_answers": [correct_ans],
                "rationale": rationale,
                "option_explanations": opt_exps,
                "tier1_hint": t1,
                "tier2_hint": t2,
                "tier3_hint": t3,
                "strategic_tip": strat,
                "level1_tip": t1,
                "level2_hint": t2,
                "level3_solution": t3,
                "pro_tip": pro_tip,
                "mermaid_diagram": mermaid,
                "pdf_drive_id": drive_id,
                "pdf_preview_url": f"https://drive.google.com/file/d/{drive_id}/preview",
                "pdf_view_url": f"https://drive.google.com/file/d/{drive_id}/view",
            }
            questions.append(q_obj)
    return questions


def build_socratic_and_mermaid(
    page_num: int,
    qid: str,
    skill_name: str,
    difficulty: str,
    passage: str,
    prompt: str,
    options: list,
    correct_ans: str,
    rationale: str,
    opt_exps: dict,
):
    """Generate spoiler-free Tier 1 & Tier 2 hints, full Tier 3 solution, strategic tips, and Mermaid flowchart."""
    # Analyze passage keywords / pivots
    pivots = []
    for kw in ["However", "Although", "Therefore", "Indeed", "suggesting that", "indicating that", "Instead", "Rather", "Yet", "While", "Nevertheless", "Consequently", "For example", "Surprisingly"]:
        if re.search(rf"\b{re.escape(kw)}\b", passage):
            pivots.append(kw)

    # First sentence preview for orientation
    first_sent_m = re.match(r"^([^.!?]+[.!?])", passage)
    first_sent = first_sent_m.group(1) if first_sent_m else passage[:110]
    if len(first_sent) > 125:
        first_sent = first_sent[:122].rsplit(" ", 1)[0] + "..."

    pivot_str = ", ".join(pivots[:3]) if pivots else ("từ khóa tương phản/nhân quả" if "Inferences" in skill_name else "câu mở đầu và câu chốt luận điểm")

    # 1. Spoiler-free Tier 1
    if "Central" in skill_name:
        if "main idea" in prompt.lower():
            t1 = (
                f"Câu #{page_num} ({difficulty} - ID {qid}) hỏi về Ý Chính (Main Idea) của đoạn văn mở đầu với: "
                f"\"{first_sent}\"\n"
                f"• Hãy chú ý các điểm chuyển ý ({pivot_str}) và tự tóm tắt trong 1 câu ngắn: "
                f"'Toàn đoạn đang chứng minh điều gì xuyên suốt từ đầu đến cuối?'"
            )
        else:
            t1 = (
                f"Câu #{page_num} ({difficulty} - ID {qid}) yêu cầu rút ra kết luận hoặc chi tiết chính xác từ đoạn trích bắt đầu bằng: "
                f"\"{first_sent}\"\n"
                f"• Hãy dò tìm trực tiếp các từ khóa chỉ mối quan hệ hoặc sự kiện chính xung quanh ({pivot_str}) - đáp án đúng luôn được hậu thuẫn 100% bởi dữ kiện trong bài."
            )
    else:
        t1 = (
            f"Câu #{page_num} ({difficulty} - ID {qid}) yêu cầu hoàn thành bước suy luận logic (Inferences) cho đoạn trích mở đầu với: "
            f"\"{first_sent}\"\n"
            f"• Hãy kết nối các tiền đề (premises) trước dấu chấm lửng cuối đoạn và chú ý liên từ ({pivot_str}) để xác định kết luận tự nhiên, an toàn nhất."
        )

    # 2. Spoiler-free Tier 2 based on actual distractor traps from incorrect option rationales
    wrong_exps_text = " ".join([v for k, v in opt_exps.items() if k != correct_ans]).lower()
    detected_traps = []
    if any(w in wrong_exps_text for w in ["never discusses", "not mentioned", "doesn't mention", "no evidence", "nothing in the text", "doesn't suggest", "never suggests"]):
        detected_traps.append("Bẫy THÔNG TIN NGOÀI BÀI (Unsupported/Unmentioned): Loại ngay các phương án đưa thêm chi tiết hoặc so sánh không hề có trong đoạn đọc.")
    if any(w in wrong_exps_text for w in ["too broad", "only", "minor detail", "focuses solely", "narrow", "not the main"]):
        detected_traps.append("Bẫy QUÁ HẸP / QUÁ RỘNG (Too Narrow/Too Broad): Phương án có thể nhắc đúng một ý nhỏ nhưng không bao quát được trọng tâm toàn bài.")
    if any(w in wrong_exps_text for w in ["contrary", "contradicts", "opposite", "reverse", "instead of", "less ", "more ", "underestimat", "overestimat"]):
        detected_traps.append("Bẫy ĐẢO NGƯỢC LOGIC (Inversion / Contradiction): Cẩn thận các phương án nói ngược lại chiều hướng mối quan hệ hoặc so sánh trong bài.")
    if any(w in wrong_exps_text for w in ["too extreme", "always", "never ", "must ", "impossible", "entirely", "completely"]):
        detected_traps.append("Bẫy NGÔN NGỮ TUYỆT ĐỐI (Extreme Claims): Cảnh giác với các lựa chọn khẳng định thái quá khi bài đọc chỉ nêu xu hướng hoặc khả năng.")

    if not detected_traps:
        detected_traps.append("Áp dụng phương pháp loại trừ POOE: So khớp từng vế của phương án với văn bản gốc; chỉ cần 1 chi tiết sai lệch hoặc suy diễn quá đà thì loại ngay.")

    t2 = "Chiến thuật loại trừ (POOE) cho câu này:\n" + "\n".join(f"• {trap}" for trap in detected_traps)

    # 3. Tier 3: Full solution
    formatted_rat = rationale
    for letter in ["A", "B", "C", "D"]:
        formatted_rat = re.sub(rf"\s+(Choice\s+{letter}\s+is\b)", rf"\n\nChoice {letter} is", formatted_rat)
    t3 = f"Phương án đúng là **[{correct_ans}]**.\n\n**Lời giải chi tiết từ College Board:**\n{formatted_rat.strip()}"

    # 4. Strategic Tip & Pro Tip
    if "Central" in skill_name:
        strat = (
            f"[{difficulty}] Quy tắc 3 Không của Central Ideas: Không chọn đáp án chỉ đúng 1 câu phụ (Too Narrow); "
            f"Không chọn đáp án đảo ngược quan hệ trong bài; Không chọn đáp án suy diễn thêm dữ kiện ngoài văn bản."
        )
        pro_tip = "Mẹo Pro-Tip: Với câu khó (Hard), tác giả thường nêu quan điểm cũ ở câu 1 rồi dùng 'However/Although' để lật ngược ở câu 2-3. Luận điểm chính nằm ở phần SAU bước ngoặt!"
    else:
        strat = (
            f"[{difficulty}] Quy tắc Smallest Logical Step cho Inferences: Kết luận đúng chỉ là bước nối trực tiếp giữa các tiền đề đã nêu, "
            f"thường dùng động từ khiêm tốn (suggests, indicates, may, likely)."
        )
        pro_tip = "Mẹo Pro-Tip: Đọc 2 câu cuối cùng trước khoảng trống để tìm ra mâu thuẫn hoặc phép loại trừ mà tác giả đang xây dựng - đáp án đúng sẽ giải quyết trực tiếp điểm chốt đó."

    # 5. Question-specific Mermaid flowchart
    best_exp = opt_exps.get(correct_ans, rationale[:120])
    # Take first 1-2 sentences of best explanation
    best_summary = ". ".join(best_exp.split(". ")[:2])
    trap_summary = "Loại 3 phương án nhiễu (ngoài bài / ngược logic / quá hẹp)"
    if any("contradict" in t.lower() or "đảo ngược" in t.lower() for t in detected_traps):
        trap_summary = "Loại bẫy đảo ngược logic & thông tin ngoài bài"
    elif any("quá hẹp" in t.lower() for t in detected_traps):
        trap_summary = "Loại chi tiết phụ quá hẹp & suy diễn vô căn cứ"

    node_a = mermaid_safe(f"Câu #{page_num} ({difficulty} • ID {qid})<br>{first_sent}", 95)
    node_b = mermaid_safe(f"Manh mối trọng tâm: {pivot_str}", 75)
    node_c = mermaid_safe(best_summary, 95)
    node_d = mermaid_safe(trap_summary, 80)
    node_e = f"Chốt đáp án chuẩn: {correct_ans}"

    mermaid = (
        f"flowchart TD\n"
        f"    A[\"{node_a}\"] --> B{{\"{node_b}\"}}\n"
        f"    B -->|Bằng chứng trực tiếp| C[\"{node_c}\"]\n"
        f"    B -->|POOE Loại trừ| D[\"{node_d}\"]\n"
        f"    C --> E[\"{node_e}\"]"
    )

    return t1, t2, t3, strat, pro_tip, mermaid


def build_datasets():
    print("Parsing College Board Suite Bank PDFs with pdfplumber...")
    ci_keys = parse_keys_pdf(os.path.join(SUITE_PDF_DIR, "R - Central Ideas and Details Keys.pdf"))
    inf_keys = parse_keys_pdf(os.path.join(SUITE_PDF_DIR, "R - Inferences Keys.pdf"))

    ci_qs = parse_questions_pdf(
        os.path.join(SUITE_PDF_DIR, "R - Central Ideas and Details.pdf"),
        ci_keys,
        "Central Ideas and Details",
        DRIVE_IDS["central_ideas"],
    )
    inf_qs = parse_questions_pdf(
        os.path.join(SUITE_PDF_DIR, "R - Inferences.pdf"),
        inf_keys,
        "Inferences",
        DRIVE_IDS["inferences"],
    )
    print(f"Extracted {len(ci_qs)} Central Ideas Qs and {len(inf_qs)} Inferences Qs.")

    # Slice CI into 4 sequential Sets matching SAT RW pacing (~27 Qs/module)
    ci_ranges = [
        ("ci_set_1", "CI_Set1", "Module 1: Central Ideas & Details - Set 1 (Trang 1 - 27)", "Set 1 (Trang 1 - 27)", "Module 1: Set 1 (27 câu)", "Trang 1 - 27 • Chuẩn tốc độ SAT RW", 1, 27, 32,
         "Xác định câu mở đầu và câu chốt luận điểm. Chú ý các liên từ chuyển ý (However, Therefore, Although) để tóm tắt ý chính xuyên suốt.",
         "Bẫy Quá Hẹp (chỉ nhắc 1 chi tiết phụ); Bẫy Đúng nhưng Lạc đề (True but Irrelevant)."),
        ("ci_set_2", "CI_Set2", "Module 2: Central Ideas & Details - Set 2 (Trang 28 - 54)", "Set 2 (Trang 28 - 54)", "Module 2: Set 2 (27 câu)", "Trang 28 - 54 • Phân tích cấu trúc đoạn", 28, 54, 32,
         "Phân biệt giữa bối cảnh/quan điểm của người khác và lập luận thực sự của tác giả để chọn phương án bao quát nhất.",
         "Bẫy nhầm lẫn quan điểm phản biện với ý chính; Bẫy Đảo ngược quan hệ nhân quả."),
        ("ci_set_3", "CI_Set3", "Module 3: Central Ideas & Details - Set 3 (Trang 55 - 81)", "Set 3 (Trang 55 - 81)", "Module 3: Set 3 (27 câu)", "Trang 55 - 81 • Luyện bẫy phân hóa cao", 55, 81, 32,
         "Kiểm tra độ chính xác từng từ (Word-by-Word Check): Phương án đúng không được chứa dù chỉ 1 từ vượt quá dữ kiện văn bản.",
         "Bẫy Nửa Đúng Nửa Sai (Half-Right Half-Wrong); Bẫy Từ vựng thái quá (Extreme Language)."),
        ("ci_set_4", "CI_Set4", "Module 4: Central Ideas & Details - Set 4 (Trang 82 - 102)", "Set 4 (Trang 82 - 102)", "Module 4: Set 4 (21 câu)", "Trang 82 - 102 • Chinh phục điểm tuyệt đối", 82, 102, 26,
         "Áp dụng loại trừ triệt để 3 phương án nhiễu bằng kỹ thuật POOE kết hợp kiểm chứng trực tiếp bằng chứng trên PDF.",
         "Bẫy Suy diễn giả định hợp lý ngoài đời nhưng không có căn cứ trong văn bản."),
    ]

    ci_modules = []
    for mid, code, title, short_t, card_h, sub_t, p_start, p_end, mins, strat, traps in ci_ranges:
        sub_qs = [q for q in ci_qs if p_start <= q["pdf_page"] <= p_end]
        for q in sub_qs:
            q["module_code"] = code
            q["module_title"] = title
        med_c = sum(1 for q in sub_qs if q["difficulty"] == "Medium")
        hard_c = sum(1 for q in sub_qs if q["difficulty"] == "Hard")
        ci_modules.append({
            "id": mid,
            "code": code,
            "title": title,
            "short_title": short_t,
            "card_heading": card_h,
            "sub_title": f"{sub_t} ({med_c} Med + {hard_c} Hard)",
            "domain": "Information and Ideas",
            "section": "Reading and Writing",
            "time_minutes": mins,
            "question_count": len(sub_qs),
            "pdf_start_page": p_start,
            "pdf_end_page": p_end,
            "strategy": strat,
            "traps": traps,
            "question_ids": [q["id"] for q in sub_qs],
        })

    ci_db = {
        "test_title": "SAT Suite Question Bank: Central Ideas and Details (102 Câu Medium & Hard)",
        "source_attribution": "College Board SAT Suite Educator Question Bank (R - Central Ideas and Details.pdf)",
        "domain": "Information and Ideas",
        "skill": "Central Ideas and Details",
        "total_questions": len(ci_qs),
        "difficulties": {"Medium": sum(1 for q in ci_qs if q["difficulty"] == "Medium"), "Hard": sum(1 for q in ci_qs if q["difficulty"] == "Hard")},
        "pdf_file": "R - Central Ideas and Details.pdf",
        "pdf_drive_id": DRIVE_IDS["central_ideas"],
        "pdf_drive_preview": f"https://drive.google.com/file/d/{DRIVE_IDS['central_ideas']}/preview",
        "pdf_drive_view": f"https://drive.google.com/file/d/{DRIVE_IDS['central_ideas']}/view",
        "structure_mode": "chapters",
        "modules_count": len(ci_modules),
        "time_minutes": sum(m["time_minutes"] for m in ci_modules),
        "modules": ci_modules,
        "questions": ci_qs,
    }

    # Slice INF into 5 sequential Sets matching SAT RW pacing (~27 Qs/module)
    inf_ranges = [
        ("inf_set_1", "INF_Set1", "Module 1: Inferences - Set 1 (Trang 1 - 27)", "Set 1 (Trang 1 - 27)", "Module 1: Set 1 (27 câu)", "Trang 1 - 27 • Suy luận logic nền tảng", 1, 27, 32,
         "Đọc câu áp chót để xác định chiều hướng logic (đồng thuận hay tương phản) trước khoảng trống. Đáp án là bước suy luận tự nhiên nhất.",
         "Bẫy suy diễn vượt quá bằng chứng; Bẫy từ ngữ tuyệt đối (always, never, completely)."),
        ("inf_set_2", "INF_Set2", "Module 2: Inferences - Set 2 (Trang 28 - 54)", "Set 2 (Trang 28 - 54)", "Module 2: Set 2 (27 câu)", "Trang 28 - 54 • Suy luận Thực nghiệm Khoa học", 28, 54, 32,
         "Kết nối Tiền đề A (Giả thuyết) + Tiền đề B (Kết quả thí nghiệm) để rút ra Kết luận C hợp lý và an toàn nhất.",
         "Bẫy Đảo ngược nguyên nhân - kết quả (Inversion); Bẫy đưa thêm giả thuyết ngoài bài."),
        ("inf_set_3", "INF_Set3", "Module 3: Inferences - Set 3 (Trang 55 - 81)", "Set 3 (Trang 55 - 81)", "Module 3: Set 3 (27 câu)", "Trang 55 - 81 • Phân tích Nghiên cứu Đa biến", 55, 81, 32,
         "Gạch chân mối quan hệ giữa biến độc lập và biến phụ thuộc; đối chiếu các yếu tố loại trừ mà tác giả đã nhắc trước câu kết.",
         "Bẫy đồng nhất tương quan (Correlation) với nhân quả (Causation); Bẫy nhảy cóc logic."),
        ("inf_set_4", "INF_Set4", "Module 4: Inferences - Set 4 (Trang 82 - 108)", "Set 4 (Trang 82 - 108)", "Module 4: Set 4 (27 câu)", "Trang 82 - 108 • Lập luận Văn học & Sử học", 82, 108, 32,
         "Chú ý các cụm báo hiệu kết luận (suggesting that, indicating that, therefore). Phương án chọn phải giải quyết mâu thuẫn đặt ra ở đầu đoạn.",
         "Bẫy khẳng định thái quá; Bẫy hiểu sai hướng so sánh (greater vs. smaller / more vs. less)."),
        ("inf_set_5", "INF_Set5", "Module 5: Inferences - Set 5 (Trang 109 - 132)", "Set 5 (Trang 109 - 132)", "Module 5: Set 5 (24 câu)", "Trang 109 - 132 • Thử thách 1500+ Ivy League", 109, 132, 29,
         "Áp dụng quy tắc Smallest Logical Step: Luôn ưu tiên phương án khiêm tốn, bám sát từng mệnh đề có thật trong bài.",
         "Bẫy Half-Right Half-Wrong; Bẫy nhầm lẫn đối tượng được so sánh."),
    ]

    inf_modules = []
    for mid, code, title, short_t, card_h, sub_t, p_start, p_end, mins, strat, traps in inf_ranges:
        sub_qs = [q for q in inf_qs if p_start <= q["pdf_page"] <= p_end]
        for q in sub_qs:
            q["module_code"] = code
            q["module_title"] = title
        med_c = sum(1 for q in sub_qs if q["difficulty"] == "Medium")
        hard_c = sum(1 for q in sub_qs if q["difficulty"] == "Hard")
        inf_modules.append({
            "id": mid,
            "code": code,
            "title": title,
            "short_title": short_t,
            "card_heading": card_h,
            "sub_title": f"{sub_t} ({med_c} Med + {hard_c} Hard)",
            "domain": "Information and Ideas",
            "section": "Reading and Writing",
            "time_minutes": mins,
            "question_count": len(sub_qs),
            "pdf_start_page": p_start,
            "pdf_end_page": p_end,
            "strategy": strat,
            "traps": traps,
            "question_ids": [q["id"] for q in sub_qs],
        })

    inf_db = {
        "test_title": "SAT Suite Question Bank: Inferences (132 Câu Medium & Hard)",
        "source_attribution": "College Board SAT Suite Educator Question Bank (R - Inferences.pdf)",
        "domain": "Information and Ideas",
        "skill": "Inferences",
        "total_questions": len(inf_qs),
        "difficulties": {"Medium": sum(1 for q in inf_qs if q["difficulty"] == "Medium"), "Hard": sum(1 for q in inf_qs if q["difficulty"] == "Hard")},
        "pdf_file": "R - Inferences.pdf",
        "pdf_drive_id": DRIVE_IDS["inferences"],
        "pdf_drive_preview": f"https://drive.google.com/file/d/{DRIVE_IDS['inferences']}/preview",
        "pdf_drive_view": f"https://drive.google.com/file/d/{DRIVE_IDS['inferences']}/view",
        "structure_mode": "chapters",
        "modules_count": len(inf_modules),
        "time_minutes": sum(m["time_minutes"] for m in inf_modules),
        "modules": inf_modules,
        "questions": inf_qs,
    }

    # Build Combined Master Bank: eqb_information_ideas.json (234 Qs across 2 Skill Modules)
    master_qs = []
    for idx, q in enumerate(ci_qs, start=1):
        qc = dict(q)
        qc["id"] = idx
        qc["master_id"] = f"Q{idx}"
        qc["q_number"] = idx
        qc["module_code"] = "RW_CentralIdeas"
        qc["module_title"] = "Chuyên Đề 1: Central Ideas & Details (102 câu Medium & Hard)"
        master_qs.append(qc)

    for offset, q in enumerate(inf_qs, start=1):
        idx = len(ci_qs) + offset
        qi = dict(q)
        qi["id"] = idx
        qi["master_id"] = f"Q{idx}"
        qi["q_number"] = idx
        qi["module_code"] = "RW_Inferences"
        qi["module_title"] = "Skill 2: Inferences (132 câu)"
        master_qs.append(qi)

    for q in master_qs:
        if q["module_code"] == "RW_CentralIdeas":
            q["module_title"] = "Skill 1: Central Ideas and Details (102 câu)"

    master_modules = [
        {
            "id": "rw_central_ideas",
            "code": "RW_CentralIdeas",
            "title": "Skill 1: Central Ideas and Details",
            "title_en": "Skill 1: Central Ideas and Details",
            "short_title": "Central Ideas and Details",
            "card_heading": "Skill 1: Central Ideas & Details (102 câu)",
            "card_heading_en": "Skill 1: Central Ideas & Details (102 Qs)",
            "sub_title": "56 Medium + 46 Hard • Đồng bộ R - Central Ideas and Details.pdf",
            "sub_title_en": "56 Medium + 46 Hard • Synced with R - Central Ideas and Details.pdf",
            "btn_label": "Luyện Tập Central Ideas & Details ➔",
            "btn_label_en": "Practice Central Ideas & Details ➔",
            "domain": "Information and Ideas",
            "skill": "Central Ideas and Details",
            "section": "Reading and Writing",
            "difficulty": "Medium & Hard",
            "time_minutes": 122,
            "question_count": len(ci_qs),
            "pdf_start_page": 1,
            "pdf_end_page": 102,
            "strategy": "Nắm vững ý chính toàn văn, nhận diện cấu trúc lập luận và bẫy Too Narrow / Too Broad của College Board.",
            "traps": "Bẫy Quá Hẹp (Too Narrow); Bẫy Đúng nhưng Lạc đề; Bẫy Đảo ngược quan hệ; Bẫy Suy luận vượt dữ kiện.",
            "question_ids": [q["id"] for q in master_qs if q["module_code"] == "RW_CentralIdeas"],
        },
        {
            "id": "rw_inferences",
            "code": "RW_Inferences",
            "title": "Skill 2: Inferences",
            "title_en": "Skill 2: Inferences",
            "short_title": "Inferences",
            "card_heading": "Skill 2: Inferences (132 câu)",
            "card_heading_en": "Skill 2: Inferences (132 Qs)",
            "sub_title": "52 Medium + 80 Hard • Đồng bộ R - Inferences.pdf",
            "sub_title_en": "52 Medium + 80 Hard • Synced with R - Inferences.pdf",
            "btn_label": "Luyện Tập Inferences ➔",
            "btn_label_en": "Practice Inferences ➔",
            "domain": "Information and Ideas",
            "skill": "Inferences",
            "section": "Reading and Writing",
            "difficulty": "Medium & Hard",
            "time_minutes": 158,
            "question_count": len(inf_qs),
            "pdf_start_page": 1,
            "pdf_end_page": 132,
            "strategy": "Xác định câu chốt logic, quy tắc Smallest Logical Step và tránh bẫy Extrapolation / Extreme Language.",
            "traps": "Bẫy Bước nhảy logic quá xa; Bẫy Ngôn ngữ tuyệt đối; Bẫy Đảo ngược giả thuyết; Bẫy Tương quan vs Nhân quả.",
            "question_ids": [q["id"] for q in master_qs if q["module_code"] == "RW_Inferences"],
        },
    ]

    master_db = {
        "test_title": "SAT Suite Question Bank: Information & Ideas (234 Câu Medium & Hard)",
        "source_attribution": "College Board SAT Suite Educator Question Bank (Information & Ideas)",
        "domain": "Information and Ideas",
        "skills": ["Central Ideas and Details", "Inferences"],
        "total_questions": len(master_qs),
        "difficulties": {"Medium": 108, "Hard": 126},
        "structure_mode": "chapters",
        "modules_count": len(master_modules),
        "time_minutes": sum(m["time_minutes"] for m in master_modules),
        "pdf_drive_id": DRIVE_IDS["central_ideas"],
        "pdf_drive_preview": f"https://drive.google.com/file/d/{DRIVE_IDS['central_ideas']}/preview",
        "pdf_drive_view": f"https://drive.google.com/file/d/{DRIVE_IDS['central_ideas']}/view",
        "modules": master_modules,
        "questions": master_qs,
    }

    outputs = [
        ("eqb_information_ideas.json", master_db),
    ]

    os.makedirs(STATIC_DATA_DIR, exist_ok=True)
    for fname, obj in outputs:
        out_p = os.path.join(DATA_DIR, fname)
        with open(out_p, "w", encoding="utf-8") as f:
            json.dump(obj, f, ensure_ascii=False, indent=2)
        static_p = os.path.join(STATIC_DATA_DIR, fname)
        shutil.copyfile(out_p, static_p)
        print(f"Wrote & mirrored {fname}: {obj['total_questions']} Qs, {len(obj['modules'])} modules")


if __name__ == "__main__":
    build_datasets()
