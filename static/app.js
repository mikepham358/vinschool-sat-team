/**
 * Digital SAT Practice Based on Learning Science
 * Designed by Mike Pham Bá Hong Son - Google for Education Innovator
 * 100% Client-Side LocalStorage Isolation for Independent Student Practice
 * Multi-Exam Architecture with Dynamic Switching & Drive Sync
 */

const GLOBAL_PROFILE_KEY = "bluebook_global_student_profile_v1";
const GLOBAL_AAR_STORAGE_KEY = "bluebook_global_aar_tracker_v1";
const GLOBAL_AAR_DRAFT_KEY = "bluebook_global_aar_draft_v1";
const GLOBAL_SESSION_TRACKER_KEY = "bluebook_global_session_tracker_v1";
const GLOBAL_BADGES_STORAGE_KEY = "bluebook_global_badges_v1";
const LEGACY_STORAGE_KEY = "bluebook_oct2026_student_state_v1";
const AAR_TEACHER_RECIPIENTS = "v.sonpbh1@vinschool.edu.vn,mikepham@baoan.ai.vn";

const TESTS_MANIFEST_DEFAULT = [
  {
    "id": "nov-2026",
    "code": "nov2026",
    "title": "Digital SAT Practice Test - November 2026 (INT-A)",
    "short_title": "Tháng 11/2026 (INT-A)",
    "short_title_en": "November 2026 (INT-A)",
    "badge": "Mới nhất",
    "badge_en": "Latest",
    "date": "2026-11",
    "dataFile": "data/nov2026.json",
    "pdfDriveId": "1OCnVgziQ2ZxoYzUZD9oF_warcJYTGppi",
    "pdfPreviewUrl": "https://drive.google.com/file/d/1OCnVgziQ2ZxoYzUZD9oF_warcJYTGppi/preview",
    "pdfViewUrl": "https://drive.google.com/file/d/1OCnVgziQ2ZxoYzUZD9oF_warcJYTGppi/view",
    "poster": "poster.png",
    "total_questions": 98,
    "storageKey": "bluebook_nov2026_student_state_v1",
    "description": "Đề thi Real Test Digital SAT quốc tế tháng 11/2026 (INT-A) kèm giải thích chi tiết 4 tầng Socratic và phân tích bẫy đề thi.",
    "description_en": "Official Digital SAT International Real Test - November 2026 (INT-A) with 4-tier Socratic explanations and SAT trap analysis.",
    "category": "tests",
    "category_name": "Đề thi thực chiến (Tests)",
    "category_badge": "📝 Real Test",
    "category_color": "blue"
  },
  {
    "id": "oct-2026",
    "code": "oct2026",
    "title": "Digital SAT Practice Test - October 2026 (INT-B)",
    "short_title": "Tháng 10/2026 (INT-B)",
    "short_title_en": "October 2026 (INT-B)",
    "badge": "Chính thức",
    "badge_en": "Official",
    "date": "2026-10",
    "dataFile": "data/oct2026.json",
    "pdfDriveId": "1Qiu34_dltehpEVmfHvOivjAvf8Zkd77b",
    "pdfPreviewUrl": "https://drive.google.com/file/d/1Qiu34_dltehpEVmfHvOivjAvf8Zkd77b/preview",
    "pdfViewUrl": "https://drive.google.com/file/d/1Qiu34_dltehpEVmfHvOivjAvf8Zkd77b/view?usp=drive_link",
    "poster": "poster.png",
    "total_questions": 98,
    "storageKey": "bluebook_oct2026_student_state_v1",
    "description": "Đề thi Real Test Digital SAT quốc tế tháng 10/2026 kèm giải thích chi tiết 4 tầng Socratic và phân tích bẫy đề thi.",
    "description_en": "Official Digital SAT International Real Test - October 2026 with 4-tier Socratic explanations and SAT trap analysis.",
    "category": "tests",
    "category_name": "Đề thi thực chiến (Tests)",
    "category_badge": "📝 Real Test",
    "category_color": "blue"
  },
  {
    "id": "sep-2026",
    "code": "sep2026",
    "title": "Digital SAT Practice Test - September 2026 (INT-A)",
    "short_title": "Tháng 09/2026 (INT-A)",
    "short_title_en": "September 2026 (INT-A)",
    "badge": "Chính thức",
    "badge_en": "Official",
    "date": "2026-09",
    "dataFile": "data/sep2026.json",
    "pdfDriveId": "1dt6Up_Tz-B_h48JVLeIPF8vMwWWPxVSL",
    "pdfPreviewUrl": "https://drive.google.com/file/d/1dt6Up_Tz-B_h48JVLeIPF8vMwWWPxVSL/preview",
    "pdfViewUrl": "https://drive.google.com/file/d/1dt6Up_Tz-B_h48JVLeIPF8vMwWWPxVSL/view",
    "poster": "poster_sep.png",
    "total_questions": 98,
    "storageKey": "bluebook_sep2026_student_state_v1",
    "description": "Đề thi Real Test Digital SAT quốc tế tháng 09/2026 kèm giải thích chi tiết 4 tầng Socratic và phân tích bẫy đề thi.",
    "description_en": "Official Digital SAT International Real Test - September 2026 with 4-tier Socratic explanations and SAT trap analysis.",
    "category": "tests",
    "category_name": "Đề thi thực chiến (Tests)",
    "category_badge": "📝 Real Test",
    "category_color": "blue"
  },
  {
    "id": "erica-reading",
    "code": "ericareading",
    "title": "The Critical Reader: Complete Guide to SAT Reading (Erica Meltzer)",
    "short_title": "Erica Meltzer Reading",
    "short_title_en": "Erica Meltzer Reading",
    "badge": "9 Chương Chuyên Sâu",
    "badge_en": "9 In-Depth Chapters",
    "date": "2026-Reading",
    "dataFile": "data/erica_reading.json",
    "pdfDriveId": "10d5oocFy5VfhLfP1ZB88xAGRe-5TFl7Z",
    "pdfPreviewUrl": "https://drive.google.com/file/d/10d5oocFy5VfhLfP1ZB88xAGRe-5TFl7Z/preview",
    "pdfViewUrl": "https://drive.google.com/file/d/10d5oocFy5VfhLfP1ZB88xAGRe-5TFl7Z/view",
    "poster": "poster.png",
    "total_questions": 101,
    "time_minutes": 129,
    "modules_count": 9,
    "storageKey": "bluebook_erica_reading_student_state_v1",
    "description": "Bộ câu hỏi toàn diện 9 chương sách The Critical Reader: The Complete Guide to SAT Reading (Erica Meltzer) gồm 101 câu (27 ví dụ minh họa kèm bài giảng + 74 câu thực hành) phân tách chi tiết theo từng chương kèm chiến thuật cốt lõi, bẫy SAT và gợi ý Socratic đa tầng.",
    "description_en": "Comprehensive 9 chapters from The Critical Reader (Erica Meltzer) featuring 101 questions (27 lecture walkthroughs + 74 practice drills) with core strategies, SAT traps, and 4-tier Socratic hints.",
    "category": "books",
    "category_name": "Sách giáo trình chuyên sâu (Books)",
    "category_badge": "📚 Sách Reading",
    "category_color": "purple"
  },
  {
    "id": "panda-math",
    "code": "pandamath",
    "title": "The College Panda: SAT Math Advanced Guide & Workbook (Nielson Phu)",
    "short_title": "College Panda Math",
    "short_title_en": "College Panda Math",
    "badge": "27 Chương Chuyên Sâu",
    "badge_en": "27 In-Depth Chapters",
    "date": "2026-Math",
    "dataFile": "data/panda_math.json",
    "pdfDriveId": "1z4CC7X-L3e3XZr04uc7RgMZBK5lYs8Gb",
    "pdfPreviewUrl": "https://drive.google.com/file/d/1z4CC7X-L3e3XZr04uc7RgMZBK5lYs8Gb/preview",
    "pdfViewUrl": "https://drive.google.com/file/d/1z4CC7X-L3e3XZr04uc7RgMZBK5lYs8Gb/view?usp=drive_open",
    "poster": "poster.png",
    "total_questions": 330,
    "time_minutes": 360,
    "modules_count": 27,
    "storageKey": "bluebook_panda_math_student_state_v1",
    "description": "Bộ 330 câu hỏi luyện tập chuyên sâu 27 chương sách The College Panda SAT Math (Nielson Phu) kèm chiến thuật cốt lõi, công thức then chốt, bẫy SAT và gợi ý Socratic đa tầng.",
    "description_en": "330 intensive SAT Math practice questions across 27 chapters from The College Panda (Nielson Phu) with key formulas, core strategies, Desmos integration, and 4-tier Socratic hints.",
    "category": "books",
    "category_name": "Sách giáo trình chuyên sâu (Books)",
    "category_badge": "📚 Sách Math",
    "category_color": "emerald"
  },
  {
    "id": "erica-writing",
    "code": "ericawriting",
    "title": "The Ultimate Guide to SAT Grammar (Erica Meltzer - 6th Edition)",
    "short_title": "Erica Meltzer Writing",
    "short_title_en": "Erica Meltzer Writing",
    "badge": "17 Chuyên Đề Grammar",
    "badge_en": "17 Grammar Topics",
    "date": "2026-Writing",
    "dataFile": "data/erica_writing.json",
    "pdfDriveId": "1RRTBIfpSDD6AyaPJNmfK54fyoXmvNu-s",
    "pdfPreviewUrl": "https://drive.google.com/file/d/1RRTBIfpSDD6AyaPJNmfK54fyoXmvNu-s/preview",
    "pdfViewUrl": "https://drive.google.com/file/d/1RRTBIfpSDD6AyaPJNmfK54fyoXmvNu-s/view",
    "poster": "poster.png",
    "total_questions": 334,
    "time_minutes": 352,
    "modules_count": 17,
    "storageKey": "bluebook_erica_writing_student_state_v1",
    "description": "Bộ câu hỏi toàn diện sách The Ultimate Guide to SAT Grammar 6th Edition (Erica Meltzer) gồm 334 câu (62 ví dụ minh họa + 272 bài tập thực hành, Practice Sets 1–5, Cumulative Reviews & Parts of Speech) kèm gợi ý Socratic 4 tầng và Answer Key chính xác từ sách gốc.",
    "description_en": "Comprehensive practice from The Ultimate Guide to SAT Grammar 6th Edition (Erica Meltzer) featuring 334 questions (62 examples + 272 drills, Practice Sets 1–5, Cumulative Reviews & Parts of Speech) with 4-tier Socratic hints.",
    "category": "books",
    "category_name": "Sách giáo trình chuyên sâu (Books)",
    "category_badge": "📚 Sách Grammar",
    "category_color": "purple"
  },
  {
    "id": "princeton-advanced",
    "code": "princetonadvanced",
    "title": "Digital SAT Advanced: Harder Modules Practice Test (Princeton Review)",
    "short_title": "Princeton Harder Modules",
    "short_title_en": "Princeton Harder Modules",
    "badge": "Thử Thách 1500+",
    "badge_en": "1500+ Challenge",
    "date": "2026-Advanced",
    "dataFile": "data/princeton_advanced.json",
    "pdfDriveId": "1KCJfZeXPf9rBVAAnY28vR6uH47enOq57",
    "pdfPreviewUrl": "https://drive.google.com/file/d/1KCJfZeXPf9rBVAAnY28vR6uH47enOq57/preview",
    "pdfViewUrl": "https://drive.google.com/file/d/1KCJfZeXPf9rBVAAnY28vR6uH47enOq57/view",
    "poster": "poster.png",
    "total_questions": 49,
    "time_minutes": 67,
    "modules_count": 2,
    "storageKey": "bluebook_princeton_advanced_student_state_v1",
    "description": "Bộ đề thi thực chiến nâng cao phân hóa điểm số Digital SAT Advanced (The Princeton Review) gồm 2 Modules khó nhất (Harder Reading & Writing 27 câu và Harder Math 22 câu) kết nối trực tiếp PDF Drive Viewer 22 trang, bảng tính Desmos, Grid-in và hệ thống phản hồi 4 tầng Socratic chuẩn mực.",
    "description_en": "Advanced score-differentiating practice test from The Princeton Review SAT Advanced featuring the 2 hardest modules (Harder RW 27 Qs and Harder Math 22 Qs) with Desmos, Grid-in, and 4-tier Socratic hints.",
    "category": "tests",
    "category_name": "Đề thi phân hóa 1500+ (Tests)",
    "category_badge": "🎯 Harder Modules",
    "category_color": "amber"
  },
  {
    "id": "princeton-book",
    "code": "princetonbook",
    "title": "The Princeton Review: Digital SAT Advanced Comprehensive Guide (All Chapters & Drills)",
    "short_title": "Princeton SAT Advanced Book",
    "short_title_en": "Princeton SAT Advanced Book",
    "badge": "17 Chương Chuyên Sâu",
    "badge_en": "17 In-Depth Chapters",
    "date": "2026-Advanced",
    "dataFile": "data/princeton_book.json",
    "pdfDriveId": "10hR7mzMPcVJriTNbsRL9KIvgwOgBCixd",
    "pdfPreviewUrl": "https://drive.google.com/file/d/10hR7mzMPcVJriTNbsRL9KIvgwOgBCixd/preview",
    "pdfViewUrl": "https://drive.google.com/file/d/10hR7mzMPcVJriTNbsRL9KIvgwOgBCixd/view",
    "poster": "poster.png",
    "total_questions": 233,
    "time_minutes": 320,
    "modules_count": 17,
    "storageKey": "bluebook_princeton_book_student_state_v1",
    "description": "Bộ toàn bộ 233 câu hỏi (bao gồm tất cả ví dụ minh họa kèm bài giảng Here's How to Ace It và toàn bộ bài tập thực hành Drills) trích từ sách The Princeton Review SAT Advanced phân theo 17 chương chuyên sâu kèm giải thích chi tiết, bẫy SAT và gợi ý phản tư Socratic 4 tầng.",
    "description_en": "Full collection of 233 questions (all lecture examples with Here's How to Ace It + drills) from The Princeton Review SAT Advanced across 17 chapters with 4-tier Socratic hints.",
    "category": "books",
    "category_name": "Sách giáo trình chuyên sâu (Books)",
    "category_badge": "📚 Sách Advanced",
    "category_color": "indigo"
  },
  {
    "id": "princeton-prep-2025",
    "code": "princeton2025",
    "title": "The Princeton Review: Digital SAT Premium Prep 2025 (All Chapters & Drills)",
    "short_title": "Princeton SAT Prep 2025",
    "short_title_en": "Princeton SAT Prep 2025",
    "badge": "21 Chương Toàn Diện",
    "badge_en": "21 Comprehensive Chapters",
    "date": "2025-Premium",
    "dataFile": "data/princeton_2025.json",
    "pdfDriveId": "1olh3i7jGLGXV2VaIdQ9_qYm1yaXOSmpe",
    "pdfPreviewUrl": "https://drive.google.com/file/d/1olh3i7jGLGXV2VaIdQ9_qYm1yaXOSmpe/preview",
    "pdfViewUrl": "https://drive.google.com/file/d/1olh3i7jGLGXV2VaIdQ9_qYm1yaXOSmpe/view",
    "pdfFolderUrl": "https://drive.google.com/drive/folders/19qrbozV5u6ZxnAwDmemIKCMnnst7s5Wg",
    "poster": "poster.png",
    "total_questions": 277,
    "time_minutes": 380,
    "modules_count": 21,
    "storageKey": "bluebook_princeton_2025_student_state_v1",
    "description": "Bộ toàn bộ câu hỏi và ví dụ minh họa (kèm bài giảng Here's How to Crack It và bài tập thực hành Drills) trích từ sách The Princeton Review Digital SAT Premium Prep 2025 phân theo 21 chương chuyên sâu kèm giải thích chi tiết, bẫy SAT và gợi ý phản tư Socratic 4 tầng.",
    "description_en": "Complete question bank (examples with Here's How to Crack It + drills) from The Princeton Review Digital SAT Premium Prep 2025 across 21 chapters with 4-tier Socratic hints.",
    "category": "books",
    "category_name": "Sách giáo trình chuyên sâu (Books)",
    "category_badge": "📚 Sách Prep 2025",
    "category_color": "indigo"
  },
  {
    "id": "eqb-info-ideas",
    "code": "eqbinfoideas",
    "title": "SAT Suite Question Bank: Information & Ideas (457 Câu Medium & Hard)",
    "title_en": "SAT Suite Question Bank: Information & Ideas (457 Qs Med/Hard)",
    "short_title": "Domain: Information & Ideas",
    "short_title_en": "Domain: Information & Ideas",
    "badge": "3 Skills • 457 Câu",
    "badge_en": "3 Skills • 457 Qs",
    "date": "2026-EQB",
    "dataFile": "data/eqb_information_ideas.json",
    "pdfDriveId": "1IU-JCZHW1s4gvL6gzWArtjvI7Agpd5MW",
    "pdfPreviewUrl": "https://drive.google.com/file/d/1IU-JCZHW1s4gvL6gzWArtjvI7Agpd5MW/preview",
    "pdfViewUrl": "https://drive.google.com/file/d/1IU-JCZHW1s4gvL6gzWArtjvI7Agpd5MW/view",
    "poster": "poster.png",
    "total_questions": 457,
    "time_minutes": 544,
    "modules_count": 3,
    "structure_mode": "chapters",
    "storageKey": "bluebook_eqb_info_ideas_student_state_v1",
    "description": "Domain Information & Ideas từ College Board Educator Question Bank gồm 3 Subsections (Skills) đồng bộ 1-1 với tài liệu PDF gốc: Central Ideas & Details (102 câu), Inferences (132 câu) và Command of Evidence (223 câu) kèm gợi ý Socratic 4 tầng.",
    "description_en": "College Board Educator Question Bank Domain: Information & Ideas featuring 3 Skill subsections paired 1-to-1 with official PDFs: Central Ideas & Details (102 Qs), Inferences (132 Qs), and Command of Evidence (223 Qs) with 4-tier Socratic hints.",
    "category": "suite_bank",
    "category_name": "SAT Suite Educator Question Bank",
    "category_name_en": "SAT Suite Educator Question Bank",
    "category_badge": "🏛️ Suite Bank",
    "category_badge_en": "🏛️ Suite Bank",
    "category_color": "teal",
    "section": "Reading and Writing",
    "section_en": "Reading & Writing",
    "section_vi": "Đọc & Viết",
    "domain": "Information and Ideas",
    "domain_en": "Information & Ideas",
    "domain_vi": "Thông tin & Luận điểm",
    "skill": "Central Ideas & Details • Inferences • Command of Evidence",
    "skill_en": "Central Ideas & Details • Inferences • Command of Evidence",
    "skill_vi": "Ý chính & Chi tiết • Suy luận logic • Bằng chứng đọc hiểu",
    "skills_list": [
      { "code": "RW_CentralIdeas", "label": "Central Ideas & Details (102)", "label_en": "Central Ideas & Details (102)" },
      { "code": "RW_Inferences", "label": "Inferences (132)", "label_en": "Inferences (132)" },
      { "code": "RW_CommandEvidence", "label": "Command of Evidence (223)", "label_en": "Command of Evidence (223)" }
    ],
    "item_type": "domain"
  },
  {
    "id": "eqb-craft-structure",
    "code": "eqbcraftstructure",
    "title": "SAT Suite Question Bank: Craft & Structure (295 Câu)",
    "title_en": "SAT Suite Question Bank: Craft & Structure (295 Qs)",
    "short_title": "Domain: Craft & Structure",
    "short_title_en": "Domain: Craft & Structure",
    "badge": "3 Skills • 295 Câu",
    "badge_en": "3 Skills • 295 Qs",
    "date": "2026-EQB",
    "dataFile": "data/eqb_craft_structure.json",
    "pdfDriveId": "19HnqleUIJTQXiMKdLnJr-6znsvN71PaI",
    "pdfPreviewUrl": "https://drive.google.com/file/d/19HnqleUIJTQXiMKdLnJr-6znsvN71PaI/preview",
    "pdfViewUrl": "https://drive.google.com/file/d/19HnqleUIJTQXiMKdLnJr-6znsvN71PaI/view",
    "poster": "poster.png",
    "total_questions": 295,
    "time_minutes": 350,
    "modules_count": 3,
    "structure_mode": "chapters",
    "storageKey": "bluebook_eqb_craft_structure_student_state_v1",
    "description": "Domain Craft & Structure từ College Board Educator Question Bank gồm 3 Subsections (Skills) đồng bộ 1-1 với tài liệu PDF gốc: Cross-Text Connections (63 câu), Words in Context (128 câu) và Text Structure & Purpose (104 câu) kèm highlighter và gợi ý Socratic 4 tầng.",
    "description_en": "College Board Educator Question Bank Domain: Craft & Structure featuring 3 Skill subsections paired 1-to-1 with official PDFs: Cross-Text Connections (63 Qs), Words in Context (128 Qs), and Text Structure & Purpose (104 Qs) with keyword highlighter and 4-tier Socratic hints.",
    "category": "suite_bank",
    "category_name": "SAT Suite Educator Question Bank",
    "category_name_en": "SAT Suite Educator Question Bank",
    "category_badge": "🏛️ Suite Bank",
    "category_badge_en": "🏛️ Suite Bank",
    "category_color": "purple",
    "section": "Reading and Writing",
    "section_en": "Reading & Writing",
    "section_vi": "Đọc & Viết",
    "domain": "Craft and Structure",
    "domain_en": "Craft & Structure",
    "domain_vi": "Bố cục & Ngữ nghĩa",
    "skill": "Cross-Text Connections • Words in Context • Text Structure & Purpose",
    "skill_en": "Cross-Text Connections • Words in Context • Text Structure & Purpose",
    "skill_vi": "Liên kết 2 văn bản • Từ vựng ngữ cảnh • Cấu trúc & Mục đích văn bản",
    "skills_list": [
      { "code": "RW_CrossText", "label": "Cross-Text Connections (63)", "label_en": "Cross-Text Connections (63)" },
      { "code": "RW_WordsInContext", "label": "Words in Context (128)", "label_en": "Words in Context (128)" },
      { "code": "RW_TextStructurePurpose", "label": "Text Structure & Purpose (104)", "label_en": "Text Structure & Purpose (104)" }
    ],
    "item_type": "domain"
  }
];

function getTestField(test, field) {
  if (!test) return "";
  const isEn = (window.App && window.App.currentLang) ? (window.App.currentLang === "en") : ((localStorage.getItem("bluebook_lang") || "en") === "en");
  if (isEn && test[field + "_en"]) return test[field + "_en"];
  if (!isEn && test[field + "_vi"]) return test[field + "_vi"];
  return test[field] || "";
}


// Determine initial test ID from URL params or local preference
function detectInitialTestId() {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const paramTest = urlParams.get("test");
    if (paramTest) {
      const clean = paramTest.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (clean.includes("central") || clean.includes("centralideas")) {
        window.__EQB_INITIAL_SUBSECTION = "RW_CentralIdeas";
        return "eqb-info-ideas";
      }
      if (clean.includes("inference") || clean.includes("inferences")) {
        window.__EQB_INITIAL_SUBSECTION = "RW_Inferences";
        return "eqb-info-ideas";
      }
      if (clean.includes("command") || clean.includes("evidence") || clean === "coe" || clean === "eqbcoe") {
        window.__EQB_INITIAL_SUBSECTION = "RW_CommandEvidence";
        return "eqb-info-ideas";
      }
      if (clean.includes("words") || clean === "wic" || clean === "eqbwic") {
        window.__EQB_INITIAL_SUBSECTION = "RW_WordsInContext";
        return "eqb-craft-structure";
      }
      if (clean.includes("structure") || clean.includes("purpose") || clean === "tsp" || clean === "eqbtsp") {
        window.__EQB_INITIAL_SUBSECTION = "RW_TextStructurePurpose";
        return "eqb-craft-structure";
      }
      if (clean.includes("crosstext") || clean.includes("craftstructure") || clean.includes("craft")) {
        window.__EQB_INITIAL_SUBSECTION = "RW_CrossText";
        return "eqb-craft-structure";
      }
      if (clean.includes("infoideas") || clean.includes("information") || clean.includes("eqb") || clean.includes("suite")) return "eqb-info-ideas";
      if (clean.includes("princeton2025") || clean.includes("prep2025") || clean.includes("premium2025") || clean.includes("2025")) return "princeton-prep-2025";
      if (clean.includes("princetonbook") || clean.includes("book")) return "princeton-book";
      if (clean.includes("princeton") || clean.includes("advanced") || clean.includes("harder")) return "princeton-advanced";
      if (clean.includes("panda") || clean.includes("nielson") || clean.includes("math")) return "panda-math";
      if (clean.includes("writing") || clean.includes("grammar")) return "erica-writing";
      if (clean.includes("erica") || clean.includes("reading")) return "erica-reading";
      if (clean.includes("nov")) return "nov-2026";
      if (clean.includes("sep")) return "sep-2026";
      if (clean.includes("oct")) return "oct-2026";
      return paramTest;
    }
    const hash = window.location.hash || "";
    if (hash.includes("central") || hash.includes("centralideas")) {
      window.__EQB_INITIAL_SUBSECTION = "RW_CentralIdeas";
      return "eqb-info-ideas";
    }
    if (hash.includes("inference") || hash.includes("inferences")) {
      window.__EQB_INITIAL_SUBSECTION = "RW_Inferences";
      return "eqb-info-ideas";
    }
    if (hash.includes("command") || hash.includes("evidence") || hash.includes("eqb-coe")) {
      window.__EQB_INITIAL_SUBSECTION = "RW_CommandEvidence";
      return "eqb-info-ideas";
    }
    if (hash.includes("words") || hash.includes("wic")) {
      window.__EQB_INITIAL_SUBSECTION = "RW_WordsInContext";
      return "eqb-craft-structure";
    }
    if (hash.includes("structure") || hash.includes("purpose") || hash.includes("tsp")) {
      window.__EQB_INITIAL_SUBSECTION = "RW_TextStructurePurpose";
      return "eqb-craft-structure";
    }
    if (hash.includes("crosstext") || hash.includes("craft")) {
      window.__EQB_INITIAL_SUBSECTION = "RW_CrossText";
      return "eqb-craft-structure";
    }
    if (hash.includes("infoideas") || hash.includes("information") || hash.includes("eqb") || hash.includes("suite")) return "eqb-info-ideas";
    if (hash.includes("princeton2025") || hash.includes("prep2025") || hash.includes("premium2025") || hash.includes("2025")) return "princeton-prep-2025";
    if (hash.includes("princetonbook") || hash.includes("book")) return "princeton-book";
    if (hash.includes("princeton") || hash.includes("advanced") || hash.includes("harder")) return "princeton-advanced";
    if (hash.includes("panda") || hash.includes("nielson") || hash.includes("math")) return "panda-math";
    if (hash.includes("writing") || hash.includes("grammar")) return "erica-writing";
    if (hash.includes("erica") || hash.includes("reading")) return "erica-reading";
    if (hash.includes("nov")) return "nov-2026";
    if (hash.includes("sep")) return "sep-2026";
    if (hash.includes("oct")) return "oct-2026";

    const saved = localStorage.getItem("bluebook_selected_test_id");
    if (saved) {
      if (saved === "eqb-central-ideas" || saved === "eqbcentralideas") {
        window.__EQB_INITIAL_SUBSECTION = "RW_CentralIdeas";
        return "eqb-info-ideas";
      }
      if (saved === "eqb-inferences" || saved === "eqbinferences") {
        window.__EQB_INITIAL_SUBSECTION = "RW_Inferences";
        return "eqb-info-ideas";
      }
      if (saved === "eqb-command-evidence" || saved === "eqbcommandevidence") {
        window.__EQB_INITIAL_SUBSECTION = "RW_CommandEvidence";
        return "eqb-info-ideas";
      }
      if (saved === "eqb-cross-text" || saved === "eqbcrosstext") {
        window.__EQB_INITIAL_SUBSECTION = "RW_CrossText";
        return "eqb-craft-structure";
      }
      return saved;
    }
  } catch (e) {}
  return "oct-2026";
}

// Application State
const App = {
  currentLang: localStorage.getItem("bluebook_lang") || "en",
  testsManifest: (window.TESTS_MANIFEST && window.TESTS_MANIFEST.length) ? window.TESTS_MANIFEST : TESTS_MANIFEST_DEFAULT,
  activeTestId: detectInitialTestId(),
  activeTest: null,
  db: null,
  activeModuleCode: "RW_Module1",
  questions: [],
  currentIndex: 0,
  currentQuestion: null,
  selectedChoice: null,
  eliminatorMode: false,
  timerInterval: null,
  timerRunning: true, // Default running unless student manually clicks pause
  manualPause: false,  // Student clicked pause button manually
  timerHidden: false,
  pdfViewerMode: "drive", // Standard Google Drive viewer
  notebookFilterStatus: "all",
  notebookSearchQuery: "",
  editingLogId: null,
  feedbacks: [],
  currentFeedbackContext: null,
  lastMailtoUrl: null,
  lastReportText: "",
  sessionStartedAt: new Date().toISOString(),
  sessionPracticedIds: new Set(),
  globalSessionItems: {},
  aarScope: "session",
  aarDateFilter: "today",
  aarLogs: [],
  lastAarReportAt: null,
  aarDraft: {
    session_date: "",
    session_label: "",
    session_label_user_set: false,
    sat_module: "",
    sat_module_custom: "",
    sat_module_user_set: false,
    iste_standard: "",
    iste_user_set: false,
    goal: "",
    challenge: "",
    updated_at: null
  },

  // Per-Question & Interaction Telemetry Stopwatch
  currentQuestionTimerId: null,
  currentQuestionStartTime: null,
  lastAttemptTime: null,
  reflectionStartTime: null,
  vocabNoteStartTime: null,
  aarModalOpenTime: null,

  // Badges & Micro-Credentials System
  badgesDefinitions: (window.BADGES_DEFINITIONS && window.BADGES_DEFINITIONS.length) ? window.BADGES_DEFINITIONS : [],
  badgesState: {
    unlocked: {},
    counters: {
      desmos_count: 0,
      dict_count: 0,
      scratchpad_count: 0,
      hint_correct_count: 0,
      aar_completed_count: 0,
      target_achieved_count: 0
    }
  },
  badgesFilterCat: "all",
  practiceMode: localStorage.getItem("bluebook_practice_mode") || "tutor", // "tutor" | "exam"
  activeHighlightColor: "yellow",

  // Student Personal State (Loaded from localStorage)
  studentState: {
    student_name: "",
    student_email: "",
    campus: "",
    student_pseudonym: "",
    student_target: "1400+",
    active_module: "RW_Module1",
    active_q_index: 0,
    attempts: {}, // [qid]: { attempts: [], status: "unanswered", efficiency: 0.0, marked: false, eliminated: [] }
    highlights: {}, // [qid]: [{ text, color }]
    exam_selections: {}, // [qid]: "A"|"B"|"C"|"D"|"12"
    exam_submitted: {}, // [moduleCode]: { score, total, pct, submittedAt }
    error_logs: [],
    timer_seconds: {
      "RW_Module1": 32 * 60,
      "RW_Module2": 32 * 60,
      "Math_Module1": 35 * 60,
      "Math_Module2": 35 * 60,
      "ALL": 134 * 60
    }
  }
};
window.App = App;

function getActiveTestMeta() {
  const match = (App.testsManifest || []).find(t => t.id === App.activeTestId || t.code === App.activeTestId);
  return match || App.testsManifest[0] || TESTS_MANIFEST_DEFAULT[0];
}

function getStorageKeyForTest(testId) {
  const meta = (App.testsManifest || []).find(t => t.id === testId || t.code === testId);
  if (meta && meta.storageKey) return meta.storageKey;
  return `bluebook_${testId}_student_state_v1`;
}

// DOM Cache
const DOM = {
  // Views
  viewHome: document.getElementById("view-home"),
  viewPractice: document.getElementById("view-practice"),

  // Multi-Exam Switcher Elements
  selectActiveExam: document.getElementById("select-active-exam"),
  selectPracticeExam: document.getElementById("select-practice-exam"),
  homeBrandBadge: document.getElementById("home-brand-badge"),
  heroMainTitle: document.getElementById("hero-main-title"),
  heroTitleGradient: document.getElementById("hero-title-gradient"),
  heroMainDesc: document.getElementById("hero-main-desc"),
  btnHeroDrivePdf: document.getElementById("btn-hero-drive-pdf"),
  homeAvatarInitials: document.getElementById("home-avatar-initials"),
  homeProfileGreeting: document.getElementById("home-profile-greeting"),
  btnHomeReadiness: document.getElementById("btn-home-readiness"),
  homeReadinessText: document.getElementById("home-readiness-text"),
  homeInlineFeedback: document.getElementById("home-inline-feedback"),
  btnSmartFillAar: document.getElementById("btn-smart-fill-aar"),
  examsGrid: document.getElementById("exams-grid"),
  practiceTestBadge: document.getElementById("practice-test-badge"),
  modulesSectionTag: document.getElementById("modules-section-tag"),
  modulesSectionTitle: document.getElementById("modules-section-title"),
  modulesSectionDesc: document.getElementById("modules-section-desc"),
  modulesGrid: document.getElementById("modules-grid"),
  pageModRw1: document.getElementById("page-mod-rw1"),
  pageModRw2: document.getElementById("page-mod-rw2"),
  pageModMath1: document.getElementById("page-mod-math1"),
  pageModMath2: document.getElementById("page-mod-math2"),

  // Home Page Elements
  btnHeroEnterTest: document.getElementById("btn-hero-enter-test"),
  homeUserChip: document.getElementById("home-user-chip"),
  homeStudentNameChip: document.getElementById("home-student-name-chip"),
  homeInputName: document.getElementById("home-input-name"),
  homeInputEmail: document.getElementById("home-input-email"),
  campusChipsContainer: document.getElementById("campus-chips-container"),
  homePseudonymValue: document.getElementById("home-pseudonym-value"),
  btnRotatePseudonym: document.getElementById("btn-rotate-pseudonym"),
  btnHomeConsentStatus: document.getElementById("btn-home-consent-status"),
  homeConsentPillText: document.getElementById("home-consent-pill-text"),
  btnOpenConsentGate: document.getElementById("btn-open-consent-gate"),
  btnConsentGateLabel: document.getElementById("btn-consent-gate-label"),
  targetChipsContainer: document.getElementById("target-chips-container"),
  homeAarSyncBadge: document.getElementById("home-aar-sync-badge"),
  homeAarSession: document.getElementById("home-aar-session"),
  homeAarSatModule: document.getElementById("home-aar-sat-module"),
  homeAarSatModuleCustom: document.getElementById("home-aar-sat-module-custom"),
  homeAarIste: document.getElementById("home-aar-iste"),
  homeAarIsteHint: document.getElementById("home-aar-iste-hint"),
  homeGoalTargetPill: document.getElementById("home-goal-target-pill"),
  homeAarGoal: document.getElementById("home-aar-goal"),
  homeAarChallenge: document.getElementById("home-aar-challenge"),
  btnHomeReviewErrors: document.getElementById("btn-home-review-errors"),
  homeErrorBadgeCount: document.getElementById("home-error-badge-count"),
  homeBadgesBanner: document.getElementById("home-badges-banner"),
  homeBadgesSummary: document.getElementById("home-badges-summary"),
  homeBadgesRankPill: document.getElementById("home-badges-rank-pill"),
  btnHomeBadgesView: document.getElementById("btn-home-badges-view"),
  btnHomeStartPractice: document.getElementById("btn-home-start-practice"),
  btnHomeViewGuide: document.getElementById("btn-home-view-guide"),

  // Practice Header
  btnHome: document.getElementById("btn-home"),
  selectModule: document.getElementById("select-active-module"),
  timerDisplay: document.getElementById("timer-display"),
  btnTimerToggleView: document.getElementById("btn-timer-toggle-view"),
  btnTimerPause: document.getElementById("btn-timer-pause"),
  btnOpenCalc: document.getElementById("btn-open-calc"),
  btnOpenDict: document.getElementById("btn-open-dict"),
  btnOpenRef: document.getElementById("btn-open-ref"),
  btnToggleScratchpad: document.getElementById("btn-toggle-scratchpad"),
  btnOpenErrorLog: document.getElementById("btn-open-error-log"),
  badgeErrorCount: document.getElementById("badge-error-count"),
  btnOpenBadges: document.getElementById("btn-open-badges"),
  badgeBadgesCount: document.getElementById("badge-badges-count"),
  btnOpenVocab: document.getElementById("btn-open-vocab"),
  btnOpenNotebookLM: document.getElementById("btn-open-notebooklm"),
  btnAskNotebookLM: document.getElementById("btn-ask-notebooklm"),
  btnHintNotebookLM: document.getElementById("btn-hint-notebooklm"),
  btnOpenStrategies: document.getElementById("btn-open-strategies"),
  btnExportExcel: document.getElementById("btn-aar-download-combined") || document.getElementById("btn-export-excel"),
  headerSessionCounter: document.getElementById("header-session-counter"),
  headerSessionCountVal: document.getElementById("header-session-count-val"),
  btnResetTest: document.getElementById("btn-reset-test"),
  btnOpenAar: document.getElementById("btn-open-aar"),
  btnHomeOpenAar: document.getElementById("btn-home-open-aar"),
  headerStudentBadge: document.getElementById("header-student-badge"),
  headerStudentName: document.getElementById("header-student-name"),
  btnEditStudent: document.getElementById("btn-edit-student"),

  // Zen Mode & Tablet Controls (Trụ cột 4 & 5)
  btnToggleZen: document.getElementById("btn-toggle-zen"),
  zenFloatingPill: document.getElementById("zen-floating-pill"),
  zenTimerDisplay: document.getElementById("zen-timer-display"),
  zenBtnCalc: document.getElementById("zen-btn-calc"),
  btnExitZen: document.getElementById("btn-exit-zen"),
  tabletPaneToggle: document.getElementById("tablet-pane-toggle"),
  btnTabPanePdf: document.getElementById("btn-tab-pane-pdf"),
  btnTabPaneContent: document.getElementById("btn-tab-pane-content"),
  btnTabletToQuestion: document.getElementById("btn-tablet-to-question"),

  // Split & PDF
  splitContainer: document.getElementById("split-container"),
  panePdf: document.getElementById("pane-pdf"),
  splitDivider: document.getElementById("split-divider"),
  pdfFrame: document.getElementById("pdf-frame"),
  pdfPageBadge: document.getElementById("pdf-page-badge"),
  pdfSyncPageNum: document.getElementById("pdf-sync-page-num"),
  btnPdfExternal: document.getElementById("btn-pdf-external"),

  // Question Top & Actions
  questionTopBar: document.getElementById("question-top-bar"),
  responseInstruction: document.getElementById("response-instruction"),
  qActionRow: document.getElementById("q-action-row"),
  qNumberLabel: document.getElementById("q-number-label"),
  qTopicBadge: document.getElementById("q-topic-badge"),
  qDomainBadge: document.getElementById("q-domain-badge"),
  chkMarkReview: document.getElementById("chk-mark-review"),
  markReviewLabel: document.querySelector(".mark-review-label"),
  btnToggleEliminator: document.getElementById("btn-toggle-eliminator"),
  btnQMermaid: document.getElementById("btn-q-mermaid"),

  // Excerpt
  excerptHeader: document.getElementById("excerpt-header"),
  excerptBody: document.getElementById("excerpt-body"),
  excerptToggleIcon: document.getElementById("excerpt-toggle-icon"),
  excerptPassage: document.getElementById("excerpt-passage"),
  excerptPrompt: document.getElementById("excerpt-prompt"),

  // Response Areas
  mcqResponseArea: document.getElementById("mcq-response-area"),
  questionStemBox: document.getElementById("question-stem-box"),
  questionStemText: document.getElementById("question-stem-text"),
  optionsContainer: document.getElementById("options-container"),
  gridinResponseArea: document.getElementById("gridin-response-area"),
  gridinInput: document.getElementById("gridin-input"),

  // Attempts & Feedback
  slotL1: document.getElementById("slot-l1"),
  slotL2: document.getElementById("slot-l2"),
  slotL3: document.getElementById("slot-l3"),
  effVal: document.getElementById("eff-val"),
  btnCheckAnswer: document.getElementById("btn-check-answer"),
  statusAlert: document.getElementById("status-alert"),
  alertIcon: document.getElementById("alert-icon"),
  alertText: document.getElementById("alert-text"),

  // Hints
  hintCard1: document.getElementById("hint-card-1"),
  hintHead1: document.getElementById("hint-head-1"),
  hintContent1: document.getElementById("hint-content-1"),
  hintText1: document.getElementById("hint-text-1"),

  hintCard2: document.getElementById("hint-card-2"),
  hintHead2: document.getElementById("hint-head-2"),
  hintContent2: document.getElementById("hint-content-2"),
  hintText2: document.getElementById("hint-text-2"),

  hintCard3: document.getElementById("hint-card-3"),
  hintHead3: document.getElementById("hint-head-3"),
  hintContent3: document.getElementById("hint-content-3"),
  hintText3: document.getElementById("hint-text-3"),

  hintCard4: document.getElementById("hint-card-4"),
  hintHead4: document.getElementById("hint-head-4"),
  hintContent4: document.getElementById("hint-content-4"),
  hintText4: document.getElementById("hint-text-4"),

  // Visual Thinking Diagram (Mermaid Pop-up Modal)
  modalMermaid: document.getElementById("modal-mermaid"),
  mermaidModalCard: document.getElementById("mermaid-modal-card"),
  mermaidModalTitle: document.getElementById("mermaid-modal-title"),
  mermaidModalSubtitle: document.getElementById("mermaid-modal-subtitle"),
  mermaidTriggerBanner: document.getElementById("mermaid-trigger-banner"),
  btnOpenMermaidModal: document.getElementById("btn-open-mermaid-modal"),
  btnCloseMermaid: document.getElementById("btn-close-mermaid"),
  btnMmFullscreen: document.getElementById("btn-mm-fullscreen"),
  mmFsIcon: document.getElementById("mm-fs-icon"),
  mmFsText: document.getElementById("mm-fs-text"),
  mermaidModalHeader: document.getElementById("mermaid-modal-header"),
  mermaidViewport: document.getElementById("mermaid-viewport"),
  mermaidCanvas: document.getElementById("mermaid-canvas"),
  mermaidViewer: document.getElementById("mermaid-viewer"),
  btnMmZoomIn: document.getElementById("btn-mm-zoom-in"),
  btnMmZoomOut: document.getElementById("btn-mm-zoom-out"),
  btnMmZoomReset: document.getElementById("btn-mm-zoom-reset"),
  mmZoomLevel: document.getElementById("mm-zoom-level"),

  // Footer Dock
  inputStudentName: document.getElementById("input-student-name"),
  btnOpenNavigator: document.getElementById("btn-open-navigator"),
  navCurrentLabel: document.getElementById("nav-current-label"),
  navTotalLabel: document.getElementById("nav-total-label"),
  btnNavBack: document.getElementById("btn-nav-back"),
  btnNavNext: document.getElementById("btn-nav-next"),

  // Navigator Modal
  navigatorOverlay: document.getElementById("navigator-modal-overlay"),
  btnCloseNavigator: document.getElementById("btn-close-navigator"),
  navModalModuleTitle: document.getElementById("nav-modal-module-title"),
  navTilesGrid: document.getElementById("nav-tiles-grid"),

  // Modals
  modalCalculator: document.getElementById("modal-calculator"),
  calcModalHeader: document.getElementById("calc-modal-header"),
  btnCloseCalculator: document.getElementById("btn-close-calculator"),
  modalDictionary: document.getElementById("modal-dictionary"),
  dictModalHeader: document.getElementById("dict-modal-header"),
  btnCloseDictionary: document.getElementById("btn-close-dictionary"),
  dictSearchInput: document.getElementById("dict-search-input"),
  dictBtnSearch: document.getElementById("dict-btn-search"),
  dictBtnClear: document.getElementById("dict-btn-clear"),
  dictBtnCambridgeDirect: document.getElementById("dict-btn-cambridge-direct"),
  dictChipsContainer: document.getElementById("dict-chips-container"),
  dictContentArea: document.getElementById("dict-content-area"),
  dictWelcomeState: document.getElementById("dict-welcome-state"),
  dictResultContainer: document.getElementById("dict-result-container"),
  dictLoadingState: document.getElementById("dict-loading-state"),
  dictErrorState: document.getElementById("dict-error-state"),
  dictCambridgeFallbackLink: document.getElementById("dict-cambridge-fallback-link"),
  zenBtnDict: document.getElementById("zen-btn-dict"),

  // Vocabulary Note-Taking inside Cambridge Dictionary Modal
  dictNoteBox: document.getElementById("dict-note-box"),
  dictInputNoteWord: document.getElementById("dict-input-note-word"),
  dictInputNotePos: document.getElementById("dict-input-note-pos"),
  dictInputNoteMeaning: document.getElementById("dict-input-note-meaning"),
  btnSaveVocabNote: document.getElementById("btn-save-vocab-note"),
  dictNoteToast: document.getElementById("dict-note-toast"),
  btnToggleSavedNotes: document.getElementById("btn-toggle-saved-notes"),
  dictSavedNotesDrawer: document.getElementById("dict-saved-notes-drawer"),
  dictSavedNotesList: document.getElementById("dict-saved-notes-list"),
  dictSavedCount: document.getElementById("dict-saved-count"),
  dictDrawerCount: document.getElementById("dict-drawer-count"),
  welcomeSavedCount: document.getElementById("welcome-saved-count"),
  btnWelcomeOpenNotes: document.getElementById("btn-welcome-open-notes"),
  btnExportVocabNotes: document.getElementById("btn-export-vocab-notes"),
  btnCloseSavedDrawer: document.getElementById("btn-close-saved-drawer"),
  modalReference: document.getElementById("modal-reference"),
  btnCloseReference: document.getElementById("btn-close-reference"),
  refFilterChips: document.getElementById("ref-filter-chips"),
  refSectionsWrap: document.getElementById("ref-sections-wrap"),
  modalAceSATVocab: document.getElementById("modal-acesat-vocab"),
  btnCloseAceSATVocab: document.getElementById("btn-close-acesat-vocab"),

  // Socratic Error & Vocabulary Notebook
  modalErrorLog: document.getElementById("modal-error-log"),
  btnCloseErrorLog: document.getElementById("btn-close-error-log"),
  btnAddNewError: document.getElementById("btn-add-new-error"),
  errorLogList: document.getElementById("error-log-list"),
  inputFilterErrSearch: document.getElementById("input-filter-err-search"),
  btnClearErrSearch: document.getElementById("btn-clear-err-search"),
  badgeNotebookCount: document.getElementById("badge-notebook-count"),
  notebookScopeBar: document.getElementById("notebook-scope-bar"),
  notebookScopeChips: document.getElementById("notebook-scope-chips"),
  countScopeAll: document.getElementById("count-scope-all"),
  countScopeCurrent: document.getElementById("count-scope-current"),
  notebookFilterChips: document.getElementById("notebook-filter-chips"),
  countChipAll: document.getElementById("count-chip-all"),
  countChipPending: document.getElementById("count-chip-pending"),
  countChipTracking: document.getElementById("count-chip-tracking"),
  countChipResolved: document.getElementById("count-chip-resolved"),
  notebookAddPanel: document.getElementById("notebook-add-panel"),
  addPanelQBadge: document.getElementById("add-panel-q-badge"),
  selectNewTrap: document.getElementById("select-new-trap"),
  selectNewStatus: document.getElementById("select-new-status"),
  inputNewDetail: document.getElementById("input-new-detail"),
  inputNewNotes: document.getElementById("input-new-notes"),
  inputNewVocab: document.getElementById("input-new-vocab"),
  btnSaveNewError: document.getElementById("btn-save-new-error"),
  btnCancelAddError: document.getElementById("btn-cancel-add-error"),

  // Badges Showcase & Celebration Modals
  modalBadgesShowcase: document.getElementById("modal-badges-showcase"),
  btnCloseBadgesModal: document.getElementById("btn-close-badges-modal"),
  badgeShowcaseTotalUnlocked: document.getElementById("badge-showcase-total-unlocked"),
  badgesRankAvatar: document.getElementById("badges-rank-avatar"),
  badgesRankTitle: document.getElementById("badges-rank-title"),
  badgesRankStats: document.getElementById("badges-rank-stats"),
  badgesTotalProgressBar: document.getElementById("badges-total-progress-bar"),
  badgesFilterChips: document.getElementById("badges-filter-chips"),
  badgesGridContainer: document.getElementById("badges-grid-container"),
  modalBadgeUnlocked: document.getElementById("modal-badge-unlocked"),
  unlockedBadgeIconWrap: document.getElementById("unlocked-badge-icon-wrap"),
  unlockedBadgeIcon: document.getElementById("unlocked-badge-icon"),
  unlockedTierPill: document.getElementById("unlocked-tier-pill"),
  unlockedBadgeTitle: document.getElementById("unlocked-badge-title"),
  unlockedBadgeTierTitle: document.getElementById("unlocked-badge-tier-title"),
  unlockedBadgeDesc: document.getElementById("unlocked-badge-desc"),
  unlockedBadgeQuote: document.getElementById("unlocked-badge-quote"),
  btnUnlockedOpenShowcase: document.getElementById("btn-unlocked-open-showcase"),
  btnUnlockedContinue: document.getElementById("btn-unlocked-continue"),

  modalStrategies: document.getElementById("modal-strategies"),
  btnCloseStrategies: document.getElementById("btn-close-strategies"),
  strategiesContent: document.getElementById("strategies-content"),

  // Scratchpad & Whiteboard
  scratchpadDrawer: document.getElementById("scratchpad-drawer"),
  scratchpadHeader: document.getElementById("scratchpad-header"),
  scratchpadBody: document.getElementById("scratchpad-body"),
  scratchpadCanvas: document.getElementById("scratchpad-canvas"),
  scratchpadTextLayer: document.getElementById("scratchpad-text-layer"),
  btnScratchToolPen: document.getElementById("btn-scratch-tool-pen"),
  btnScratchToolText: document.getElementById("btn-scratch-tool-text"),
  btnScratchAddTextbox: document.getElementById("btn-scratch-add-textbox"),
  btnScratchClear: document.getElementById("btn-scratch-clear"),
  btnScratchClose: document.getElementById("btn-scratch-close"),
  colorButtons: document.querySelectorAll(".color-btn"),

  // Guide / Onboarding Modal
  modalOnboarding: document.getElementById("modal-onboarding"),
  btnCloseOnboarding: document.getElementById("btn-close-onboarding"),
  btnGuideDismiss: document.getElementById("btn-guide-dismiss"),
  obPreviewName: document.getElementById("ob-preview-name"),
  obPreviewEmail: document.getElementById("ob-preview-email"),
  btnObStart: document.getElementById("btn-ob-start"),

  // Mandatory Reflection Modal
  modalMandatoryReflection: document.getElementById("modal-mandatory-reflection"),
  reflQLabel: document.getElementById("refl-q-label"),
  reflQTopic: document.getElementById("refl-q-topic"),
  reflQModule: document.getElementById("refl-q-module"),
  reflCorrectAns: document.getElementById("refl-correct-ans"),
  reflWrongPicks: document.getElementById("refl-wrong-picks"),
  reflHintBox: document.getElementById("refl-hint-box"),
  selectReflTrap: document.getElementById("select-refl-trap"),
  inputReflDetail: document.getElementById("input-refl-detail"),
  inputReflNotes: document.getElementById("input-refl-notes"),
  inputReflVocab: document.getElementById("input-refl-vocab"),
  btnSaveReflAndReview: document.getElementById("btn-save-refl-and-review"),
  btnSaveMandatoryReflection: document.getElementById("btn-save-mandatory-reflection"),

  // Success Modal
  modalSubmitSuccess: document.getElementById("modal-submit-success"),
  successModalTitle: document.getElementById("success-modal-title"),
  successStatusText: document.getElementById("success-status-text"),
  successRecipientText: document.getElementById("success-recipient-text"),
  btnRelaunchMail: document.getElementById("btn-relaunch-mail"),
  btnOpenGmailWeb: document.getElementById("btn-open-gmail-web"),
  btnOpenOutlookWeb: document.getElementById("btn-open-outlook-web"),
  btnCopyMailBody: document.getElementById("btn-copy-mail-body"),
  btnCloseSuccess: document.getElementById("btn-close-success"),

  // AAR Cycle Modal
  modalAarReport: document.getElementById("modal-aar-report"),
  btnCloseAar: document.getElementById("btn-close-aar"),
  tabBtnAarForm: document.getElementById("tab-btn-aar-form"),
  tabBtnAarHistory: document.getElementById("tab-btn-aar-history"),
  aarHistoryCount: document.getElementById("aar-history-count"),
  aarTabPanelForm: document.getElementById("aar-tab-panel-form"),
  aarTabPanelHistory: document.getElementById("aar-tab-panel-history"),
  aarInputStudentName: document.getElementById("aar-input-student-name"),
  aarInputStudentEmail: document.getElementById("aar-input-student-email"),
  aarSelectCampus: document.getElementById("aar-select-campus"),
  aarPerfHeadline: document.getElementById("aar-perf-headline"),
  aarPerfSub: document.getElementById("aar-perf-sub"),
  aarScopePills: document.getElementById("aar-scope-pills"),
  aarDateFilterBar: document.getElementById("aar-date-filter-bar"),
  aarDatePills: document.getElementById("aar-date-pills"),
  aarSelectDateFilter: document.getElementById("aar-select-date-filter"),
  aarStatWeighted: document.getElementById("aar-stat-weighted"),
  aarStatCorrect: document.getElementById("aar-stat-correct"),
  aarStatPct: document.getElementById("aar-stat-pct"),
  aarStatL1: document.getElementById("aar-stat-l1"),
  aarStatL2: document.getElementById("aar-stat-l2"),
  aarStatL3: document.getElementById("aar-stat-l3"),
  aarStatL23: document.getElementById("aar-stat-l23"),
  aarStatMissed: document.getElementById("aar-stat-missed"),
  aarInputSessionLabel: document.getElementById("aar-input-session-label"),
  aarInputDate: document.getElementById("aar-input-date"),
  aarSelectSatModule: document.getElementById("aar-select-sat-module"),
  aarInputSatModuleCustom: document.getElementById("aar-input-sat-module-custom"),
  aarSelectIste: document.getElementById("aar-select-iste"),
  aarIsteHint: document.getElementById("aar-iste-hint"),
  aarInputGoal: document.getElementById("aar-input-goal"),
  aarInputChallenge: document.getElementById("aar-input-challenge"),
  aarTargetScorePill: document.getElementById("aar-target-score-pill"),
  aarInputTools: document.getElementById("aar-input-tools"),
  aarSelectMastery: document.getElementById("aar-select-mastery"),
  aarInputEvidence: document.getElementById("aar-input-evidence"),
  btnAarPullErrors: document.getElementById("btn-aar-pull-errors"),
  aarInputGap: document.getElementById("aar-input-gap"),
  aarInputFeedforward: document.getElementById("aar-input-feedforward"),
  aarSelectEmotion: document.getElementById("aar-select-emotion"),
  aarSelectStatus: document.getElementById("aar-select-status"),
  aarPreviewCcEmail: document.getElementById("aar-preview-cc-email"),
  btnAarSubmitSend: document.getElementById("btn-aar-submit-send"),
  aarSubmitBtnText: document.getElementById("aar-submit-btn-text"),
  aarSubmitSpinner: document.getElementById("aar-submit-spinner"),
  btnAarDownloadCombined: document.getElementById("btn-aar-download-combined"),
  aarDownloadBtnText: document.getElementById("aar-download-btn-text"),
  aarDownloadSpinner: document.getElementById("aar-download-spinner"),
  btnAarDownloadOnly: document.getElementById("btn-aar-download-combined") || document.getElementById("btn-aar-download-only"),
  btnAarCancel: document.getElementById("btn-aar-cancel"),
  aarHistorySummary: document.getElementById("aar-history-summary"),
  btnAarExportAllHistory: document.getElementById("btn-aar-export-all-history"),
  aarHistoryList: document.getElementById("aar-history-list"),

  // Reset Confirmation Modal
  modalResetConfirm: document.getElementById("modal-reset-confirm"),
  chkResetAnswers: document.getElementById("chk-reset-answers"),
  chkResetSessionCounter: document.getElementById("chk-reset-session-counter"),
  chkResetTimer: document.getElementById("chk-reset-timer"),
  chkResetErrors: document.getElementById("chk-reset-errors"),
  btnConfirmDoReset: document.getElementById("btn-confirm-do-reset"),
  btnCancelReset: document.getElementById("btn-cancel-reset"),

  // Smart Feedback
  btnFloatingFeedback: document.getElementById("btn-floating-feedback"),
  btnQFeedback: document.getElementById("btn-q-feedback"),
  modalFeedback: document.getElementById("modal-feedback"),
  btnCloseFeedback: document.getElementById("btn-close-feedback"),
  tabBtnFbNew: document.getElementById("tab-btn-fb-new"),
  tabBtnFbHistory: document.getElementById("tab-btn-fb-history"),
  fbTabContentNew: document.getElementById("fb-tab-content-new"),
  fbTabContentHistory: document.getElementById("fb-tab-content-history"),
  fbHistoryCount: document.getElementById("fb-history-count"),
  fbDetectedContext: document.getElementById("fb-detected-context"),
  btnToggleCustomContext: document.getElementById("btn-toggle-custom-context"),
  groupCustomContext: document.getElementById("group-custom-context"),
  selectFbCustomModule: document.getElementById("select-fb-custom-module"),
  formSubmitFeedback: document.getElementById("form-submit-feedback"),
  selectFbCategory: document.getElementById("select-fb-category"),
  selectFbPriority: document.getElementById("select-fb-priority"),
  inputFbContent: document.getElementById("input-fb-content"),
  inputFbName: document.getElementById("input-fb-name"),
  inputFbEmail: document.getElementById("input-fb-email"),
  btnSubmitFeedback: document.getElementById("btn-submit-feedback"),
  fbSuccessBanner: document.getElementById("fb-success-banner"),
  fbSuccessMsg: document.getElementById("fb-success-msg"),
  btnSendAnotherFb: document.getElementById("btn-send-another-fb"),
  fbHistoryList: document.getElementById("fb-history-list"),

  // Google NotebookLM Integration
  modalNotebookLM: document.getElementById("modal-notebooklm"),
  btnCloseNotebookLM: document.getElementById("btn-close-notebooklm"),
  btnNotebookLMLaunch: document.getElementById("btn-notebooklm-launch"),
  btnNotebookLMRecopy: document.getElementById("btn-notebooklm-recopy"),
  btnNotebookLMToggleConfig: document.getElementById("btn-notebooklm-toggle-config"),
  notebookLMConfigPanel: document.getElementById("notebooklm-config-panel"),
  inputNotebookLMUrl: document.getElementById("input-notebooklm-url"),
  btnSaveNotebookLMUrl: document.getElementById("btn-save-notebooklm-url"),
  btnResetNotebookLMUrl: document.getElementById("btn-reset-notebooklm-url"),
  notebookLMPromptPreview: document.getElementById("notebooklm-prompt-preview"),
  btnDockRightCompanion: document.getElementById("btn-dock-right-companion"),

  // Telemetry & Google Sheets Live Sync
  modalTelemetryConfig: document.getElementById("modal-telemetry-config"),
  btnOpenTelemetry: document.getElementById("btn-open-telemetry"),
  btnHomeOpenTelemetry: document.getElementById("btn-home-open-telemetry"),
  btnCloseTelemetryModal: document.getElementById("btn-close-telemetry-modal"),
  inputTelemetryWebhookUrl: document.getElementById("input-telemetry-webhook-url"),
  btnSaveTelemetryUrl: document.getElementById("btn-save-telemetry-url"),
  btnTestTelemetryPing: document.getElementById("btn-test-telemetry-ping"),
  telemetryStatusDot: document.getElementById("telemetry-status-dot"),
  telemetryStatusText: document.getElementById("telemetry-status-text"),
  btnOpenTelemetrySheet: document.getElementById("btn-open-telemetry-sheet"),

  // Personal Data Consent Gate Modal (Luật BVDLCN 91/2025/QH15)
  modalConsentGate: document.getElementById("modal-consent-gate"),
  btnCloseConsentModal: document.getElementById("btn-close-consent-modal"),
  consentCurrentStatusBanner: document.getElementById("consent-current-status-banner"),
  consentCurrentStatusText: document.getElementById("consent-current-status-text"),
  consentCampusPreview: document.getElementById("consent-campus-preview"),
  consentPseudonymPreview: document.getElementById("consent-pseudonym-preview"),
  consentAge16Plus: document.getElementById("consent-age-16plus"),
  consentAgeUnder16: document.getElementById("consent-age-under16"),
  consentGuardianBox: document.getElementById("consent-guardian-box"),
  consentChkGuardian: document.getElementById("consent-chk-guardian"),
  consentChkLocal: document.getElementById("consent-chk-local"),
  consentChkTelemetry: document.getElementById("consent-chk-telemetry"),
  btnConsentLocalOnly: document.getElementById("btn-consent-local-only"),
  btnConsentAcceptTelemetry: document.getElementById("btn-consent-accept-telemetry"),
  btnConsentWithdraw: document.getElementById("btn-consent-withdraw"),
  btnConsentEraseLocal: document.getElementById("btn-consent-erase-local")
};
window.DOM = DOM;

function isLocalPythonApiHost() {
  try {
    const proto = window.location && window.location.protocol;
    const host = (window.location && window.location.hostname) || "";
    const port = (window.location && window.location.port) || "";
    if (proto === "file:" || host.endsWith("github.io")) return false;
    return port === "8085" || host.endsWith("trycloudflare.com");
  } catch (e) {
    return false;
  }
}

function normalizeCampusChoice(raw) {
  if (window.SATTracker && typeof window.SATTracker.normalizeCampus === "function") {
    return window.SATTracker.normalizeCampus(raw);
  }
  const s = String(raw || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
  if (s === "grandpark" || s === "gp") return "Grand Park";
  if (s === "starcity" || s === "sc") return "Star City";
  return "";
}

function getCurrentStudentPseudonym(campusOverride) {
  const c = normalizeCampusChoice(campusOverride !== undefined ? campusOverride : (App.studentState && App.studentState.campus));
  if (window.SATTracker && typeof window.SATTracker.getOrCreatePseudonym === "function") {
    return window.SATTracker.getOrCreatePseudonym(c);
  }
  return c === "Star City" ? "SC-STU-LOCAL" : (c === "Grand Park" ? "GP-STU-LOCAL" : "VS-STU-LOCAL");
}

function detectCampusFromUrl() {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    return normalizeCampusChoice(urlParams.get("campus") || "");
  } catch (e) {
    return "";
  }
}

// ================= LOCALSTORAGE MANAGER (MULTI-TEST & GLOBAL PROFILE) =================
function loadLocalState() {
  try {
    // 1. Load Global Student Profile (Shared across tests)
    let globalProfile = null;
    const rawProfile = localStorage.getItem(GLOBAL_PROFILE_KEY);
    if (rawProfile) {
      globalProfile = JSON.parse(rawProfile);
    } else {
      // Legacy fallback
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        const parsed = JSON.parse(legacyRaw);
        globalProfile = {
          student_name: parsed.student_name || "",
          student_email: parsed.student_email || "",
          campus: parsed.campus || "",
          student_target: parsed.student_target || "1400+",
          selected_test_id: "oct-2026"
        };
        localStorage.setItem(GLOBAL_PROFILE_KEY, JSON.stringify(globalProfile));
      }
    }

    if (globalProfile) {
      App.studentState.student_name = globalProfile.student_name || "";
      App.studentState.student_email = globalProfile.student_email || "";
      App.studentState.campus = normalizeCampusChoice(globalProfile.campus || "");
      App.studentState.student_target = ""; // Reset on reload to require explicit target selection
    }

    const urlCampus = detectCampusFromUrl();
    if (urlCampus) {
      App.studentState.campus = urlCampus;
    }
    App.studentState.student_pseudonym = getCurrentStudentPseudonym(App.studentState.campus);

    // 2. Load Scoped Test Progress
    const testKey = getStorageKeyForTest(App.activeTestId);
    let testRaw = localStorage.getItem(testKey);

    // Fallback for oct-2026 to legacy key
    if (!testRaw && (App.activeTestId === "oct-2026" || App.activeTestId === "oct2026")) {
      testRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    }

    if (testRaw) {
      const parsedTest = JSON.parse(testRaw);
      App.studentState.attempts = parsedTest.attempts || {};
      App.studentState.highlights = parsedTest.highlights || {};
      App.studentState.exam_selections = parsedTest.exam_selections || {};
      App.studentState.exam_submitted = parsedTest.exam_submitted || {};
      App.studentState.active_module = parsedTest.active_module || "RW_Module1";
      App.studentState.active_q_index = parsedTest.active_q_index || 0;
      App.activeModuleCode = App.studentState.active_module;

      // Purge any legacy default/seeded error logs
      if (parsedTest.error_logs) {
        App.studentState.error_logs = parsedTest.error_logs.filter(e => e && e.id && !e.id.startsWith("err_oct_"));
      } else {
        App.studentState.error_logs = [];
      }

      if (parsedTest.timer_seconds) {
        App.studentState.timer_seconds = parsedTest.timer_seconds;
      } else {
        App.studentState.timer_seconds = {
          "RW_Module1": 32 * 60,
          "RW_Module2": 32 * 60,
          "Math_Module1": 35 * 60,
          "Math_Module2": 35 * 60,
          "ALL": 134 * 60
        };
      }
    } else {
      App.studentState.attempts = {};
      App.studentState.highlights = {};
      App.studentState.exam_selections = {};
      App.studentState.exam_submitted = {};
      App.studentState.error_logs = [];
      App.studentState.timer_seconds = {
        "RW_Module1": 32 * 60,
        "RW_Module2": 32 * 60,
        "Math_Module1": 35 * 60,
        "Math_Module2": 35 * 60,
        "ALL": 134 * 60
      };
    }

    // Auto-migrate legacy separated EQB skill keys into unified eqb-info-ideas without overwriting newer data
    if (App.activeTestId === "eqb-info-ideas" || App.activeTestId === "eqbinfoideas") {
      const legacyMappings = [
        { key: "bluebook_eqb_central_ideas_student_state_v1", offset: 0 },
        { key: "bluebook_eqb_inferences_student_state_v1", offset: 102 }
      ];
      let migratedAny = false;
      legacyMappings.forEach(({ key, offset }) => {
        try {
          const rawLegacy = localStorage.getItem(key);
          if (!rawLegacy) return;
          const legacyData = JSON.parse(rawLegacy);
          if (legacyData && legacyData.attempts) {
            Object.entries(legacyData.attempts).forEach(([oldId, st]) => {
              const numId = parseInt(oldId, 10);
              const targetId = isNaN(numId) ? oldId : String(numId + offset);
              if (!App.studentState.attempts[targetId] && st && st.status && st.status !== "unanswered") {
                App.studentState.attempts[targetId] = st;
                migratedAny = true;
              }
            });
          }
          if (legacyData && Array.isArray(legacyData.error_logs)) {
            const existingLogIds = new Set((App.studentState.error_logs || []).map(l => l.id));
            legacyData.error_logs.forEach(log => {
              if (log && log.id && !existingLogIds.has(log.id)) {
                App.studentState.error_logs.push(log);
                migratedAny = true;
              }
            });
          }
        } catch (_) {}
      });
      if (migratedAny) {
        localStorage.setItem(testKey, JSON.stringify({
          active_module: App.activeModuleCode || "RW_CentralIdeas",
          active_q_index: App.currentIndex || 0,
          attempts: App.studentState.attempts,
          highlights: App.studentState.highlights,
          exam_selections: App.studentState.exam_selections,
          exam_submitted: App.studentState.exam_submitted,
          error_logs: App.studentState.error_logs,
          timer_seconds: App.studentState.timer_seconds
        }));
      }
    }
  } catch (e) {
    console.warn("Could not load from localStorage:", e);
    App.studentState.attempts = {};
    App.studentState.error_logs = [];
  }

  // Restore student profile UI
  if (App.studentState.student_name) {
    if (DOM.homeInputName) DOM.homeInputName.value = App.studentState.student_name;
    if (DOM.headerStudentName) DOM.headerStudentName.textContent = App.studentState.student_name;
  }
  if (App.studentState.student_email && DOM.homeInputEmail) {
    DOM.homeInputEmail.value = App.studentState.student_email;
  }

  // On fresh page open / reload: Reset Home form session fields so student fills them before starting practice
  if (!App.homeFormInitialized) {
    App.homeFormInitialized = true;
    if (DOM.homeAarSession) DOM.homeAarSession.value = "";
    if (DOM.homeAarSatModule) DOM.homeAarSatModule.selectedIndex = 0;
    if (DOM.homeAarSatModuleCustom) {
      DOM.homeAarSatModuleCustom.value = "";
      DOM.homeAarSatModuleCustom.classList.add("hidden");
    }
    if (DOM.homeAarIste) DOM.homeAarIste.selectedIndex = 0;
    if (DOM.homeAarIsteHint) DOM.homeAarIsteHint.textContent = "";
    if (DOM.homeAarGoal) DOM.homeAarGoal.value = "";
    if (DOM.homeAarChallenge) DOM.homeAarChallenge.value = "";
    if (DOM.targetChipsContainer) {
      DOM.targetChipsContainer.querySelectorAll(".target-chip").forEach(c => c.classList.remove("active"));
    }
    if (App.aarDraft) {
      App.aarDraft.session_date = "";
      App.aarDraft.session_date_cleared = true;
    }
  }

  loadGlobalAARState();
  loadGlobalSessionTracker();
  loadBadgesState();
  evaluateBadges(false);
  updateBadgesUI();
  updateErrorBadge();
}

function saveLocalState() {
  try {
    // Keep separated pseudonym synchronized with current campus
    App.studentState.student_pseudonym = getCurrentStudentPseudonym(App.studentState.campus);

    // 1. Save Global Student Profile (strictly local to personal device)
    const profile = {
      student_name: App.studentState.student_name || "",
      student_email: App.studentState.student_email || "",
      campus: App.studentState.campus || "",
      student_pseudonym: App.studentState.student_pseudonym || "",
      student_target: App.studentState.student_target || "1400+",
      selected_test_id: App.activeTestId
    };
    localStorage.setItem(GLOBAL_PROFILE_KEY, JSON.stringify(profile));
    localStorage.setItem("bluebook_selected_test_id", App.activeTestId);

    // 2. Save Test-Specific State
    const testState = {
      active_module: App.activeModuleCode || "RW_Module1",
      active_q_index: App.currentIndex || 0,
      attempts: App.studentState.attempts || {},
      highlights: App.studentState.highlights || {},
      exam_selections: App.studentState.exam_selections || {},
      exam_submitted: App.studentState.exam_submitted || {},
      error_logs: App.studentState.error_logs || [],
      timer_seconds: App.studentState.timer_seconds || {}
    };
    const testKey = getStorageKeyForTest(App.activeTestId);
    localStorage.setItem(testKey, JSON.stringify(testState));

    // Backward compatibility mirror for oct-2026
    if (App.activeTestId === "oct-2026" || App.activeTestId === "oct2026") {
      localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(App.studentState));
    }
  } catch (e) {
    console.warn("Could not save to localStorage:", e);
  }
}

// ================= VIEW CONTROLLER (GOOGLE UX LANDING & PRACTICE) =================
function showView(viewName) {
  if (viewName === "home") {
    document.title = "Digital SAT Practice Based on Learning Science";
    document.body.classList.remove("in-practice");
    document.body.classList.remove("zen-mode");
    if (DOM.zenFloatingPill) DOM.zenFloatingPill.classList.add("hidden");
    if (DOM.viewHome) {
      DOM.viewHome.classList.remove("hidden");
      DOM.viewHome.style.display = "flex";
    }
    if (DOM.viewPractice) {
      DOM.viewPractice.classList.add("hidden");
      DOM.viewPractice.style.display = "none";
    }
    pauseTimer();
    syncHomeProfile();
    updateModuleCardStats();
    if (DOM.viewHome) DOM.viewHome.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    document.body.classList.add("in-practice");
    const savedZen = localStorage.getItem("bluebook_zen_mode");
    if (savedZen === "active") {
      toggleZenMode(true);
    }
    if (DOM.viewHome) {
      DOM.viewHome.classList.add("hidden");
      DOM.viewHome.style.display = "none";
    }
    if (DOM.viewPractice) {
      DOM.viewPractice.classList.remove("hidden");
      DOM.viewPractice.style.display = "flex";
    }
    if (DOM.modalOnboarding) {
      DOM.modalOnboarding.classList.add("hidden");
      DOM.modalOnboarding.style.display = "none";
    }
    resumeTimer();
    const curTestTitle = App.activeTest ? getTestField(App.activeTest, "short_title") : "";
    document.title = curTestTitle ? `Digital SAT Practice Based on Learning Science • ${curTestTitle}` : "Digital SAT Practice Based on Learning Science";
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
window.showView = showView;

function syncHomeProfile() {
  const name = App.studentState.student_name || "";
  const email = App.studentState.student_email || "";
  const campus = normalizeCampusChoice(App.studentState.campus || "");
  App.studentState.campus = campus;
  const pseudonym = getCurrentStudentPseudonym(campus);
  App.studentState.student_pseudonym = pseudonym;
  const target = App.studentState.student_target || "";

  if (DOM.homeInputName) DOM.homeInputName.value = name;
  if (DOM.homeInputEmail) DOM.homeInputEmail.value = email;
  if (DOM.homePseudonymValue) DOM.homePseudonymValue.textContent = pseudonym;
  if (DOM.aarSelectCampus) DOM.aarSelectCampus.value = campus;

  if (DOM.campusChipsContainer) {
    DOM.campusChipsContainer.querySelectorAll(".campus-chip").forEach(chip => {
      const chipCampus = chip.getAttribute("data-campus");
      chip.classList.toggle("active", Boolean(campus && chipCampus === campus));
    });
  }

  if (DOM.homeStudentNameChip) {
    const isEn = (App.currentLang === "en");
    if (name) {
      DOM.homeStudentNameChip.textContent = name;
      if (DOM.homeUserChip) DOM.homeUserChip.title = isEn ? `Student: ${name} (${email || "No email"}) • ${campus || "No campus"}` : `Học sinh: ${name} (${email || "Chưa có email"}) • ${campus || "Chưa chọn cơ sở"}`;
    } else {
      DOM.homeStudentNameChip.textContent = isEn ? "Guest" : "Chưa đăng ký";
      if (DOM.homeUserChip) DOM.homeUserChip.title = isEn ? "Guest student participating" : "Học sinh đang tham gia";
    }
  }

  if (DOM.targetChipsContainer) {
    const chips = DOM.targetChipsContainer.querySelectorAll(".target-chip");
    chips.forEach(chip => {
      if (target && chip.getAttribute("data-val") === target) {
        chip.classList.add("active");
      } else {
        chip.classList.remove("active");
      }
    });
  }

  if (typeof syncConsentUI === "function") {
    syncConsentUI();
  }

  if (typeof syncAarAnticipationUI === "function") {
    syncAarAnticipationUI();
  }
  if (typeof updateHomeSetupReadiness === "function") {
    updateHomeSetupReadiness();
  }
}
window.syncHomeProfile = syncHomeProfile;

function updateModuleCardStats() {
  renderModuleCards();
}

function getResourceTierKey(test) {
  if (!test) return "tests";
  if (test.category === "suite_bank") return "suite";
  if (test.category === "books") return "books";
  if (!test.category && !(String(test.id || "").includes("2026") || String(test.id || "").includes("advanced"))) return "books";
  return "tests";
}

function renderModulesAnatomyBar(testMeta, isEn, isEqbAny, isBookMode, totalQs, modCount, totalMins) {
  const bar = document.getElementById("modules-anatomy-bar");
  if (!bar) return;

  let nodes = [];
  if (isEqbAny) {
    const domLbl = testMeta ? (isEn ? (testMeta.domain_en || testMeta.domain) : (testMeta.domain_vi || testMeta.domain)) : "SAT Domain";
    nodes = [
      isEn ? "🏛️ Question Bank (Suite)" : "🏛️ Ngân hàng Suite Bank",
      `🏷️ Domain: ${domLbl}`,
      isEn ? `🎯 ${modCount} Skill Subsections (1-to-1 PDF)` : `🎯 ${modCount} Kỹ năng Độc lập (1-1 PDF)`
    ];
  } else if (isBookMode) {
    const bookName = testMeta ? (isEn ? (testMeta.short_title_en || testMeta.short_title) : testMeta.short_title) : "Prep Book";
    nodes = [
      isEn ? "📚 Strategy Textbook" : "📚 Sách Giáo trình",
      `📖 ${bookName}`,
      isEn ? `✍️ ${modCount} Chapters (Examples + Drills)` : `✍️ ${modCount} Chương (Ví dụ + Drills)`
    ];
  } else {
    const examName = testMeta ? (isEn ? (testMeta.short_title_en || testMeta.short_title) : testMeta.short_title) : "SAT Test";
    nodes = [
      isEn ? "📝 Bluebook Timed Mock" : "📝 Đề Thi Thử Bluebook",
      `📄 ${examName}`,
      isEn ? `⏱️ ${modCount} Adaptive Modules` : `⏱️ ${modCount} Modules Tính Giờ`
    ];
  }

  const stepsHtml = nodes
    .map((lbl, idx) => `<span class="anatomy-node ${idx === nodes.length - 1 ? "is-leaf" : ""}">${escapeHtml(lbl)}</span>`)
    .join('<span class="anatomy-arrow">➔</span>');

  const qLbl = isEn ? `${totalQs} Qs` : `${totalQs} Câu`;
  const tLbl = totalMins ? (isEn ? `⏱️ ${totalMins} Mins` : `⏱️ ${totalMins} Phút`) : "";

  bar.innerHTML = `
    <div class="anatomy-steps">${stepsHtml}</div>
    <div class="anatomy-stats">
      <span class="anatomy-stat-pill">📊 ${qLbl}</span>
      ${tLbl ? `<span class="anatomy-stat-pill">${tLbl}</span>` : ""}
    </div>
  `;
  bar.classList.remove("hidden");
}

function getBookModuleGroups(modulesList, isEn) {
  const sections = Array.from(new Set(modulesList.map(m => String(m.section || "").trim()).filter(Boolean)));
  if (sections.length >= 2) {
    return modulesList.map(m => String(m.section || (isEn ? "Other" : "Khác")).trim());
  }
  const n = modulesList.length;
  const chunk = n > 18 ? 9 : 6;
  return modulesList.map((m, idx) => {
    const gStart = Math.floor(idx / chunk) * chunk + 1;
    const gEnd = Math.min(n, gStart + chunk - 1);
    return isEn ? `Ch ${gStart}–${gEnd}` : `Chương ${gStart}–${gEnd}`;
  });
}

function applyModuleVisibilityAndGroups() {
  if (!DOM.modulesGrid) return;
  const isEn = (App.currentLang === "en");
  const testId = App.activeTestId || "default";
  const activeGroup = (App.moduleGroupFilters && App.moduleGroupFilters[testId]) || "all";
  const showAll = Boolean(App.showAllBookChapters && App.showAllBookChapters[testId]);

  const cards = Array.from(DOM.modulesGrid.querySelectorAll(".module-card"));
  const matching = [];
  cards.forEach(c => {
    const grp = c.dataset.modGroup || "all";
    const inGroup = (activeGroup === "all" || grp === activeGroup);
    c.classList.toggle("is-hidden-group", !inGroup);
    c.classList.remove("is-collapsed-extra");
    if (inGroup) matching.push(c);
  });

  const btnVis = document.getElementById("btn-toggle-modules-visibility");
  const collapsibleLimit = 6;
  const canCollapse = matching.length > collapsibleLimit + 1;

  if (canCollapse && !showAll) {
    let shown = 0;
    let hiddenCount = 0;
    matching.forEach(c => {
      const hasProgress = c.dataset.hasProgress === "true";
      if (shown < collapsibleLimit || hasProgress) {
        shown++;
      } else {
        c.classList.add("is-collapsed-extra");
        hiddenCount++;
      }
    });
    if (btnVis) {
      btnVis.classList.remove("hidden");
      btnVis.textContent = isEn
        ? `▾ Show all ${matching.length} chapters (+${hiddenCount} hidden)`
        : `▾ Hiện đủ ${matching.length} chương (+${hiddenCount} đang ẩn)`;
    }
  } else if (canCollapse && showAll && btnVis) {
    btnVis.classList.remove("hidden");
    btnVis.textContent = isEn ? "▴ Show fewer chapters" : "▴ Thu gọn danh sách chương";
  } else if (btnVis) {
    btnVis.classList.add("hidden");
  }
}

function updateModulesControlsBar(modulesList, groupKeys, isEn) {
  const row = document.getElementById("modules-controls-row");
  const filterWrap = document.getElementById("modules-group-filter");
  const btnVis = document.getElementById("btn-toggle-modules-visibility");
  if (!row || !filterWrap) return;

  const uniqueGroups = Array.from(new Set(groupKeys));
  if (modulesList.length <= 4) {
    row.classList.add("hidden");
    filterWrap.innerHTML = "";
    return;
  }

  const testId = App.activeTestId || "default";
  if (!App.moduleGroupFilters) App.moduleGroupFilters = {};
  if (!App.showAllBookChapters) App.showAllBookChapters = {};
  const activeGroup = App.moduleGroupFilters[testId] || "all";

  filterWrap.innerHTML = "";
  const makePill = (val, label) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `mod-group-pill ${activeGroup === val ? "active" : ""}`;
    b.textContent = label;
    b.addEventListener("click", () => {
      App.moduleGroupFilters[testId] = val;
      filterWrap.querySelectorAll(".mod-group-pill").forEach(p => p.classList.toggle("active", p === b));
      applyModuleVisibilityAndGroups();
    });
    return b;
  };

  filterWrap.appendChild(makePill("all", isEn ? `All (${modulesList.length})` : `Tất cả (${modulesList.length})`));
  if (uniqueGroups.length >= 2) {
    uniqueGroups.forEach(g => {
      const cnt = groupKeys.filter(k => k === g).length;
      filterWrap.appendChild(makePill(g, `${g} (${cnt})`));
    });
  }

  if (btnVis) {
    btnVis.onclick = () => {
      App.showAllBookChapters[testId] = !App.showAllBookChapters[testId];
      applyModuleVisibilityAndGroups();
    };
  }

  row.classList.remove("hidden");
  applyModuleVisibilityAndGroups();
}

function renderModuleCards() {
  if (!DOM.modulesGrid || !App.db || !App.db.questions) return;

  const isErica = App.activeTestId === "erica-reading";
  const isEricaWriting = App.activeTestId === "erica-writing";
  const isPanda = App.activeTestId === "panda-math";
  const isPrinceton = App.activeTestId === "princeton-advanced" || App.activeTestId === "princetonadvanced";
  const isPrincetonBook = App.activeTestId === "princeton-book" || App.activeTestId === "princetonbook";
  const isPrincetonPrep2025 = App.activeTestId === "princeton-prep-2025" || App.activeTestId === "princeton2025";
  const isEqbInfoIdeas = App.activeTestId === "eqb-info-ideas" || App.activeTestId === "eqbinfoideas";
  const isEqbCraft = App.activeTestId === "eqb-craft-structure" || App.activeTestId === "eqbcraftstructure";
  const isEqbAny = isEqbInfoIdeas || isEqbCraft;
  const isChapterBased = isErica || isEricaWriting || isPanda || isPrinceton || isPrincetonBook || isPrincetonPrep2025 || isEqbAny || (App.db && App.db.modules && App.db.modules.length !== 4);
  const isEn = (App.currentLang === "en");

  if (isChapterBased) {
    if (isPrincetonPrep2025) {
      if (DOM.modulesSectionTag) DOM.modulesSectionTag.textContent = isEn
        ? "21 COMPREHENSIVE CHAPTERS - THE PRINCETON REVIEW (PREMIUM PREP 2025)"
        : "21 CHƯƠNG TOÀN DIỆN THE PRINCETON REVIEW (PREMIUM PREP 2025)";
      if (DOM.modulesSectionTitle) DOM.modulesSectionTitle.textContent = isEn
        ? "Practice 21 In-Depth Chapters: SAT Premium Prep 2025"
        : "Luyện Tập Toàn Diện 21 Chương Sách SAT Premium Prep 2025";
      if (DOM.modulesSectionDesc) DOM.modulesSectionDesc.textContent = isEn
        ? "Practice specific chapters across Orientation, Reading, Writing/Rules, and Math (277 total questions: lecture examples with Here's How to Crack It + practice drills) with 4-tier Socratic reflection and authentic 1,094-page PDF booklet."
        : "Em có thể chọn luyện tập từng chuyên đề riêng biệt từ Orientation, Reading, Rules/Writing đến Math (tổng 277 câu: ví dụ minh họa kèm bài giảng Here's How to Crack It + bài tập thực hành Drills) kèm gợi ý phản tư Socratic 4 tầng và link PDF gốc 1,094 trang.";
    } else if (isPrincetonBook) {
      if (DOM.modulesSectionTag) DOM.modulesSectionTag.textContent = isEn
        ? "17 IN-DEPTH CHAPTERS - THE PRINCETON REVIEW (SAT ADVANCED)"
        : "17 CHƯƠNG CHUYÊN SÂU THE PRINCETON REVIEW (SAT ADVANCED)";
      if (DOM.modulesSectionTitle) DOM.modulesSectionTitle.textContent = isEn
        ? "Practice 17 Comprehensive Chapters: SAT Advanced Book"
        : "Luyện Tập Toàn Diện 17 Chương Sách SAT Advanced";
      if (DOM.modulesSectionDesc) DOM.modulesSectionDesc.textContent = isEn
        ? "Practice specific chapters across Orientation, Reading, Writing, and Math (233 total questions: lecture examples + drills) with 4-tier Socratic reflection and authentic 599-page PDF booklet."
        : "Em có thể chọn luyện tập từng chuyên đề riêng biệt từ Orientation, Reading, Writing đến Math (tổng 233 câu: ví dụ minh họa kèm bài giảng Here's How to Ace It + bài tập thực hành Drills) kèm gợi ý phản tư Socratic 4 tầng và link PDF gốc 599 trang.";
    } else if (isPrinceton) {
      if (DOM.modulesSectionTag) DOM.modulesSectionTag.textContent = isEn
        ? "1500+ ADVANCED TIMED EXAMS (THE PRINCETON REVIEW)"
        : "BỘ ĐỀ PHÂN HÓA ĐIỂM SỐ 1500+ (THE PRINCETON REVIEW)";
      if (DOM.modulesSectionTitle) DOM.modulesSectionTitle.textContent = isEn
        ? "2 Advanced Modules (Digital SAT Advanced)"
        : "2 Modules Nâng Cao (Digital SAT Advanced)";
      if (DOM.modulesSectionDesc) DOM.modulesSectionDesc.textContent = isEn
        ? "Practice Harder Reading & Writing (27 Qs • 32 mins) or Harder Math (22 Qs • 35 mins) with detailed explanations, trap analysis, and 4-tier Socratic feedback."
        : "Em có thể chọn luyện tập Reading & Writing (27 câu • 32 phút) hoặc Math (22 câu • 35 phút) kèm giải thích chi tiết, bẫy SAT và gợi ý phản tư Socratic 4 tầng.";
    } else if (isErica) {
      if (DOM.modulesSectionTag) DOM.modulesSectionTag.textContent = isEn
        ? "9 STRATEGIC CHAPTERS - ERICA MELTZER"
        : "9 CHƯƠNG CHIẾN THUẬT ERICA MELTZER";
      if (DOM.modulesSectionTitle) DOM.modulesSectionTitle.textContent = isEn
        ? "Chapter-by-Chapter Practice: The Critical Reader"
        : "Luyện Tập Từng Chương Sách The Critical Reader";
      if (DOM.modulesSectionDesc) DOM.modulesSectionDesc.textContent = isEn
        ? "Practice each chapter following Erica Meltzer's reading methodology or complete all 101 questions (27 lecture examples + 74 practice questions)."
        : "Em có thể chọn luyện tập từng chuyên đề riêng biệt theo phương pháp của Erica Meltzer hoặc làm toàn bộ 101 câu (27 ví dụ minh họa kèm bài giảng + 74 bài tập thực hành).";
    } else if (isEricaWriting) {
      if (DOM.modulesSectionTag) DOM.modulesSectionTag.textContent = isEn
        ? "17 GRAMMAR TOPICS - ERICA MELTZER (6TH ED.)"
        : "17 CHUYÊN ĐỀ GRAMMAR ERICA MELTZER (6TH ED.)";
      if (DOM.modulesSectionTitle) DOM.modulesSectionTitle.textContent = isEn
        ? "Comprehensive Practice: SAT Grammar & Writing"
        : "Luyện Tập Toàn Diện SAT Grammar & Writing";
      if (DOM.modulesSectionDesc) DOM.modulesSectionDesc.textContent = isEn
        ? "Practice Chapters 1–12, Parts of Speech, Cumulative Reviews, or 5 Practice Sets (334 total questions: 62 examples + 272 practice items)."
        : "Em có thể chọn từng chuyên đề từ Chương 1–12, Parts of Speech, Cumulative Reviews hay 5 Practice Sets (tổng 334 câu: 62 ví dụ minh họa + 272 câu thực hành) kèm Answer Key chuẩn sách gốc.";
    } else if (isEqbCraft) {
      if (DOM.modulesSectionTag) DOM.modulesSectionTag.textContent = isEn
        ? "DOMAIN SUBSECTIONS (SKILLS) • SAT SUITE QUESTION BANK"
        : "CÁC CHUYÊN ĐỀ KỸ NĂNG (SKILLS) • SAT SUITE QUESTION BANK";
      if (DOM.modulesSectionTitle) DOM.modulesSectionTitle.textContent = isEn
        ? "Domain: Craft & Structure — Select a Skill Subsection"
        : "Domain: Craft & Structure — Chọn Kỹ Năng (Skill) Để Luyện Tập";
      if (DOM.modulesSectionDesc) DOM.modulesSectionDesc.textContent = isEn
        ? "Each College Board Skill is a direct subsection paired 1-to-1 with its complete official PDF booklet: Cross-Text Connections (63 Qs • Pages 1 - 63), Words in Context (128 Qs • Pages 1 - 128) & Text Structure and Purpose (104 Qs • Pages 1 - 104)."
        : "Mỗi Kỹ năng (Skill) đồng bộ 1-1 với trọn bộ tài liệu PDF gốc của College Board: Cross-Text Connections (63 câu • Trang 1 - 63), Words in Context (128 câu • Trang 1 - 128) & Text Structure and Purpose (104 câu • Trang 1 - 104).";
    } else if (isEqbInfoIdeas) {
      if (DOM.modulesSectionTag) DOM.modulesSectionTag.textContent = isEn
        ? "DOMAIN SUBSECTIONS (SKILLS) • SAT SUITE QUESTION BANK"
        : "CÁC CHUYÊN ĐỀ KỸ NĂNG (SKILLS) • SAT SUITE QUESTION BANK";
      if (DOM.modulesSectionTitle) DOM.modulesSectionTitle.textContent = isEn
        ? "Domain: Information & Ideas — Select a Skill Subsection"
        : "Domain: Information & Ideas — Chọn Kỹ Năng (Skill) Để Luyện Tập";
      if (DOM.modulesSectionDesc) DOM.modulesSectionDesc.textContent = isEn
        ? "Each College Board Skill is a direct subsection paired 1-to-1 with its complete official PDF booklet: Central Ideas & Details (102 Qs • Pages 1 - 102), Inferences (132 Qs • Pages 1 - 132) & Command of Evidence (223 Qs • Pages 1 - 236)."
        : "Mỗi Kỹ năng (Skill) là một chuyên đề độc lập đồng bộ 1-1 với trọn bộ tài liệu PDF gốc của College Board (không chia Module 1, 2, 3): Central Ideas & Details (102 câu • Trang 1 - 102), Inferences (132 câu • Trang 1 - 132) & Command of Evidence (223 câu • Trang 1 - 236).";
    } else {
      if (DOM.modulesSectionTag) DOM.modulesSectionTag.textContent = isEn
        ? "27 IN-DEPTH CHAPTERS - THE COLLEGE PANDA"
        : "27 CHƯƠNG CHUYÊN SÂU THE COLLEGE PANDA";
      if (DOM.modulesSectionTitle) DOM.modulesSectionTitle.textContent = isEn
        ? "Chapter-by-Chapter Practice: SAT Math (Nielson Phu)"
        : "Luyện Tập Từng Chuyên Đề SAT Math (Nielson Phu)";
      if (DOM.modulesSectionDesc) DOM.modulesSectionDesc.textContent = isEn
        ? "Practice each math topic with Nielson Phu's proven techniques or master all 330 SAT Math questions with Desmos, formula reference, and error logging."
        : "Em có thể chọn luyện tập từng chuyên đề riêng biệt theo phương pháp của Nielson Phu hoặc làm toàn bộ 330 câu hỏi SAT Math kèm máy tính Desmos, công thức chuẩn và Sổ thử & được.";
    }
    DOM.modulesGrid.classList.add("grid-chapters");

    DOM.modulesGrid.innerHTML = "";
    const modsList = App.db.modules || [];
    const groupKeys = getBookModuleGroups(modsList, isEn);

    modsList.forEach((m, modIdx) => {
      const modQuestions = App.db.questions.filter(q => q.module_code === m.code);
      const total = modQuestions.length;
      const exCount = modQuestions.filter(q => q.category === "example").length;
      const prCount = modQuestions.filter(q => q.category === "practice").length;
      let answeredCount = 0;
      let correctCount = 0;

      modQuestions.forEach(q => {
        const att = App.studentState.attempts[q.id];
        if (att && att.status && att.status !== "unanswered") {
          answeredCount++;
          if (att.status === "correct" || (typeof att.status === "string" && att.status.startsWith("mastered"))) correctCount++;
        }
      });

      const card = document.createElement("div");
      card.className = "module-card";
      card.dataset.module = m.code;
      card.dataset.modGroup = groupKeys[modIdx] || "all";
      card.dataset.hasProgress = answeredCount > 0 ? "true" : "false";

      const titleClean = (m.short_title || m.title || "").replace(/^(Chương|Chapter)\s+\d+:\s*/i, "");
      const headingText = isEn
        ? (m.card_heading_en || (m.chapter_num ? `Chapter ${m.chapter_num}: ${titleClean}` : titleClean))
        : (m.card_heading || (m.chapter_num ? `Chương ${m.chapter_num}: ${titleClean}` : titleClean));
      const btnText = isEn
        ? (m.btn_label_en || (m.chapter_num ? `Practice Chapter ${m.chapter_num} ➔` : `Practice ${titleClean} ➔`))
        : (m.btn_label || (m.chapter_num ? `Luyện Tập Chương ${m.chapter_num} ➔` : `Luyện Tập ${titleClean} ➔`));

      let pageLabel = isEricaWriting && m.book_start_page ? m.book_start_page : (m.pdf_start_page || 1);
      if (isPrinceton) {
        if (m.code === "RW_Harder") pageLabel = "2 – 12";
        else if (m.code === "Math_Harder") pageLabel = "16 – 22";
      } else if ((isPrincetonBook || isPrincetonPrep2025 || isEqbAny) && m.pdf_start_page && m.pdf_end_page) {
        pageLabel = `${m.pdf_start_page} - ${m.pdf_end_page}`;
      }

      const stratSnippet = m.strategy ? m.strategy.replace(/^[•\s]+/, "").slice(0, 95) + "..." : (isPanda ? (isEn ? "Core SAT math formulas and problem-solving techniques" : "Công thức và chiến thuật toán SAT then chốt") : (isEricaWriting ? (isEn ? "Key SAT grammar rules and punctuation guidelines" : "Quy tắc ngữ pháp và dấu câu SAT trọng tâm") : (isPrincetonPrep2025 ? (isEn ? "Princeton Review SAT Premium Prep 2025 strategies and lecture walkthroughs" : "Chiến thuật xử lý câu hỏi SAT Premium Prep 2025 & bài giảng Princeton Review") : (isPrincetonBook ? (isEn ? "Princeton Review SAT Advanced strategies and lecture walkthroughs" : "Chiến thuật xử lý câu hỏi SAT Advanced & bài giảng Princeton Review") : (isPrinceton ? (isEn ? "Advanced 1500+ question strategies and trap evasion" : "Chiến thuật xử lý câu hỏi SAT nâng cao 1500+") : (isEn ? "Core reading comprehension strategies" : "Chiến thuật đọc hiểu cốt lõi"))))));
      
      const countDetail = isEn
        ? (exCount > 0 ? `${total} Questions (${exCount} examples + ${prCount} practice)` : `${total} Questions`)
        : (exCount > 0 ? `${total} Câu (${exCount} ví dụ + ${prCount} thực hành)` : `${total} Câu`);

      const pillClass = (m.section === "Math" || isPanda) ? "mod-math" : "mod-rw";
      const domainLabel = isEqbAny
        ? (isEn ? `Skill Subsection • ${m.domain}` : `Kỹ năng (Skill) • ${m.domain}`)
        : (m.domain || (isPanda ? "Math" : (isEricaWriting ? "Writing & Grammar" : "Reading")));
      const subTitleText = isEn ? (m.sub_title_en || m.sub_title) : m.sub_title;

      const timeText = isEn ? `⏱️ ${m.time_minutes || 15} Mins` : `⏱️ ${m.time_minutes || 15} Phút`;
      const pageText = isEn ? `📖 Page ${pageLabel}` : `📖 Trang ${pageLabel}`;
      const progressText = answeredCount > 0
        ? (isEn ? `<strong>${answeredCount}/${total}</strong> completed (${correctCount} correct)` : `<strong>${answeredCount}/${total}</strong> đã làm (${correctCount} đúng)`)
        : countDetail;

      const firstModQ = modQuestions[0];
      const skillDriveId = m.pdf_drive_id || (firstModQ && firstModQ.pdf_drive_id) || (App.activeTest && App.activeTest.pdfDriveId);
      const skillPdfUrl = (firstModQ && firstModQ.pdf_view_url) || (skillDriveId ? `https://drive.google.com/file/d/${skillDriveId}/view` : null);
      const directPdfHtml = (isEqbAny && skillPdfUrl)
        ? `<a href="${escapeHtml(skillPdfUrl)}" target="_blank" rel="noopener noreferrer" class="btn-skill-direct-pdf" onclick="event.stopPropagation();">📄 ${isEn ? "Open Official Skill PDF ↗" : "Mở PDF Gốc Kỹ Năng ↗"}</a>`
        : "";

      card.innerHTML = `
        <div class="mod-card-header">
          <span class="mod-pill ${pillClass}">${domainLabel}</span>
          <span class="mod-time">${timeText}</span>
        </div>
        <h3>${headingText}</h3>
        <p>${subTitleText ? `<strong>${subTitleText}</strong>: ` : ""}${stratSnippet}</p>
        ${directPdfHtml}
        <div class="mod-meta">
          <span>${pageText}</span>
          <span class="mod-stat ${answeredCount > 0 ? "in-progress" : ""}">
            ${progressText}
          </span>
        </div>
        <button type="button" class="btn-module-jump" data-module="${m.code}">${btnText}</button>
      `;

      card.addEventListener("click", () => {
        startPracticeFromHome(m.code);
      });

      DOM.modulesGrid.appendChild(card);
    });

    const totalQsCount = (App.db.questions || []).length;
    const totalMins = modsList.reduce((acc, m) => acc + (parseInt(m.time_minutes, 10) || 15), 0);
    renderModulesAnatomyBar(App.activeTest || getActiveTestMeta(), isEn, isEqbAny, !isEqbAny && !isPrinceton, totalQsCount, modsList.length, totalMins);
    updateModulesControlsBar(modsList, groupKeys, isEn);
  } else {
    // Standard 4 SAT Modules
    const isEn = (App.currentLang === "en");
    if (DOM.modulesSectionTag) DOM.modulesSectionTag.textContent = isEn ? "EXAM STRUCTURE (4 MODULES)" : "CẤU TRÚC ĐỀ THI (4 MODULES)";
    if (DOM.modulesSectionTitle) DOM.modulesSectionTitle.textContent = isEn ? "Select a Module to Start Practicing" : "Chọn Module Để Bắt Đầu Luyện Tập";
    if (DOM.modulesSectionDesc) DOM.modulesSectionDesc.textContent = isEn ? "You can practice each module independently or complete all 98 questions consecutively." : "Em có thể chọn luyện tập từng phần riêng biệt hoặc làm liên tục toàn bộ 98 câu.";
    DOM.modulesGrid.classList.remove("grid-chapters");

    renderModulesAnatomyBar(App.activeTest || getActiveTestMeta(), isEn, false, false, (App.db.questions || []).length || 98, 4, 134);
    const modCtrlRow = document.getElementById("modules-controls-row");
    if (modCtrlRow) modCtrlRow.classList.add("hidden");

    const satDefs = [
      { 
        code: "RW_Module1", 
        title: isEn ? "Reading & Writing: Module 1" : "Module 1: Đọc & Viết Chuẩn", 
        pill: "Reading & Writing", 
        pillClass: "mod-rw", 
        time: isEn ? "⏱️ 32 Mins" : "⏱️ 32 Phút", 
        desc: isEn ? "27 questions testing Words in Context, Text Structure, Inferences, and Standard English Conventions." : "27 câu hỏi trắc nghiệm kiểm tra từ vựng ngữ cảnh, cấu trúc văn bản, suy luận và ngữ pháp chuẩn.", 
        defaultPage: isEn ? "📖 Page 3 – 14" : "📖 Trang 3 – 14", 
        total: 27 
      },
      { 
        code: "RW_Module2", 
        title: isEn ? "Reading & Writing: Module 2 (Harder)" : "Module 2: Đọc & Viết Phân Hóa", 
        pill: "Reading & Writing", 
        pillClass: "mod-rw", 
        time: isEn ? "⏱️ 32 Mins" : "⏱️ 32 Phút", 
        desc: isEn ? "27 advanced questions with complex scientific passages, quantitative evidence, and cross-text synthesis." : "27 câu hỏi nâng cao với các đoạn văn khoa học phức tạp, biểu đồ dữ liệu và cặp văn bản đối chiếu.", 
        defaultPage: isEn ? "📖 Page 16 – 25" : "📖 Trang 16 – 25", 
        total: 27 
      },
      { 
        code: "Math_Module1", 
        title: isEn ? "Math: Module 1" : "Module 1: Toán Chuẩn", 
        pill: "Math", 
        pillClass: "mod-math", 
        time: isEn ? "⏱️ 35 Mins" : "⏱️ 35 Phút", 
        desc: isEn ? "22 questions covering Linear Equations, Quadratics, Geometry, and Statistics with Desmos." : "22 câu hỏi đại số tuyến tính, phương trình bậc hai, hình học và thống kê kèm máy tính Desmos.", 
        defaultPage: isEn ? "📖 Page 29 – 35" : "📖 Trang 29 – 35", 
        total: 22 
      },
      { 
        code: "Math_Module2", 
        title: isEn ? "Math: Module 2 (Advanced)" : "Module 2: Toán Nâng Cao", 
        pill: "Math", 
        pillClass: "mod-math", 
        time: isEn ? "⏱️ 35 Mins" : "⏱️ 35 Phút", 
        desc: isEn ? "22 high-yield questions featuring non-linear modeling, coordinate geometry, and Grid-in SPR items." : "22 câu hỏi phân hóa đỉnh cao với hàm phi tuyến tính, hình học không gian và các câu điền số Grid-in.", 
        defaultPage: isEn ? "📖 Page 38 – 44" : "📖 Trang 38 – 44", 
        total: 22 
      }
    ];

    DOM.modulesGrid.innerHTML = "";
    satDefs.forEach(def => {
      const modQuestions = App.db.questions.filter(q => q.module_code === def.code);
      const total = modQuestions.length || def.total;
      let answeredCount = 0;
      let correctCount = 0;

      modQuestions.forEach(q => {
        const att = App.studentState.attempts[q.id];
        if (att && att.status && att.status !== "unanswered") {
          answeredCount++;
          if (att.status === "correct" || (typeof att.status === "string" && att.status.startsWith("mastered"))) correctCount++;
        }
      });

      let pageText = def.defaultPage;
      if (App.db.modules) {
        const mObj = App.db.modules.find(m => m.code === def.code);
        if (mObj) {
          const mIdx = App.db.modules.indexOf(mObj);
          const nextM = App.db.modules[mIdx + 1];
          const endP = nextM ? (nextM.pdf_start_page - 1) : (mObj.pdf_start_page + (def.code.startsWith("RW") ? 12 : 6));
          pageText = isEn ? `📖 Page ${mObj.pdf_start_page} – ${endP}` : `📖 Trang ${mObj.pdf_start_page} – ${endP}`;
        }
      }

      const card = document.createElement("div");
      card.className = "module-card";
      card.dataset.module = def.code;
      const btnJumpText = isEn ? `Enter ${def.title.split(":")[0]} ➔` : `Vào Thi ${def.title.split(":")[0]} ➔`;
      const statLabel = answeredCount > 0
        ? (isEn ? `<strong>${answeredCount}/${total}</strong> completed (${correctCount} correct)` : `<strong>${answeredCount}/${total}</strong> đã làm (${correctCount} đúng)`)
        : (isEn ? `${total} Questions` : `${total} Câu`);

      card.innerHTML = `
        <div class="mod-card-header">
          <span class="mod-pill ${def.pillClass}">${def.pill}</span>
          <span class="mod-time">${def.time}</span>
        </div>
        <h3>${def.title}</h3>
        <p>${def.desc}</p>
        <div class="mod-meta">
          <span>${pageText}</span>
          <span class="mod-stat ${answeredCount > 0 ? "in-progress" : ""}">
            ${statLabel}
          </span>
        </div>
        <button type="button" class="btn-module-jump" data-module="${def.code}">${btnJumpText}</button>
      `;

      card.addEventListener("click", () => {
        startPracticeFromHome(def.code);
      });

      DOM.modulesGrid.appendChild(card);
    });
  }
}
window.renderModuleCards = renderModuleCards;

function flagHomeFieldError(el, message) {
  if (el) {
    if (typeof el.focus === "function") el.focus();
    const wrap = el.parentElement;
    if (wrap) {
      wrap.classList.add("input-error");
      setTimeout(() => wrap.classList.remove("input-error"), 2200);
    }
    if (typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
  if (typeof showHomeInlineFeedback === "function") {
    showHomeInlineFeedback(message, "error", 5200);
  } else {
    alert(message);
  }
}

function startPracticeFromHome(targetModule) {
  let name = (DOM.homeInputName ? DOM.homeInputName.value.trim() : "") || App.studentState.student_name;
  let email = (DOM.homeInputEmail ? DOM.homeInputEmail.value.trim() : "") || App.studentState.student_email;
  let campus = normalizeCampusChoice(App.studentState.campus || "");
  const isEn = (App.currentLang === "en");

  if (!targetModule && window.__EQB_INITIAL_SUBSECTION) {
    targetModule = window.__EQB_INITIAL_SUBSECTION;
  }

  if (App.db && App.db.questions) {
    const qInMod = targetModule === "ALL" ? App.db.questions : App.db.questions.filter(q => q.module_code === targetModule);
    if (qInMod.length === 0) {
      targetModule = (App.db.modules && App.db.modules.length > 0) ? App.db.modules[0].code : "RW_Module1";
    }
  }

  const missing = getMissingHomeSetupItems();
  if (missing.length > 0) {
    flagHomeFieldError(missing[0].el, missing[0].message);
    return;
  }

  const activeChip = DOM.targetChipsContainer ? DOM.targetChipsContainer.querySelector(".target-chip.active") : null;
  const homeSessionIso = normalizeToIsoDate(DOM.homeAarSession ? DOM.homeAarSession.value.trim() : "");
  const draftMod = DOM.homeAarSatModule ? DOM.homeAarSatModule.value : "";
  const draftModCustom = DOM.homeAarSatModuleCustom ? DOM.homeAarSatModuleCustom.value.trim() : "";
  const draftIste = DOM.homeAarIste ? DOM.homeAarIste.value : "";
  const draftGoal = DOM.homeAarGoal ? DOM.homeAarGoal.value.trim() : "";
  const draftChallenge = DOM.homeAarChallenge ? DOM.homeAarChallenge.value.trim() : "";

  const chosenTarget = (activeChip && activeChip.getAttribute("data-val")) || App.studentState.student_target || "1400+";
  const pseudonym = getCurrentStudentPseudonym(campus);
  App.studentState.student_name = name;
  App.studentState.student_email = email;
  App.studentState.campus = campus;
  App.studentState.student_pseudonym = pseudonym;
  App.studentState.student_target = chosenTarget;

  saveLocalState();

  if (DOM.headerStudentName) DOM.headerStudentName.textContent = name;
  if (DOM.inputStudentName) DOM.inputStudentName.value = name;

  // Format date and session label
  const dateVal = homeSessionIso || getTodayIsoLocal();
  const dateDisplay = isEn ? dateVal : formatDateViFromIso(dateVal);
  const sessionLabel = isEn ? `Session ${dateVal}` : (dateDisplay ? `Buổi ${dateDisplay}` : `Buổi ${dateVal}`);

  // Automatically commit and save all student info and pre-session anticipation fields into AAR Draft
  App.aarDraft = Object.assign(createEmptyAarDraft(), App.aarDraft || {}, {
    student_name: name,
    student_email: email,
    campus: campus,
    student_pseudonym: pseudonym,
    student_target: chosenTarget,
    session_date: dateVal,
    session_date_user_set: true,
    session_date_cleared: false,
    session_label: sessionLabel,
    session_label_user_set: true,
    sat_module: draftMod,
    sat_module_custom: draftModCustom,
    sat_module_user_set: true,
    iste_standard: draftIste,
    iste_user_set: true,
    goal: draftGoal,
    challenge: draftChallenge,
    saved_from_home_at: new Date().toISOString()
  });
  saveGlobalAARDraft();

  // Pre-fill and populate all corresponding elements in AAR Report
  if (DOM.aarInputStudentName) DOM.aarInputStudentName.value = name;
  if (DOM.aarInputStudentEmail) DOM.aarInputStudentEmail.value = email;
  if (DOM.aarSelectCampus) DOM.aarSelectCampus.value = campus;
  if (DOM.aarPreviewCcEmail) DOM.aarPreviewCcEmail.textContent = email;
  if (DOM.aarInputDate) DOM.aarInputDate.value = dateVal;
  if (DOM.aarInputSessionLabel) DOM.aarInputSessionLabel.value = sessionLabel;
  if (DOM.aarSelectSatModule) DOM.aarSelectSatModule.value = draftMod;
  if (DOM.aarInputSatModuleCustom) {
    DOM.aarInputSatModuleCustom.value = draftModCustom;
    toggleCustomModuleField(DOM.aarSelectSatModule, DOM.aarInputSatModuleCustom, false);
  }
  if (DOM.aarSelectIste) DOM.aarSelectIste.value = draftIste;
  updateIsteHintFor(DOM.aarSelectIste, DOM.aarIsteHint);
  if (DOM.aarInputGoal) DOM.aarInputGoal.value = draftGoal;
  if (DOM.aarInputChallenge) DOM.aarInputChallenge.value = draftChallenge;
  syncAarTargetPills();
  updateHomeAarSyncBadge();

  // Law 91/2025/QH15 Fail-Closed Consent Gate: require explicit decision before entering practice
  const consent = window.SATTracker && typeof window.SATTracker.getConsentState === "function"
    ? window.SATTracker.getConsentState()
    : null;
  if (!consent || consent.decided !== true || consent.local_acknowledged !== true) {
    App.pendingPracticeLaunch = {
      targetModule: targetModule || App.activeModuleCode,
      campus: campus,
      student_pseudonym: pseudonym,
      chosenTarget: chosenTarget,
      draftMod: draftMod,
      dateVal: dateVal,
      draftGoal: draftGoal,
      draftChallenge: draftChallenge
    };
    openConsentModal();
    return;
  }

  finalizeStartPracticeFromHome({
    targetModule: targetModule || App.activeModuleCode,
    campus: campus,
    student_pseudonym: pseudonym,
    chosenTarget: chosenTarget,
    draftMod: draftMod,
    dateVal: dateVal,
    draftGoal: draftGoal,
    draftChallenge: draftChallenge
  });
}

function finalizeStartPracticeFromHome(launchCtx) {
  const ctx = launchCtx || {};
  const targetModule = ctx.targetModule || App.activeModuleCode;
  if (targetModule) {
    App.activeModuleCode = targetModule;
    App.studentState.active_module = targetModule;
  }
  App.manualPause = false; // Always run by default when starting practice
  saveLocalState();
  if (DOM.selectModule) DOM.selectModule.value = App.activeModuleCode;
  setupModuleQuestions();
  startModuleTimer();

  const campus = normalizeCampusChoice(ctx.campus || App.studentState.campus || "");
  const pseudonym = ctx.student_pseudonym || getCurrentStudentPseudonym(campus);

  if (window.SATTracker) {
    window.SATTracker.track("PRACTICE_START", {
      campus: campus || "Unassigned",
      student_pseudonym: pseudonym,
      target_score: ctx.chosenTarget || App.studentState.student_target || "",
      planned_module: ctx.draftMod || "",
      session_date: ctx.dateVal || "",
      goal: ctx.draftGoal || "",
      challenge: ctx.draftChallenge || ""
    }, {
      campus: campus,
      result: "PRACTICE_START"
    });
  }

  showView("practice");
}

// ================= PERSONAL DATA CONSENT GATE (LUẬT BVDLCN 91/2025/QH15) =================
function syncConsentUI() {
  const isEn = (App.currentLang === "en");
  const campus = normalizeCampusChoice(App.studentState && App.studentState.campus);
  const pseudonym = getCurrentStudentPseudonym(campus);
  const consent = window.SATTracker && typeof window.SATTracker.getConsentState === "function"
    ? window.SATTracker.getConsentState()
    : null;
  const optedIn = window.SATTracker && typeof window.SATTracker.hasTelemetryConsent === "function"
    ? window.SATTracker.hasTelemetryConsent()
    : false;
  const decidedLocalOnly = Boolean(consent && consent.decided === true && !optedIn);

  const consentPseudonymEl = document.getElementById("consent-pseudonym-preview");
  const consentCampusEl = document.getElementById("consent-campus-preview");
  const statusBannerEl = document.getElementById("consent-current-status-banner");
  const statusTextEl = document.getElementById("consent-current-status-text");
  const withdrawBtnEl = document.getElementById("btn-consent-withdraw");

  if (DOM.homePseudonymValue) {
    DOM.homePseudonymValue.textContent = pseudonym;
  }
  if (consentPseudonymEl) {
    consentPseudonymEl.textContent = pseudonym;
  }
  if (consentCampusEl) {
    consentCampusEl.textContent = campus || (isEn ? "Not selected yet" : "Chưa chọn cơ sở");
  }

  if (DOM.btnHomeConsentStatus) {
    DOM.btnHomeConsentStatus.classList.remove("is-pending", "is-local-only", "is-opted-in");
    if (optedIn) {
      DOM.btnHomeConsentStatus.classList.add("is-opted-in");
      if (DOM.homeConsentPillText) {
        DOM.homeConsentPillText.textContent = isEn
          ? `🛡️ Telemetry Opt-In (${pseudonym})`
          : `🛡️ Telemetry Đang Bật (${pseudonym})`;
      }
    } else if (decidedLocalOnly) {
      DOM.btnHomeConsentStatus.classList.add("is-local-only");
      if (DOM.homeConsentPillText) {
        DOM.homeConsentPillText.textContent = isEn
          ? "🔒 Local-Only Mode (Telemetry Off)"
          : "🔒 Chỉ Lưu Cục Bộ (Telemetry Tắt)";
      }
    } else {
      DOM.btnHomeConsentStatus.classList.add("is-pending");
      if (DOM.homeConsentPillText) {
        DOM.homeConsentPillText.textContent = isEn
          ? "⚖️ Local Profile • Telemetry Consent Pending"
          : "⚖️ Hồ sơ cục bộ • Chờ đồng ý Telemetry";
      }
    }
  }

  if (statusBannerEl && statusTextEl) {
    statusBannerEl.classList.remove("is-opted-in", "is-local-only");
    if (optedIn) {
      statusBannerEl.classList.add("is-opted-in");
      const ageLbl = consent && consent.age_group === "under_16"
        ? (isEn ? "Under 16 + Guardian Co-Consent" : "Dưới 16 tuổi + Đồng thuận Phụ huynh")
        : (isEn ? "16+" : "Từ đủ 16 tuổi");
      statusTextEl.textContent = isEn
        ? `Status: Opted-In to De-Identified Telemetry (${pseudonym} • ${ageLbl}) under Law 91/2025/QH15.`
        : `Trạng thái: Đã đồng ý Telemetry khử nhận dạng (${pseudonym} • ${ageLbl}) theo Luật 91/2025/QH15.`;
    } else if (decidedLocalOnly) {
      statusBannerEl.classList.add("is-local-only");
      statusTextEl.textContent = isEn
        ? "Status: Local-Only Mode — Telemetry is OFF. All progress remains in this browser only."
        : "Trạng thái: Chế độ Cục bộ — Live Telemetry đang TẮT. Mọi dữ liệu chỉ lưu tại trình duyệt này.";
    } else {
      statusTextEl.textContent = isEn
        ? "Status: Not decided yet — Live Telemetry is currently OFF (fail-closed by Law 91/2025/QH15)."
        : "Trạng thái: Chưa quyết định — Live Telemetry hiện đang TẮT (chặn mặc định theo Luật 91/2025/QH15).";
    }
  }

  if (withdrawBtnEl) {
    withdrawBtnEl.classList.toggle("hidden", !optedIn);
  }
}
window.syncConsentUI = syncConsentUI;

function updateConsentAgeVisibility() {
  const isUnder16 = Boolean(DOM.consentAgeUnder16 && DOM.consentAgeUnder16.checked);
  if (DOM.consentGuardianBox) {
    DOM.consentGuardianBox.classList.toggle("hidden", !isUnder16);
  }
  if (!isUnder16 && DOM.consentChkGuardian) {
    DOM.consentChkGuardian.checked = false;
  }
}

function openConsentModal() {
  const consent = window.SATTracker && typeof window.SATTracker.getConsentState === "function"
    ? window.SATTracker.getConsentState()
    : null;

  // Strictly no pre-ticked defaults for undecided users (Law 91/2025/QH15)
  if (DOM.consentAge16Plus) DOM.consentAge16Plus.checked = Boolean(consent && consent.age_group === "16_plus");
  if (DOM.consentAgeUnder16) DOM.consentAgeUnder16.checked = Boolean(consent && consent.age_group === "under_16");
  if (DOM.consentChkGuardian) DOM.consentChkGuardian.checked = Boolean(consent && consent.age_group === "under_16" && consent.guardian_consented === true);
  if (DOM.consentChkLocal) DOM.consentChkLocal.checked = Boolean(consent && consent.local_acknowledged === true);
  if (DOM.consentChkTelemetry) DOM.consentChkTelemetry.checked = Boolean(consent && consent.telemetry_accepted === true && !consent.withdrawn_at);

  updateConsentAgeVisibility();
  syncConsentUI();
  if (DOM.modalConsentGate) DOM.modalConsentGate.classList.remove("hidden");
}
window.openConsentModal = openConsentModal;

function closeConsentModal() {
  if (DOM.modalConsentGate) DOM.modalConsentGate.classList.add("hidden");
  App.pendingPracticeLaunch = null;
}

function handleConsentDecision(wantTelemetry) {
  const isEn = (App.currentLang === "en");
  const ageGroup = (DOM.consentAge16Plus && DOM.consentAge16Plus.checked)
    ? "16_plus"
    : ((DOM.consentAgeUnder16 && DOM.consentAgeUnder16.checked) ? "under_16" : "");

  if (!ageGroup) {
    alert(isEn
      ? "Under Art. 24 of Law 91/2025/QH15, please select your age confirmation option (16+ or Under 16 with parent/guardian consent)."
      : "Theo Điều 24 Luật BVDLCN 91/2025/QH15, vui lòng chọn xác nhận nhóm tuổi (Từ đủ 16 tuổi hoặc Dưới 16 tuổi có đồng ý của Cha/Mẹ/Người giám hộ).");
    return;
  }

  const guardianChecked = Boolean(DOM.consentChkGuardian && DOM.consentChkGuardian.checked);
  if (ageGroup === "under_16" && !guardianChecked) {
    alert(isEn
      ? "For students under 16 (Art. 24, Law 91/2025/QH15), please confirm both the student and parent/legal guardian co-consent checkbox."
      : "Đối với học sinh dưới 16 tuổi (Điều 24 Luật 91/2025/QH15), vui lòng tích xác nhận sự đồng ý của cả học sinh và Cha/Mẹ hoặc Người giám hộ hợp pháp.");
    if (DOM.consentChkGuardian) DOM.consentChkGuardian.focus();
    return;
  }

  const localChecked = Boolean(DOM.consentChkLocal && DOM.consentChkLocal.checked);
  if (!localChecked) {
    alert(isEn
      ? "Please confirm the [Required] Local Storage Notice checkbox before continuing."
      : "Vui lòng tích ô [Bắt buộc] Xác nhận lưu cục bộ trước khi tiếp tục.");
    if (DOM.consentChkLocal) DOM.consentChkLocal.focus();
    return;
  }

  const telemetryChecked = Boolean(DOM.consentChkTelemetry && DOM.consentChkTelemetry.checked);
  if (wantTelemetry && !telemetryChecked) {
    alert(isEn
      ? "To enable de-identified telemetry, please check the optional De-Identified Class Telemetry box — or click 'Local-Only Mode (No Telemetry)' instead."
      : "Để bật Telemetry khử nhận dạng, vui lòng tự nguyện tích ô [Tùy chọn Opt-In] Telemetry khử nhận dạng — hoặc chọn 'Chỉ Dùng Cục Bộ (Tắt Telemetry)'.");
    if (DOM.consentChkTelemetry) DOM.consentChkTelemetry.focus();
    return;
  }

  const campus = normalizeCampusChoice(App.studentState && App.studentState.campus);
  const enableTelemetry = Boolean(wantTelemetry && telemetryChecked);

  if (window.SATTracker && typeof window.SATTracker.saveConsentState === "function") {
    const savedConsent = window.SATTracker.saveConsentState({
      decided: true,
      local_acknowledged: true,
      telemetry_accepted: enableTelemetry,
      age_group: ageGroup,
      child_consented: true,
      guardian_consented: ageGroup === "under_16" ? guardianChecked : false,
      campus: campus
    });
    App.studentState.student_pseudonym = savedConsent.student_pseudonym;
  }

  syncHomeProfile();

  if (enableTelemetry && window.SATTracker) {
    window.SATTracker.track("CONSENT_OPT_IN", {
      campus: campus || "Unassigned",
      student_pseudonym: App.studentState.student_pseudonym,
      age_group: ageGroup,
      law_ref: "91/2025/QH15"
    }, {
      campus: campus,
      result: "CONSENT_OPT_IN"
    });
  }

  const pending = App.pendingPracticeLaunch;
  App.pendingPracticeLaunch = null;
  if (DOM.modalConsentGate) DOM.modalConsentGate.classList.add("hidden");

  if (pending) {
    finalizeStartPracticeFromHome(pending);
  }
}

function handleWithdrawConsent() {
  const isEn = (App.currentLang === "en");
  if (window.SATTracker && typeof window.SATTracker.withdrawConsent === "function") {
    window.SATTracker.withdrawConsent();
  }
  if (DOM.consentChkTelemetry) DOM.consentChkTelemetry.checked = false;
  syncHomeProfile();
  alert(isEn
    ? "✅ Telemetry consent withdrawn. Live Telemetry is now OFF; no events will be sent from this browser."
    : "✅ Đã rút lại sự đồng ý Telemetry. Live Telemetry đã TẮT ngay lập tức; trình duyệt sẽ không gửi thêm dữ liệu nào.");
}

function handleEraseLocalStudentData() {
  const isEn = (App.currentLang === "en");
  const msg = isEn
    ? "Clear your name, email, campus, pseudonym, AAR draft, and privacy consent from this shared browser?"
    : "Xóa họ tên, email, cơ sở, mã giả danh, nháp AAR và trạng thái đồng ý khỏi trình duyệt dùng chung này?";
  if (!confirm(msg)) return;

  try {
    localStorage.removeItem(GLOBAL_PROFILE_KEY);
    localStorage.removeItem(LEGACY_STORAGE_KEY);
    localStorage.removeItem(GLOBAL_AAR_DRAFT_KEY);
  } catch (e) {}

  if (window.SATTracker && typeof window.SATTracker.clearConsentState === "function") {
    window.SATTracker.clearConsentState();
  }

  App.studentState.student_name = "";
  App.studentState.student_email = "";
  App.studentState.campus = "";
  App.studentState.student_target = "";
  App.studentState.student_pseudonym = getCurrentStudentPseudonym("");
  App.aarDraft = createEmptyAarDraft();
  App.pendingPracticeLaunch = null;

  if (DOM.homeInputName) DOM.homeInputName.value = "";
  if (DOM.homeInputEmail) DOM.homeInputEmail.value = "";
  if (DOM.aarInputStudentName) DOM.aarInputStudentName.value = "";
  if (DOM.aarInputStudentEmail) DOM.aarInputStudentEmail.value = "";
  if (DOM.headerStudentName) DOM.headerStudentName.textContent = isEn ? "Student" : "Học sinh";

  if (DOM.consentAge16Plus) DOM.consentAge16Plus.checked = false;
  if (DOM.consentAgeUnder16) DOM.consentAgeUnder16.checked = false;
  if (DOM.consentChkGuardian) DOM.consentChkGuardian.checked = false;
  if (DOM.consentChkLocal) DOM.consentChkLocal.checked = false;
  if (DOM.consentChkTelemetry) DOM.consentChkTelemetry.checked = false;
  updateConsentAgeVisibility();
  syncHomeProfile();

  alert(isEn
    ? "🗑️ Local personal profile & consent cleared from this device."
    : "🗑️ Đã xóa sạch hồ sơ cá nhân & trạng thái đồng ý trên thiết bị này.");
}

// ================= INITIALIZATION =================
document.addEventListener("DOMContentLoaded", async () => {
  if (window.mermaid) {
    try {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'default',
        themeVariables: {
          primaryColor: '#ffffff',
          primaryTextColor: '#0f172a',
          primaryBorderColor: '#4f46e5',
          lineColor: '#475569',
          secondaryColor: '#f1f5f9',
          tertiaryColor: '#ffffff'
        },
        securityLevel: 'loose',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        flowchart: {
          useMaxWidth: true,
          htmlLabels: true,
          curve: 'basis'
        }
      });
    } catch (e) {
      console.warn("Mermaid init error:", e);
    }
  }

  loadLocalState();
  loadFeedbacksList();
  initSplitResizer();
  initDraggableDesmos();
  initDraggableDictionary();
  initScratchpad();
  initTabletSupport();
  initZenMode();
  initOnboarding();
  initHomeAarSelects();
  setupEventListeners();
  initV2Enhancements();
  initTelemetryUI();
  renderReferenceSheetMath();
  window.addEventListener("load", renderReferenceSheetMath, { once: true });

  await fetchDatabase();
  if (window.__EQB_INITIAL_SUBSECTION && App.db && App.db.modules && App.db.modules.some(m => m.code === window.__EQB_INITIAL_SUBSECTION)) {
    App.activeModuleCode = window.__EQB_INITIAL_SUBSECTION;
    if (DOM.selectModule) DOM.selectModule.value = window.__EQB_INITIAL_SUBSECTION;
  }
  setupModuleQuestions();
  startModuleTimer();
  updateModuleCardStats();
  if (window.applyI18nToDOM) {
    window.applyI18nToDOM(App.currentLang);
  }
  syncHomeProfile();
  showView("home");
});

// ================= MULTI-EXAM CONTROLLER & DATA LOADER =================
async function fetchDatabase(targetTestId = null) {
  try {
    if (targetTestId) {
      App.activeTestId = targetTestId;
    }
    App.activeTest = getActiveTestMeta();
    if (App.activeTest && App.activeTest.id && App.activeTestId !== App.activeTest.id) {
      App.activeTestId = App.activeTest.id;
      try { localStorage.setItem("bluebook_selected_test_id", App.activeTestId); } catch (e) {}
    }

    let data = null;
    const targetFile = App.activeTest.dataFile || "database.json";

    // 1. Try local dataFile (e.g. data/sep2026.json, data/oct2026.json)
    try {
      const res = await fetch(targetFile);
      if (res.ok) data = await res.json();
    } catch (err) {}

    // 2. Try static/data path if running in some subpaths
    if (!data) {
      try {
        const res = await fetch(`data/${App.activeTest.code}.json`);
        if (res.ok) data = await res.json();
      } catch (err) {}
    }

    // 3. Fallback to /api/data?test= only when running via local Python server
    if (!data && isLocalPythonApiHost()) {
      try {
        const res = await fetch(`/api/data?test=${App.activeTest.code}`);
        if (res.ok) data = await res.json();
      } catch (err) {}
    }

    // 4. Ultimate fallback to root database.json
    if (!data) {
      try {
        const res = await fetch("database.json");
        if (res.ok) data = await res.json();
      } catch (err) {}
    }

    if (data) {
      App.db = data;
    }

    if (!App.studentState.error_logs) {
      App.studentState.error_logs = [];
    }

    // Update UI Elements with active test info
    updateActiveTestUI();
    renderExamSelectors();
    updateErrorBadge();
  } catch (e) {
    console.error("Failed to load test database:", e);
  }
}

function updateActiveTestUI() {
  if (!App.activeTest) App.activeTest = getActiveTestMeta();
  const test = App.activeTest;
  const isEn = (App.currentLang === "en");

  const shortTitle = getTestField(test, "short_title");
  const badgeText = isEn ? (test.badge_en || test.badge || "Real Test") : (test.badge || "Chính thức");
  const descText = getTestField(test, "description");

  // Document Title
  const isPractice = DOM.viewPractice && !DOM.viewPractice.classList.contains("hidden");
  document.title = isPractice
    ? `Digital SAT Practice Based on Learning Science • ${shortTitle}`
    : "Digital SAT Practice Based on Learning Science";

  // Nav brand badge
  if (DOM.homeBrandBadge) {
    DOM.homeBrandBadge.textContent = `${shortTitle} • ${badgeText}`;
  }

  // Hero section titles
  if (DOM.heroMainTitle && DOM.heroTitleGradient) {
    if (test.category === "suite_bank") {
      DOM.heroTitleGradient.textContent = isEn
        ? `SAT Suite: ${test.short_title_en || test.short_title}`
        : `SAT Suite: ${test.short_title}`;
    } else {
      DOM.heroTitleGradient.textContent = `Real Test ${shortTitle}`;
    }
  }
  if (DOM.heroMainDesc && descText) {
    DOM.heroMainDesc.textContent = descText;
  }

  // Hero Drive booklet link
  if (DOM.btnHeroDrivePdf && test.pdfViewUrl) {
    DOM.btnHeroDrivePdf.href = test.pdfViewUrl;
  }

  // Practice View header badge & PDF iframe
  if (DOM.practiceTestBadge) {
    DOM.practiceTestBadge.textContent = shortTitle;
  }
  if (DOM.pdfFrame && test.pdfPreviewUrl) {
    // Only update iframe src if changed to avoid unnecessary reloads
    if (!DOM.pdfFrame.src || !DOM.pdfFrame.src.includes(test.pdfDriveId)) {
      DOM.pdfFrame.src = test.pdfPreviewUrl;
    }
  }

  // Update Module Page Ranges dynamically from App.db.modules
  if (App.db && App.db.modules) {
    const mRw1 = App.db.modules.find(m => m.code === "RW_Module1");
    const mRw2 = App.db.modules.find(m => m.code === "RW_Module2");
    const mM1 = App.db.modules.find(m => m.code === "Math_Module1");
    const mM2 = App.db.modules.find(m => m.code === "Math_Module2");

    if (mRw1 && DOM.pageModRw1) {
      const endP = mRw2 ? (mRw2.pdf_start_page - 1) : (mRw1.pdf_start_page + 12);
      DOM.pageModRw1.textContent = isEn ? `📖 Pages ${mRw1.pdf_start_page} – ${endP}` : `📖 Trang ${mRw1.pdf_start_page} – ${endP}`;
    }
    if (mRw2 && DOM.pageModRw2) {
      const endP = mM1 ? (mM1.pdf_start_page - 1) : (mRw2.pdf_start_page + 12);
      DOM.pageModRw2.textContent = isEn ? `📖 Pages ${mRw2.pdf_start_page} – ${endP}` : `📖 Trang ${mRw2.pdf_start_page} – ${endP}`;
    }
    if (DOM.pageModMath1) {
      if (mM1) {
        const endP = mM2 ? (mM2.pdf_start_page - 1) : (mM1.pdf_start_page + 6);
        DOM.pageModMath1.textContent = isEn ? `📖 Pages ${mM1.pdf_start_page} – ${endP}` : `📖 Trang ${mM1.pdf_start_page} – ${endP}`;
      } else {
        DOM.pageModMath1.textContent = isEn ? `📖 Not applicable (Reading)` : `📖 Không áp dụng (Reading)`;
      }
    }
    if (DOM.pageModMath2) {
      if (mM2) {
        const endP = mM2.pdf_start_page + 6;
        DOM.pageModMath2.textContent = isEn ? `📖 Pages ${mM2.pdf_start_page} – ${endP}` : `📖 Trang ${mM2.pdf_start_page} – ${endP}`;
      } else {
        DOM.pageModMath2.textContent = isEn ? `📖 Not applicable (Reading)` : `📖 Không áp dụng (Reading)`;
      }
    }

    // Dynamic Module selector dropdown
    if (DOM.selectModule && App.db.modules.length > 0) {
      const prevMod = App.activeModuleCode;
      DOM.selectModule.innerHTML = "";
      App.db.modules.forEach(m => {
        const opt = document.createElement("option");
        opt.value = m.code;
        const modQs = (App.db.questions || []).filter(q => q.module_code === m.code);
        const count = modQs.length;
        const exCount = modQs.filter(q => q.category === "example").length;
        const prCount = modQs.filter(q => q.category === "practice").length;
        if (exCount > 0) {
          opt.textContent = isEn
            ? `${m.title || m.code} (${count} Qs: ${exCount} examples + ${prCount} practice)`
            : `${m.title || m.code} (${count} câu: ${exCount} ví dụ + ${prCount} thực hành)`;
        } else {
          opt.textContent = isEn
            ? `${m.title || m.code} (${count} Qs)`
            : `${m.title || m.code} (${count} câu)`;
        }
        DOM.selectModule.appendChild(opt);
      });
      const totalCount = (App.db.questions || []).length;
      const optAll = document.createElement("option");
      optAll.value = "ALL";
      if (App.activeTestId === "erica-reading") {
        optAll.textContent = isEn
          ? `All 9 Chapters: All ${totalCount} questions (${App.db.total_examples || 27} examples + ${App.db.total_practice || 74} practice)`
          : `Toàn bộ 9 chương: Tất cả ${totalCount} câu (${App.db.total_examples || 27} ví dụ + ${App.db.total_practice || 74} thực hành)`;
      } else if (App.activeTestId === "erica-writing") {
        optAll.textContent = isEn
          ? `All 17 Topics: All ${totalCount} questions (${App.db.total_examples || 62} examples + ${App.db.total_practice || 272} practice)`
          : `Toàn bộ 17 chuyên đề: Tất cả ${totalCount} câu (${App.db.total_examples || 62} ví dụ + ${App.db.total_practice || 272} thực hành)`;
      } else if (App.activeTestId === "panda-math") {
        optAll.textContent = isEn
          ? `All 27 Chapters: All ${totalCount} questions (College Panda)`
          : `Toàn bộ 27 chương: Tất cả ${totalCount} câu hỏi SAT Math (College Panda)`;
      } else if (App.activeTestId === "princeton-prep-2025" || App.activeTestId === "princeton2025") {
        optAll.textContent = isEn
          ? `All 21 Chapters: All ${totalCount} questions (${App.db.total_examples || 123} examples + ${App.db.total_practice || 154} practice)`
          : `Toàn bộ 21 chương: Tất cả ${totalCount} câu (${App.db.total_examples || 123} ví dụ + ${App.db.total_practice || 154} thực hành)`;
      } else if (App.activeTestId === "princeton-book" || App.activeTestId === "princetonbook") {
        optAll.textContent = isEn
          ? `All 17 Chapters: All ${totalCount} questions (${App.db.total_examples || 97} ví dụ + ${App.db.total_practice || 136} thực hành)`
          : `Toàn bộ 17 chương: Tất cả ${totalCount} câu (${App.db.total_examples || 97} ví dụ + ${App.db.total_practice || 136} thực hành)`;
      } else if (App.activeTestId === "princeton-advanced" || App.activeTestId === "princetonadvanced") {
        optAll.textContent = isEn
          ? `All 2 Advanced Modules: All ${totalCount} questions (Harder RW & Math)`
          : `Toàn bộ 2 Modules Nâng Cao: Tất cả ${totalCount} câu (Harder RW & Math)`;
      } else if (App.activeTestId === "eqb-info-ideas" || App.activeTestId === "eqbinfoideas") {
        optAll.textContent = isEn
          ? `All 3 Skills (Information & Ideas): All ${totalCount} Questions`
          : `Toàn bộ Domain Information & Ideas: Tất cả ${totalCount} câu (3 Skills)`;
      } else if (App.activeTestId === "eqb-craft-structure" || App.activeTestId === "eqbcraftstructure") {
        optAll.textContent = isEn
          ? `All Skills (Craft & Structure): All ${totalCount} Questions`
          : `Toàn bộ Domain Craft & Structure: Tất cả ${totalCount} câu (Cross-Text)`;
      } else {
        optAll.textContent = isEn
          ? `Full Test: All ${totalCount} questions`
          : `Toàn bộ đề: Tất cả ${totalCount} câu`;
      }
      DOM.selectModule.appendChild(optAll);

      const hasPrev = Array.from(DOM.selectModule.options).some(o => o.value === prevMod);
      if (hasPrev) {
        DOM.selectModule.value = prevMod;
      } else {
        DOM.selectModule.value = App.db.modules[0].code;
        App.activeModuleCode = DOM.selectModule.value;
      }
    }
  }

  renderModuleCards();
}
window.updateActiveTestUI = updateActiveTestUI;

function renderExamSelectors() {
  const manifest = App.testsManifest || [];
  const isEn = (App.currentLang === "en");

  const groupTests = manifest.filter(t => t.category === "tests" || (!t.category && (t.id.includes("2026") || t.id.includes("advanced"))));
  const groupBooks = manifest.filter(t => t.category === "books" || (!t.category && !(t.id.includes("2026") || t.id.includes("advanced") || t.category === "suite_bank")));
  const groupSuiteBank = manifest.filter(t => t.category === "suite_bank");

  // Helper to populate grouped dropdowns with <optgroup>
  const populateGroupedSelect = (selectEl, prefix = "") => {
    if (!selectEl) return;
    selectEl.innerHTML = "";

    // 1. SAT SUITE EDUCATOR QUESTION BANK (ON TOP - GROUPED BY DOMAIN & SKILL)
    if (groupSuiteBank.length > 0) {
      const domainMap = {};
      groupSuiteBank.forEach(test => {
        const domKey = test.domain || "Information and Ideas";
        if (!domainMap[domKey]) domainMap[domKey] = [];
        domainMap[domKey].push(test);
      });

      Object.keys(domainMap).forEach(domainName => {
        const items = domainMap[domainName];
        const sample = items[0] || {};
        const secLabel = isEn ? (sample.section_en || sample.section || "Reading & Writing") : (sample.section_vi || sample.section || "Đọc & Viết");
        const domLabel = isEn ? (sample.domain_en || sample.domain || domainName) : (sample.domain_vi || sample.domain || domainName);

        const ogDomain = document.createElement("optgroup");
        ogDomain.label = isEn
          ? `🏛️ SAT SUITE QB • [${secLabel.toUpperCase()}] DOMAIN: ${domLabel.toUpperCase()}`
          : `🏛️ SAT SUITE QB • [${secLabel.toUpperCase()}] DOMAIN: ${domLabel.toUpperCase()}`;

        items.forEach(test => {
          const opt = document.createElement("option");
          opt.value = test.id;
          const badgeText = isEn ? (test.badge_en || test.badge || "Med/Hard") : (test.badge || "Med/Hard");

          let displayLabel = "";
          if (test.item_type === "domain" || test.item_type === "domain_master") {
            displayLabel = isEn
              ? `🏛️ [Domain] ${test.domain_en || test.domain} (${badgeText})`
              : `🏛️ [Domain] ${test.domain_vi || test.domain} (${badgeText})`;
          } else {
            const skillName = isEn ? (test.skill_en || test.skill || test.short_title) : (test.skill_vi || test.skill || test.short_title);
            displayLabel = isEn
              ? `🎯 [Skill] ${skillName} (${badgeText})`
              : `🎯 [Kỹ năng] ${skillName} (${badgeText})`;
          }
          opt.textContent = `${prefix}${displayLabel}`;
          if (test.id === App.activeTestId || test.code === App.activeTestId) opt.selected = true;
          ogDomain.appendChild(opt);
        });

        selectEl.appendChild(ogDomain);
      });
    }

    if (groupTests.length > 0) {
      const ogTests = document.createElement("optgroup");
      ogTests.label = isEn ? "📝 REAL TESTS & TIMED PRACTICE" : "📝 ĐỀ THI & MOCK TESTS THỰC CHIẾN";
      groupTests.forEach(test => {
        const opt = document.createElement("option");
        opt.value = test.id;
        const testBadge = isEn ? (test.badge_en || test.badge || "Official") : (test.badge || "Chính thức");
        const titleText = isEn ? (test.short_title_en || test.short_title) : test.short_title;
        opt.textContent = `${prefix}${titleText} (${testBadge})`;
        if (test.id === App.activeTestId || test.code === App.activeTestId) opt.selected = true;
        ogTests.appendChild(opt);
      });
      selectEl.appendChild(ogTests);
    }

    if (groupBooks.length > 0) {
      const ogBooks = document.createElement("optgroup");
      ogBooks.label = isEn ? "📚 IN-DEPTH PREP BOOKS & TEXTBOOKS" : "📚 SÁCH & GIÁO TRÌNH CHUYÊN SÂU";
      groupBooks.forEach(test => {
        const opt = document.createElement("option");
        opt.value = test.id;
        const testBadge = isEn ? (test.badge_en || test.badge || "Official") : (test.badge || "Chính thức");
        const titleText = isEn ? (test.short_title_en || test.short_title) : test.short_title;
        opt.textContent = `${prefix}${titleText} (${testBadge})`;
        if (test.id === App.activeTestId || test.code === App.activeTestId) opt.selected = true;
        ogBooks.appendChild(opt);
      });
      selectEl.appendChild(ogBooks);
    }

    const resolvedMeta = App.activeTest || getActiveTestMeta();
    const resolvedId = (resolvedMeta && resolvedMeta.id) || App.activeTestId;
    if (resolvedId) {
      selectEl.value = resolvedId;
    }
  };

  // 1. Populate Nav dropdown
  if (DOM.selectActiveExam) {
    populateGroupedSelect(DOM.selectActiveExam, "");
  }

  // 2. Populate Practice Header dropdown
  if (DOM.selectPracticeExam) {
    populateGroupedSelect(DOM.selectPracticeExam, "🗓️ ");
  }

  // 3. Update Category Filter Counts
  const countAll = manifest.length;
  const countBooks = groupBooks.length;
  const countTests = groupTests.length;
  const countSuite = groupSuiteBank.length;

  const countAllEl = document.getElementById("filter-count-all");
  const countBooksEl = document.getElementById("filter-count-books");
  const countTestsEl = document.getElementById("filter-count-tests");
  const countSuiteEl = document.getElementById("filter-count-suite");
  if (countAllEl) countAllEl.textContent = countAll;
  if (countBooksEl) countBooksEl.textContent = countBooks;
  if (countTestsEl) countTestsEl.textContent = countTests;
  if (countSuiteEl) countSuiteEl.textContent = countSuite;

  // 4. Render Tiered & Collapsible Exam Hub Cards in Home
  if (DOM.examsGrid) {
    DOM.examsGrid.innerHTML = "";
    const activeTier = getResourceTierKey(App.activeTest || getActiveTestMeta());
    if (!(App.expandedExamTiers instanceof Set)) {
      try {
        const rawTiers = localStorage.getItem("bluebook_expanded_tiers_v1");
        if (rawTiers) {
          const arr = JSON.parse(rawTiers);
          App.expandedExamTiers = new Set(Array.isArray(arr) ? arr : [activeTier]);
        } else {
          App.expandedExamTiers = new Set([activeTier]);
        }
      } catch (e) {
        App.expandedExamTiers = new Set([activeTier]);
      }
    }
    App.expandedExamTiers.add(activeTier);

    const tierConfigs = [
      {
        key: "suite",
        badge: isEn ? "TIER 1 • OFFICIAL BANK" : "TẦNG 1 • NGÂN HÀNG CHÍNH THỨC",
        badgeClass: "tier-badge-suite",
        title: isEn ? "🏛️ SAT Suite Educator Question Bank" : "🏛️ Ngân Hàng Câu Hỏi College Board (Suite Bank)",
        formula: isEn ? "Section ➔ Domain ➔ Skill Booklets (1-to-1 PDF)" : "Phần thi ➔ Domain ➔ Kỹ năng (1-1 PDF)",
        desc: isEn
          ? "Organized directly by official SAT Skills. Pick a Domain card or click any Skill below to match its full PDF booklet (no artificial modules)."
          : "Phân tầng theo Domain và Kỹ năng (Skill) chuẩn College Board; mỗi Skill khớp trọn 1 tài liệu PDF gốc (không chia Module giả)."
      },
      {
        key: "books",
        badge: isEn ? "TIER 2 • TEXTBOOKS" : "TẦNG 2 • GIÁO TRÌNH NỀN TẢNG",
        badgeClass: "tier-badge-books",
        title: isEn ? "📚 In-Depth Prep Books & Strategy Guides" : "📚 Sách Giáo Trình & Chiến Thuật Theo Chương",
        formula: isEn ? "Book ➔ Topics / Chapters (Examples + Drills)" : "Sách ➔ Chuyên đề / Chương (Ví dụ + Drills)",
        desc: isEn
          ? "Step-by-step foundational textbooks pairing strategy walkthrough Examples with Chapter Drills synced to book pages."
          : "Giáo trình nền tảng phân theo từng chương: xem bài giảng Ví dụ minh họa trước rồi thực hành câu Drills đối chiếu trang sách."
      },
      {
        key: "tests",
        badge: isEn ? "TIER 3 • REAL TESTS" : "TẦNG 3 • ĐỀ THI THỰC CHIẾN",
        badgeClass: "tier-badge-tests",
        title: isEn ? "📝 Official Real Timed Tests & 1500+ Mocks" : "📝 Đề Thi Thử Bluebook & Thử Thách 1500+",
        formula: isEn ? "Test ➔ 2 Sections (R&W + Math) ➔ 4 Timed Modules" : "Đề thi ➔ 2 Phần (Đọc Viết + Toán) ➔ 4 Modules Tính Giờ",
        desc: isEn
          ? "Full-length Bluebook exams structured into adaptive Reading & Writing and Math timed modules."
          : "Đề thi mô phỏng chuẩn cấu trúc Bluebook gồm 4 Modules (32–35 phút/module); phù hợp luyện bấm giờ toàn bài."
      }
    ];

    const getTestProgress = (test) => {
      let answeredCount = 0;
      const totalCount = test.total_questions || 98;
      try {
        const testKey = getStorageKeyForTest(test.id);
        let raw = localStorage.getItem(testKey);
        if (!raw && (test.id === "oct-2026" || test.code === "oct2026")) {
          raw = localStorage.getItem(LEGACY_STORAGE_KEY);
        }
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.attempts) {
            Object.values(parsed.attempts).forEach(a => {
              if (a && a.status && a.status !== "unanswered") answeredCount++;
            });
          }
        }
      } catch (e) {}
      return { answeredCount, totalCount };
    };

    const buildExamCard = (test, catType) => {
      const isActive = (test.id === App.activeTestId || test.code === App.activeTestId);
      const isSuite = catType === "suite";
      const isBook = catType === "books";
      const catLabel = isEn
        ? (isSuite ? "🏛️ SUITE BANK" : (isBook ? "📚 TEXTBOOK / BOOK" : (test.id.includes("advanced") ? "🎯 1500+ CHALLENGE" : "📝 REAL TEST PRACTICE")))
        : (test.category_badge || (isSuite ? "🏛️ SUITE BANK" : (isBook ? "📚 SÁCH GIÁO TRÌNH" : (test.id.includes("advanced") ? "🎯 THỬ THÁCH 1500+" : "📝 ĐỀ THI REAL TEST"))));
      const catClass = isSuite ? "pill-suite" : (isBook ? "pill-book" : (test.id.includes("advanced") ? "pill-advanced" : "pill-test"));
      const badgeTag = isEn ? (test.badge_en || test.badge || "Official Test") : (test.badge || "Official Test");

      const { answeredCount, totalCount } = getTestProgress(test);
      const pct = Math.round((answeredCount / totalCount) * 100);

      const card = document.createElement("div");
      card.className = `exam-card ${isActive ? "active" : ""}`;
      card.dataset.testId = test.id;
      card.dataset.category = catType;

      const title = getTestField(test, "title");
      const desc = getTestField(test, "description");
      const qMeta = isSuite
        ? (isEn
          ? `📝 ${totalCount} Questions (${test.modules_count || 3} Skill Subsections)`
          : `📝 ${totalCount} Câu Hỏi (${test.modules_count || 3} Kỹ năng / Skills)`)
        : (isEn
          ? `📝 ${totalCount} Questions (${test.modules_count ? test.modules_count + " Chapters / Modules" : (test.id.includes("reading") ? "9 Chapters" : "4 Modules")})`
          : `📝 ${totalCount} Câu Hỏi (${test.modules_count ? test.modules_count + " Chương / Modules" : (test.id.includes("reading") ? "9 Chương" : "4 Modules")})`);
      const timeMeta = isEn
        ? `⏱️ ${test.time_minutes ? test.time_minutes + " Mins" : "134 Mins"}`
        : `⏱️ ${test.time_minutes ? test.time_minutes + " Phút" : "134 Phút"}`;
      const progressLabel = isEn ? "Personal progress:" : "Tiến độ cá nhân:";
      const progressUnit = isEn ? "questions" : "câu";
      const btnText = isActive
        ? (isEn ? "✓ Selected & Active" : "✓ Đang Chọn Đề Này")
        : (isEn ? "Select This Resource to Practice ➔" : "Chọn Đề Này Để Luyện Tập ➔");

      let skillTreeHtml = "";
      if (isSuite && Array.isArray(test.skills_list) && test.skills_list.length > 0) {
        const treeHeading = isEn ? "Click a Skill subsection to inspect & practice:" : "Chọn nhanh từng Kỹ năng (Skill) bên trong Domain:";
        const rows = test.skills_list.map((sk, idx) => `
          <button type="button" class="exam-skill-jump" data-domain-id="${escapeHtml(test.id)}" data-skill-code="${escapeHtml(sk.code)}">
            <span class="exam-skill-jump-left">
              <span class="exam-skill-idx">${idx + 1}</span>
              <span>${escapeHtml(isEn ? (sk.label_en || sk.label) : sk.label)}</span>
            </span>
            <span class="exam-skill-jump-arrow">➔</span>
          </button>
        `).join("");
        skillTreeHtml = `<div class="exam-skill-tree"><div class="exam-skill-tree-label">${treeHeading}</div>${rows}</div>`;
      }

      card.innerHTML = `
        <div class="exam-card-header">
          <div class="exam-badges-left">
            <span class="exam-cat-pill ${catClass}">${catLabel}</span>
            <span class="exam-badge-tag">${badgeTag}</span>
            ${isSuite && test.domain ? `<span class="exam-domain-tag">🏷️ ${isEn ? (test.domain_en || test.domain) : (test.domain_vi || test.domain)}</span>` : ""}
          </div>
          ${isActive ? `<span class="exam-active-indicator">● ${isEn ? "Active Exam" : "Đang luyện tập"}</span>` : ""}
        </div>
        <h3 class="exam-card-title">${title}</h3>
        <p class="exam-card-desc">${desc}</p>
        ${skillTreeHtml}
        <div class="exam-card-meta">
          <span>📅 ${test.date || "2026"}</span>
          <span>•</span>
          <span>${qMeta}</span>
          <span>•</span>
          <span>${timeMeta}</span>
        </div>
        <div class="exam-progress-bar-wrap">
          <div class="exam-progress-label">
            <span>${progressLabel}</span>
            <strong>${answeredCount}/${totalCount} ${progressUnit} (${pct}%)</strong>
          </div>
          <div class="exam-progress-bar">
            <div class="exam-progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>
        <button type="button" class="btn-select-exam">
          ${btnText}
        </button>
      `;

      card.addEventListener("click", (e) => {
        const skillBtn = e.target.closest(".exam-skill-jump");
        if (skillBtn) {
          e.stopPropagation();
          selectDomainAndHighlightSkill(skillBtn.dataset.domainId, skillBtn.dataset.skillCode);
          return;
        }
        if (!isActive) switchTest(test.id);
      });

      return card;
    };

    tierConfigs.forEach(cfg => {
      const items = manifest.filter(t => getResourceTierKey(t) === cfg.key);
      if (items.length === 0) return;

      const hasActiveItem = items.some(t => t.id === App.activeTestId || t.code === App.activeTestId);
      const isExpanded = App.expandedExamTiers.has(cfg.key);

      let tierAnswered = 0;
      let tierTotal = 0;
      items.forEach(t => {
        const pr = getTestProgress(t);
        tierAnswered += pr.answeredCount;
        tierTotal += pr.totalCount;
      });

      const groupEl = document.createElement("div");
      groupEl.className = `exam-tier-group ${hasActiveItem ? "has-active" : ""} ${isExpanded ? "" : "is-collapsed"}`;
      groupEl.dataset.tier = cfg.key;

      const unitWord = cfg.key === "suite" ? (isEn ? "Domains" : "Domains") : (cfg.key === "books" ? (isEn ? "Books" : "Sách") : (isEn ? "Tests" : "Đề thi"));
      const ansWord = isEn ? "answered" : "đã làm";

      groupEl.innerHTML = `
        <button type="button" class="exam-tier-header" aria-expanded="${isExpanded ? "true" : "false"}">
          <div class="tier-header-left">
            <div class="tier-title-line">
              <span class="tier-level-badge ${cfg.badgeClass}">${cfg.badge}</span>
              <span class="tier-title-text">${cfg.title}</span>
              <span class="tier-structure-formula">${cfg.formula}</span>
            </div>
            <p class="tier-subtitle-desc">${cfg.desc}</p>
          </div>
          <div class="tier-header-right">
            <span class="tier-count-pill">${items.length} ${unitWord} • ${tierTotal} ${isEn ? "Qs" : "Câu"}</span>
            <span class="tier-progress-pill">${tierAnswered}/${tierTotal} ${ansWord}</span>
            <span class="tier-chevron" aria-hidden="true">▾</span>
          </div>
        </button>
        <div class="exam-tier-body">
          <div class="exams-grid"></div>
        </div>
      `;

      const innerGrid = groupEl.querySelector(".exams-grid");
      items.forEach(test => innerGrid.appendChild(buildExamCard(test, cfg.key)));

      const headerBtn = groupEl.querySelector(".exam-tier-header");
      headerBtn.addEventListener("click", () => {
        const nextOpen = groupEl.classList.contains("is-collapsed");
        groupEl.classList.toggle("is-collapsed", !nextOpen);
        headerBtn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
        if (nextOpen) App.expandedExamTiers.add(cfg.key);
        else App.expandedExamTiers.delete(cfg.key);
        try {
          localStorage.setItem("bluebook_expanded_tiers_v1", JSON.stringify(Array.from(App.expandedExamTiers)));
        } catch (e) {}
        syncAllTiersToggleBtn();
      });

      DOM.examsGrid.appendChild(groupEl);
    });

    // 5. Initialize or re-apply category filter & tier toggle controls
    initExamCategoryFilter();
  }
}
window.renderExamSelectors = renderExamSelectors;

function syncAllTiersToggleBtn() {
  const btn = document.getElementById("btn-toggle-all-tiers");
  const txtEl = document.getElementById("btn-toggle-all-tiers-text");
  if (!btn || !txtEl) return;
  const isEn = (App.currentLang === "en");
  const visibleGroups = Array.from(document.querySelectorAll("#exams-grid .exam-tier-group:not(.is-hidden)"));
  const allOpen = visibleGroups.length > 0 && visibleGroups.every(g => !g.classList.contains("is-collapsed"));
  btn.dataset.expanded = allOpen ? "true" : "false";
  txtEl.textContent = allOpen
    ? (isEn ? "▴ Active Tier Only" : "▴ Thu Gọn Khác")
    : (isEn ? "▾ Show All Tiers" : "▾ Mở Tất Cả Tầng");
}

async function selectDomainAndHighlightSkill(domainId, skillCode) {
  if (domainId && domainId !== App.activeTestId) {
    await switchTest(domainId);
  }
  const modCard = document.querySelector(`#modules-grid .module-card[data-module="${skillCode}"]`);
  if (modCard) {
    modCard.scrollIntoView({ behavior: "smooth", block: "center" });
    modCard.classList.add("skill-focus-highlight");
    setTimeout(() => modCard.classList.remove("skill-focus-highlight"), 2200);
  }
}

function initExamCategoryFilter() {
  const filterBar = document.getElementById("exams-filter-bar");
  if (!filterBar) return;

  const buttons = filterBar.querySelectorAll(".btn-filter-tag");
  const savedFilter = localStorage.getItem("bluebook_exam_filter") || "all";

  const applyFilter = (filterType) => {
    buttons.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === filterType);
    });

    const groups = DOM.examsGrid ? DOM.examsGrid.querySelectorAll(".exam-tier-group") : [];
    groups.forEach(group => {
      const tierKey = group.dataset.tier;
      const isVisible = (filterType === "all" || tierKey === filterType);
      group.classList.toggle("is-hidden", !isVisible);
      // Automatically expand a specifically selected tier so cards are never hidden inside a closed drawer
      if (filterType !== "all" && isVisible) {
        group.classList.remove("is-collapsed");
        const hdr = group.querySelector(".exam-tier-header");
        if (hdr) hdr.setAttribute("aria-expanded", "true");
      } else if (filterType === "all") {
        const open = App.expandedExamTiers instanceof Set ? App.expandedExamTiers.has(tierKey) : true;
        group.classList.toggle("is-collapsed", !open);
        const hdr = group.querySelector(".exam-tier-header");
        if (hdr) hdr.setAttribute("aria-expanded", open ? "true" : "false");
      }
    });

    const btnAll = document.getElementById("btn-toggle-all-tiers");
    if (btnAll) {
      btnAll.classList.toggle("hidden", filterType !== "all");
    }
    syncAllTiersToggleBtn();

    try { localStorage.setItem("bluebook_exam_filter", filterType); } catch(e) {}
  };

  buttons.forEach(btn => {
    btn.onclick = () => {
      applyFilter(btn.dataset.filter);
    };
  });

  const btnAll = document.getElementById("btn-toggle-all-tiers");
  if (btnAll) {
    btnAll.onclick = () => {
      const allOpen = btnAll.dataset.expanded === "true";
      const activeTier = getResourceTierKey(App.activeTest || getActiveTestMeta());
      if (allOpen) {
        App.expandedExamTiers = new Set([activeTier]);
      } else {
        App.expandedExamTiers = new Set(["suite", "books", "tests"]);
      }
      try {
        localStorage.setItem("bluebook_expanded_tiers_v1", JSON.stringify(Array.from(App.expandedExamTiers)));
      } catch (e) {}
      applyFilter("all");
    };
  }

  // Apply active or saved filter
  applyFilter(savedFilter);
}

async function switchTest(targetTestId) {
  if (targetTestId === App.activeTestId) return;

  // Save current test state before switching
  saveLocalState();
  pauseTimer();

  App.activeTestId = targetTestId;
  App.activeTest = getActiveTestMeta();
  if (App.expandedExamTiers instanceof Set) {
    App.expandedExamTiers.add(getResourceTierKey(App.activeTest));
    try {
      localStorage.setItem("bluebook_expanded_tiers_v1", JSON.stringify(Array.from(App.expandedExamTiers)));
    } catch (e) {}
  }

  // Save preference
  localStorage.setItem("bluebook_selected_test_id", targetTestId);

  // Update browser URL query param without page reload
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("test", App.activeTest.code || App.activeTest.id);
    window.history.replaceState({}, "", url.toString());
  } catch (e) {}

  // Load new test state and database
  loadLocalState();
  await fetchDatabase(targetTestId);

  // Validate activeModuleCode for newly loaded test
  if (App.db && App.db.modules) {
    const isValid = App.db.modules.some(m => m.code === App.activeModuleCode) || App.activeModuleCode === "ALL";
    if (!isValid) {
      App.activeModuleCode = App.db.modules[0].code;
    }
  }

  setupModuleQuestions();
  updateModuleCardStats();
  if (typeof syncAarAnticipationUI === "function") {
    syncAarAnticipationUI();
  }

  // If in practice view, re-render question immediately
  if (document.body.classList.contains("in-practice")) {
    renderCurrentQuestion();
    startModuleTimer();
  }
}

function setupModuleQuestions() {
  if (!App.db) return;

  const mod = App.activeModuleCode;
  if (mod === "ALL") {
    App.questions = App.db.questions;
  } else {
    App.questions = App.db.questions.filter(q => q.module_code === mod);
  }

  App.currentIndex = 0;
  if (DOM.navTotalLabel) DOM.navTotalLabel.textContent = App.questions.length;
  if (DOM.selectModule) DOM.selectModule.value = mod;

  renderCurrentQuestion();
}

// ================= TIMER CONTROLS & AUTO-PAUSE LOGIC =================
function pauseTimer() {
  App.timerRunning = false;
  if (DOM.btnTimerPause) {
    DOM.btnTimerPause.textContent = "▶️";
    DOM.btnTimerPause.title = (App.currentLang === "en") ? "Resume timer" : "Tiếp tục tính giờ";
  }
  if (DOM.timerDisplay) {
    DOM.timerDisplay.classList.add("timer-paused");
  }
  if (DOM.zenTimerDisplay) {
    DOM.zenTimerDisplay.classList.add("timer-paused");
  }
}

function resumeTimer() {
  if (App.manualPause) return; // Respect student's manual pause
  App.timerRunning = true;
  if (DOM.btnTimerPause) {
    DOM.btnTimerPause.textContent = "⏸️";
    DOM.btnTimerPause.title = (App.currentLang === "en") ? "Pause timer" : "Tạm dừng";
  }
  if (DOM.timerDisplay) {
    DOM.timerDisplay.classList.remove("timer-paused");
  }
  if (DOM.zenTimerDisplay) {
    DOM.zenTimerDisplay.classList.remove("timer-paused");
  }
}

function shouldTimerRun() {
  // 1. If student explicitly paused via the pause button, respect manual pause
  if (App.manualPause) return false;

  // 2. Must be in practice view (pause on home / landing view)
  if (!DOM.viewPractice || DOM.viewPractice.classList.contains("hidden")) return false;

  // 3. If time has run out for this module (00:00), do not run
  const activeSecs = (App.studentState && App.studentState.timer_seconds) ? App.studentState.timer_seconds[App.activeModuleCode] : null;
  if (activeSecs !== null && activeSecs <= 0) return false;

  // Default: Timer is ALWAYS running in practice view unless manually paused by student
  return true;
}

function syncTimerState() {
  if (shouldTimerRun()) {
    resumeTimer();
  } else {
    pauseTimer();
  }
}

window.pauseTimer = pauseTimer;
window.resumeTimer = resumeTimer;
window.syncTimerState = syncTimerState;

// ================= TIMER =================
function startModuleTimer() {
  clearInterval(App.timerInterval);
  
  if (!App.studentState.timer_seconds[App.activeModuleCode]) {
    const activeModObj = (App.db && App.db.modules) ? App.db.modules.find(m => m.code === App.activeModuleCode) : null;
    let mins = 32;
    if (activeModObj && activeModObj.time_minutes) {
      mins = activeModObj.time_minutes;
    } else if (App.activeModuleCode === "ALL") {
      mins = (App.db && App.db.time_minutes) ? App.db.time_minutes : ((App.activeTestId === "princeton-prep-2025" || App.activeTestId === "princeton2025") ? 380 : (App.activeTestId === "erica-writing" ? 352 : (App.activeTestId === "erica-reading" ? 96 : ((App.activeTestId === "princeton-book" || App.activeTestId === "princetonbook") ? 320 : ((App.activeTestId === "princeton-advanced" || App.activeTestId === "princetonadvanced") ? 67 : 134)))));
    }
    App.studentState.timer_seconds[App.activeModuleCode] = mins * 60;
  }

  const updateDisplay = () => {
    let secs = App.studentState.timer_seconds[App.activeModuleCode] || 0;
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    const timeStr = `${String(mins).padStart(2, "0")}:${String(remSecs).padStart(2, "0")}`;
    if (DOM.timerDisplay) DOM.timerDisplay.textContent = timeStr;
    if (DOM.zenTimerDisplay) DOM.zenTimerDisplay.textContent = timeStr;
  };

  updateDisplay();

  // If in practice view and not manually paused, ensure timer starts running immediately
  if (!App.manualPause && DOM.viewPractice && !DOM.viewPractice.classList.contains("hidden")) {
    resumeTimer();
  }

  App.timerInterval = setInterval(() => {
    if (App.timerRunning) {
      if (App.studentState.timer_seconds[App.activeModuleCode] > 0) {
        App.studentState.timer_seconds[App.activeModuleCode]--;
        updateDisplay();
        // Save timer state periodically
        if (App.studentState.timer_seconds[App.activeModuleCode] % 5 === 0) {
          saveLocalState();
        }
      } else {
        if (DOM.timerDisplay) DOM.timerDisplay.textContent = "00:00";
        if (DOM.zenTimerDisplay) DOM.zenTimerDisplay.textContent = "00:00";
        pauseTimer();
      }
    }
  }, 1000);
}

// ================= QUESTION RENDERING =================
function renderCurrentQuestion() {
  const q = App.questions[App.currentIndex];
  if (!q) return;

  App.currentQuestion = q;
  App.selectedChoice = null;

  // Initialize or reset per-question stopwatch for accurate telemetry tracking
  if (App.currentQuestionTimerId !== q.id) {
    App.currentQuestionStartTime = Date.now();
    App.lastAttemptTime = Date.now();
    App.currentQuestionTimerId = q.id;
    if (window.SATTracker && window.SATTracker.startQuestionTimer) {
      window.SATTracker.startQuestionTimer(q.id);
    }
  }

  // Retrieve student's personal state for this question from localStorage
  const qState = App.studentState.attempts[q.id] || {
    attempts: [],
    status: "unanswered",
    efficiency: 0.0,
    marked: false,
    eliminated: []
  };

  const isEn = (App.currentLang === "en");

  // Question Number & Navigation Labels
  const isEqbActive = (App.activeTestId && App.activeTestId.startsWith("eqb"));
  if (DOM.qNumberLabel) {
    const isExactPdfPage = (App.activeTestId && (App.activeTestId.includes("princeton") || isEqbActive));
    const bookPg = q.book_page || (q.pdf_page ? (isExactPdfPage ? q.pdf_page : q.pdf_page - 1) : null);
    const bookStr = bookPg ? (isEn ? ` • PDF page ${bookPg}` : ` • PDF trang ${bookPg}`) : "";
    if ((App.activeTestId === "erica-reading" || App.activeTestId === "ericareading" || App.activeTestId === "erica-writing" || App.activeTestId === "ericawriting" || App.activeTestId === "panda-math" || App.activeTestId === "pandamath" || App.activeTestId === "princeton-book" || App.activeTestId === "princetonbook" || App.activeTestId === "princeton-prep-2025" || App.activeTestId === "princeton2025" || isEqbActive) && q.q_label) {
      DOM.qNumberLabel.innerHTML = `<strong>${escapeHtml(q.q_label)}</strong> <span style="opacity:0.75; font-weight:normal; margin-left:8px;">(${isEn ? "Item" : "Mục"} ${App.currentIndex + 1}/${App.questions.length}${bookStr})</span>`;
    } else {
      DOM.qNumberLabel.innerHTML = isEn
        ? `<strong>Question ${App.currentIndex + 1} of ${App.questions.length}</strong><span style="opacity:0.75; font-weight:normal; margin-left:8px;">${escapeHtml(bookStr)}</span>`
        : `<strong>Câu ${App.currentIndex + 1} trên ${App.questions.length}</strong><span style="opacity:0.75; font-weight:normal; margin-left:8px;">${escapeHtml(bookStr)}</span>`;
    }
  }
  if (DOM.btnNavBack) DOM.btnNavBack.textContent = isEn ? "Back" : "Câu trước";
  if (DOM.btnNavNext) DOM.btnNavNext.textContent = isEn ? "Next" : "Câu tiếp";
  if (DOM.btnCheckAnswer) DOM.btnCheckAnswer.textContent = isEn ? "Check Answer (Enter)" : "Kiểm tra đáp án (Enter)";
  if (DOM.btnOpenNavigator) {
    const qWord = isEn ? "Question" : "Câu";
    const ofWord = isEn ? "of" : "trên";
    DOM.btnOpenNavigator.innerHTML = `<span>${qWord} <strong id="nav-current-label">${App.currentIndex + 1}</strong> ${ofWord} <span id="nav-total-label">${App.questions.length}</span></span> <span class="nav-arrow-up">▲</span>`;
    DOM.navCurrentLabel = document.getElementById("nav-current-label");
    DOM.navTotalLabel = document.getElementById("nav-total-label");
  } else if (DOM.navCurrentLabel) {
    DOM.navCurrentLabel.textContent = App.currentIndex + 1;
  }
  if (DOM.qTopicBadge) {
    if (q.category === "example") {
      DOM.qTopicBadge.innerHTML = `<span class="pill-badge pill-example">${isEn ? "💡 Worked Example" : "💡 Ví dụ minh họa"}</span> ${escapeHtml(q.topic || "")}`;
    } else if (q.category === "practice") {
      DOM.qTopicBadge.innerHTML = `<span class="pill-badge pill-practice">${isEn ? "✍️ Practice Drill" : "✍️ Luyện tập"}</span> ${escapeHtml(q.topic || "")}`;
    } else {
      DOM.qTopicBadge.textContent = q.topic || "";
    }
    DOM.qTopicBadge.title = `${isEn ? "Topic" : "Chủ đề"}: ${q.topic || ""}`;
  }
  if (DOM.qDomainBadge) {
    let extra = "";
    if (q.difficulty) {
      extra += ` • ${q.difficulty}`;
    }
    if (q.calc_mode) {
      extra += q.is_calculator ? " • 🧮 Calculator Allowed" : " • ✏️ No Calculator";
    }
    DOM.qDomainBadge.textContent = (q.domain || q.section || "") + extra;
    DOM.qDomainBadge.title = `${isEn ? "Section" : "Phần thi"}: ${q.domain || q.section || ""} (${q.difficulty || q.calc_mode || ""})`;
  }

  // Response instruction label
  if (DOM.responseInstruction) {
    const isEricaWriting = (App.activeTestId === "erica-writing" || App.activeTestId === "ericawriting");
    const bookPg = q.book_page || (q.pdf_page ? q.pdf_page - 2 : null);
    const labelMeta = isEricaWriting && q.q_label
      ? ` - <span style="color:#1e40af; font-weight:700;">${escapeHtml(q.q_label)}</span>${bookPg ? ` <span style="opacity:0.78;">(${isEn ? "Book p." : "Sách tr."} ${bookPg})</span>` : ""}`
      : "";
    const isPrincetonPrep2025 = (App.activeTestId === "princeton-prep-2025" || App.activeTestId === "princeton2025");
    const isPrincetonBook = (App.activeTestId === "princeton-book" || App.activeTestId === "princetonbook");
    const isPrinceton = (App.activeTestId === "princeton-advanced" || App.activeTestId === "princetonadvanced");
    if (App.activeTestId === "panda-math") {
      DOM.responseInstruction.innerHTML = isEn
        ? '<strong>🐼 THE COLLEGE PANDA SAT MATH</strong> - Read the question and calculate carefully to select the correct answer:'
        : '<strong>🐼 THE COLLEGE PANDA SAT MATH</strong> - Đọc đề bài và tính toán cẩn thận để chọn đáp án đúng:';
    } else if (isPrincetonPrep2025) {
      if (q.category === "example") {
        DOM.responseInstruction.innerHTML = isEn
          ? `<strong>💡 WORKED EXAMPLE (PRINCETON SAT PREP 2025)</strong> - Read the passage on the PDF (page ${q.pdf_page || 1}) and review the Here's How to Crack It walkthrough:`
          : `<strong>💡 VÍ DỤ MINH HỌA (PRINCETON SAT PREP 2025)</strong> - Đọc đề trên sách PDF (trang ${q.pdf_page || 1}) và phân tích bài giảng Here's How to Crack It:`;
      } else {
        DOM.responseInstruction.innerHTML = isEn
          ? `<strong>✍️ PRACTICE DRILL</strong> - Read the question on the PDF (page ${q.pdf_page || 1}) and select the correct answer:`
          : `<strong>✍️ BÀI TẬP THỰC HÀNH (DRILL)</strong> - Đọc đề trên sách PDF (trang ${q.pdf_page || 1}) và chọn đáp án chính xác:`;
      }
    } else if (isPrincetonBook) {
      if (q.category === "example") {
        DOM.responseInstruction.innerHTML = isEn
          ? `<strong>💡 WORKED EXAMPLE (THE PRINCETON REVIEW)</strong> - Read the passage on the PDF (page ${q.pdf_page || 1}) and review the Here's How to Ace It walkthrough:`
          : `<strong>💡 VÍ DỤ MINH HỌA (THE PRINCETON REVIEW)</strong> - Đọc đề trên sách PDF (trang ${q.pdf_page || 1}) và phân tích bài giảng Here's How to Ace It:`;
      } else {
        DOM.responseInstruction.innerHTML = isEn
          ? `<strong>✍️ PRACTICE DRILL</strong> - Read the question on the PDF (page ${q.pdf_page || 1}) and select the correct answer:`
          : `<strong>✍️ BÀI TẬP THỰC HÀNH (DRILL)</strong> - Đọc đề trên sách PDF (trang ${q.pdf_page || 1}) và chọn đáp án chính xác:`;
      }
    } else if (isPrinceton) {
      DOM.responseInstruction.innerHTML = isEn
        ? '<strong>🎯 THE PRINCETON REVIEW ADVANCED SAT</strong> - Read the question &amp; options on the left PDF viewer, then select A, B, C, or D below:'
        : '<strong>🎯 THE PRINCETON REVIEW ADVANCED SAT</strong> - Đọc đề bài &amp; các lựa chọn trên PDF Viewer bên trái, sau đó chọn đáp án A, B, C, D bên dưới:';
    } else if (isEqbActive) {
      DOM.responseInstruction.innerHTML = isEn
        ? `<strong>🏛️ SAT SUITE QUESTION BANK (${escapeHtml(q.difficulty || "Medium/Hard")})</strong> - Read the passage on the PDF (page ${q.pdf_page || 1}) and select the best answer:`
        : `<strong>🏛️ NGÂN HÀNG CÂU HỎI COLLEGE BOARD (${escapeHtml(q.difficulty || "Medium/Hard")})</strong> - Đọc đoạn trích trên PDF bên trái (trang ${q.pdf_page || 1}) và chọn đáp án đúng:`;
    } else if (q.category === "example") {
      DOM.responseInstruction.innerHTML = isEn
        ? `<strong>💡 WORKED EXAMPLE</strong>${labelMeta} - Read the example in the PDF booklet on the left and analyze Erica Meltzer's approach:`
        : `<strong>💡 VÍ DỤ MINH HỌA (WORKED EXAMPLE)</strong>${labelMeta} - Đọc ví dụ trên trang sách PDF bên trái và cùng phân tích phương pháp của Erica Meltzer:`;
    } else if (q.category === "practice") {
      DOM.responseInstruction.innerHTML = isEn
        ? `<strong>✍️ PRACTICE DRILL</strong>${labelMeta} - Read the question in the PDF booklet on the left and select the correct answer:`
        : `<strong>✍️ BÀI TẬP THỰC HÀNH</strong>${labelMeta} - Đọc đề bài trên trang sách PDF bên trái và chọn đáp án đúng:`;
    } else {
      DOM.responseInstruction.textContent = isEn
        ? 'Read the question on the left PDF page and select the correct answer:'
        : 'Đọc đề bài trên trang sách PDF bên trái và chọn đáp án đúng:';
    }
  }

  // Interactive Reading Passage & R&W Keyword Highlighter Card
  renderPassageCard(q);

  // Question Stem Box (for Math problems when Passage Card isn't active)
  if (DOM.questionStemBox && DOM.questionStemText) {
    const qStem = q.prompt || q.question || "";
    const passageVisible = !document.getElementById("passage-card")?.classList.contains("hidden");
    if (!passageVisible && App.activeTestId === "panda-math" && qStem.trim()) {
      DOM.questionStemText.innerHTML = escapeHtml(qStem);
      DOM.questionStemBox.classList.remove("hidden");
    } else {
      DOM.questionStemBox.classList.add("hidden");
    }
  }

  // Mark for review
  DOM.chkMarkReview.checked = !!qState.marked;
  DOM.markReviewLabel.classList.toggle("marked", !!qState.marked);

  // PDF Page Sync & Dynamic Drive Booklet
  if (DOM.pdfSyncPageNum) DOM.pdfSyncPageNum.textContent = q.pdf_page;
  if (DOM.inputPdfPage) DOM.inputPdfPage.value = q.pdf_page;
  if (App.pdfViewerMode === "local") {
    navigatePdf(q.pdf_page);
  }
  const qDriveId = q.pdf_drive_id || (App.activeTest && App.activeTest.pdfDriveId);
  const qPreviewUrl = q.pdf_preview_url || (App.activeTest && App.activeTest.pdfPreviewUrl);
  if (DOM.pdfFrame && qDriveId && qPreviewUrl) {
    if (!DOM.pdfFrame.src || !DOM.pdfFrame.src.includes(qDriveId)) {
      DOM.pdfFrame.src = qPreviewUrl;
    }
  }

  // Excerpt Accordion (optional)
  if (DOM.excerptPassage) DOM.excerptPassage.textContent = (q.passage || "Xem văn bản trên trang đề thi PDF bên trái.").replace(/\[\[\/?u\]\]/g, "");
  if (DOM.excerptPrompt) DOM.excerptPrompt.textContent = q.prompt || "";

  // Render Response Mode: Multiple-Choice or Grid-in
  const examActiveUnsubmitted = isExamUnsubmitted();
  const isFinished = examActiveUnsubmitted
    ? false
    : ((qState.status && (qState.status.startsWith("mastered") || qState.status === "missed")) || !!qState.reviewAllHints);

  // Question Header Instruction & Mark for Review visibility (Hidden after trial & error is completed)
  if (DOM.questionTopBar) {
    DOM.questionTopBar.classList.toggle("hidden", isFinished);
  }
  if (DOM.qActionRow) {
    DOM.qActionRow.classList.toggle("hidden", isFinished);
  }

  if (q.is_grid_in) {
    DOM.mcqResponseArea.classList.add("hidden");
    DOM.gridinResponseArea.classList.remove("hidden");
    const examVal = (App.studentState.exam_selections || {})[q.id];
    DOM.gridinInput.value = examActiveUnsubmitted
      ? (examVal !== undefined ? examVal : "")
      : ((qState.attempts && qState.attempts.length > 0) ? qState.attempts[qState.attempts.length - 1] : "");
    DOM.gridinInput.disabled = isFinished;
    renderGridInSolution(q, qState, isFinished);
  } else {
    DOM.gridinResponseArea.classList.add("hidden");
    DOM.mcqResponseArea.classList.remove("hidden");
    renderOptions(q, qState, isFinished);
  }

  // Attempt tracker & Slots
  renderAttemptSlots(q, qState);

  // Progressive Hints
  renderHints(q, qState);

  // Visual Thinking Diagram (Mermaid) - Revealed when trial & error is finished
  renderMermaidDiagram(q, isFinished);

  // Exam Simulation Mode bar + Smart Inline Quick Reflection + Key Takeaway
  renderExamModeState(q, qState, isFinished);
  renderQuickTakeawayAndSmartAar(q, qState, isFinished);

  // Math typesetting
  if (window.renderMathInElement) {
    window.renderMathInElement(document.getElementById("pane-content"), {
      delimiters: [
        {left: '$$', right: '$$', display: true},
        {left: '$', right: '$', display: false},
        {left: '\\(', right: '\\)', display: false},
        {left: '\\[', right: '\\]', display: true}
      ],
      throwOnError: false
    });
  }

  // Disable check button until selected
  DOM.btnCheckAnswer.disabled = true;

  // Auto-sync timer based on practice vs review mode
  syncTimerState();
}
window.renderCurrentQuestion = renderCurrentQuestion;

function renderGridInSolution(q, qState, isFinished) {
  let solBox = document.getElementById("gridin-solution-box");
  if (!solBox) {
    solBox = document.createElement("div");
    solBox.id = "gridin-solution-box";
    DOM.gridinResponseArea.appendChild(solBox);
  }
  if (!isFinished) {
    solBox.className = "hidden";
    solBox.innerHTML = "";
    return;
  }
  solBox.className = "gridin-solution-card";
  const isEn = (App.currentLang === "en");
  const trapErrors = q.grid_in_explanation?.trap_errors || (isEn ? "Double check unit conversions, decimal rounding, and question constraints." : "Cẩn thận kiểm tra các bẫy đổi đơn vị, làm tròn số thập phân, hoặc điều kiện bài toán.");
  const steps = q.solution_steps || q.pooe_breakdown || (isEn ? "See detailed step-by-step solution and mathematical derivations on the hint board." : "Xem lời giải chi tiết và các bước biến đổi trên bảng gợi ý.");
  
  solBox.innerHTML = `
    <div class="gridin-badge-line">
      <span class="gridin-correct-tag"><span class="badge-icon">✅</span> ${isEn ? "OFFICIAL CORRECT ANSWER:" : "ĐÁP ÁN ĐÚNG CHUẨN:"} <strong>${escapeHtml(q.correct_answer)}</strong></span>
    </div>
    <div class="gridin-section">
      <div class="gridin-sec-header">💡 ${isEn ? "DETAILED SOLUTION & DERIVATIONS:" : "CÁCH GIẢI CHI TIẾT & BƯỚC TÍNH:"}</div>
      <div class="gridin-sec-body">${escapeHtml(steps)}</div>
    </div>
    <div class="gridin-section gridin-trap">
      <div class="gridin-sec-header trap-header">⚠️ ${isEn ? "WHY OTHER RESULTS ARE WRONG / TRAP ANALYSIS:" : "TẠI SAO CÁC KẾT QUẢ KHÁC BỊ SAI / LỖI BẪY:"}</div>
      <div class="gridin-sec-body">${escapeHtml(trapErrors)}</div>
    </div>
  `;
}

function renderOptions(q, qState, isFinished) {
  DOM.optionsContainer.innerHTML = "";
  if (isFinished === undefined) {
    isFinished = (qState.status && (qState.status.startsWith("mastered") || qState.status === "missed")) || !!qState.reviewAllHints;
  }
  const eliminated = qState.eliminated || [];
  const isEn = (App.currentLang === "en");
  const isPrinceton = (App.activeTestId === "princeton-advanced" || App.activeTestId === "princetonadvanced");

  const defaultKeys = ["A", "B", "C", "D"];
  const rawOpts = (q.options && q.options.length > 0)
    ? q.options
    : defaultKeys.map(k => ({ key: k, text: isEn ? `Choice ${k}` : `Lựa chọn ${k}` }));

  const opts = rawOpts.map((opt, idx) => {
    if (typeof opt === "string") {
      const k = defaultKeys[idx] || String.fromCharCode(65 + idx);
      return { key: k, id: k, text: opt };
    }
    const k = opt.key || opt.id || defaultKeys[idx] || String.fromCharCode(65 + idx);
    const txt = (opt.text !== undefined && opt.text !== null) ? String(opt.text) : (opt.value || opt.val || "");
    return { ...opt, key: k, id: k, text: txt };
  });

  opts.forEach(opt => {
    const row = document.createElement("div");
    row.className = "option-row";
    row.dataset.key = opt.key;

    if (eliminated.includes(opt.key)) {
      row.classList.add("eliminated");
    }

    const isCorrect = (opt.key === q.correct_answer);
    const examMode = isExamUnsubmitted();
    const examPick = examMode ? ((App.studentState.exam_selections || {})[q.id] || null) : null;

    if (examMode) {
      if (examPick === opt.key) {
        row.classList.add("exam-selected");
      }
    } else if (isFinished) {
      if (isCorrect) {
        row.classList.add("correct");
      } else if (qState.attempts && qState.attempts.includes(opt.key)) {
        row.classList.add("wrong");
      }
    } else if (qState.attempts && qState.attempts.includes(opt.key)) {
      row.classList.add("wrong");
    }

    const isEliminated = eliminated.includes(opt.key);
    let optText;
    if (isPrinceton) {
      optText = isEn ? `Choice ${opt.key}` : `Đáp án ${opt.key}`;
    } else {
      const defaultVi = `Lựa chọn ${opt.key}`;
      const defaultEn = `Choice ${opt.key}`;
      if (opt.text && opt.text.trim() && opt.text !== opt.key && opt.text !== defaultVi && opt.text !== defaultEn) {
        optText = opt.text;
      } else {
        optText = isEn ? `Choice ${opt.key}` : `Lựa chọn ${opt.key}`;
      }
    }

    const strikeTitle = isEliminated
      ? (isEn ? `Restore option ${opt.key}` : `Khôi phục phương án ${opt.key}`)
      : (isEn ? `Eliminate option ${opt.key} (Alt+X)` : `Gạch bỏ phương án ${opt.key} (Eliminate)`);

    row.innerHTML = `
      <div class="option-header-row">
        <div class="option-bubble">${opt.key}</div>
        <div class="option-text-wrap font-medium">${escapeHtml(optText)}</div>
        ${!isFinished ? `<button type="button" class="btn-strike-option ${isEliminated ? 'is-eliminated' : ''}" title="${strikeTitle}">⨉</button>` : ''}
      </div>
    `;

    // Render explanation for every option (why right / why wrong) when finished
    if (isFinished && q.option_explanations && q.option_explanations[opt.key]) {
      const rawExp = q.option_explanations[opt.key] || "";
      const expText = String(rawExp).replace(/ — /g, " - ").replace(/ —/g, " -").replace(/—/g, "-");
      const expDiv = document.createElement("div");
      expDiv.className = `option-explanation-card ${isCorrect ? 'exp-correct' : 'exp-wrong'}`;
      
      const badgeLabel = isCorrect
        ? (isEn ? "✅ CORRECT ANSWER" : "✅ ĐÁP ÁN ĐÚNG")
        : (isEn ? "❌ WHY INCORRECT / ELIMINATED" : "❌ TẠI SAO SAI / BỊ LOẠI");
      
      expDiv.innerHTML = `
        <div class="exp-badge-line">
          <span class="exp-badge-tag ${isCorrect ? 'tag-correct' : 'tag-wrong'}">${badgeLabel}</span>
        </div>
        <div class="exp-text-content">${escapeHtml(expText)}</div>
      `;
      row.appendChild(expDiv);
    }

    // Click option to select
    row.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-strike-option")) return;
      if (isFinished) return;
      if (row.classList.contains("eliminated")) return;

      if (isExamUnsubmitted()) {
        document.querySelectorAll(".option-row").forEach(r => r.classList.remove("selected", "exam-selected"));
        row.classList.add("exam-selected");
        App.selectedChoice = opt.key;
        if (!App.studentState.exam_selections) App.studentState.exam_selections = {};
        App.studentState.exam_selections[q.id] = opt.key;
        saveLocalState();
        updateExamProgressBar();
        return;
      }

      if (qState.justChecked) {
        qState.justChecked = false;
        saveLocalState();
        syncTimerState();
      }

      document.querySelectorAll(".option-row").forEach(r => r.classList.remove("selected"));
      row.classList.add("selected");
      App.selectedChoice = opt.key;
      DOM.btnCheckAnswer.disabled = false;
    });

    // Eliminator strike action (Directly integrated on options A, B, C, D)
    const btnStrike = row.querySelector(".btn-strike-option");
    if (btnStrike) {
      btnStrike.addEventListener("click", (e) => {
        e.stopPropagation();
        row.classList.toggle("eliminated");
        const nowEliminated = row.classList.contains("eliminated");
        btnStrike.classList.toggle("is-eliminated", nowEliminated);
        btnStrike.title = nowEliminated ? `Khôi phục phương án ${opt.key}` : `Gạch bỏ phương án ${opt.key} (Eliminate)`;

        if (nowEliminated) {
          if (row.classList.contains("selected")) {
            row.classList.remove("selected");
            App.selectedChoice = null;
            DOM.btnCheckAnswer.disabled = true;
          }
          if (!qState.eliminated) qState.eliminated = [];
          if (!qState.eliminated.includes(opt.key)) qState.eliminated.push(opt.key);
        } else {
          qState.eliminated = (qState.eliminated || []).filter(k => k !== opt.key);
        }
        App.studentState.attempts[q.id] = qState;
        saveLocalState();
      });
    }

    DOM.optionsContainer.appendChild(row);
  });
}

function renderAttemptSlots(q, qState) {
  const attempts = qState.attempts || [];
  const status = qState.status || "unanswered";
  const eff = qState.efficiency || 0;
  const isEn = (App.currentLang === "en");

  if (DOM.slotL1) {
    const nameEl = DOM.slotL1.querySelector(".slot-name");
    if (nameEl) nameEl.textContent = isEn ? "Attempt 1" : "Lần 1";
  }
  if (DOM.slotL2) {
    const nameEl = DOM.slotL2.querySelector(".slot-name");
    if (nameEl) nameEl.textContent = isEn ? "Attempt 2" : "Lần 2";
  }
  if (DOM.slotL3) {
    const nameEl = DOM.slotL3.querySelector(".slot-name");
    if (nameEl) nameEl.textContent = isEn ? "Attempt 3" : "Lần 3";
  }

  const setSlot = (slotEl, idx) => {
    const textEl = slotEl.querySelector(".slot-text");
    if (attempts.length > idx) {
      textEl.textContent = attempts[idx];
      if (status.startsWith("mastered") && idx === attempts.length - 1) {
        textEl.className = "slot-text correct";
      } else {
        textEl.className = "slot-text wrong";
      }
    } else {
      textEl.textContent = "-";
      textEl.className = "slot-text";
    }
  };

  setSlot(DOM.slotL1, 0);
  setSlot(DOM.slotL2, 1);
  setSlot(DOM.slotL3, 2);

  if (DOM.effBadge) {
    const lbl = isEn ? "Efficiency: " : "Hiệu suất: ";
    DOM.effBadge.innerHTML = `${lbl}<strong id="eff-val">${Math.round(eff * 100)}%</strong>`;
    DOM.effVal = document.getElementById("eff-val");
  } else if (DOM.effVal) {
    DOM.effVal.textContent = `${Math.round(eff * 100)}%`;
  }

  // Status Alert
  if (status === "mastered_l1") {
    showAlert(true, isEn ? "🎉 Correct! Solved on Attempt 1 (100% efficiency)." : "🎉 Chính xác! Em đã làm đúng ngay Lần 1 (Hiệu suất 100%).");
  } else if (status === "mastered_l2") {
    showAlert(true, isEn ? "✅ Great job! Solved on Attempt 2 (66.7% efficiency)." : "✅ Rất tốt! Em đã làm đúng ở Lần 2 (Hiệu suất 66.7%).");
  } else if (status === "mastered_l3") {
    showAlert(true, isEn ? "✅ Correct on Attempt 3 (33.3% efficiency). Review hints to reinforce mastery." : "✅ Đúng ở Lần 3 (Hiệu suất 33.3%). Xem lại gợi ý để nắm chắc kiến thức.");
  } else if (status === "missed") {
    showAlert(false, isEn ? `❌ Incorrect after 3 attempts. Correct answer is [${q.correct_answer}]. Logged to Error Notebook.` : `❌ Chưa chính xác sau 3 lần. Đáp án đúng là [${q.correct_answer}]. Hãy ghi lại vào Sổ thử & được.`);
  } else if (status.startsWith("retry")) {
    const left = 3 - attempts.length;
    showAlert(false, isEn ? `⚠️ Incorrect. You have ${left} attempts remaining. Hints unlocked below!` : `⚠️ Chưa chính xác. Em còn ${left} lần thử. Đã mở gợi ý bên dưới!`);
  } else {
    DOM.statusAlert.className = "status-alert hidden";
  }
}

function showAlert(isSuccess, text) {
  DOM.statusAlert.className = `status-alert ${isSuccess ? "success" : "wrong"}`;
  DOM.alertIcon.textContent = isSuccess ? "✅" : "❌";
  DOM.alertText.textContent = text;
}

function renderHints(q, qState) {
  const attempts = qState.attempts || [];
  const isFinished = (qState.status.startsWith("mastered") || qState.status === "missed") || !!qState.reviewAllHints;
  const isEn = (App.currentLang === "en");

  // Update Accordion Header Titles
  if (DOM.hintHead1) {
    const tEl = DOM.hintHead1.querySelector(".hint-title");
    if (tEl) tEl.textContent = isEn ? "💡 Tier 1: Context Clues & Orientation" : "💡 Tầng 1: Định hướng bối cảnh & Tư duy tổng quan";
  }
  if (DOM.hintHead2) {
    const tEl = DOM.hintHead2.querySelector(".hint-title");
    if (tEl) tEl.textContent = isEn ? "🔍 Tier 2: Structural Clues & POOE Elimination" : "🔍 Tầng 2: Manh mối cấu trúc & Phân tích loại trừ";
  }
  if (DOM.hintHead3) {
    const tEl = DOM.hintHead3.querySelector(".hint-title");
    if (tEl) tEl.textContent = isEn ? "🎯 Tier 3: Core Rationale & Detailed Solution" : "🎯 Tầng 3: Chốt phương pháp & Lời giải chi tiết";
  }
  if (DOM.hintHead4) {
    const tEl = DOM.hintHead4.querySelector(".hint-title");
    if (tEl) tEl.textContent = isEn ? "✨ Tier 4: Strategic Tip & Desmos Shortcut" : "✨ Tầng 4: Chiến thuật độc quyền & Mẹo Desmos";
  }

  // Tier 1: Định hướng bối cảnh & Tư duy tổng quan (Mở sau Lần 1 hoặc khi hoàn thành)
  if (attempts.length >= 1 || isFinished) {
    DOM.hintText1.innerHTML = formatMarkdownHints(q.tier1_hint || q.level1_tip || (isEn ? "Identify key keywords and contextual logic in the passage." : "Xác định từ khóa trọng tâm và logic ngữ cảnh của câu hỏi."));
    DOM.hintContent1.classList.remove("collapsed");
    DOM.hintCard1.classList.add("unlocked");
  } else {
    DOM.hintText1.textContent = isEn ? "🔒 Complete Attempt 1 to unlock Context Clues orientation." : "🔒 Thử sức Lần 1 để mở khóa gợi ý định hướng bối cảnh.";
    DOM.hintContent1.classList.add("collapsed");
    DOM.hintCard1.classList.remove("unlocked");
  }

  // Tier 2: Manh mối cấu trúc & Phân tích loại trừ (Mở sau Lần 2 hoặc khi hoàn thành)
  if (attempts.length >= 2 || isFinished) {
    DOM.hintText2.innerHTML = formatMarkdownHints(q.tier2_hint || q.level2_hint || (isEn ? "Apply Process of Elimination (POOE) and analyze structural contrasts." : "Áp dụng phương pháp loại trừ và phân tích cấu trúc đối chiếu."));
    DOM.hintContent2.classList.remove("collapsed");
    DOM.hintCard2.classList.add("unlocked");
  } else {
    DOM.hintText2.textContent = isEn ? "🔒 Complete Attempt 2 to unlock Structural Clues & POOE elimination." : "🔒 Thử sức Lần 2 để mở khóa manh mối cấu trúc & loại trừ phương án sai.";
    DOM.hintContent2.classList.add("collapsed");
    DOM.hintCard2.classList.remove("unlocked");
  }

  // Tier 3: Chốt phương pháp & Lời giải chi tiết (Mở sau Lần 3 hoặc khi hoàn thành)
  if (attempts.length >= 3 || isFinished) {
    let sol = q.tier3_hint || q.level3_solution || (isEn ? "Method lock: Compare directly with core hypotheses in the question." : "Chốt phương pháp: So sánh trực tiếp với giả thiết cốt lõi trong đề.");
    if (isFinished) {
      const correctLbl = isEn ? "Correct Answer" : "Đáp án đúng";
      sol = `<strong>${correctLbl}: <span class="correct-highlight">[${q.correct_answer}]</span></strong><br><br>${formatMarkdownHints(sol)}`;
    } else {
      sol = formatMarkdownHints(sol);
    }
    DOM.hintText3.innerHTML = sol;
    DOM.hintContent3.classList.remove("collapsed");
    DOM.hintCard3.classList.add("unlocked");
  } else {
    DOM.hintText3.textContent = isEn ? "🔒 Unlocked after 3 attempts or upon answering correctly." : "🔒 Mở khóa chốt phương pháp sau 3 lần thử hoặc khi làm đúng.";
    DOM.hintContent3.classList.add("collapsed");
    DOM.hintCard3.classList.remove("unlocked");
  }

  // Tier 4: Strategic Tip & Công thức chuẩn College Board / Princeton Review (Mở khi làm đúng hoặc hoàn thành)
  if (DOM.hintCard4) {
    if (isFinished) {
      let content = "";
      if (q.princeton_strategy) {
        content += `<p style="margin-bottom: 8px;"><strong>${isEn ? '🎯 Princeton Review Strategy:' : '🎯 Chiến thuật Princeton Review:'}</strong> ${escapeHtml(q.princeton_strategy)}</p>`;
      }
      if (q.target_clue) {
        content += `<p style="margin-bottom: 8px;"><strong>${isEn ? '🔍 Clue Analysis & Target:' : '🔍 Phân tích Manh mối & Target:'}</strong> ${escapeHtml(q.target_clue)}</p>`;
      }
      if (q.pro_tip) {
        content += `<p style="margin-bottom: 8px;"><strong>${isEn ? '💡 Pro-Tip Shortcut:' : '💡 Mẹo độc quyền Pro-Tip:'}</strong> ${escapeHtml(q.pro_tip)}</p>`;
      }
      if (!content) {
        content = `<strong>${isEn ? '✨ Strategic Tip:' : '✨ Chiến thuật College Board:'}</strong><br>${escapeHtml(q.strategic_tip || (isEn ? "Master core grammar and math rules." : "Nắm vững quy tắc và công thức toán / ngữ pháp cốt lõi."))}`;
      }
      DOM.hintText4.innerHTML = content;
      DOM.hintContent4.classList.remove("collapsed");
      DOM.hintCard4.classList.add("unlocked");
    } else {
      DOM.hintText4.textContent = isEn ? "🔒 Complete this question to unlock strategic pro-tips and shortcuts." : "🔒 Hoàn thành câu hỏi để mở khóa phân tích chiến thuật & mẹo độc quyền Princeton Review.";
      DOM.hintContent4.classList.add("collapsed");
      DOM.hintCard4.classList.remove("unlocked");
    }
  }
}

// ================= MERMAID POP-UP MODAL & PAN-ZOOM CONTROLLER =================
const MermaidPanZoom = {
  baseW: 800,
  baseH: 600,
  panX: 0,
  panY: 0,
  scale: 1,
  fitScale: 1,
  minScale: 0.1,
  maxScale: 6.0,
  isDragging: false,
  isPinching: false,
  activePointers: new Map(),
  dragStart: { x: 0, y: 0 },
  panStart: { x: 0, y: 0 },
  initialPinchDist: 0,
  initialPinchMid: { x: 0, y: 0 },
  initialPinchScale: 1,
  initialPinchPan: { x: 0, y: 0 },
  transitionTimer: null,
  isInitialized: false,

  init() {
    if (this.isInitialized || !DOM.mermaidViewport || !DOM.mermaidCanvas) return;
    this.isInitialized = true;

    // Mouse wheel zooming centered at mouse pointer
    DOM.mermaidViewport.addEventListener("wheel", (e) => {
      e.preventDefault();
      const rect = DOM.mermaidViewport.getBoundingClientRect();
      const focusX = e.clientX - rect.left;
      const focusY = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.15 : (1 / 1.15);
      this.zoomBy(factor, focusX, focusY, false);
    }, { passive: false });

    // Pointer events (unifies Mouse drag and Touch pinch/pan on all devices)
    DOM.mermaidViewport.addEventListener("pointerdown", (e) => {
      try {
        DOM.mermaidViewport.setPointerCapture(e.pointerId);
      } catch (_) {}
      this.onPointerDown(e);
    });

    DOM.mermaidViewport.addEventListener("pointermove", (e) => {
      this.onPointerMove(e);
    });

    const pointerEnd = (e) => {
      try {
        if (DOM.mermaidViewport.hasPointerCapture(e.pointerId)) {
          DOM.mermaidViewport.releasePointerCapture(e.pointerId);
        }
      } catch (_) {}
      this.onPointerUp(e);
    };

    DOM.mermaidViewport.addEventListener("pointerup", pointerEnd);
    DOM.mermaidViewport.addEventListener("pointercancel", pointerEnd);

    // Safari iOS gesture prevention to avoid bouncing the whole page
    DOM.mermaidViewport.addEventListener("gesturestart", (e) => e.preventDefault());
    DOM.mermaidViewport.addEventListener("gesturechange", (e) => e.preventDefault());
    DOM.mermaidViewport.addEventListener("gestureend", (e) => e.preventDefault());

    // Double-click to toggle fit vs zoom in
    DOM.mermaidViewport.addEventListener("dblclick", (e) => {
      e.preventDefault();
      const rect = DOM.mermaidViewport.getBoundingClientRect();
      const focusX = e.clientX - rect.left;
      const focusY = e.clientY - rect.top;
      if (Math.abs(this.scale - this.fitScale) / (this.fitScale || 1) < 0.15) {
        this.zoomTo(this.fitScale * 1.8, focusX, focusY, true);
      } else {
        this.fitToView(true);
      }
    });

    // Toolbar controls
    if (DOM.btnMmZoomIn) {
      DOM.btnMmZoomIn.addEventListener("click", (e) => {
        e.stopPropagation();
        const rect = DOM.mermaidViewport.getBoundingClientRect();
        this.zoomBy(1.25, rect.width / 2, rect.height / 2, true);
      });
    }

    if (DOM.btnMmZoomOut) {
      DOM.btnMmZoomOut.addEventListener("click", (e) => {
        e.stopPropagation();
        const rect = DOM.mermaidViewport.getBoundingClientRect();
        this.zoomBy(1 / 1.25, rect.width / 2, rect.height / 2, true);
      });
    }

    if (DOM.btnMmZoomReset) {
      DOM.btnMmZoomReset.addEventListener("click", (e) => {
        e.stopPropagation();
        this.fitToView(true);
      });
    }

    // Auto re-fit on window resize if modal is visible
    window.addEventListener("resize", () => {
      if (DOM.modalMermaid && !DOM.modalMermaid.classList.contains("hidden")) {
        this.fitToView(false);
      }
    });
  },

  initDiagram(baseW, baseH) {
    this.baseW = Math.max(100, baseW || 800);
    this.baseH = Math.max(100, baseH || 600);
    this.activePointers.clear();
    this.isDragging = false;
    this.isPinching = false;
    if (DOM.mermaidViewport) {
      DOM.mermaidViewport.classList.remove("is-dragging");
    }
    // Delay 1 frame to ensure DOM layout / modal visibility is ready
    requestAnimationFrame(() => {
      this.fitToView(false);
    });
  },

  fitToView(smooth = false) {
    if (!DOM.mermaidViewport || !DOM.mermaidCanvas) return;
    const vpW = DOM.mermaidViewport.clientWidth || 800;
    const vpH = DOM.mermaidViewport.clientHeight || 500;

    // 48px padding (24px each side) for comfortable breathing room
    const padding = 48;
    const availW = Math.max(100, vpW - padding);
    const availH = Math.max(100, vpH - padding);

    const scaleX = availW / this.baseW;
    const scaleY = availH / this.baseH;

    // Diagram fits 100% visible on screen; cap at 1.25x so tiny diagrams aren't blown up
    this.fitScale = Math.min(scaleX, scaleY, 1.25);
    this.scale = this.fitScale;

    // Set zoom boundaries
    this.minScale = Math.max(0.1, this.fitScale * 0.35);
    this.maxScale = Math.max(4.0, this.fitScale * 5.0);

    // Center in viewport
    const renderedW = this.baseW * this.scale;
    const renderedH = this.baseH * this.scale;
    this.panX = (vpW - renderedW) / 2;
    this.panY = (vpH - renderedH) / 2;

    this.applyTransform(smooth);
  },

  zoomBy(factor, focusX, focusY, smooth = false) {
    this.zoomTo(this.scale * factor, focusX, focusY, smooth);
  },

  zoomTo(targetScale, focusX, focusY, smooth = false) {
    const clampedScale = Math.max(this.minScale, Math.min(this.maxScale, targetScale));
    if (Math.abs(clampedScale - this.scale) < 0.0001) return;

    const r = clampedScale / this.scale;
    this.panX = focusX - (focusX - this.panX) * r;
    this.panY = focusY - (focusY - this.panY) * r;
    this.scale = clampedScale;

    this.applyTransform(smooth);
  },

  applyTransform(smooth = false) {
    if (!DOM.mermaidCanvas) return;
    if (smooth) {
      DOM.mermaidCanvas.classList.add("smooth-transition");
      clearTimeout(this.transitionTimer);
      this.transitionTimer = setTimeout(() => {
        if (DOM.mermaidCanvas) {
          DOM.mermaidCanvas.classList.remove("smooth-transition");
        }
      }, 260);
    } else {
      DOM.mermaidCanvas.classList.remove("smooth-transition");
    }

    DOM.mermaidCanvas.style.transform = `translate3d(${this.panX.toFixed(2)}px, ${this.panY.toFixed(2)}px, 0) scale(${this.scale.toFixed(4)})`;
    this.updateZoomDisplay();
  },

  updateZoomDisplay() {
    if (!DOM.mmZoomLevel) return;
    const pct = Math.round((this.scale / (this.fitScale || 1)) * 100);
    DOM.mmZoomLevel.textContent = `${pct}%`;
  },

  onPointerDown(e) {
    this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.activePointers.size === 1) {
      this.isDragging = true;
      this.dragStart = { x: e.clientX, y: e.clientY };
      this.panStart = { x: this.panX, y: this.panY };
      if (DOM.mermaidViewport) DOM.mermaidViewport.classList.add("is-dragging");
    } else if (this.activePointers.size === 2) {
      this.isDragging = false;
      this.isPinching = true;
      const pts = Array.from(this.activePointers.values());
      this.initialPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const rect = DOM.mermaidViewport.getBoundingClientRect();
      this.initialPinchMid = {
        x: (pts[0].x + pts[1].x) / 2 - rect.left,
        y: (pts[0].y + pts[1].y) / 2 - rect.top
      };
      this.initialPinchScale = this.scale;
      this.initialPinchPan = { x: this.panX, y: this.panY };
    }
  },

  onPointerMove(e) {
    if (!this.activePointers.has(e.pointerId)) return;
    this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (this.isPinching && this.activePointers.size === 2) {
      const pts = Array.from(this.activePointers.values());
      const currentDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const rect = DOM.mermaidViewport.getBoundingClientRect();
      const currentMid = {
        x: (pts[0].x + pts[1].x) / 2 - rect.left,
        y: (pts[0].y + pts[1].y) / 2 - rect.top
      };

      if (this.initialPinchDist > 5) {
        const pinchFactor = currentDist / this.initialPinchDist;
        let targetScale = this.initialPinchScale * pinchFactor;
        targetScale = Math.max(this.minScale, Math.min(this.maxScale, targetScale));
        const r = targetScale / this.initialPinchScale;
        this.scale = targetScale;
        this.panX = this.initialPinchMid.x - (this.initialPinchMid.x - this.initialPinchPan.x) * r + (currentMid.x - this.initialPinchMid.x);
        this.panY = this.initialPinchMid.y - (this.initialPinchMid.y - this.initialPinchPan.y) * r + (currentMid.y - this.initialPinchMid.y);
        this.applyTransform(false);
      }
    } else if (this.isDragging && this.activePointers.size === 1) {
      const dx = e.clientX - this.dragStart.x;
      const dy = e.clientY - this.dragStart.y;
      this.panX = this.panStart.x + dx;
      this.panY = this.panStart.y + dy;
      this.applyTransform(false);
    }
  },

  onPointerUp(e) {
    this.activePointers.delete(e.pointerId);
    if (this.activePointers.size === 0) {
      this.isDragging = false;
      this.isPinching = false;
      if (DOM.mermaidViewport) DOM.mermaidViewport.classList.remove("is-dragging");
    } else if (this.activePointers.size === 1) {
      this.isPinching = false;
      this.isDragging = true;
      const rem = Array.from(this.activePointers.values())[0];
      this.dragStart = { x: rem.x, y: rem.y };
      this.panStart = { x: this.panX, y: this.panY };
    }
  }
};

async function openMermaidModal() {
  const q = App.currentQuestion;
  if (!q || !q.mermaid_diagram || !q.mermaid_diagram.trim()) return;

  const isEn = (App.currentLang === "en");
  const qIndex = App.currentIndex + 1;
  const modTitle = DOM.selectModule ? DOM.selectModule.options[DOM.selectModule.selectedIndex].text.split("(")[0].trim() : App.activeModuleCode;

  if (DOM.mermaidModalTitle) {
    DOM.mermaidModalTitle.textContent = isEn ? `${modTitle} • Q${qIndex}: ${q.topic || 'Visual Logic Mindmap'}` : `${modTitle} • Câu ${qIndex}: ${q.topic || 'Sơ đồ tư duy logic'}`;
  }

  if (DOM.modalMermaid) {
    DOM.modalMermaid.classList.remove("hidden");
  }

  MermaidPanZoom.init();
  await renderMermaidDiagramContent(q);
}
window.openMermaidModal = openMermaidModal;

function toggleMermaidFullscreen() {
  const modal = DOM.modalMermaid;
  const card = DOM.mermaidModalCard;
  if (!modal || !card) return;

  const isEn = (App.currentLang === "en");
  const isFs = card.classList.contains("is-fullscreen") || document.fullscreenElement != null;

  if (!isFs) {
    card.classList.add("is-fullscreen");
    modal.classList.add("is-fullscreen");
    if (DOM.btnMmFullscreen) DOM.btnMmFullscreen.classList.add("is-active");
    if (DOM.mmFsIcon) DOM.mmFsIcon.textContent = "🗗";
    if (DOM.mmFsText) DOM.mmFsText.textContent = isEn ? "Exit Fullscreen" : "Thu nhỏ";
    if (DOM.btnMmFullscreen) DOM.btnMmFullscreen.title = isEn ? "Exit Fullscreen (Esc or F11)" : "Thoát toàn màn hình (Esc hoặc F11)";

    try {
      if (modal.requestFullscreen) {
        modal.requestFullscreen().catch(() => {});
      } else if (modal.webkitRequestFullscreen) {
        modal.webkitRequestFullscreen();
      }
    } catch (_) {}
  } else {
    card.classList.remove("is-fullscreen");
    modal.classList.remove("is-fullscreen");
    if (DOM.btnMmFullscreen) DOM.btnMmFullscreen.classList.remove("is-active");
    if (DOM.mmFsIcon) DOM.mmFsIcon.textContent = "⛶";
    if (DOM.mmFsText) DOM.mmFsText.textContent = isEn ? "Fullscreen" : "Toàn màn hình";
    if (DOM.btnMmFullscreen) DOM.btnMmFullscreen.title = isEn ? "Enter Fullscreen (F11)" : "Phóng to toàn màn hình (F11)";

    try {
      if (document.fullscreenElement) {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      }
    } catch (_) {}
  }

  setTimeout(() => {
    MermaidPanZoom.fitToView(true);
  }, 120);
}

function closeMermaidModal() {
  if (DOM.modalMermaid) {
    if (document.fullscreenElement) {
      try {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
      } catch (_) {}
    }
    if (DOM.mermaidModalCard) DOM.mermaidModalCard.classList.remove("is-fullscreen");
    DOM.modalMermaid.classList.remove("is-fullscreen");
    if (DOM.btnMmFullscreen) DOM.btnMmFullscreen.classList.remove("is-active");
    if (DOM.mmFsIcon) DOM.mmFsIcon.textContent = "⛶";
    if (DOM.mmFsText) DOM.mmFsText.textContent = "Toàn màn hình";
    DOM.modalMermaid.classList.add("hidden");
  }
}

function sanitizeMermaidDiagram(rawCode) {
  if (!rawCode || typeof rawCode !== "string") return rawCode || "";
  let clean = rawCode.trim();

  // Safely quote unquoted edge labels containing parentheses: e.g. -->|label (with parens)| -> -->|"label (with parens)"|
  clean = clean.replace(/(\|)([^\|\r\n]*[\(\)][^\|\r\n]*)(\|)/g, (match, p1, content, p3) => {
    let text = content.trim();
    if (text.startsWith('"') && text.endsWith('"')) {
      return `|${text}|`;
    }
    text = text.replace(/"/g, "'");
    return `|"${text}"|`;
  });

  return clean;
}

async function renderMermaidDiagramContent(q) {
  if (!DOM.mermaidViewer) return;
  const rawCode = sanitizeMermaidDiagram(q.mermaid_diagram);
  const targetQId = q.id;
  const renderId = `mermaid-svg-modal-${q.id || App.currentIndex}-${Date.now()}`;

  if (window.mermaid) {
    try {
      const { svg } = await mermaid.render(renderId, rawCode);
      if (App.currentQuestion && App.currentQuestion.id === targetQId) {
        DOM.mermaidViewer.innerHTML = svg;
        prepareMermaidSvg();
      }
    } catch (err) {
      console.warn("Mermaid render error for Q" + q.id, err);
      if (App.currentQuestion && App.currentQuestion.id === targetQId) {
        DOM.mermaidViewer.innerHTML = `<pre class="mermaid-raw-fallback">${escapeHtml(rawCode)}</pre>`;
        MermaidPanZoom.initDiagram(700, 400);
      }
    }
  } else {
    DOM.mermaidViewer.innerHTML = `<pre class="mermaid-raw-fallback">${escapeHtml(rawCode)}</pre>`;
    MermaidPanZoom.initDiagram(700, 400);
  }
}

function prepareMermaidSvg() {
  if (!DOM.mermaidViewer) return;
  const svgEl = DOM.mermaidViewer.querySelector("svg");
  if (!svgEl) return;

  // Extract base natural dimensions
  let baseW = 0;
  let baseH = 0;

  const vb = svgEl.getAttribute("viewBox");
  if (vb) {
    const parts = vb.trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      baseW = parts[2];
      baseH = parts[3];
    }
  }

  if (!baseW || !baseH) {
    try {
      const bbox = svgEl.getBBox();
      if (bbox && bbox.width > 0 && bbox.height > 0) {
        baseW = bbox.width + (bbox.x > 0 ? bbox.x * 2 : 20);
        baseH = bbox.height + (bbox.y > 0 ? bbox.y * 2 : 20);
      }
    } catch (_) {}
  }

  if (!baseW || !baseH) {
    baseW = parseFloat(svgEl.getAttribute("width")) || svgEl.clientWidth || 900;
    baseH = parseFloat(svgEl.getAttribute("height")) || svgEl.clientHeight || 600;
  }

  // Ensure viewBox is properly defined so SVG scales cleanly
  if (!svgEl.getAttribute("viewBox") && baseW > 0 && baseH > 0) {
    svgEl.setAttribute("viewBox", `0 0 ${baseW} ${baseH}`);
  }

  // Set explicit base dimensions on SVG and remove inline max-width
  svgEl.removeAttribute("width");
  svgEl.removeAttribute("height");
  svgEl.style.width = `${baseW}px`;
  svgEl.style.height = `${baseH}px`;
  svgEl.style.maxWidth = "none";
  svgEl.style.maxHeight = "none";
  svgEl.style.display = "block";

  MermaidPanZoom.initDiagram(baseW, baseH);
}

function renderMermaidDiagram(q, isFinished) {
  const hasMermaid = isFinished && q.mermaid_diagram && q.mermaid_diagram.trim().length > 0;

  if (DOM.btnQMermaid) {
    DOM.btnQMermaid.classList.toggle("hidden", !hasMermaid);
  }

  if (DOM.btnOpenMermaidModal) {
    DOM.btnOpenMermaidModal.classList.toggle("hidden", !hasMermaid);
  }

  if (DOM.btnHintNotebookLM) {
    DOM.btnHintNotebookLM.classList.toggle("hidden", !isFinished);
  }

  if (DOM.mermaidTriggerBanner) {
    DOM.mermaidTriggerBanner.classList.toggle("hidden", !isFinished);
  }

  // If modal is currently open and user changed questions, sync or close
  if (DOM.modalMermaid && !DOM.modalMermaid.classList.contains("hidden")) {
    if (hasMermaid) {
      openMermaidModal();
    } else {
      closeMermaidModal();
    }
  }
}

// ================= SUBMIT / CHECK ANSWER (100% LOCALSTORAGE) =================
function checkAnswer() {
  const q = App.currentQuestion;
  if (!q) return;

  let choice = App.selectedChoice;
  if (q.is_grid_in) {
    choice = DOM.gridinInput.value.trim();
  }

  if (!choice) return;

  const qState = App.studentState.attempts[q.id] || {
    attempts: [],
    status: "unanswered",
    efficiency: 0.0,
    marked: false,
    eliminated: []
  };

  qState.attempts = qState.attempts || [];
  qState.attempts.push(choice);
  qState.last_practiced_at = new Date().toISOString();
  if (!App.sessionPracticedIds) App.sessionPracticedIds = new Set();
  App.sessionPracticedIds.add(`${App.activeTestId}::${q.id}`);
  const attemptCount = qState.attempts.length;

  // Evaluation: match string or float for grid-in via shared helper
  const isCorrect = evaluateChoiceCorrectness(q, choice);

  // Scoring & Error Tracking
  if (isCorrect) {
    if (attemptCount === 1) {
      qState.status = "mastered_l1";
      qState.efficiency = 1.0;
    } else if (attemptCount === 2) {
      qState.status = "mastered_l2";
      qState.efficiency = 0.667;
      incrementBadgeCounter("hint_correct_count");
    } else {
      qState.status = "mastered_l3";
      qState.efficiency = 0.333;
      incrementBadgeCounter("hint_correct_count");
    }

    // Did the student make any mistake prior to getting it right?
    // Smart Friction: Light 1-mistake self-correction on non-Hard questions uses 1-tap inline quick tag
    // instead of a blocking popup modal; 3-attempt rescues / Hard misses still open full reflection.
    if (qState.had_mistake || attemptCount > 1) {
      if (!qState.error_logged) {
        const isHardQ = String(q.difficulty || "").toLowerCase().includes("hard");
        if (attemptCount === 2 && !isHardQ) {
          qState.needs_quick_log = true;
          qState.needs_error_log = false;
        } else {
          qState.needs_error_log = true;
          qState.needs_quick_log = false;
        }
      }
    }
    evaluateBadges(true);
  } else {
    qState.had_mistake = true;
    if (attemptCount >= 3) {
      qState.status = "missed";
      qState.efficiency = 0.0;
      if (!qState.error_logged) {
        qState.needs_error_log = true;
      }
    } else {
      qState.status = `retry_l${attemptCount + 1}`;
      qState.efficiency = 0.0;
    }
  }

  // Save to Student's LocalStorage & Cross-Test Session Tracker
  App.studentState.attempts[q.id] = qState;
  saveLocalState();
  recordQuestionInGlobalSession(q, qState);

  // Real-Time Telemetry Tracking to Google Sheet (with exact per-attempt duration in seconds)
  const now = Date.now();
  const attemptDuration = Math.max(1, Math.round((now - (App.lastAttemptTime || App.currentQuestionStartTime || now)) / 1000));
  const totalQuestionDuration = Math.max(1, Math.round((now - (App.currentQuestionStartTime || now)) / 1000));
  App.lastAttemptTime = now;

  if (window.SATTracker) {
    window.SATTracker.track("ANSWER_CHECK", {
      choice: choice,
      attempt_number: attemptCount,
      correct: isCorrect,
      status: qState.status,
      efficiency: qState.efficiency,
      is_grid_in: !!q.is_grid_in,
      correct_answer: q.correct_answer,
      attempt_duration_seconds: attemptDuration,
      total_question_seconds: totalQuestionDuration
    }, {
      question: q,
      result: isCorrect ? "ĐÚNG" : "CHƯA ĐÚNG",
      duration: attemptDuration
    });
  }

  // Re-render UI (timer remains running by default)
  renderCurrentQuestion();

  // If question is completed (correct or 3 attempts) and has unlogged mistake, show mandatory reflection modal!
  if ((isCorrect || attemptCount >= 3) && qState.needs_error_log && !qState.error_logged) {
    setTimeout(() => {
      openMandatoryReflectionModal(q, qState);
    }, 400);
  }
}

function evalFraction(str) {
  if (str.includes('/')) {
    const parts = str.split('/');
    if (parts.length === 2) {
      const num = parseFloat(parts[0]);
      const den = parseFloat(parts[1]);
      if (den !== 0) return num / den;
    }
  }
  const val = parseFloat(str);
  return isNaN(val) ? null : val;
}

// ================= BLUEBOOK QUESTION NAVIGATOR POPUP =================
function renderNavigatorTiles() {
  DOM.navTilesGrid.innerHTML = "";
  DOM.navModalModuleTitle.textContent = `${DOM.selectModule.options[DOM.selectModule.selectedIndex].text}`;

  App.questions.forEach((q, idx) => {
    const qState = App.studentState.attempts[q.id] || { status: "unanswered", attempts: [], marked: false };
    const tile = document.createElement("div");
    tile.className = "nav-tile";
    if (q.category === "example") {
      tile.classList.add("nav-tile-example");
    }
    tile.textContent = idx + 1;
    const isExactPdfPage = (App.activeTestId && (App.activeTestId.includes("princeton") || App.activeTestId.startsWith("eqb")));
    const tileBookPg = q.book_page || (q.pdf_page ? (isExactPdfPage ? q.pdf_page : q.pdf_page - 1) : null);
    const tileBookStr = tileBookPg ? (App.currentLang === "en" ? ` • PDF page ${tileBookPg}` : ` • Sách trang ${tileBookPg}`) : "";
    tile.title = `${q.q_label || `Câu ${idx + 1}`}${tileBookStr}`;

    if (idx === App.currentIndex) tile.classList.add("current");
    if (qState.attempts && qState.attempts.length > 0) tile.classList.add("answered");
    if (qState.marked) tile.classList.add("marked");

    tile.addEventListener("click", () => {
      if (idx !== App.currentIndex && !checkCanNavigate()) return;
      if (idx !== App.currentIndex) {
        App.currentIndex = idx;
        renderCurrentQuestion();
      }
      DOM.navigatorOverlay.classList.add("hidden");
    });

    DOM.navTilesGrid.appendChild(tile);
  });
}

// ================= PDF NAVIGATION (GOOGLE DRIVE OFFICIAL) =================
function navigatePdf(page, zoom = null) {
  const isPrincetonPrep2025 = (App.activeTestId === "princeton-prep-2025" || App.activeTestId === "princeton2025");
  const isPrincetonBook = (App.activeTestId === "princeton-book" || App.activeTestId === "princetonbook");
  const isPrinceton = (App.activeTestId === "princeton-advanced" || App.activeTestId === "princetonadvanced");
  const isNov = (App.activeTestId === "nov-2026" || App.activeTestId === "nov2026");
  const isEqbInfoIdeas = (App.activeTestId === "eqb-info-ideas" || App.activeTestId === "eqbinfoideas");
  const isEqbCraft = (App.activeTestId === "eqb-craft-structure" || App.activeTestId === "eqbcraftstructure");
  let eqbMax = 236;
  if (isEqbInfoIdeas) {
    const q = App.currentQuestion;
    const activeMod = (q && q.module_code) || App.activeModuleCode || "";
    if (activeMod === "RW_CentralIdeas") eqbMax = 102;
    else if (activeMod === "RW_CommandEvidence") eqbMax = 236;
    else eqbMax = 132;
  } else if (isEqbCraft) {
    const q = App.currentQuestion;
    const activeMod = (q && q.module_code) || App.activeModuleCode || "";
    if (activeMod === "RW_WordsInContext") eqbMax = 128;
    else if (activeMod === "RW_TextStructurePurpose") eqbMax = 104;
    else eqbMax = 63;
  }
  const maxPage = isPrincetonPrep2025 ? 1094 : (isPrincetonBook ? 599 : (App.activeTestId === "panda-math" ? 317 : (App.activeTestId === "erica-writing" ? 218 : (App.activeTestId === "erica-reading" ? 175 : ((isEqbInfoIdeas || isEqbCraft) ? eqbMax : (isPrinceton ? 22 : (isNov ? 46 : 44)))))));
  const p = Math.max(1, Math.min(maxPage, parseInt(page) || 1));
  if (DOM.pdfSyncPageNum) DOM.pdfSyncPageNum.textContent = p;
}

function formatMarkdownHints(str) {
  if (!str) return "";
  return String(str)
    .replace(/ — /g, ' - ')
    .replace(/ —/g, ' -')
    .replace(/—/g, '-')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

// ================= ERROR LOG & NOTEBOOK UTILS =================
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatVocabHtml(vocabText) {
  if (!vocabText) return "";
  const lines = vocabText.split(/[\n;]+/).map(s => s.trim()).filter(Boolean);
  if (lines.length > 1) {
    return `<div style="display: flex; flex-direction: column; gap: 4px; margin-top: 4px;">` +
      lines.map(line => {
        const parts = line.split(/[:=–-]/);
        if (parts.length >= 2) {
          const word = parts[0].trim();
          const def = parts.slice(1).join("=").trim();
          return `<div><span class="vocab-tag-highlight">${escapeHtml(word)}</span>: ${escapeHtml(def)}</div>`;
        }
        return `<div>• ${escapeHtml(line)}</div>`;
      }).join("") + `</div>`;
  }
  return `<span>${escapeHtml(vocabText)}</span>`;
}

function getAllErrorLogsAcrossTests() {
  const collected = [];
  const seen = new Set();

  // 1. Current active test logs first
  const currentMeta = (App.testsManifest || []).find(t => t.id === App.activeTestId || t.code === App.activeTestId);
  const currentShort = currentMeta ? currentMeta.short_title : App.activeTestId;
  (App.studentState.error_logs || []).forEach(e => {
    if (e && e.id && !seen.has(e.id)) {
      seen.add(e.id);
      collected.push(Object.assign({}, e, {
        _testId: App.activeTestId,
        _testShort: currentShort,
        _isCurrentTest: true
      }));
    }
  });

  // 2. All other tests from localStorage
  const manifest = (App.testsManifest && App.testsManifest.length) ? App.testsManifest : (window.TESTS_MANIFEST || []);
  manifest.forEach(t => {
    if (t.id === App.activeTestId || t.code === App.activeTestId) return;
    try {
      const storageKey = getStorageKeyForTest(t.id);
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.error_logs)) {
          parsed.error_logs.forEach(e => {
            if (e && e.id && !seen.has(e.id) && !String(e.id).startsWith("err_oct_")) {
              seen.add(e.id);
              collected.push(Object.assign({}, e, {
                _testId: t.id,
                _testShort: t.short_title || t.id,
                _isCurrentTest: false
              }));
            }
          });
        }
      }
    } catch (err) {}
  });

  return collected;
}

function updateErrorBadge() {
  const unres = (App.studentState.error_logs || []).filter(l => l.status !== "Đã triệt tiêu").length;
  if (DOM.badgeErrorCount) DOM.badgeErrorCount.textContent = unres;

  if (DOM.homeErrorBadgeCount) {
    const allCrossLogs = getAllErrorLogsAcrossTests();
    DOM.homeErrorBadgeCount.textContent = allCrossLogs.length;
  }
}

/* ==========================================================================
   MICRO-CREDENTIALS & GAMIFICATION BADGES ENGINE
   ========================================================================== */

function loadBadgesState() {
  try {
    const raw = localStorage.getItem(GLOBAL_BADGES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      App.badgesState = {
        unlocked: parsed.unlocked || {},
        counters: Object.assign({
          desmos_count: 0,
          dict_count: 0,
          scratchpad_count: 0,
          hint_correct_count: 0,
          aar_completed_count: 0,
          target_achieved_count: 0,
          session_count: 1
        }, parsed.counters || {})
      };
    } else {
      App.badgesState = {
        unlocked: {},
        counters: {
          desmos_count: 0,
          dict_count: 0,
          scratchpad_count: 0,
          hint_correct_count: 0,
          aar_completed_count: 0,
          target_achieved_count: 0,
          session_count: 1
        }
      };
    }
  } catch (e) {
    console.warn("Could not load badges state:", e);
  }
}

function saveBadgesState() {
  try {
    localStorage.setItem(GLOBAL_BADGES_STORAGE_KEY, JSON.stringify(App.badgesState));
  } catch (e) {
    console.warn("Could not save badges state:", e);
  }
}

function playCelebrationSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Major Arpeggio)
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.09);
      gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.09);
      gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + idx * 0.09 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.09 + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.09);
      osc.stop(ctx.currentTime + idx * 0.09 + 0.35);
    });
  } catch (e) {}
}

function triggerConfetti() {
  if (typeof window.confetti === "function") {
    window.confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: ["#1a73e8", "#34a853", "#fbbc05", "#ea4335", "#9333ea"]
    });
    setTimeout(() => {
      window.confetti({ particleCount: 50, angle: 60, spread: 55, origin: { x: 0 } });
      window.confetti({ particleCount: 50, angle: 120, spread: 55, origin: { x: 1 } });
    }, 250);
  }
}

function calculateAllFirstTryCorrectCount() {
  let count = 0;
  // Current active test attempts
  Object.values(App.studentState?.attempts || {}).forEach(att => {
    if (att && att.status === "correct" && Array.isArray(att.attempts) && att.attempts.length === 1) {
      count++;
    }
  });

  // Other tests in localStorage
  (App.testsManifest || []).forEach(t => {
    if (t.id === App.activeTestId || t.code === App.activeTestId) return;
    try {
      const storageKey = getStorageKeyForTest(t.id);
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.attempts) {
          Object.values(parsed.attempts).forEach(att => {
            if (att && att.status === "correct" && Array.isArray(att.attempts) && att.attempts.length === 1) {
              count++;
            }
          });
        }
      }
    } catch (e) {}
  });
  return count;
}

function calculateAllRwCorrectCount() {
  let count = 0;
  // Current active test
  if (App.db && App.db.questions) {
    App.db.questions.forEach(q => {
      if (q.module_code && q.module_code.startsWith("RW_")) {
        const att = App.studentState?.attempts?.[q.id];
        if (att && att.status === "correct") count++;
      }
    });
  }
  // Other tests in localStorage
  (App.testsManifest || []).forEach(t => {
    if (t.id === App.activeTestId || t.code === App.activeTestId) return;
    try {
      const storageKey = getStorageKeyForTest(t.id);
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.attempts) {
          Object.keys(parsed.attempts).forEach(qid => {
            if (String(qid).startsWith("rw") || String(qid).includes("reading") || String(qid).includes("writing")) {
              const att = parsed.attempts[qid];
              if (att && att.status === "correct") count++;
            }
          });
        }
      }
    } catch (e) {}
  });
  return count;
}

function getBadgesStatValue(criteriaType) {
  const allLogs = typeof getAllErrorLogsAcrossTests === "function" ? getAllErrorLogsAcrossTests() : (App.studentState?.error_logs || []);
  switch (criteriaType) {
    case "COUNT_ERROR_LOGS":
      return allLogs.length;
    case "COUNT_RESOLVED_LOGS":
      return allLogs.filter(e => e.status === "Đã triệt tiêu").length;
    case "VOCAB_COUNT":
      return allLogs.filter(e => e.vocabulary && e.vocabulary.trim()).length;
    case "SESSION_COUNT": {
      const sessions = (App.globalSessionTracker && App.globalSessionTracker.sessions) ? App.globalSessionTracker.sessions : [];
      return Math.max(sessions.length, (App.badgesState?.counters?.session_count || 1));
    }
    case "AAR_COMPLETED_COUNT": {
      const sessionsWithAar = (App.globalSessionTracker?.sessions || []).filter(s => s.has_aar).length;
      return Math.max(sessionsWithAar, (App.badgesState?.counters?.aar_completed_count || 0));
    }
    case "FIRST_TRY_CORRECT_COUNT":
      return calculateAllFirstTryCorrectCount();
    case "RW_CORRECT_COUNT":
      return calculateAllRwCorrectCount();
    case "DESMOS_COUNT":
      return App.badgesState?.counters?.desmos_count || 0;
    case "DICT_COUNT":
      return App.badgesState?.counters?.dict_count || 0;
    case "SCRATCHPAD_COUNT":
      return App.badgesState?.counters?.scratchpad_count || 0;
    case "HINT_CORRECT_COUNT":
      return App.badgesState?.counters?.hint_correct_count || 0;
    case "TARGET_ACHIEVED_COUNT":
      return App.badgesState?.counters?.target_achieved_count || 0;
    default:
      return 0;
  }
}

function getStudentRankInfo(totalUnlockedCount) {
  if (totalUnlockedCount >= 10) return { rank: "Ivy League Legend", avatar: "👑" };
  if (totalUnlockedCount >= 7) return { rank: "SAT Grandmaster", avatar: "🏆" };
  if (totalUnlockedCount >= 4) return { rank: "Breakthrough Specialist", avatar: "⚡" };
  if (totalUnlockedCount >= 2) return { rank: "Socratic Warrior", avatar: "🛡️" };
  return { rank: "Novice Scholar", avatar: "🌱" };
}

function updateBadgesUI() {
  const defs = (App.badgesDefinitions && App.badgesDefinitions.length) ? App.badgesDefinitions : (window.BADGES_DEFINITIONS || []);
  const totalBadges = defs.length || 12;
  const unlockedBadges = Object.keys(App.badgesState?.unlocked || {});
  const unlockedCount = unlockedBadges.length;
  const rankInfo = getStudentRankInfo(unlockedCount);

  if (DOM.homeBadgesSummary) {
    DOM.homeBadgesSummary.textContent = `Unlocked ${unlockedCount}/${totalBadges} micro-credentials`;
  }
  if (DOM.homeBadgesRankPill) {
    DOM.homeBadgesRankPill.textContent = rankInfo.rank;
  }
  if (DOM.badgeBadgesCount) {
    DOM.badgeBadgesCount.textContent = unlockedCount;
  }
  if (DOM.badgeShowcaseTotalUnlocked) {
    DOM.badgeShowcaseTotalUnlocked.textContent = `${unlockedCount}/${totalBadges} Unlocked`;
  }
  if (DOM.badgesRankTitle) {
    DOM.badgesRankTitle.textContent = rankInfo.rank;
  }
  if (DOM.badgesRankAvatar) {
    DOM.badgesRankAvatar.textContent = rankInfo.avatar;
  }
  if (DOM.badgesRankStats) {
    const goldCount = Object.values(App.badgesState?.unlocked || {}).filter(u => u.tier === "gold" || u.tier === "diamond").length;
    DOM.badgesRankStats.textContent = `Total Mastered: ${unlockedCount} Badges • ${goldCount} Gold / Diamond Tiers`;
  }
  if (DOM.badgesTotalProgressBar) {
    const pct = Math.round((unlockedCount / totalBadges) * 100);
    DOM.badgesTotalProgressBar.style.width = `${pct}%`;
  }
}

function evaluateBadges(showModalOnNewUnlock = true) {
  if (!App.badgesDefinitions || !App.badgesDefinitions.length) {
    App.badgesDefinitions = (window.BADGES_DEFINITIONS && window.BADGES_DEFINITIONS.length) ? window.BADGES_DEFINITIONS : [];
  }
  if (!App.badgesState || !App.badgesState.unlocked) loadBadgesState();

  const newlyUnlocked = [];

  App.badgesDefinitions.forEach(badge => {
    const currentVal = getBadgesStatValue(badge.criteria_type);
    let highestTier = null;

    badge.tiers.forEach(tier => {
      if (currentVal >= tier.target) {
        highestTier = tier;
      }
    });

    const currentUnlocked = App.badgesState.unlocked[badge.id];
    const currentLevel = currentUnlocked ? currentUnlocked.level : 0;

    if (highestTier && highestTier.level > currentLevel) {
      App.badgesState.unlocked[badge.id] = {
        level: highestTier.level,
        tier: highestTier.tier,
        name: highestTier.name,
        target: highestTier.target,
        color: highestTier.color,
        bg: highestTier.bg,
        unlocked_at: new Date().toISOString()
      };
      newlyUnlocked.push({
        badge: badge,
        tier: highestTier
      });
    }
  });

  saveBadgesState();
  updateBadgesUI();

  if (newlyUnlocked.length > 0 && showModalOnNewUnlock) {
    playCelebrationSound();
    triggerConfetti();
    const topUnlock = newlyUnlocked[newlyUnlocked.length - 1];
    showBadgeUnlockedModal(topUnlock.badge, topUnlock.tier);
  }
}

function incrementBadgeCounter(counterKey, amount = 1) {
  if (!App.badgesState || !App.badgesState.counters) loadBadgesState();
  if (!App.badgesState.counters) App.badgesState.counters = {};
  App.badgesState.counters[counterKey] = (App.badgesState.counters[counterKey] || 0) + amount;
  saveBadgesState();
  evaluateBadges(true);
}

function showBadgeUnlockedModal(badge, tier) {
  if (!DOM.modalBadgeUnlocked) return;
  if (DOM.unlockedBadgeIcon) DOM.unlockedBadgeIcon.textContent = badge.icon;
  if (DOM.unlockedTierPill) {
    DOM.unlockedTierPill.textContent = `${tier.name} Tier (${tier.tier.toUpperCase()})`;
    DOM.unlockedTierPill.style.background = tier.color || "#d97706";
  }
  if (DOM.unlockedBadgeTitle) DOM.unlockedBadgeTitle.textContent = badge.title;
  if (DOM.unlockedBadgeTierTitle) {
    DOM.unlockedBadgeTierTitle.textContent = `${tier.name} Rank • Target: ${tier.target}`;
  }
  if (DOM.unlockedBadgeDesc) DOM.unlockedBadgeDesc.textContent = badge.description;
  if (DOM.unlockedBadgeQuote) DOM.unlockedBadgeQuote.textContent = `"${badge.quote}"`;

  DOM.modalBadgeUnlocked.classList.remove("hidden");
}

function renderBadgesShowcase() {
  if (window.SATTracker) {
    window.SATTracker.track("TOOL_USAGE", { tool: "Badges_Showcase", unlocked_count: Object.keys(App.badgesState?.unlocked || {}).length }, { result: "BADGES" });
  }
  if (!App.badgesDefinitions || !App.badgesDefinitions.length) {
    App.badgesDefinitions = (window.BADGES_DEFINITIONS && window.BADGES_DEFINITIONS.length) ? window.BADGES_DEFINITIONS : [];
  }
  updateBadgesUI();

  if (!DOM.badgesGridContainer) return;
  DOM.badgesGridContainer.innerHTML = "";

  const filterCat = App.badgesFilterCat || "all";
  const badgesToList = App.badgesDefinitions.filter(b => filterCat === "all" || b.category === filterCat);

  badgesToList.forEach(badge => {
    const unlockedInfo = App.badgesState?.unlocked?.[badge.id];
    const currentVal = getBadgesStatValue(badge.criteria_type);

    let nextTier = badge.tiers[0];
    let isMaxLevel = false;

    if (unlockedInfo) {
      const nextIdx = badge.tiers.findIndex(t => t.level > unlockedInfo.level);
      if (nextIdx !== -1) {
        nextTier = badge.tiers[nextIdx];
      } else {
        nextTier = badge.tiers[badge.tiers.length - 1];
        isMaxLevel = true;
      }
    }

    const currentTierName = unlockedInfo ? `${unlockedInfo.name} (${unlockedInfo.tier.toUpperCase()})` : "Locked";
    const tierClass = unlockedInfo ? `tier-${unlockedInfo.tier}` : "tier-locked";

    const targetVal = nextTier.target;
    const progressPct = isMaxLevel ? 100 : Math.min(100, Math.round((currentVal / targetVal) * 100));

    const card = document.createElement("div");
    card.className = `badge-card ${tierClass}`;
    card.innerHTML = `
      <div class="badge-card-top">
        <div class="badge-card-icon-box">
          <span>${badge.icon}</span>
        </div>
        <div class="badge-card-info">
          <div class="badge-card-title-row">
            <span class="badge-card-title">${escapeHtml(badge.title)}</span>
            <span class="badge-card-tier-pill">${escapeHtml(currentTierName)}</span>
          </div>
          <p class="badge-card-desc">${escapeHtml(badge.description)}</p>
        </div>
      </div>

      <div class="badge-card-progress-section">
        <div class="badge-card-progress-meta">
          <span>${isMaxLevel ? "🏆 Max Tier Achieved!" : `Progress to ${escapeHtml(nextTier.name)}:`}</span>
          <span>${currentVal} / ${targetVal} (${progressPct}%)</span>
        </div>
        <div class="badge-card-progress-track">
          <div class="badge-card-progress-fill" style="width: ${progressPct}%;"></div>
        </div>
      </div>

      <div class="badge-card-quote">
        "${escapeHtml(badge.quote)}"
      </div>

      <div class="badge-card-footer">
        <span>🏷️ ${escapeHtml(badge.category_name)}</span>
        <span>${unlockedInfo ? `Unlocked: ${new Date(unlockedInfo.unlocked_at).toLocaleDateString("en-US")}` : "Requires more practice"}</span>
      </div>
    `;

    DOM.badgesGridContainer.appendChild(card);
  });
}

function renderErrorLogs() {
  const allCrossLogs = getAllErrorLogsAcrossTests();
  const currentMeta = (App.testsManifest || []).find(t => t.id === App.activeTestId || t.code === App.activeTestId);
  const currentShort = currentMeta ? currentMeta.short_title : App.activeTestId;
  const currentLogs = (App.studentState.error_logs || []).map(e => Object.assign({}, e, {
    _testId: App.activeTestId,
    _testShort: currentShort,
    _isCurrentTest: true
  }));
  const isEn = (App.currentLang === "en");

  // Default scope to "all" so students see full history of traps and errors
  if (!App.notebookScope) {
    App.notebookScope = "all";
  }

  // Update scope counts in UI
  if (DOM.countScopeAll) DOM.countScopeAll.textContent = allCrossLogs.length;
  if (DOM.countScopeCurrent) DOM.countScopeCurrent.textContent = currentLogs.length;

  if (DOM.notebookScopeChips) {
    DOM.notebookScopeChips.querySelectorAll(".scope-chip").forEach(chip => {
      const scopeVal = chip.getAttribute("data-scope");
      if (scopeVal === App.notebookScope) {
        chip.classList.add("active");
      } else {
        chip.classList.remove("active");
      }
    });
  }

  const list = (App.notebookScope === "current") ? currentLogs : allCrossLogs;
  const total = list.length;
  const pending = list.filter(l => l.status === "Chưa xử lý" || l.status === "Pending").length;
  const tracking = list.filter(l => l.status === "Đang theo dõi" || l.status === "Tracking").length;
  const resolved = list.filter(l => l.status === "Đã triệt tiêu" || l.status === "Resolved").length;
  const vocabCount = list.filter(l => l.vocabulary && l.vocabulary.trim()).length;

  if (DOM.countChipAll) DOM.countChipAll.textContent = total;
  if (DOM.countChipPending) DOM.countChipPending.textContent = pending;
  if (DOM.countChipTracking) DOM.countChipTracking.textContent = tracking;
  if (DOM.countChipResolved) DOM.countChipResolved.textContent = resolved;
  if (DOM.badgeNotebookCount) {
    DOM.badgeNotebookCount.textContent = isEn
      ? `${total} records • ${vocabCount} vocab words`
      : `${total} ghi chép • ${vocabCount} từ mới`;
  }

  DOM.errorLogList.innerHTML = "";

  const qLower = (App.notebookSearchQuery || "").toLowerCase();
  const filtered = list.filter(item => {
    const matchStatus = (App.notebookFilterStatus === "all" || item.status === App.notebookFilterStatus);
    if (!matchStatus) return false;
    if (!qLower) return true;
    const searchTarget = [
      item.q_label,
      item.question_id,
      item.module,
      item.skill,
      item.root_cause,
      item.trap_detail,
      item.student_notes,
      item.vocabulary,
      item._testShort
    ].filter(Boolean).join(" ").toLowerCase();
    return searchTarget.includes(qLower);
  });

  if (filtered.length === 0) {
    DOM.errorLogList.innerHTML = `
      <div style="text-align: center; padding: 36px 16px; color: #5f6368;">
        <div style="font-size: 32px; margin-bottom: 8px;">📭</div>
        <div style="font-weight: 600; font-size: 14px; color: #202124;">${isEn ? "No records found" : "Không tìm thấy ghi chép nào"}</div>
        <div style="font-size: 12.5px; margin-top: 4px;">
          ${qLower ? (isEn ? `No entries matching keyword "${escapeHtml(qLower)}".` : `Không có kết quả khớp với từ khóa "${escapeHtml(qLower)}".`) : (isEn ? "You don't have any error notes or vocabulary saved in this view yet." : "Em chưa có ghi chép thử & được hoặc từ vựng nào trong mục này.")}
        </div>
      </div>
    `;
    return;
  }

  filtered.forEach(item => {
    if (App.editingLogId === item.id) {
      // INLINE EDIT FORM (Google Material 3)
      const editCard = document.createElement("div");
      editCard.className = "g-inline-edit";
      editCard.innerHTML = `
        <div style="font-size: 13px; font-weight: 700; color: #1a73e8; margin-bottom: 10px;">
          ${isEn ? "✏️ Editing:" : "✏️ Đang chỉnh sửa:"} ${item._testShort ? `[${escapeHtml(item._testShort)}] ` : ""}${escapeHtml(item.module || "SAT")} • ${isEn ? "Question" : "Câu"} ${escapeHtml(item.q_label || item.question_id || "")}
        </div>
        <div class="inline-edit-grid">
          <div>
            <label>${isEn ? "Resolution Status:" : "Tình trạng xử lý:"}</label>
            <select class="g-select edit-status">
              <option value="Chưa xử lý" ${item.status === "Chưa xử lý" ? "selected" : ""}>⏳ ${isEn ? "Pending Review" : "Chưa xử lý"}</option>
              <option value="Đang theo dõi" ${item.status === "Đang theo dõi" ? "selected" : ""}>🔄 ${isEn ? "Under Tracking" : "Đang theo dõi"}</option>
              <option value="Đã triệt tiêu" ${item.status === "Đã triệt tiêu" ? "selected" : ""}>✅ ${isEn ? "Mastered & Resolved" : "Đã triệt tiêu"}</option>
            </select>
          </div>
          <div>
            <label>${isEn ? "SAT Trap Category:" : "Nhóm bẫy SAT:"}</label>
            <select class="g-select edit-trap">
              <option value="Bẫy từ vựng & Nghĩa trong ngữ cảnh (Context Clues)" ${item.root_cause?.includes("từ vựng") ? "selected" : ""}>📖 ${isEn ? "Context Clues & Words in Context" : "Bẫy từ vựng & Nghĩa trong ngữ cảnh (Context Clues)"}</option>
              <option value="Bẫy đảo cực & Từ tuyệt đối (Extreme Words: always, never, only...)" ${item.root_cause?.includes("đảo cực") ? "selected" : ""}>⚠️ ${isEn ? "Polar Reversal & Extreme Words (always, never, only...)" : "Bẫy đảo cực & Từ tuyệt đối (Extreme Words: always, never, only...)"}</option>
              <option value="Bẫy tương phản giả & Cụm nối (However, Although, But...)" ${item.root_cause?.includes("tương phản") ? "selected" : ""}>⚡ ${isEn ? "False Contrast & Transition Clues (However, Although, But...)" : "Bẫy tương phản giả & Cụm nối (However, Although, But...)"}</option>
              <option value="Bẫy suy diễn quá xa / Lạc đề (Out of Scope / Assumption)" ${item.root_cause?.includes("suy diễn") ? "selected" : ""}>🔍 ${isEn ? "Out of Scope / Unsupported Assumption" : "Bẫy suy diễn quá xa / Lạc đề (Out of Scope / Assumption)"}</option>
              <option value="Bẫy đọc lướt sót từ khóa quan trọng (Careless Reading)" ${item.root_cause?.includes("đọc lướt") ? "selected" : ""}>👀 ${isEn ? "Careless Reading / Overlooked Negation" : "Bẫy đọc lướt sót từ khóa quan trọng (Careless Reading)"}</option>
              <option value="Bẫy đại số / Đổi dấu / Chuyển vế nhầm (Algebra / Sign Trap)" ${item.root_cause?.includes("đại số") ? "selected" : ""}>🧮 ${isEn ? "Algebra Sign Trap & Equation Transposition Error" : "Bẫy đại số / Đổi dấu / Chuyển vế nhầm (Algebra / Sign Trap)"}</option>
              <option value="Bẫy đọc nhầm câu hỏi (Đề hỏi y nhưng giải ra x)" ${item.root_cause?.includes("nhầm câu hỏi") ? "selected" : ""}>🎯 ${isEn ? "Misread Question Stem (Solved for x instead of y)" : "Bẫy đọc nhầm câu hỏi (Đề hỏi y nhưng giải ra x)"}</option>
              <option value="Bẫy làm tròn số / Phân số / Đơn vị đo (Fractions / Units)" ${item.root_cause?.includes("làm tròn") ? "selected" : ""}>📏 ${isEn ? "Rounding, Fractions & Unit Conversion Trap" : "Bẫy làm tròn số / Phân số / Đơn vị đo (Fractions / Units)"}</option>
              <option value="Chưa nắm chắc công thức / lý thuyết cốt lõi" ${item.root_cause?.includes("công thức") ? "selected" : ""}>📚 ${isEn ? "Core Formula / Concept Knowledge Gap" : "Chưa nắm chắc công thức / lý thuyết cốt lõi"}</option>
              <option value="Khác" ${item.root_cause === "Khác" ? "selected" : ""}>💡 ${isEn ? "Other Trap..." : "Bẫy khác..."}</option>
            </select>
          </div>
          <div class="full-width">
            <label>${isEn ? "Root-Cause Analysis & Socratic Takeaways:" : "Phân tích nguyên nhân thử & được & Bài học rút ra:"}</label>
            <textarea class="g-textarea edit-detail" rows="2">${escapeHtml(item.trap_detail || "")}</textarea>
          </div>
          <div class="full-width">
            <label>${isEn ? "📝 Personal Thinking Notes (Memory Clues):" : "📝 Ghi chú tư duy cá nhân (Mẹo nhớ nhanh):"}</label>
            <textarea class="g-textarea edit-notes" rows="2" placeholder="${isEn ? "e.g. Underline context clues, mental math shortcuts..." : "Ví dụ: Quy tắc gạch chân từ khóa, cách giải nhanh..."}">${escapeHtml(item.student_notes || "")}</textarea>
          </div>
          <div class="full-width">
            <label>${isEn ? "📖 New Vocabulary & English Terms:" : "📖 Từ mới & Thuật ngữ tiếng Anh:"}</label>
            <textarea class="g-textarea edit-vocab" rows="2" placeholder="${isEn ? "e.g. repudiate = reject; ephemeral = short-lived..." : "Ví dụ: repudiate = bác bỏ; ephemeral = ngắn ngủi..."}">${escapeHtml(item.vocabulary || "")}</textarea>
          </div>
        </div>
        <div class="inline-edit-actions">
          <button class="btn-subtle btn-cancel-edit">✕ ${isEn ? "Cancel" : "Hủy"}</button>
          <button class="btn-primary-g btn-save-edit">💾 ${isEn ? "Save Changes" : "Lưu thay đổi"}</button>
        </div>
      `;

      editCard.querySelector(".btn-cancel-edit").addEventListener("click", () => {
        App.editingLogId = null;
        renderErrorLogs();
      });

      editCard.querySelector(".btn-save-edit").addEventListener("click", () => {
        const newDetail = editCard.querySelector(".edit-detail").value.trim();
        if (!newDetail) {
          alert(isEn ? "Please do not leave error reflection empty!" : "Vui lòng không để trống phần phân tích thử & được!");
          return;
        }
        item.status = editCard.querySelector(".edit-status").value;
        item.root_cause = editCard.querySelector(".edit-trap").value;
        item.trap_detail = newDetail;
        item.student_notes = editCard.querySelector(".edit-notes").value.trim();
        item.vocabulary = editCard.querySelector(".edit-vocab").value.trim();

        if (item._isCurrentTest || !item._testId || item._testId === App.activeTestId) {
          saveLocalState();
        } else {
          try {
            const storageKey = getStorageKeyForTest(item._testId);
            const raw = localStorage.getItem(storageKey);
            if (raw) {
              const parsed = JSON.parse(raw);
              if (Array.isArray(parsed.error_logs)) {
                const target = parsed.error_logs.find(x => x.id === item.id);
                if (target) {
                  target.status = item.status;
                  target.root_cause = item.root_cause;
                  target.trap_detail = item.trap_detail;
                  target.student_notes = item.student_notes;
                  target.vocabulary = item.vocabulary;
                  localStorage.setItem(storageKey, JSON.stringify(parsed));
                }
              }
            }
          } catch (e) {}
        }

        App.editingLogId = null;
        updateErrorBadge();
        renderErrorLogs();
      });

      DOM.errorLogList.appendChild(editCard);
      return;
    }

    // READ CARD (Material 3 Minimalist)
    const card = document.createElement("div");
    card.className = "g-notebook-card";

    let statusClass = "status-tracking";
    let statusText = isEn ? "🔄 Under Tracking" : "🔄 Đang theo dõi";
    if (item.status === "Chưa xử lý" || item.status === "Pending") {
      statusClass = "status-pending";
      statusText = isEn ? "⏳ Pending Review" : "⏳ Chưa xử lý";
    } else if (item.status === "Đã triệt tiêu" || item.status === "Resolved") {
      statusClass = "status-resolved";
      statusText = isEn ? "✅ Mastered & Resolved" : "✅ Đã triệt tiêu";
    }

    const notesHtml = item.student_notes ? `
      <div class="card-notes-box">
        <strong>${isEn ? "📝 Thinking Notes:" : "📝 Ghi chú tư duy:"}</strong> ${escapeHtml(item.student_notes)}
      </div>
    ` : "";

    const vocabHtml = item.vocabulary ? `
      <div class="card-vocab-box">
        <strong>${isEn ? "📖 New Vocabulary / Terms:" : "📖 Từ mới / Thuật ngữ:"}</strong>
        ${formatVocabHtml(item.vocabulary)}
      </div>
    ` : "";

    const quickToggleBtn = (item.status === "Đã triệt tiêu" || item.status === "Resolved") ?
      `<button class="btn-quick-toggle-status" title="${isEn ? "Move back to tracking" : "Chuyển về trạng thái đang theo dõi"}">${isEn ? "🔄 Move to Tracking" : "🔄 Đưa về theo dõi"}</button>` :
      `<button class="btn-quick-toggle-status" title="${isEn ? "Mark as mastered" : "Đánh dấu em đã nắm vững kiến thức này"}">${isEn ? "✅ Mark Resolved" : "✅ Đã triệt tiêu"}</button>`;

    const challengeTextVal = item.trap_detail || item.root_cause || "";
    const showChallengeBtn = DOM.homeAarChallenge && challengeTextVal;

    card.innerHTML = `
      <div class="card-top-row">
        <div class="card-top-left">
          ${item._testShort ? `<span class="card-test-badge">🏷️ ${escapeHtml(item._testShort)}</span>` : ""}
          <span class="card-q-tag">📘 ${escapeHtml(item.module || "SAT")} • ${isEn ? "Question" : "Câu"} ${escapeHtml(item.q_label || item.question_id || "")}</span>
          <span class="card-status-badge ${statusClass}">${statusText}</span>
        </div>
        <div class="card-top-right">
          <button class="btn-card-action btn-edit-card" title="${isEn ? "Edit this note" : "Chỉnh sửa ghi chép này"}">${isEn ? "✏️ Edit" : "✏️ Sửa"}</button>
          <button class="btn-card-action btn-del-card" title="${isEn ? "Delete this note" : "Xóa ghi chép này"}">✕</button>
        </div>
      </div>

      <div class="card-trap-content">
        <span class="card-trap-tag">${escapeHtml(item.root_cause || (isEn ? "SAT Trap" : "Bẫy SAT"))}</span>
        <span>${escapeHtml(item.trap_detail || "")}</span>
      </div>

      ${notesHtml}
      ${vocabHtml}

      <div class="card-footer">
        <span>🕒 ${escapeHtml(item.date || (isEn ? "Note" : "Ghi chép"))} ${item.skill ? `• ${escapeHtml(item.skill)}` : ""}</span>
        <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
          ${showChallengeBtn ? `
            <button class="btn-use-as-challenge" title="${isEn ? "Insert this trap into Anticipated Challenges on Home" : "Điền bẫy/bài học này vào mục Thách thức dự kiến trên trang chủ"}">
              🎯 ${isEn ? "Use in Challenges" : "Điền vào Thách thức"}
            </button>
          ` : ""}
          ${quickToggleBtn}
        </div>
      </div>
    `;

    // Use as challenge button
    const btnUseChallenge = card.querySelector(".btn-use-as-challenge");
    if (btnUseChallenge) {
      btnUseChallenge.addEventListener("click", () => {
        if (DOM.homeAarChallenge && challengeTextVal) {
          DOM.homeAarChallenge.value = challengeTextVal;
          DOM.homeAarChallenge.dispatchEvent(new Event("input", { bubbles: true }));
          DOM.modalErrorLog.classList.add("hidden");
          syncTimerState();
          try {
            DOM.homeAarChallenge.scrollIntoView({ behavior: "smooth", block: "center" });
            DOM.homeAarChallenge.focus();
            DOM.homeAarChallenge.style.transition = "box-shadow 0.3s ease, border-color 0.3s ease";
            DOM.homeAarChallenge.style.borderColor = "#16a34a";
            DOM.homeAarChallenge.style.boxShadow = "0 0 0 3px rgba(22, 163, 74, 0.25)";
            setTimeout(() => {
              DOM.homeAarChallenge.style.borderColor = "";
              DOM.homeAarChallenge.style.boxShadow = "";
            }, 2500);
          } catch(e) {}
        }
      });
    }

    // Edit button
    card.querySelector(".btn-edit-card").addEventListener("click", () => {
      App.editingLogId = item.id;
      renderErrorLogs();
    });

    // Delete button
    card.querySelector(".btn-del-card").addEventListener("click", () => {
      const confirmMsg = isEn
        ? `Are you sure you want to delete the error note for Question ${item.q_label || item.question_id}?`
        : `Em có chắc chắn muốn xóa ghi chép thử & được câu ${item.q_label || item.question_id} này không?`;
      if (confirm(confirmMsg)) {
        if (item._isCurrentTest || !item._testId || item._testId === App.activeTestId) {
          App.studentState.error_logs = App.studentState.error_logs.filter(x => x.id !== item.id);
          saveLocalState();
        } else {
          try {
            const storageKey = getStorageKeyForTest(item._testId);
            const raw = localStorage.getItem(storageKey);
            if (raw) {
              const parsed = JSON.parse(raw);
              if (Array.isArray(parsed.error_logs)) {
                parsed.error_logs = parsed.error_logs.filter(x => x.id !== item.id);
                localStorage.setItem(storageKey, JSON.stringify(parsed));
              }
            }
          } catch (e) {}
        }
        updateErrorBadge();
        renderErrorLogs();
      }
    });

    // Quick status toggle
    const toggleBtn = card.querySelector(".btn-quick-toggle-status");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        item.status = (item.status === "Đã triệt tiêu") ? "Đang theo dõi" : "Đã triệt tiêu";
        if (item._isCurrentTest || !item._testId || item._testId === App.activeTestId) {
          saveLocalState();
        } else {
          try {
            const storageKey = getStorageKeyForTest(item._testId);
            const raw = localStorage.getItem(storageKey);
            if (raw) {
              const parsed = JSON.parse(raw);
              if (Array.isArray(parsed.error_logs)) {
                const target = parsed.error_logs.find(x => x.id === item.id);
                if (target) {
                  target.status = item.status;
                  localStorage.setItem(storageKey, JSON.stringify(parsed));
                }
              }
            }
          } catch (e) {}
        }
        updateErrorBadge();
        renderErrorLogs();
      });
    }

    DOM.errorLogList.appendChild(card);
  });
}
window.renderErrorLogs = renderErrorLogs;

function renderStrategiesModal() {
  if (!App.db || !App.db.strategies) return;
  DOM.strategiesContent.innerHTML = "";

  App.db.strategies.forEach(s => {
    const box = document.createElement("div");
    box.style.cssText = "background: var(--bb-bg-surface-elevated); border: 1px solid var(--bb-border); border-radius: 8px; padding: 16px; margin-bottom: 14px;";
    box.innerHTML = `
      <h4 style="color: #0369a1; font-size: 15px; font-weight: 800; margin-bottom: 6px;">${s.domain} (${s.category})</h4>
      <div style="font-size: 13px; line-height: 1.6; margin-bottom: 8px;"><strong>📚 Chiến thuật cốt lõi:</strong><br>${s.core_rules.replace(/\n/g, '<br>')}</div>
      <div style="font-size: 13px; line-height: 1.6; background: #fffbeb; border-left: 3px solid #d97706; padding: 8px 12px; border-radius: 4px;"><strong>⚠️ Bẫy SAT thường gặp:</strong><br>${s.traps.replace(/\n/g, '<br>')}</div>
    `;
    DOM.strategiesContent.appendChild(box);
  });
}

// ================= PRACTICE GUIDE MODAL =================
function initOnboarding() {
  const hasProfile = App.studentState.student_name && App.studentState.student_email;
  // Landing page contains profile form, keep guide modal hidden initially
  if (DOM.modalOnboarding) {
    DOM.modalOnboarding.classList.add("hidden");
    DOM.modalOnboarding.style.display = "none";
  }

  if (hasProfile) {
    if (DOM.headerStudentName) DOM.headerStudentName.textContent = App.studentState.student_name;
    if (DOM.inputStudentName) DOM.inputStudentName.value = App.studentState.student_name;
    if (DOM.homeStudentNameChip) DOM.homeStudentNameChip.textContent = App.studentState.student_name;
  }

  // Start Practice from Guide Modal
  if (DOM.btnObStart) {
    DOM.btnObStart.addEventListener("click", () => {
      if (DOM.modalOnboarding) {
        DOM.modalOnboarding.classList.add("hidden");
        DOM.modalOnboarding.style.display = "none";
      }
      startPracticeFromHome();
    });
  }

  // Dismiss Guide Modal
  if (DOM.btnGuideDismiss) {
    DOM.btnGuideDismiss.addEventListener("click", () => {
      if (DOM.modalOnboarding) {
        DOM.modalOnboarding.classList.add("hidden");
        DOM.modalOnboarding.style.display = "none";
      }
    });
  }

  // Close Guide Modal (X button)
  if (DOM.btnCloseOnboarding) {
    DOM.btnCloseOnboarding.addEventListener("click", () => {
      if (DOM.modalOnboarding) {
        DOM.modalOnboarding.classList.add("hidden");
        DOM.modalOnboarding.style.display = "none";
      }
    });
  }

  // Backdrop click closes Guide Modal
  if (DOM.modalOnboarding) {
    DOM.modalOnboarding.addEventListener("click", (e) => {
      if (e.target === DOM.modalOnboarding) {
        DOM.modalOnboarding.classList.add("hidden");
        DOM.modalOnboarding.style.display = "none";
      }
    });
  }

  // Edit Profile from Practice Header
  if (DOM.headerStudentBadge) {
    DOM.headerStudentBadge.addEventListener("click", () => {
      const current = App.studentState.student_name || "";
      const updated = prompt("Chỉnh sửa Họ và tên học sinh:", current);
      if (updated && updated.trim()) {
        App.studentState.student_name = updated.trim();
        saveLocalState();
        syncHomeProfile();
        if (DOM.headerStudentName) DOM.headerStudentName.textContent = updated.trim();
      }
    });
  }
}

function handleHomeClick() {
  showView("home");
}

function handleResetConfirm() {
  // 1. Reset answers, exam selections & highlights
  App.studentState.attempts = {};
  App.studentState.exam_selections = {};
  App.studentState.exam_submitted = {};
  App.studentState.highlights = {};

  // 2. Reset timer if checked
  if (DOM.chkResetTimer && DOM.chkResetTimer.checked) {
    App.studentState.timer_seconds = {
      "RW_Module1": 32 * 60,
      "RW_Module2": 32 * 60,
      "Math_Module1": 35 * 60,
      "Math_Module2": 35 * 60,
      "ALL": 134 * 60
    };
  }

  // 3. Reset error logs if checked
  if (DOM.chkResetErrors && DOM.chkResetErrors.checked) {
    App.studentState.error_logs = [];
  }

  // 3b. Reset cross-test session counter if checked
  if (DOM.chkResetSessionCounter && DOM.chkResetSessionCounter.checked) {
    App.globalSessionItems = {};
    if (App.sessionPracticedIds) App.sessionPracticedIds.clear();
  } else if (App.globalSessionItems) {
    const prefix = `${App.activeTestId}::`;
    Object.keys(App.globalSessionItems).forEach(k => {
      if (k.startsWith(prefix)) delete App.globalSessionItems[k];
    });
  }
  saveGlobalSessionTracker();

  // 4. Reset navigation to Question 1 of active first module
  const firstModCode = (App.db && Array.isArray(App.db.modules) && App.db.modules[0]) ? App.db.modules[0].code : "RW_Module1";
  App.activeModuleCode = firstModCode;
  if (DOM.selectModule) DOM.selectModule.value = firstModCode;
  App.currentIndex = 0;
  App.studentState.active_module = firstModCode;
  App.studentState.active_q_index = 0;

  // 5. Persist and Re-render
  App.manualPause = false;
  saveLocalState();
  setupModuleQuestions();
  startModuleTimer();
  updateErrorBadge();
  renderCurrentQuestion();

  DOM.modalResetConfirm.classList.add("hidden");
  const isEn = (App.currentLang === "en");
  alert(isEn ? "✨ Test reset successfully! Good luck with your practice!" : "✨ Đã đặt lại bài thi thành công! Chúc em luyện tập thật tốt!");
}

// ================= TEST SUMMARY CALCULATION =================
function calculateTestSummary() {
  const allQs = (App.db && App.db.questions) ? App.db.questions : [];
  const total = allQs.length || 98;
  const attempts = App.studentState.attempts || {};

  let answered = 0;
  let l1Correct = 0;
  let l2Correct = 0;
  let l3Correct = 0;
  let earnedWeight = 0;

  allQs.forEach(q => {
    const st = attempts[q.id];
    if (st && st.attempts && st.attempts.length > 0) {
      answered++;
      const eff = parseFloat(st.efficiency) || 0;
      earnedWeight += eff;
      if (eff >= 0.99) l1Correct++;
      else if (eff >= 0.60) l2Correct++;
      else if (eff >= 0.30) l3Correct++;
    }
  });

  const scorePct = total > 0 ? Math.round((earnedWeight / total) * 100) : 0;
  const unanswered = Math.max(0, total - answered);

  return {
    total,
    answered,
    unanswered,
    l1Correct,
    l2Correct,
    l3Correct,
    scorePct,
    timeSpent: "Hoàn tất các Module"
  };
}

// ================= MANDATORY ERROR REFLECTION =================
function checkCanNavigate() {
  if (isExamUnsubmitted()) return true;
  const currentQ = App.currentQuestion;
  if (!currentQ) return true;
  const qState = App.studentState.attempts[currentQ.id];
  if (qState && qState.needs_error_log && !qState.error_logged) {
    openMandatoryReflectionModal(currentQ, qState);
    return false;
  }
  return true;
}

function openMandatoryReflectionModal(q, qState) {
  if (!q) q = App.currentQuestion;
  if (!qState) qState = App.studentState.attempts[q.id];
  if (!q || !qState) return;

  const isEn = (App.currentLang === "en");
  DOM.reflQLabel.textContent = isEn ? `Question ${q.q_label}` : `Câu ${q.q_label}`;
  DOM.reflQTopic.textContent = q.topic;
  DOM.reflQModule.textContent = q.module_title;
  DOM.reflCorrectAns.textContent = q.correct_answer;

  const wrongs = (qState.attempts || []).filter(a => a.toUpperCase() !== q.correct_answer.toUpperCase());
  DOM.reflWrongPicks.textContent = wrongs.length > 0
    ? wrongs.map((w, idx) => `${isEn ? "Attempt" : "Lần"} ${idx + 1}: [${w}]`).join("  •  ")
    : (isEn ? "Previous attempt was incorrect" : "Có lần thử trước đó chưa chính xác");

  const hint1 = q.tier1_hint || q.level1_tip || (isEn ? "Carefully identify keywords, context, and SAT traps." : "Đọc kỹ từ khóa, ngữ cảnh và xác định bẫy SAT.");
  const hint2 = q.tier2_hint || q.level2_hint || "";
  DOM.reflHintBox.innerHTML = `<strong>💡 ${isEn ? "Tier 1 Hint:" : "Gợi ý Tầng 1:"}</strong> ${hint1}${hint2 ? `<br><strong style="margin-top: 6px; display: inline-block;">🔍 ${isEn ? "Tier 2 Clue:" : "Manh mối Tầng 2:"}</strong> ${hint2}` : ""}`;

  DOM.selectReflTrap.value = "";
  DOM.inputReflDetail.value = "";
  if (DOM.inputReflNotes) DOM.inputReflNotes.value = "";
  if (DOM.inputReflVocab) DOM.inputReflVocab.value = "";

  // Start stopwatch for reflection duration
  App.reflectionStartTime = Date.now();

  DOM.modalMandatoryReflection.classList.remove("hidden");
}

function saveMandatoryReflection(advanceToNext = true) {
  const q = App.currentQuestion;
  if (!q) return;
  const qState = App.studentState.attempts[q.id];
  if (!qState) return;

  const trap = DOM.selectReflTrap.value;
  const detail = DOM.inputReflDetail.value.trim();
  const notes = DOM.inputReflNotes ? DOM.inputReflNotes.value.trim() : "";
  const vocab = DOM.inputReflVocab ? DOM.inputReflVocab.value.trim() : "";
  const isEn = (App.currentLang === "en");

  if (!trap) {
    alert(isEn ? "Please select the SAT trap category encountered!" : "Vui lòng chọn nhóm bẫy SAT em đã gặp phải!");
    DOM.selectReflTrap.focus();
    return;
  }

  if (!detail || detail.length < 5) {
    alert(isEn ? "Please enter root-cause analysis and key takeaways (min 5 characters)!" : "Vui lòng nhập phân tích nguyên nhân thử & được và bài học rút ra (tối thiểu 5 ký tự)!");
    DOM.inputReflDetail.focus();
    return;
  }

  const reflDuration = buildAndStoreErrorLog(q, qState, trap, detail, notes, vocab, true);

  DOM.modalMandatoryReflection.classList.add("hidden");

  if (advanceToNext) {
    // Auto advance to next question smoothly without blocking alert
    if (App.currentIndex < App.questions.length - 1) {
      App.currentIndex++;
      renderCurrentQuestion();
    } else {
      renderCurrentQuestion();
      syncTimerState();
    }
  } else {
    // Stay on current question with all hints unlocked and expanded
    renderCurrentQuestion();

    if (DOM.hintContent1) DOM.hintContent1.classList.remove("collapsed");
    if (DOM.hintContent2) DOM.hintContent2.classList.remove("collapsed");
    if (DOM.hintContent3) DOM.hintContent3.classList.remove("collapsed");
    if (DOM.hintContent4) DOM.hintContent4.classList.remove("collapsed");

    const hintSec = document.getElementById("hint-card-1") || DOM.hintsContainer;
    if (hintSec) {
      hintSec.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
}

// ================= CONSOLIDATED PRACTICE EXCEL EXPORT (MULTI-SOURCE + MULTI-TIER + NOTEBOOK) =================
function cleanTextForExcel(raw, maxLen = 30000) {
  if (raw === null || raw === undefined) return "";
  let s = String(raw);
  s = s
    .replace(/<\s*br\s*\/?>/gi, "\n")
    .replace(/<\/\s*(p|div|li|h[1-6]|tr)\s*>/gi, "\n")
    .replace(/<li[^>]*>/gi, "• ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;/gi, "'")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (s.length > maxLen) {
    s = s.slice(0, maxLen - 3) + "...";
  }
  return s;
}

function formatExcelDateTime(val) {
  if (!val) return "";
  try {
    const d = new Date(val);
    if (!isNaN(d.getTime())) {
      return d.toLocaleString("vi-VN");
    }
  } catch (e) {}
  return String(val);
}

function buildQuestionTierFeedbacks(q) {
  if (!q) return { tier1: "", tier2: "", tier3: "", tier4: "" };
  const tier1 = cleanTextForExcel(q.tier1_hint || q.level1_tip || "");
  const tier2 = cleanTextForExcel(q.tier2_hint || q.level2_hint || "");

  const t3Parts = [];
  const baseT3 = cleanTextForExcel(q.tier3_hint || q.level3_solution || "");
  if (baseT3) t3Parts.push(baseT3);
  const solSteps = cleanTextForExcel(q.solution_steps || "");
  if (solSteps && (!baseT3 || !baseT3.includes(solSteps.slice(0, 40)))) {
    t3Parts.push(`Các bước giải:\n${solSteps}`);
  }
  const pooe = cleanTextForExcel(q.pooe_breakdown || "");
  if (pooe && (!baseT3 || !baseT3.includes(pooe.slice(0, 40)))) {
    t3Parts.push(`Phân tích loại trừ (POOE):\n${pooe}`);
  }
  const gridExp = cleanTextForExcel(q.grid_in_explanation || "");
  if (gridExp && (!baseT3 || !baseT3.includes(gridExp.slice(0, 40)))) {
    t3Parts.push(`Hướng dẫn điền số (Grid-In):\n${gridExp}`);
  }
  const tier3 = cleanTextForExcel(t3Parts.join("\n\n"));

  const t4Parts = [];
  if (q.princeton_strategy) t4Parts.push(`Chiến thuật Princeton Review: ${cleanTextForExcel(q.princeton_strategy)}`);
  if (q.target_clue) t4Parts.push(`Phân tích manh mối & Target: ${cleanTextForExcel(q.target_clue)}`);
  if (q.pro_tip) t4Parts.push(`Mẹo độc quyền Pro-Tip: ${cleanTextForExcel(q.pro_tip)}`);
  const stratTip = cleanTextForExcel(q.strategic_tip || "");
  if (stratTip) t4Parts.push(t4Parts.length > 0 ? `Chiến thuật / Công thức cốt lõi: ${stratTip}` : stratTip);
  const tier4 = cleanTextForExcel(t4Parts.join("\n\n"));

  return { tier1, tier2, tier3, tier4 };
}

function formatQuestionPromptForExcel(q) {
  if (!q) return "";
  const parts = [];
  const passage = cleanTextForExcel(q.passage || "", 12000);
  const prompt = cleanTextForExcel(q.prompt || "", 4000);
  if (passage) parts.push(`[Ngữ liệu]: ${passage}`);
  if (prompt) parts.push(`[Câu hỏi]: ${prompt}`);
  if (q.is_grid_in) {
    parts.push("[Hình thức]: Tự luận điền đáp án (Grid-in)");
  } else if (Array.isArray(q.options) && q.options.length > 0) {
    const optStr = q.options.map(o => `${o.key || o.id}) ${cleanTextForExcel(o.text || "", 1000)}`).join(" | ");
    if (optStr) parts.push(`[Phương án]: ${optStr}`);
  } else if (q.options_raw) {
    parts.push(`[Phương án]: ${cleanTextForExcel(q.options_raw, 4000)}`);
  }
  return cleanTextForExcel(parts.join("\n"), 20000);
}

function parseSocraticVocabEntries(vocabText) {
  if (!vocabText) return [];
  const lines = String(vocabText).split(/[\n;]+/).map(s => s.trim()).filter(Boolean);
  return lines.map(line => {
    const m = line.match(/^(.*?)\s*(?:[:=–-]|\s+-\s+)\s*(.+)$/);
    if (m && m[1].trim() && m[2].trim()) {
      return { term: m[1].trim(), meaning: m[2].trim() };
    }
    return { term: line, meaning: "" };
  });
}

function getExportStatusMeta(qState) {
  const status = (qState && qState.status) ? String(qState.status) : "";
  const eff = parseFloat(qState && qState.efficiency) || 0;
  const isL1 = eff >= 0.99 || status === "mastered_l1";
  const isL2 = !isL1 && (eff >= 0.6 || status === "mastered_l2");
  const isL3 = !isL1 && !isL2 && (eff >= 0.3 || status === "mastered_l3");
  const isCorrect = isL1 || isL2 || isL3;

  let statusLabel = "Đang thử lại (Chưa hoàn thành)";
  if (isL1) statusLabel = "Đúng Lần 1 (L1 - 100%)";
  else if (isL2) statusLabel = "Đúng Lần 2 (L2 - 66.7%)";
  else if (isL3) statusLabel = "Đúng Lần 3 (L3 - 33.3%)";
  else if (status === "missed" || ((qState && Array.isArray(qState.attempts) ? qState.attempts.length : 0) >= 3 && !isCorrect)) {
    statusLabel = "Sai cả 3 lần (0%)";
  }

  return { isCorrect, isL1, isL2, isL3, eff, effPct: Math.round(eff * 100), statusLabel };
}

function getSavedStateForTestId(meta) {
  const canonicalId = meta.id;
  const activeCanonical = (getActiveTestMeta() || {}).id || App.activeTestId;
  if (canonicalId === activeCanonical || canonicalId === App.activeTestId || meta.code === App.activeTestId) {
    return App.studentState || { attempts: {}, error_logs: [] };
  }

  const keysToTry = [getStorageKeyForTest(meta.id)];
  if (meta.code && meta.code !== meta.id) keysToTry.push(`bluebook_${meta.code}_student_state_v1`);
  if (meta.id === "oct-2026") keysToTry.push(LEGACY_STORAGE_KEY);

  for (const key of keysToTry) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            student_name: parsed.student_name || "",
            student_email: parsed.student_email || "",
            student_target: parsed.student_target || "1400+",
            attempts: parsed.attempts || {},
            error_logs: Array.isArray(parsed.error_logs)
              ? parsed.error_logs.filter(e => e && e.id && !String(e.id).startsWith("err_oct_"))
              : []
          };
        }
      }
    } catch (e) {}
  }
  return { attempts: {}, error_logs: [] };
}

async function ensureTestDbLoadedForExport(meta) {
  if (!App.dbCacheByTestId) App.dbCacheByTestId = {};
  const activeCanonical = (getActiveTestMeta() || {}).id || App.activeTestId;
  if ((meta.id === activeCanonical || meta.id === App.activeTestId || meta.code === App.activeTestId) && App.db) {
    App.dbCacheByTestId[meta.id] = App.db;
    return App.db;
  }
  if (App.dbCacheByTestId[meta.id]) return App.dbCacheByTestId[meta.id];
  if (meta.dataFile) {
    try {
      const res = await fetch(meta.dataFile);
      if (res.ok) {
        const db = await res.json();
        App.dbCacheByTestId[meta.id] = db;
        return db;
      }
    } catch (e) {
      console.warn("Could not hydrate dataset for export:", meta.dataFile, e);
    }
  }
  return null;
}

async function collectConsolidatedExportData(studentName) {
  const manifest = (App.testsManifest && App.testsManifest.length) ? App.testsManifest : TESTS_MANIFEST_DEFAULT;
  const sessionItemsAll = Object.values(App.globalSessionItems || {});

  const practicedRows = [];
  const errorLogs = [];
  const vocabEntries = [];
  const byTestStats = [];
  const byModuleMap = {};
  const seenErrorKeys = new Set();

  let totalPracticed = 0;
  let totalCorrect = 0;
  let totalL1 = 0;
  let totalL2 = 0;
  let totalL3 = 0;
  let totalEarnedWeight = 0;

  for (const meta of manifest) {
    const state = getSavedStateForTestId(meta);
    const attemptsMap = state.attempts || {};
    const testErrors = Array.isArray(state.error_logs) ? state.error_logs : [];
    const matchingSessionItems = sessionItemsAll.filter(it => it && (it.test_id === meta.id || it.test_id === meta.code));

    const practicedQids = Object.keys(attemptsMap).filter(qid => {
      const st = attemptsMap[qid];
      return st && Array.isArray(st.attempts) && st.attempts.length > 0;
    });

    if (practicedQids.length === 0 && testErrors.length === 0 && matchingSessionItems.length === 0) {
      continue;
    }

    const db = await ensureTestDbLoadedForExport(meta);
    const allQs = (db && Array.isArray(db.questions)) ? db.questions : [];
    const qById = new Map();
    allQs.forEach(q => qById.set(String(q.id), q));

    // Build lookup from error logs by question_id so practiced questions link to Socratic reflections
    const errByQid = {};
    testErrors.forEach(err => {
      const qKey = String(err.question_id || "");
      if (!errByQid[qKey]) errByQid[qKey] = [];
      errByQid[qKey].push(err);
    });

    const testShort = meta.short_title || (db && db.test_title) || meta.title || meta.id;
    const testStat = {
      test_id: meta.id,
      test_short: testShort,
      test_title: meta.title || testShort,
      bank_total: allQs.length || meta.total_questions || 0,
      practiced: 0,
      correct: 0,
      unfinished_or_missed: 0,
      l1: 0,
      l2: 0,
      l3: 0,
      earned_weight: 0,
      accuracy_pct: 0,
      weighted_pct: 0,
      error_log_count: testErrors.length
    };

    // Order practiced questions cleanly by canonical question order first, then any extras
    const orderedIds = [];
    const pushedIds = new Set();
    allQs.forEach(q => {
      const idStr = String(q.id);
      const st = attemptsMap[q.id] || attemptsMap[idStr];
      if (st && Array.isArray(st.attempts) && st.attempts.length > 0) {
        orderedIds.push(idStr);
        pushedIds.add(idStr);
      }
    });
    practicedQids.forEach(idStr => {
      if (!pushedIds.has(idStr)) {
        orderedIds.push(idStr);
        pushedIds.add(idStr);
      }
    });

    orderedIds.forEach(idStr => {
      const q = qById.get(idStr);
      const st = attemptsMap[idStr] || (q ? attemptsMap[q.id] : null);
      if (!st || !Array.isArray(st.attempts) || st.attempts.length === 0) return;

      const sMeta = getExportStatusMeta(st);
      totalPracticed++;
      if (sMeta.isCorrect) totalCorrect++;
      if (sMeta.isL1) totalL1++;
      else if (sMeta.isL2) totalL2++;
      else if (sMeta.isL3) totalL3++;
      totalEarnedWeight += sMeta.eff;

      testStat.practiced++;
      if (sMeta.isCorrect) testStat.correct++;
      else testStat.unfinished_or_missed++;
      if (sMeta.isL1) testStat.l1++;
      else if (sMeta.isL2) testStat.l2++;
      else if (sMeta.isL3) testStat.l3++;
      testStat.earned_weight += sMeta.eff;

      const modTitle = (q && (q.module_title || q.chapter || q.module_code)) || "SAT";
      const modKey = `${meta.id}::${modTitle}`;
      if (!byModuleMap[modKey]) {
        byModuleMap[modKey] = {
          test_short: testShort,
          module_title: modTitle,
          practiced: 0,
          correct: 0,
          l1: 0,
          l2: 0,
          l3: 0,
          earned_weight: 0
        };
      }
      const mStat = byModuleMap[modKey];
      mStat.practiced++;
      if (sMeta.isCorrect) mStat.correct++;
      if (sMeta.isL1) mStat.l1++;
      else if (sMeta.isL2) mStat.l2++;
      else if (sMeta.isL3) mStat.l3++;
      mStat.earned_weight += sMeta.eff;

      const tiers = buildQuestionTierFeedbacks(q);
      const matchingErrs = errByQid[idStr] || [];
      const errSummary = matchingErrs.map(e => {
        const head = e.root_cause ? `[${e.root_cause}]` : "[Sổ thử & được]";
        const body = cleanTextForExcel(e.trap_detail || "");
        const note = e.student_notes ? ` | Ghi chú: ${cleanTextForExcel(e.student_notes)}` : "";
        return `${head} ${body}${note}`;
      }).join("\n");

      const pageParts = [];
      if (q && q.pdf_page) pageParts.push(`PDF tr.${q.pdf_page}`);
      if (q && q.book_page) pageParts.push(`Sách tr.${q.book_page}`);

      const topicParts = [];
      if (q && q.topic) topicParts.push(q.topic);
      if (q && q.domain && !String(q.topic || "").includes(q.domain)) topicParts.push(q.domain);
      if (q && q.calc_mode) topicParts.push(q.calc_mode);

      practicedRows.push({
        stt: practicedRows.length + 1,
        test_id: meta.id,
        test_short: testShort,
        module_title: modTitle,
        q_label: (q && q.q_label) || `Q${idStr}`,
        topic: topicParts.join(" • "),
        page_label: pageParts.join(" / "),
        difficulty: (q && q.difficulty) || "",
        question_content: formatQuestionPromptForExcel(q),
        attempt_1: st.attempts[0] !== undefined ? String(st.attempts[0]) : "",
        attempt_2: st.attempts[1] !== undefined ? String(st.attempts[1]) : "",
        attempt_3: st.attempts[2] !== undefined ? String(st.attempts[2]) : "",
        correct_answer: (q && q.correct_answer) ? String(q.correct_answer) : "",
        status_label: sMeta.statusLabel,
        efficiency_pct: sMeta.effPct,
        tier1_feedback: tiers.tier1,
        tier2_feedback: tiers.tier2,
        tier3_feedback: tiers.tier3,
        tier4_feedback: tiers.tier4,
        error_note_summary: errSummary,
        practiced_at: formatExcelDateTime(st.last_practiced_at)
      });
    });

    if (testStat.practiced > 0) {
      testStat.accuracy_pct = Math.round((testStat.correct / testStat.practiced) * 100);
      testStat.weighted_pct = Math.round((testStat.earned_weight / testStat.practiced) * 100);
      byTestStats.push(testStat);
    }

    // Collect Error Notebook & Socratic Vocabulary rows for this test
    testErrors.forEach(err => {
      const uniq = `${meta.id}::${err.id || `${err.question_id}_${err.date}`}`;
      if (seenErrorKeys.has(uniq)) return;
      seenErrorKeys.add(uniq);

      const q = qById.get(String(err.question_id || ""));
      const wrongsText = Array.isArray(err.wrong_attempts)
        ? err.wrong_attempts.join(", ")
        : (err.wrong_attempts ? String(err.wrong_attempts) : "");
      const vocabRaw = cleanTextForExcel(err.vocabulary || "");
      const socraticRef = cleanTextForExcel(
        err.socratic_analysis || (q && (q.tier1_hint || q.level1_tip)) || ""
      );

      const row = {
        stt: errorLogs.length + 1,
        test_short: testShort,
        q_label: String(err.q_label || (q && q.q_label) || (err.question_id ? `Q${err.question_id}` : "Ghi chép")),
        module: cleanTextForExcel(err.module || (q && (q.module_title || q.chapter)) || "SAT"),
        skill: cleanTextForExcel(err.skill || (q && q.topic) || ""),
        wrong_attempts: wrongsText,
        correct_answer: String(err.correct_answer || (q && q.correct_answer) || ""),
        root_cause: cleanTextForExcel(err.root_cause || "Bẫy SAT"),
        trap_detail: cleanTextForExcel(err.trap_detail || ""),
        student_notes: cleanTextForExcel(err.student_notes || ""),
        vocabulary: vocabRaw,
        socratic_analysis: socraticRef,
        status: cleanTextForExcel(err.status || "Đang theo dõi"),
        date: String(err.date || new Date().toLocaleDateString("vi-VN"))
      };
      errorLogs.push(row);

      if (vocabRaw) {
        const parsedTerms = parseSocraticVocabEntries(vocabRaw);
        parsedTerms.forEach(vt => {
          vocabEntries.push({
            stt: vocabEntries.length + 1,
            test_short: testShort,
            q_label: row.q_label,
            module_skill: [row.module, row.skill].filter(Boolean).join(" • "),
            term: vt.term,
            meaning: vt.meaning,
            context_note: [row.root_cause, row.student_notes].filter(Boolean).join(" | "),
            date: row.date
          });
        });
      }
    });
  }

  const byModuleStats = Object.values(byModuleMap).map(m => ({
    test_short: m.test_short,
    module_title: m.module_title,
    practiced: m.practiced,
    correct: m.correct,
    unfinished_or_missed: Math.max(0, m.practiced - m.correct),
    l1: m.l1,
    l2: m.l2,
    l3: m.l3,
    accuracy_pct: m.practiced > 0 ? Math.round((m.correct / m.practiced) * 100) : 0,
    weighted_pct: m.practiced > 0 ? Math.round((m.earned_weight / m.practiced) * 100) : 0
  }));

  const accuracyPct = totalPracticed > 0 ? Math.round((totalCorrect / totalPracticed) * 100) : 0;
  const weightedPct = totalPracticed > 0 ? Math.round((totalEarnedWeight / totalPracticed) * 100) : 0;

  // Session counter (cross-test AAR session metrics) for transparency
  const sessionPracticed = sessionItemsAll.length;
  const sessionCorrect = sessionItemsAll.filter(it => it && it.is_correct).length;
  const sessionAccuracyPct = sessionPracticed > 0 ? Math.round((sessionCorrect / sessionPracticed) * 100) : 0;

  const sourcesSummary = byTestStats.length > 0
    ? byTestStats.map(s => `${s.test_short} (${s.correct}/${s.practiced})`).join(" + ")
    : ((getActiveTestMeta() || {}).short_title || "Digital SAT");

  return {
    generated_at: new Date().toLocaleString("vi-VN"),
    generated_date_iso: new Date().toISOString().slice(0, 10),
    student: {
      name: studentName,
      email: (App.studentState && App.studentState.student_email) || "Chưa cung cấp",
      target: (App.studentState && App.studentState.student_target) || "1400+",
      sources_summary: sourcesSummary
    },
    overall: {
      total_practiced: totalPracticed,
      total_correct: totalCorrect,
      total_unfinished_or_missed: Math.max(0, totalPracticed - totalCorrect),
      l1_correct: totalL1,
      l2_correct: totalL2,
      l3_correct: totalL3,
      accuracy_pct: accuracyPct,
      weighted_pct: weightedPct,
      error_logs_count: errorLogs.length,
      vocab_notes_count: errorLogs.filter(e => e.vocabulary && e.vocabulary.trim()).length,
      vocab_terms_count: vocabEntries.length,
      session_practiced: sessionPracticed,
      session_correct: sessionCorrect,
      session_accuracy_pct: sessionAccuracyPct
    },
    by_test: byTestStats,
    by_module: byModuleStats,
    practiced_questions: practicedRows,
    error_logs: errorLogs,
    vocab_entries: vocabEntries
  };
}

function buildConsolidatedWorkbookAoa(exportData) {
  const st = exportData.student || {};
  const ov = exportData.overall || {};

  // ---- Sheet 1: Hieu_Suat_Lam_Bai ----
  const perfAoa = [
    ["BÁO CÁO TỔNG HỢP THỰC HÀNH DIGITAL SAT BLUEBOOK (SOCRATIC)"],
    ["Thông tin học sinh & Hiệu suất làm bài • Phản hồi đa tầng • Sổ tay Thử & Được & Từ vựng Socratic"],
    [],
    ["1. THÔNG TIN HỌC SINH & PHIÊN XUẤT BÁO CÁO"],
    ["Họ và tên học sinh", st.name || "Hoc_Sinh"],
    ["Email học sinh", st.email || "Chưa cung cấp"],
    ["Mục tiêu điểm SAT", st.target || "1400+"],
    ["Nguồn tài liệu / Bộ đề đã thực hành", st.sources_summary || "Chưa có dữ liệu"],
    ["Thời gian xuất báo cáo", exportData.generated_at || new Date().toLocaleString("vi-VN")],
    ["Giáo viên hướng dẫn", "Mike Pham Bá Hong Son • mikepham358@gmail.com"],
    [],
    ["2. HIỆU SUẤT LÀM BÀI TỔNG HỢP"],
    ["Chỉ số hiệu suất", "Giá trị", "Diễn giải / Ghi chú"],
    ["Tổng số câu đã thực hành", ov.total_practiced || 0, "Tổng số câu đã có ít nhất 1 lần chọn đáp án xuyên suốt các bộ đề"],
    ["Số câu hoàn thành đúng", ov.total_correct || 0, "Trả lời chính xác ở Lần 1, Lần 2 hoặc Lần 3"],
    ["Chưa hoàn thành / Sai cả 3 lần", ov.total_unfinished_or_missed || 0, "Cần ôn lại gợi ý đa tầng và ghi chú Sổ thử & được"],
    ["Tỷ lệ chính xác (Đúng / Đã làm)", `${ov.accuracy_pct || 0}%`, "Tỷ lệ số câu hoàn thành đúng trên tổng số câu đã thực hành"],
    ["Hiệu suất Socratic (Tính trung bình)", formatWeightedPct(ov.weighted_pct), "Trọng số Socratic: Đúng Lần 1 = 100%, Lần 2 = 66,7%, Lần 3 = 33,3%, Chưa đúng = 0%"],
    ["Đúng ngay Lần 1 (L1 - 100%)", ov.l1_correct || 0, "Làm đúng độc lập không cần mở gợi ý"],
    ["Đúng ở Lần 2 (L2 - 66,7%)", ov.l2_correct || 0, "Điều chỉnh đúng sau Phản hồi Tầng 1"],
    ["Đúng ở Lần 3 (L3 - 33,3%)", ov.l3_correct || 0, "Hoàn thành sau Phản hồi Tầng 2"],
    ["Chưa hoàn thành / Sai cả 3 lần (0%)", ov.total_unfinished_or_missed || 0, "Cần ôn lại gợi ý đa tầng và ghi chú Sổ thử & được"],
    ["Tổng ghi chép Sổ tay Thử & Được Socratic", ov.error_logs_count || 0, "Số thẻ phân tích bẫy SAT & bài học đã lưu"],
    ["Số mục Từ vựng Socratic đã ghi", ov.vocab_terms_count || 0, `${ov.vocab_notes_count || 0} thẻ ghi chép có từ mới / thuật ngữ`],
    ["Phiên học hiện tại (Bộ đếm AAR)", `${ov.session_correct || 0}/${ov.session_practiced || 0} câu (${ov.session_accuracy_pct || 0}%)`, "Thống kê xuyên suốt phiên học hiện tại (khi chuyển đổi giữa các bộ đề)"]
  ];

  perfAoa.push([]);
  perfAoa.push(["3. HIỆU SUẤT THEO TỪNG NGUỒN TÀI LIỆU / BỘ ĐỀ"]);
  perfAoa.push([
    "Nguồn tài liệu / Bộ đề", "Đã thực hành", "Số câu đúng", "Chưa đúng / Chờ xử lý",
    "L1 (100%)", "L2 (66,7%)", "L3 (33,3%)", "Tỷ lệ đúng (%)", "Hiệu suất trung bình (%)"
  ]);
  const byTest = exportData.by_test || [];
  if (byTest.length === 0) {
    perfAoa.push(["Chưa có câu hỏi nào được thực hành", 0, 0, 0, 0, 0, 0, "0%", "0%"]);
  } else {
    byTest.forEach(t => {
      perfAoa.push([
        t.test_short,
        t.practiced,
        t.correct,
        t.unfinished_or_missed,
        t.l1,
        t.l2,
        t.l3,
        `${t.accuracy_pct}%`,
        formatWeightedPct(t.weighted_pct)
      ]);
    });
    perfAoa.push([
      "TỔNG CỘNG TẤT CẢ BỘ ĐỀ",
      ov.total_practiced || 0,
      ov.total_correct || 0,
      ov.total_unfinished_or_missed || 0,
      ov.l1_correct || 0,
      ov.l2_correct || 0,
      ov.l3_correct || 0,
      `${ov.accuracy_pct || 0}%`,
      formatWeightedPct(ov.weighted_pct)
    ]);
  }

  perfAoa.push([]);
  perfAoa.push(["4. CHI TIẾT HIỆU SUẤT THEO MODULE / CHƯƠNG / CHUYÊN ĐỀ"]);
  perfAoa.push([
    "Nguồn tài liệu", "Module / Chương / Chuyên đề", "Đã thực hành", "Số câu đúng",
    "Chưa đúng", "L1", "L2", "L3", "Tỷ lệ đúng (%)"
  ]);
  const byMod = exportData.by_module || [];
  if (byMod.length === 0) {
    perfAoa.push(["Chưa có dữ liệu module / chương", "", 0, 0, 0, 0, 0, 0, "0%"]);
  } else {
    byMod.forEach(m => {
      perfAoa.push([
        m.test_short,
        m.module_title,
        m.practiced,
        m.correct,
        m.unfinished_or_missed,
        m.l1,
        m.l2,
        m.l3,
        `${m.accuracy_pct}%`
      ]);
    });
  }

  // ---- Sheet 2: Cau_Hoi_Da_Thuc_Hanh ----
  const qHeaders = [
    "STT",
    "Nguồn tài liệu / Bộ đề",
    "Module / Chương",
    "Mã câu",
    "Chủ đề / Kỹ năng",
    "Trang (PDF / Sách)",
    "Độ khó",
    "Nội dung câu hỏi & Phương án",
    "Lần thử 1",
    "Lần thử 2",
    "Lần thử 3",
    "Đáp án đúng",
    "Kết quả & Mức đạt",
    "Hiệu suất (%)",
    "Phản hồi Tầng 1 (Định hướng tư duy)",
    "Phản hồi Tầng 2 (Manh mối cấu trúc & Loại trừ)",
    "Phản hồi Tầng 3 (Chốt phương pháp & Lời giải chi tiết)",
    "Phản hồi Tầng 4 (Chiến thuật & Công thức cốt lõi)",
    "Ghi chú Sổ thử & được Socratic (nếu có)",
    "Thời gian thực hành"
  ];
  const qAoa = [
    [`DANH SÁCH CÂU HỎI ĐÃ THỰC HÀNH & PHẢN HỒI ĐA TẦNG - ${(st.name || "HỌC SINH").toUpperCase()}`],
    qHeaders
  ];
  const pQuestions = exportData.practiced_questions || [];
  if (pQuestions.length === 0) {
    qAoa.push([
      1, "", "", "", "", "", "",
      "Chưa có câu hỏi nào được thực hành. Hãy chọn đáp án trong bài luyện tập để hệ thống lưu lại câu hỏi và phản hồi đa tầng.",
      "", "", "", "", "", "", "", "", "", "", "", ""
    ]);
  } else {
    pQuestions.forEach(q => {
      qAoa.push([
        q.stt,
        q.test_short,
        q.module_title,
        q.q_label,
        q.topic,
        q.page_label,
        q.difficulty,
        q.question_content,
        q.attempt_1,
        q.attempt_2,
        q.attempt_3,
        q.correct_answer,
        q.status_label,
        `${q.efficiency_pct}%`,
        q.tier1_feedback,
        q.tier2_feedback,
        q.tier3_feedback,
        q.tier4_feedback,
        q.error_note_summary,
        q.practiced_at
      ]);
    });
  }

  // ---- Sheet 3: So_Tay_Thu_Sai_Socratic ----
  const errHeaders = [
    "STT",
    "Nguồn tài liệu / Bộ đề",
    "Mã câu",
    "Module / Chương",
    "Chủ đề / Kỹ năng",
    "Các lần chọn sai",
    "Đáp án đúng",
    "Nhóm bẫy SAT / Nguyên nhân gốc",
    "Phân tích nguyên nhân thử & được & Bài học rút ra",
    "Ghi chú tư duy cá nhân",
    "Từ mới & Thuật ngữ Socratic đã ghi",
    "Gợi ý Socratic tham chiếu (Tầng 1)",
    "Tình trạng xử lý",
    "Ngày ghi chép"
  ];
  const errAoa = [
    [`SỔ TAY THỬ & ĐƯỢC SOCRATIC & BÀI HỌC PHẢN TƯ - ${(st.name || "HỌC SINH").toUpperCase()}`],
    errHeaders
  ];
  const eLogs = exportData.error_logs || [];
  if (eLogs.length === 0) {
    errAoa.push([
      1, "", "", "", "", "", "", "",
      "Chưa có ghi chép nào trong Sổ tay Thử & Được Socratic.",
      "", "", "", "", ""
    ]);
  } else {
    eLogs.forEach(e => {
      errAoa.push([
        e.stt,
        e.test_short,
        e.q_label,
        e.module,
        e.skill,
        e.wrong_attempts,
        e.correct_answer,
        e.root_cause,
        e.trap_detail,
        e.student_notes,
        e.vocabulary,
        e.socratic_analysis,
        e.status,
        e.date
      ]);
    });
  }

  // ---- Sheet 4: Tu_Vung_Socratic ----
  const vocabHeaders = [
    "STT",
    "Nguồn tài liệu / Bộ đề",
    "Mã câu liên quan",
    "Module / Chủ đề",
    "Từ mới / Thuật ngữ Socratic",
    "Nghĩa / Giải thích học sinh đã ghi",
    "Ngữ cảnh bẫy SAT & Ghi chú liên quan",
    "Ngày ghi chép"
  ];
  const vocabAoa = [
    [`TỪ VỰNG & THUẬT NGỮ SOCRATIC ĐÃ GHI CHÉP - ${(st.name || "HỌC SINH").toUpperCase()}`],
    vocabHeaders
  ];
  const vEntries = exportData.vocab_entries || [];
  if (vEntries.length === 0) {
    vocabAoa.push([
      1, "", "", "",
      "Chưa có từ vựng / thuật ngữ nào được ghi chép trong Sổ tay Socratic.",
      "", "", ""
    ]);
  } else {
    vEntries.forEach(v => {
      vocabAoa.push([
        v.stt,
        v.test_short,
        v.q_label,
        v.module_skill,
        v.term,
        v.meaning,
        v.context_note,
        v.date
      ]);
    });
  }

  return { perfAoa, qAoa, errAoa, vocabAoa };
}

// ================= CLIENT-SIDE CONSOLIDATED EXCEL GENERATOR =================
async function generateClientExcelBlob(studentName, exportData) {
  if (typeof XLSX === "undefined") return null;

  try {
    const data = exportData || await collectConsolidatedExportData(studentName);
    const { perfAoa, qAoa, errAoa, vocabAoa } = buildConsolidatedWorkbookAoa(data);

    const wb = XLSX.utils.book_new();

    const wsPerf = XLSX.utils.aoa_to_sheet(perfAoa);
    wsPerf["!cols"] = [
      { wch: 36 }, { wch: 34 }, { wch: 48 }, { wch: 20 },
      { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 16 }, { wch: 20 }
    ];
    wsPerf["!merges"] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 8 } },
      { s: { r: 1, c: 0 }, e: { r: 1, c: 8 } }
    ];
    XLSX.utils.book_append_sheet(wb, wsPerf, "Hieu_Suat_Lam_Bai");

    const wsQ = XLSX.utils.aoa_to_sheet(qAoa);
    wsQ["!cols"] = [
      { wch: 6 }, { wch: 24 }, { wch: 30 }, { wch: 14 }, { wch: 28 },
      { wch: 18 }, { wch: 12 }, { wch: 52 }, { wch: 10 }, { wch: 10 },
      { wch: 10 }, { wch: 12 }, { wch: 22 }, { wch: 13 }, { wch: 44 },
      { wch: 46 }, { wch: 54 }, { wch: 48 }, { wch: 40 }, { wch: 20 }
    ];
    wsQ["!merges"] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 19 } }];
    XLSX.utils.book_append_sheet(wb, wsQ, "Cau_Hoi_Da_Thuc_Hanh");

    const wsErr = XLSX.utils.aoa_to_sheet(errAoa);
    wsErr["!cols"] = [
      { wch: 6 }, { wch: 24 }, { wch: 14 }, { wch: 28 }, { wch: 26 },
      { wch: 16 }, { wch: 12 }, { wch: 32 }, { wch: 46 }, { wch: 36 },
      { wch: 36 }, { wch: 40 }, { wch: 18 }, { wch: 14 }
    ];
    wsErr["!merges"] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 13 } }];
    XLSX.utils.book_append_sheet(wb, wsErr, "So_Tay_Thu_Sai_Socratic");

    const wsVocab = XLSX.utils.aoa_to_sheet(vocabAoa);
    wsVocab["!cols"] = [
      { wch: 6 }, { wch: 24 }, { wch: 16 }, { wch: 30 },
      { wch: 28 }, { wch: 44 }, { wch: 42 }, { wch: 14 }
    ];
    wsVocab["!merges"] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 7 } }];
    XLSX.utils.book_append_sheet(wb, wsVocab, "Tu_Vung_Socratic");

    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    return new Blob([wbout], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  } catch (e) {
    console.error("Client Excel generation failed:", e);
    return null;
  }
}

// ================= EXPORT CONSOLIDATED EXCEL =================
async function exportExcelPersonalized() {
  return downloadConsolidatedCombinedExcel();
}

// ================= SCRATCHPAD CANVAS & WHITEBOARD (TOUCH + TEXTBOX + DRAGGABLE) =================
function initScratchpad() {
  const drawer = DOM.scratchpadDrawer;
  const header = DOM.scratchpadHeader || drawer.querySelector(".scratchpad-header");
  const body = DOM.scratchpadBody || document.getElementById("scratchpad-body");
  const canvas = DOM.scratchpadCanvas;
  const textLayer = DOM.scratchpadTextLayer || document.getElementById("scratchpad-text-layer");
  if (!drawer || !canvas) return;

  const ctx = canvas.getContext("2d");
  let drawing = false;
  let currentColor = "#0f172a";
  let currentTool = "pen"; // "pen" | "text"

  // 1. Generic Touch & Mouse Dragging Helper
  function makeDraggable(element, dragHandle, boundaryContainer = null) {
    if (!element || !dragHandle) return;
    let isDragging = false;
    let startX = 0, startY = 0;
    let initialLeft = 0, initialTop = 0;

    function getPointerPos(e) {
      const touch = (e.touches && e.touches[0]) ? e.touches[0] : (e.changedTouches ? e.changedTouches[0] : e);
      return { x: touch.clientX, y: touch.clientY };
    }

    function onStart(e) {
      if (e.target.closest("button") || e.target.closest("input") || e.target.closest("textarea")) {
        return;
      }
      isDragging = true;
      element.classList.add("is-dragging");
      element.style.zIndex = "1002";

      const pointer = getPointerPos(e);
      startX = pointer.x;
      startY = pointer.y;

      const rect = element.getBoundingClientRect();
      if (boundaryContainer) {
        const bRect = boundaryContainer.getBoundingClientRect();
        initialLeft = rect.left - bRect.left;
        initialTop = rect.top - bRect.top;
      } else {
        initialLeft = rect.left;
        initialTop = rect.top;
        element.style.right = "auto";
        element.style.bottom = "auto";
        element.style.margin = "0";
      }

      element.style.left = `${initialLeft}px`;
      element.style.top = `${initialTop}px`;

      document.addEventListener("mousemove", onMove, { passive: false });
      document.addEventListener("mouseup", onEnd);
      document.addEventListener("touchmove", onMove, { passive: false });
      document.addEventListener("touchend", onEnd);
      document.addEventListener("touchcancel", onEnd);

      if (e.cancelable) e.preventDefault();
    }

    function onMove(e) {
      if (!isDragging) return;
      if (e.cancelable) e.preventDefault();

      const pointer = getPointerPos(e);
      const dx = pointer.x - startX;
      const dy = pointer.y - startY;

      let newLeft = initialLeft + dx;
      let newTop = initialTop + dy;

      if (boundaryContainer) {
        const bRect = boundaryContainer.getBoundingClientRect();
        const eRect = element.getBoundingClientRect();
        newLeft = Math.max(0, Math.min(newLeft, bRect.width - eRect.width));
        newTop = Math.max(0, Math.min(newTop, bRect.height - eRect.height));
      } else {
        const eRect = element.getBoundingClientRect();
        newLeft = Math.max(5, Math.min(newLeft, window.innerWidth - eRect.width - 5));
        newTop = Math.max(5, Math.min(newTop, window.innerHeight - eRect.height - 5));
      }

      element.style.left = `${newLeft}px`;
      element.style.top = `${newTop}px`;
    }

    function onEnd() {
      if (isDragging) {
        isDragging = false;
        element.classList.remove("is-dragging");
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onEnd);
        document.removeEventListener("touchmove", onMove);
        document.removeEventListener("touchend", onEnd);
        document.removeEventListener("touchcancel", onEnd);
      }
    }

    dragHandle.addEventListener("mousedown", onStart);
    dragHandle.addEventListener("touchstart", onStart, { passive: false });
  }

  // Make scratchpad drawer draggable across window
  if (header) {
    makeDraggable(drawer, header, null);
  }

  // Elevate scratchpad above other modals on click
  drawer.addEventListener("mousedown", () => {
    drawer.style.zIndex = "1002";
  });
  drawer.addEventListener("touchstart", () => {
    drawer.style.zIndex = "1002";
  }, { passive: true });

  // 2. Canvas Resizing with drawing preservation
  function resizeCanvas() {
    const parent = body || drawer;
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    if (!w || !h) return;

    let backupCanvas = null;
    if (canvas.width > 0 && canvas.height > 0) {
      backupCanvas = document.createElement("canvas");
      backupCanvas.width = canvas.width;
      backupCanvas.height = canvas.height;
      const bCtx = backupCanvas.getContext("2d");
      bCtx.drawImage(canvas, 0, 0);
    }

    canvas.width = w;
    canvas.height = h;

    if (backupCanvas) {
      ctx.drawImage(backupCanvas, 0, 0, backupCanvas.width, backupCanvas.height, 0, 0, w, h);
    }
  }

  window.addEventListener("resize", resizeCanvas);
  setTimeout(resizeCanvas, 200);

  // 3. Coordinate Transformation (Mouse, Touch, iPad Apple Pencil)
  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    let clientX = e.clientX;
    let clientY = e.clientY;

    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if (e.changedTouches && e.changedTouches.length > 0) {
      clientX = e.changedTouches[0].clientX;
      clientY = e.changedTouches[0].clientY;
    }

    const scaleX = canvas.width / (rect.width || 1);
    const scaleY = canvas.height / (rect.height || 1);
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }

  // 4. Drawing Actions
  function startDraw(e) {
    if (currentTool !== "pen") return;
    drawing = true;
    const pos = getCanvasCoords(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    if (e.cancelable) e.preventDefault();
  }

  function doDraw(e) {
    if (!drawing || currentTool !== "pen") return;
    const pos = getCanvasCoords(e);
    ctx.strokeStyle = currentColor;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    if (e.cancelable) e.preventDefault();
  }

  function stopDraw() {
    if (drawing) {
      drawing = false;
      ctx.closePath();
    }
  }

  // Mouse Listeners
  canvas.addEventListener("mousedown", startDraw);
  window.addEventListener("mousemove", (e) => {
    if (drawing) doDraw(e);
  });
  window.addEventListener("mouseup", stopDraw);

  // Touch Listeners (iPad & Mobile with passive: false)
  canvas.addEventListener("touchstart", startDraw, { passive: false });
  canvas.addEventListener("touchmove", doDraw, { passive: false });
  canvas.addEventListener("touchend", stopDraw);
  canvas.addEventListener("touchcancel", stopDraw);

  // 5. Textbox Feature Implementation
  function createTextbox(x = null, y = null, initialText = "") {
    if (!textLayer || !body) return;
    const bRect = body.getBoundingClientRect();

    const posX = (x !== null && x !== undefined) ? x : Math.max(15, bRect.width / 2 - 110);
    const posY = (y !== null && y !== undefined) ? y : Math.max(15, bRect.height / 2 - 60);

    const box = document.createElement("div");
    box.className = "scratch-textbox active";
    box.style.borderColor = currentColor;
    box.style.left = `${Math.max(8, Math.min(posX, bRect.width - 210))}px`;
    box.style.top = `${Math.max(8, Math.min(posY, bRect.height - 110))}px`;

    box.innerHTML = `
      <div class="scratch-textbox-header" style="border-top: 3px solid ${currentColor};">
        <span class="scratch-tb-drag">⋮⋮ Ô gõ nháp</span>
        <button type="button" class="scratch-tb-del" title="Xóa ô này">✕</button>
      </div>
      <textarea class="scratch-tb-input" placeholder="Nhập văn bản nháp / công thức...">${initialText}</textarea>
    `;

    // Delete Button
    const btnDel = box.querySelector(".scratch-tb-del");
    btnDel.addEventListener("click", (e) => {
      e.stopPropagation();
      box.remove();
    });

    // Make textbox draggable inside scratchpad body
    const tbHeader = box.querySelector(".scratch-textbox-header");
    makeDraggable(box, tbHeader, body);

    // Textarea focus management
    const textarea = box.querySelector(".scratch-tb-input");
    textarea.addEventListener("focus", () => {
      document.querySelectorAll(".scratch-textbox").forEach(b => b.classList.remove("active"));
      box.classList.add("active");
    });

    textLayer.appendChild(box);
    setTimeout(() => textarea.focus(), 60);
    return box;
  }

  // Click on canvas while in Textbox mode to place a textbox
  function onCanvasTapForText(e) {
    if (currentTool !== "text") return;
    // Don't trigger if clicked on an existing textbox
    if (e.target.closest(".scratch-textbox")) return;

    const bRect = body.getBoundingClientRect();
    let clientX = e.clientX;
    let clientY = e.clientY;
    if (e.changedTouches && e.changedTouches.length > 0) {
      clientX = e.changedTouches[0].clientX;
      clientY = e.changedTouches[0].clientY;
    }
    const x = clientX - bRect.left - 20;
    const y = clientY - bRect.top - 15;
    createTextbox(x, y);
  }

  canvas.addEventListener("click", onCanvasTapForText);

  // 6. Tool Mode Switcher Controls
  if (DOM.btnScratchToolPen) {
    DOM.btnScratchToolPen.addEventListener("click", () => {
      currentTool = "pen";
      DOM.btnScratchToolPen.classList.add("active");
      if (DOM.btnScratchToolText) DOM.btnScratchToolText.classList.remove("active");
      if (body) body.classList.remove("text-mode");
    });
  }

  if (DOM.btnScratchToolText) {
    DOM.btnScratchToolText.addEventListener("click", () => {
      currentTool = "text";
      DOM.btnScratchToolText.classList.add("active");
      if (DOM.btnScratchToolPen) DOM.btnScratchToolPen.classList.remove("active");
      if (body) body.classList.add("text-mode");
    });
  }

  if (DOM.btnScratchAddTextbox) {
    DOM.btnScratchAddTextbox.addEventListener("click", () => {
      createTextbox();
    });
  }

  // 7. Color Buttons
  DOM.colorButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      DOM.colorButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentColor = btn.dataset.color;

      // Update active textbox color accent
      const activeTb = document.querySelector(".scratch-textbox.active");
      if (activeTb) {
        activeTb.style.borderColor = currentColor;
        const tbHdr = activeTb.querySelector(".scratch-textbox-header");
        if (tbHdr) tbHdr.style.borderTop = `3px solid ${currentColor}`;
      }
    });
  });

  // 8. Clear & Close Actions
  if (DOM.btnScratchClear) {
    DOM.btnScratchClear.addEventListener("click", () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (textLayer) {
        textLayer.innerHTML = "";
      }
    });
  }

  if (DOM.btnScratchClose) {
    DOM.btnScratchClose.addEventListener("click", () => {
      drawer.classList.add("hidden");
    });
  }

  if (DOM.btnToggleScratchpad) {
    DOM.btnToggleScratchpad.addEventListener("click", () => {
      drawer.classList.toggle("hidden");
      if (!drawer.classList.contains("hidden")) {
        incrementBadgeCounter("scratchpad_count");
        if (window.SATTracker) {
          window.SATTracker.track("TOOL_USAGE", { tool: "Scratchpad" }, { result: "SCRATCHPAD" });
        }
        drawer.style.zIndex = "1002";
        setTimeout(resizeCanvas, 50);
      }
    });
  }
}

// ================= SPLIT RESIZER & THEME (TOUCH + MOUSE OPTIMIZED) =================
function initSplitResizer() {
  const savedWidth = localStorage.getItem("bluebook_split_width") || "50%";
  if (DOM.panePdf && window.innerWidth > 900) {
    DOM.panePdf.style.width = savedWidth;
  }

  let isDragging = false;

  function onDragStart(e) {
    // Only drag on desktop/tablet landscape (not tablet portrait single-pane mode)
    if (window.innerWidth <= 900 || (window.innerWidth <= 1024 && window.innerHeight > window.innerWidth)) {
      return;
    }
    isDragging = true;
    if (DOM.splitDivider) DOM.splitDivider.classList.add("dragging");
    document.body.classList.add("resizing-split");
    if (e.cancelable) e.preventDefault();
  }

  function onDragMove(e) {
    if (!isDragging) return;
    if (e.cancelable) e.preventDefault();

    const clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
    const containerRect = DOM.splitContainer.getBoundingClientRect();
    const newWidth = clientX - containerRect.left;
    const totalWidth = containerRect.width;

    if (newWidth >= 280 && newWidth <= totalWidth - 320) {
      const pct = (newWidth / totalWidth * 100).toFixed(1) + "%";
      DOM.panePdf.style.width = pct;
      localStorage.setItem("bluebook_split_width", pct);
    }
  }

  function onDragEnd() {
    if (isDragging) {
      isDragging = false;
      if (DOM.splitDivider) DOM.splitDivider.classList.remove("dragging");
      document.body.classList.remove("resizing-split");
    }
  }

  if (DOM.splitDivider) {
    DOM.splitDivider.addEventListener("mousedown", onDragStart);
    DOM.splitDivider.addEventListener("touchstart", onDragStart, { passive: false });
  }

  window.addEventListener("mousemove", onDragMove);
  window.addEventListener("touchmove", onDragMove, { passive: false });

  window.addEventListener("mouseup", onDragEnd);
  window.addEventListener("touchend", onDragEnd);
  window.addEventListener("touchcancel", onDragEnd);
}

// ================= TRỤ CỘT 4: TABLET & IPAD TOUCH CONTROLS =================
function setTabletPane(paneType) {
  if (paneType === "pdf") {
    document.body.classList.add("tablet-show-pdf");
    document.body.classList.remove("tablet-show-content");
    if (DOM.btnTabPanePdf) DOM.btnTabPanePdf.classList.add("active");
    if (DOM.btnTabPaneContent) DOM.btnTabPaneContent.classList.remove("active");
  } else {
    document.body.classList.add("tablet-show-content");
    document.body.classList.remove("tablet-show-pdf");
    if (DOM.btnTabPaneContent) DOM.btnTabPaneContent.classList.add("active");
    if (DOM.btnTabPanePdf) DOM.btnTabPanePdf.classList.remove("active");
  }
}

function initTabletSupport() {
  setTabletPane("content");

  if (DOM.btnTabPanePdf) {
    DOM.btnTabPanePdf.addEventListener("click", () => setTabletPane("pdf"));
  }
  if (DOM.btnTabPaneContent) {
    DOM.btnTabPaneContent.addEventListener("click", () => setTabletPane("content"));
  }
  if (DOM.btnTabletToQuestion) {
    DOM.btnTabletToQuestion.addEventListener("click", () => setTabletPane("content"));
  }

  // When tapping the PDF sync page badge in content view, jump to PDF if on tablet portrait
  if (DOM.pdfPageBadge) {
    DOM.pdfPageBadge.addEventListener("click", () => {
      if (window.innerWidth <= 900 || (window.innerWidth <= 1024 && window.innerHeight > window.innerWidth)) {
        setTabletPane("pdf");
      }
    });
  }
}

// ================= TRỤ CỘT 5: ZEN FOCUS MODE CONTROLS =================
function toggleZenMode(forcedState) {
  const isZen = (typeof forcedState === "boolean") ? forcedState : !document.body.classList.contains("zen-mode");
  document.body.classList.toggle("zen-mode", isZen);
  if (DOM.btnToggleZen) {
    DOM.btnToggleZen.classList.toggle("active", isZen);
  }
  if (DOM.zenFloatingPill) {
    DOM.zenFloatingPill.classList.toggle("hidden", !isZen);
  }
  localStorage.setItem("bluebook_zen_mode", isZen ? "active" : "inactive");
}

function initZenMode() {
  const savedZen = localStorage.getItem("bluebook_zen_mode");
  if (savedZen === "active" && document.body.classList.contains("in-practice")) {
    toggleZenMode(true);
  }

  if (DOM.btnToggleZen) {
    DOM.btnToggleZen.addEventListener("click", () => toggleZenMode());
  }
  if (DOM.btnExitZen) {
    DOM.btnExitZen.addEventListener("click", () => toggleZenMode(false));
  }
  if (DOM.zenBtnCalc && DOM.btnOpenCalc) {
    DOM.zenBtnCalc.addEventListener("click", () => DOM.btnOpenCalc.click());
  }
}

// ================= DRAGGABLE DESMOS CALCULATOR =================
function initDraggableDesmos() {
  const modal = DOM.modalCalculator;
  const header = DOM.calcModalHeader || document.getElementById("calc-modal-header");
  if (!modal || !header) return;

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let initialLeft = 0;
  let initialTop = 0;
  const iframe = modal.querySelector("iframe");

  // Keep modal elevated above other floating elements when clicked
  modal.addEventListener("mousedown", () => {
    modal.style.zIndex = "1000";
  });

  function onPointerDown(e) {
    // Ignore clicks on close button or interactive elements
    if (e.target.closest("#btn-close-calculator") || e.target.closest("button") || e.target.closest("a")) {
      return;
    }

    isDragging = true;
    modal.classList.add("is-dragging");
    modal.style.zIndex = "1000";

    // Disable iframe pointer events during drag so mousemove events are not swallowed
    if (iframe) {
      iframe.style.pointerEvents = "none";
    }

    const clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
    const clientY = (e.touches && e.touches[0]) ? e.touches[0].clientY : e.clientY;

    startX = clientX;
    startY = clientY;

    const rect = modal.getBoundingClientRect();
    initialLeft = rect.left;
    initialTop = rect.top;

    // Convert fixed right-anchored positioning to explicit top/left coordinates
    modal.style.right = "auto";
    modal.style.bottom = "auto";
    modal.style.left = `${initialLeft}px`;
    modal.style.top = `${initialTop}px`;
    modal.style.margin = "0";

    document.addEventListener("mousemove", onPointerMove, { passive: false });
    document.addEventListener("mouseup", onPointerUp);
    document.addEventListener("touchmove", onPointerMove, { passive: false });
    document.addEventListener("touchend", onPointerUp);
    document.addEventListener("touchcancel", onPointerUp);

    e.preventDefault();
  }

  function onPointerMove(e) {
    if (!isDragging) return;

    if (e.cancelable) {
      e.preventDefault();
    }

    const clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
    const clientY = (e.touches && e.touches[0]) ? e.touches[0].clientY : e.clientY;

    const deltaX = clientX - startX;
    const deltaY = clientY - startY;

    let newLeft = initialLeft + deltaX;
    let newTop = initialTop + deltaY;

    // Viewport constraints: allow flexible movement anywhere on screen,
    // while keeping at least 80px of width and the 44px header visible
    const modalWidth = modal.offsetWidth;
    const winWidth = window.innerWidth;
    const winHeight = window.innerHeight;

    const minLeft = -(modalWidth - 80);
    const maxLeft = winWidth - 80;
    const minTop = 0;
    const maxTop = winHeight - 44;

    newLeft = Math.max(minLeft, Math.min(newLeft, maxLeft));
    newTop = Math.max(minTop, Math.min(newTop, maxTop));

    modal.style.left = `${newLeft}px`;
    modal.style.top = `${newTop}px`;
  }

  function onPointerUp() {
    if (!isDragging) return;
    isDragging = false;
    modal.classList.remove("is-dragging");

    if (iframe) {
      iframe.style.pointerEvents = "auto";
    }

    document.removeEventListener("mousemove", onPointerMove);
    document.removeEventListener("mouseup", onPointerUp);
    document.removeEventListener("touchmove", onPointerMove);
    document.removeEventListener("touchend", onPointerUp);
    document.removeEventListener("touchcancel", onPointerUp);
  }

  header.addEventListener("mousedown", onPointerDown);
  header.addEventListener("touchstart", onPointerDown, { passive: false });

  // Double click header to reset back to default top-right position
  header.addEventListener("dblclick", (e) => {
    if (e.target.closest("button")) return;
    modal.style.left = "auto";
    modal.style.top = "80px";
    modal.style.right = "40px";
  });
}

// ================= DRAGGABLE CAMBRIDGE DICTIONARY =================
function initDraggableDictionary() {
  const modal = DOM.modalDictionary;
  const header = DOM.dictModalHeader || document.getElementById("dict-modal-header");
  if (!modal || !header) return;

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let initialLeft = 0;
  let initialTop = 0;

  modal.addEventListener("mousedown", () => {
    modal.style.zIndex = "1002";
  });

  function onPointerDown(e) {
    if (e.target.closest("#btn-close-dictionary") || e.target.closest("button") || e.target.closest("a") || e.target.closest("input")) {
      return;
    }

    isDragging = true;
    modal.classList.add("is-dragging");
    modal.style.zIndex = "1002";

    const clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
    const clientY = (e.touches && e.touches[0]) ? e.touches[0].clientY : e.clientY;

    startX = clientX;
    startY = clientY;

    const rect = modal.getBoundingClientRect();
    initialLeft = rect.left;
    initialTop = rect.top;

    modal.style.right = "auto";
    modal.style.bottom = "auto";
    modal.style.left = `${initialLeft}px`;
    modal.style.top = `${initialTop}px`;
    modal.style.margin = "0";

    document.addEventListener("mousemove", onPointerMove, { passive: false });
    document.addEventListener("mouseup", onPointerUp);
    document.addEventListener("touchmove", onPointerMove, { passive: false });
    document.addEventListener("touchend", onPointerUp);
    document.addEventListener("touchcancel", onPointerUp);

    e.preventDefault();
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    if (e.cancelable) e.preventDefault();

    const clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
    const clientY = (e.touches && e.touches[0]) ? e.touches[0].clientY : e.clientY;

    const deltaX = clientX - startX;
    const deltaY = clientY - startY;

    let newLeft = initialLeft + deltaX;
    let newTop = initialTop + deltaY;

    const modalWidth = modal.offsetWidth;
    const winWidth = window.innerWidth;
    const winHeight = window.innerHeight;

    const minLeft = -(modalWidth - 80);
    const maxLeft = winWidth - 80;
    const minTop = 0;
    const maxTop = winHeight - 44;

    newLeft = Math.max(minLeft, Math.min(newLeft, maxLeft));
    newTop = Math.max(minTop, Math.min(newTop, maxTop));

    modal.style.left = `${newLeft}px`;
    modal.style.top = `${newTop}px`;
  }

  function onPointerUp() {
    if (!isDragging) return;
    isDragging = false;
    modal.classList.remove("is-dragging");

    document.removeEventListener("mousemove", onPointerMove);
    document.removeEventListener("mouseup", onPointerUp);
    document.removeEventListener("touchmove", onPointerMove);
    document.removeEventListener("touchend", onPointerUp);
    document.removeEventListener("touchcancel", onPointerUp);
  }

  header.addEventListener("mousedown", onPointerDown);
  header.addEventListener("touchstart", onPointerDown, { passive: false });

  // Double click header to reset back to top-right
  header.addEventListener("dblclick", (e) => {
    if (e.target.closest("button")) return;
    modal.style.left = "auto";
    modal.style.top = "90px";
    modal.style.right = "50px";
  });

  updateVocabNotesBadge();
  randomizeDictionaryChips();
}

// ================= ACESAT 1,000 WORDS INTEGRATION FOR CAMBRIDGE DICTIONARY =================
function getAllAceSATVocabularyWords() {
  const words = [];
  if (window.ACESAT_VOCAB_DATA && Array.isArray(window.ACESAT_VOCAB_DATA)) {
    for (const dict of window.ACESAT_VOCAB_DATA) {
      for (const key of Object.keys(dict)) {
        const clean = key.trim().toLowerCase();
        if (clean && !words.includes(clean)) {
          words.push(clean);
        }
      }
    }
  }
  return words;
}

function randomizeDictionaryChips(activeWord = "") {
  if (!DOM.dictChipsContainer) return;
  let allWords = getAllAceSATVocabularyWords();
  if (allWords.length === 0) {
    allWords = [
      "bolster", "ambiguous", "mitigate", "substantiate", "pragmatic",
      "paradox", "lucid", "scrutinize", "ephemeral", "tenuous",
      "candid", "comprehensive", "equivocal", "indifferent", "viable"
    ];
  }

  // Shuffle and pick 14 random words
  const shuffled = [...allWords].sort(() => Math.random() - 0.5);
  const chosen = shuffled.slice(0, 14);

  const cleanActive = (activeWord || "").trim().toLowerCase();
  if (cleanActive && !chosen.includes(cleanActive)) {
    chosen.unshift(cleanActive);
    if (chosen.length > 14) chosen.pop();
  }

  DOM.dictChipsContainer.innerHTML = `
    <span class="dict-chips-label">🎯 Từ SAT hay gặp:</span>
    ${chosen.map(w => `
      <button type="button" class="dict-chip ${w === cleanActive ? 'active' : ''}" data-word="${escapeHtmlSafe(w)}">
        ${escapeHtmlSafe(w)}
      </button>
    `).join("")}
  `;
}

function openDictionary(word) {
  if (!DOM.modalDictionary) return;
  DOM.modalDictionary.classList.remove("hidden");
  DOM.modalDictionary.style.zIndex = "1002";
  incrementBadgeCounter("dict_count");
  if (window.SATTracker) {
    window.SATTracker.track("TOOL_USAGE", { tool: "Cambridge_Dictionary", word: word || "" }, { result: "DICTIONARY" });
  }

  // Ensure within viewport
  const rect = DOM.modalDictionary.getBoundingClientRect();
  if (rect.right < 80 || rect.left > window.innerWidth - 80 || rect.top > window.innerHeight - 44) {
    DOM.modalDictionary.style.left = "auto";
    DOM.modalDictionary.style.top = "90px";
    DOM.modalDictionary.style.right = "50px";
  }

  // Randomize quick SAT chips from AceSAT 1,000 Vocabulary bank on every open
  randomizeDictionaryChips(word);

  updateVocabNotesBadge();

  if (word && typeof word === "string" && word.trim()) {
    if (DOM.dictSearchInput) DOM.dictSearchInput.value = word.trim();
    searchDictionary(word.trim());
  } else if (DOM.dictSearchInput) {
    DOM.dictSearchInput.focus();
  }
}

function closeDictionary() {
  if (DOM.modalDictionary) {
    DOM.modalDictionary.classList.add("hidden");
  }
}

function toggleDictionary(word) {
  if (!DOM.modalDictionary) return;
  if (DOM.modalDictionary.classList.contains("hidden")) {
    openDictionary(word);
  } else {
    if (word && typeof word === "string" && word.trim()) {
      openDictionary(word);
    } else {
      closeDictionary();
    }
  }
}

async function searchDictionary(rawWord) {
  const word = String(rawWord || "").trim().toLowerCase();
  if (!word) {
    if (DOM.dictWelcomeState) DOM.dictWelcomeState.classList.remove("hidden");
    if (DOM.dictResultContainer) DOM.dictResultContainer.classList.add("hidden");
    if (DOM.dictLoadingState) DOM.dictLoadingState.classList.add("hidden");
    if (DOM.dictErrorState) DOM.dictErrorState.classList.add("hidden");
    // Right panel: keep dictNoteBox visible so students can take notes anytime
    if (DOM.dictNoteBox) DOM.dictNoteBox.classList.remove("hidden");
    return;
  }

  if (DOM.dictSearchInput) {
    DOM.dictSearchInput.value = word;
    if (DOM.dictBtnClear) DOM.dictBtnClear.classList.remove("hidden");
  }

  // Update Cambridge Direct links
  const isEn = (App.currentLang === "en");
  const cambridgeSearchUrl = `https://dictionary.cambridge.org/search/english/direct/?q=${encodeURIComponent(word)}`;
  if (DOM.dictBtnCambridgeDirect) {
    DOM.dictBtnCambridgeDirect.href = cambridgeSearchUrl;
  }
  if (DOM.dictCambridgeFallbackLink) {
    DOM.dictCambridgeFallbackLink.href = cambridgeSearchUrl;
    DOM.dictCambridgeFallbackLink.textContent = isEn ? `Open "${word}" on Cambridge Dictionary ↗` : `Mở "${word}" trên Cambridge Dictionary ↗`;
  }

  // Highlight active chip if present
  if (DOM.dictChipsContainer) {
    DOM.dictChipsContainer.querySelectorAll(".dict-chip").forEach(chip => {
      chip.classList.toggle("active", chip.getAttribute("data-word") === word);
    });
  }

  // Show loading state
  if (DOM.dictWelcomeState) DOM.dictWelcomeState.classList.add("hidden");
  if (DOM.dictResultContainer) DOM.dictResultContainer.classList.add("hidden");
  if (DOM.dictErrorState) DOM.dictErrorState.classList.add("hidden");
  if (DOM.dictLoadingState) DOM.dictLoadingState.classList.remove("hidden");

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
    if (!res.ok) {
      throw new Error(`Word not found (${res.status})`);
    }
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("Empty response");
    }

    renderDictionaryResult(data[0], word);

    if (DOM.dictLoadingState) DOM.dictLoadingState.classList.add("hidden");
    if (DOM.dictResultContainer) DOM.dictResultContainer.classList.remove("hidden");
  } catch (err) {
    if (DOM.dictLoadingState) DOM.dictLoadingState.classList.add("hidden");
    if (DOM.dictErrorState) {
      const errTitle = document.getElementById("dict-error-title");
      const errDesc = document.getElementById("dict-error-desc");
      if (errTitle) errTitle.textContent = isEn ? `No API entry found for "${escapeHtmlSafe(word)}"` : `Chưa có dữ liệu API cho "${escapeHtmlSafe(word)}"`;
      if (errDesc) errDesc.textContent = isEn ? "You can click the button below to search directly on official Cambridge Dictionary." : `Bạn có thể bấm nút bên dưới để tra cứu trực tiếp trên Cambridge Dictionary chính thức.`;
      DOM.dictErrorState.classList.remove("hidden");
    }
    showVocabNoteBox(word, "");
  }
}

function renderDictionaryResult(entry, word) {
  if (!DOM.dictResultContainer) return;
  const wordTitle = entry.word || word;
  const phoneticText = entry.phonetic || (entry.phonetics && entry.phonetics.find(p => p.text)?.text) || "";

  // Extract valid audio pronunciations
  const audioList = [];
  if (Array.isArray(entry.phonetics)) {
    entry.phonetics.forEach(p => {
      if (p.audio && typeof p.audio === "string" && p.audio.trim().length > 0) {
        const isUk = /uk/i.test(p.audio) || /uk/i.test(p.text || "");
        const isUs = /us/i.test(p.audio) || /us/i.test(p.text || "");
        const label = isUk ? "🔊 UK" : (isUs ? "🔊 US" : "🔊 Audio");
        if (!audioList.some(a => a.audio === p.audio)) {
          audioList.push({ label, audio: p.audio, text: p.text || "" });
        }
      }
    });
  }

  const cambridgeWordUrl = `https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(wordTitle.toLowerCase())}`;

  let html = `
    <div class="dict-word-header">
      <div class="dict-word-title-wrap">
        <h3>${escapeHtmlSafe(wordTitle)}</h3>
        <div class="dict-phonetics-row">
          ${phoneticText ? `<span class="dict-phonetic-pill">${escapeHtmlSafe(phoneticText)}</span>` : ""}
          ${audioList.map(a => `
            <button type="button" class="dict-audio-btn" data-audio-url="${escapeHtmlSafe(a.audio)}" title="Nghe phát âm chuẩn">
              ${escapeHtmlSafe(a.label)}
            </button>
          `).join("")}
        </div>
      </div>
      <a href="${escapeHtmlSafe(cambridgeWordUrl)}" target="_blank" rel="noopener noreferrer" class="dict-cambridge-badge-link" title="Xem mục từ gốc trên Cambridge Dictionary">
        <span>Cambridge ↗</span>
      </a>
    </div>
  `;

  // Render meanings by part of speech
  if (Array.isArray(entry.meanings)) {
    entry.meanings.forEach(m => {
      const pos = m.partOfSpeech || "general";
      html += `
        <div class="dict-meaning-block">
          <div class="dict-pos-header">
            <span class="dict-pos-badge">${escapeHtmlSafe(pos)}</span>
          </div>
          <div class="dict-defs-list">
      `;

      if (Array.isArray(m.definitions)) {
        m.definitions.slice(0, 5).forEach((def, dIdx) => {
          html += `
            <div class="dict-def-item">
              <div class="dict-def-text">
                <span class="dict-def-num">${dIdx + 1}.</span>
                ${escapeHtmlSafe(def.definition || "")}
              </div>
              ${def.example ? `<div class="dict-example">"${escapeHtmlSafe(def.example)}"</div>` : ""}
              ${Array.isArray(def.synonyms) && def.synonyms.length > 0 ? `
                <div class="dict-synonyms-wrap">
                  <span class="dict-syn-label">Đồng nghĩa:</span>
                  ${def.synonyms.slice(0, 5).map(s => `<button type="button" class="dict-syn-pill" data-word="${escapeHtmlSafe(s)}">${escapeHtmlSafe(s)}</button>`).join(" ")}
                </div>
              ` : ""}
            </div>
          `;
        });
      }

      html += `
          </div>
        </div>
      `;
    });
  }

  DOM.dictResultContainer.innerHTML = html;

  // Pre-fill and display the Vocabulary Note-Taking section for this word
  const firstPos = (entry.meanings && entry.meanings[0] && entry.meanings[0].partOfSpeech) || "";
  const posPhonetic = [firstPos, phoneticText].filter(Boolean).join(" • ");
  showVocabNoteBox(wordTitle, posPhonetic);
}

// ================= CAMBRIDGE VOCABULARY NOTE-TAKING SYSTEM =================
const VOCAB_NOTES_STORAGE_KEY = "sat_student_vocab_notes_v1";

function getSavedVocabNotes() {
  try {
    const raw = localStorage.getItem(VOCAB_NOTES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn("Error reading saved vocab notes:", e);
    return [];
  }
}

function saveVocabNotesList(list) {
  try {
    localStorage.setItem(VOCAB_NOTES_STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.warn("Error saving vocab notes:", e);
  }
  updateVocabNotesBadge();
}

function updateVocabNotesBadge() {
  const notes = getSavedVocabNotes();
  const count = notes.length;
  if (DOM.dictSavedCount) DOM.dictSavedCount.textContent = count;
  if (DOM.dictDrawerCount) DOM.dictDrawerCount.textContent = count;
  if (DOM.welcomeSavedCount) DOM.welcomeSavedCount.textContent = count;
}

function renderSavedVocabNotesList() {
  if (!DOM.dictSavedNotesList) return;
  const isEn = (App.currentLang === "en");
  const notes = getSavedVocabNotes();
  if (notes.length === 0) {
    DOM.dictSavedNotesList.innerHTML = isEn
      ? `<div class="dict-saved-empty">No saved vocabulary yet. Look up words and click <strong>"💾 Save to Vocab Notes"</strong> to build your word list!</div>`
      : `<div class="dict-saved-empty">Chưa có từ mới nào được lưu. Hãy tra từ và nhấn <strong>"💾 Lưu Vào Sổ Từ Mới"</strong> để tích luỹ từ vựng nhé!</div>`;
    return;
  }

  DOM.dictSavedNotesList.innerHTML = notes.map((item, index) => `
    <div class="dict-saved-item" data-id="${escapeHtmlSafe(item.id || String(index))}">
      <div class="dict-saved-item-header">
        <button type="button" class="dict-saved-word-link" data-word="${escapeHtmlSafe(item.word)}" title="${isEn ? 'Look up this word' : 'Tra cứu lại từ này'}">
          ${escapeHtmlSafe(item.word)}
        </button>
        ${item.pos ? `<span class="dict-saved-pos-badge">${escapeHtmlSafe(item.pos)}</span>` : ""}
      </div>
      <div class="dict-saved-meaning-text">${escapeHtmlSafe(item.meaning)}</div>
      <div class="dict-saved-meta">
        <span>🕒 ${escapeHtmlSafe(item.createdAt || "")}</span>
        <button type="button" class="btn-del-saved-vocab" data-id="${escapeHtmlSafe(item.id || String(index))}" title="${isEn ? 'Delete this word from notebook' : 'Xóa từ này khỏi sổ'}">${isEn ? '🗑️ Delete' : '🗑️ Xóa'}</button>
      </div>
    </div>
  `).join("");
}

function showVocabNoteBox(word, pos, defaultMeaning = "") {
  if (!DOM.dictNoteBox) return;
  DOM.dictNoteBox.classList.remove("hidden");

  // Track start time for vocabulary note taking stopwatch
  App.vocabNoteStartTime = Date.now();

  const cleanWord = (word || "").trim();
  if (DOM.dictInputNoteWord) DOM.dictInputNoteWord.value = cleanWord;
  if (DOM.dictInputNotePos) DOM.dictInputNotePos.value = (pos || "").trim();

  // If word is already in saved notes, prefill its saved meaning for quick review/edit!
  const notes = getSavedVocabNotes();
  const existing = notes.find(n => n.word.toLowerCase() === cleanWord.toLowerCase());
  if (DOM.dictInputNoteMeaning) {
    DOM.dictInputNoteMeaning.value = existing ? existing.meaning : (defaultMeaning || "");
  }
  if (DOM.dictNoteToast) DOM.dictNoteToast.classList.add("hidden");
  updateVocabNotesBadge();
}

function saveCurrentVocabNote() {
  const word = DOM.dictInputNoteWord ? DOM.dictInputNoteWord.value.trim() : "";
  const pos = DOM.dictInputNotePos ? DOM.dictInputNotePos.value.trim() : "";
  const meaning = DOM.dictInputNoteMeaning ? DOM.dictInputNoteMeaning.value.trim() : "";
  const isEn = (App.currentLang === "en");

  if (!word) {
    alert(isEn ? "Please enter a vocabulary word (Word)!" : "Vui lòng nhập từ vựng (Word)!");
    if (DOM.dictInputNoteWord) DOM.dictInputNoteWord.focus();
    return;
  }
  if (!meaning) {
    alert(isEn ? "Please write the definition or SAT context notes!" : "Vui lòng ghi chú nghĩa hoặc ngữ cảnh SAT của từ!");
    if (DOM.dictInputNoteMeaning) DOM.dictInputNoteMeaning.focus();
    return;
  }

  const notes = getSavedVocabNotes();
  const existingIndex = notes.findIndex(n => n.word.toLowerCase() === word.toLowerCase());
  const nowStr = new Date().toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" });

  if (existingIndex >= 0) {
    notes[existingIndex].pos = pos || notes[existingIndex].pos;
    notes[existingIndex].meaning = meaning;
    notes[existingIndex].updatedAt = nowStr;
  } else {
    notes.unshift({
      id: "vocab_" + Date.now(),
      word: word,
      pos: pos,
      meaning: meaning,
      createdAt: nowStr
    });
  }

  saveVocabNotesList(notes);
  renderSavedVocabNotesList();

  // Real-Time Telemetry Tracking for Vocab Notebook
  const vocabDuration = Math.max(1, Math.round((Date.now() - (App.vocabNoteStartTime || Date.now())) / 1000));
  if (window.SATTracker) {
    const currQ = App.currentQuestion;
    window.SATTracker.track("VOCAB_SAVED", {
      word: word,
      pos: pos,
      meaning: meaning,
      total_saved_vocab: notes.length,
      is_update: existingIndex >= 0,
      source_question_id: currQ ? currQ.id : null,
      source_question_label: currQ ? (currQ.q_label || `Câu ${currQ.q_number || currQ.id}`) : null
    }, {
      question: currQ || { q_label: "Sổ Từ Mới", module_title: "Cambridge Vocab" },
      result: `LƯU TỪ MỚI: ${word}${pos ? ' (' + pos + ')' : ''}`,
      duration: vocabDuration
    });
  }

  if (DOM.dictNoteToast) {
    DOM.dictNoteToast.classList.remove("hidden");
    setTimeout(() => {
      if (DOM.dictNoteToast) DOM.dictNoteToast.classList.add("hidden");
    }, 3000);
  }
}

function deleteVocabNote(id) {
  let notes = getSavedVocabNotes();
  notes = notes.filter((item, idx) => item.id !== id && String(idx) !== id);
  saveVocabNotesList(notes);
  renderSavedVocabNotesList();
}

function toggleSavedNotesDrawer(forceState) {
  if (!DOM.dictSavedNotesDrawer) return;
  const isHidden = DOM.dictSavedNotesDrawer.classList.contains("hidden");
  const nextHidden = typeof forceState === "boolean" ? !forceState : !isHidden;
  DOM.dictSavedNotesDrawer.classList.toggle("hidden", nextHidden);
  if (!nextHidden) {
    renderSavedVocabNotesList();
    DOM.dictSavedNotesDrawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function exportSavedVocabNotesExcel() {
  const notes = getSavedVocabNotes();
  const isEn = (App.currentLang === "en");
  if (notes.length === 0) {
    alert(isEn ? "No saved vocabulary to export!" : "Chưa có từ mới nào để xuất file!");
    return;
  }

  const rows = notes.map((item, idx) => ({
    "STT": idx + 1,
    "Từ Vựng (Word)": item.word,
    "Từ Loại & Phát Âm": item.pos || "",
    "Ghi Chú Nghĩa & Ngữ Cảnh SAT": item.meaning,
    "Thời Gian Lưu": item.createdAt || ""
  }));

  try {
    if (typeof XLSX !== "undefined") {
      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "So_Tay_Tu_Moi_SAT");
      XLSX.writeFile(wb, `So_Tay_Tu_Moi_SAT_${new Date().toISOString().slice(0, 10)}.xlsx`);
    } else {
      const headers = ["STT", "Tu Vung", "Tu Loai & Phat Am", "Ghi Chu Nghia", "Thoi Gian Luu"];
      const csvContent = "\uFEFF" + [
        headers.join(","),
        ...rows.map(r => [
          r["STT"],
          `"${(r["Từ Vựng (Word)"] || "").replace(/"/g, '""')}"`,
          `"${(r["Từ Loại & Phát Âm"] || "").replace(/"/g, '""')}"`,
          `"${(r["Ghi Chú Nghĩa & Ngữ Cảnh SAT"] || "").replace(/"/g, '""')}"`,
          `"${(r["Thời Gian Lưu"] || "").replace(/"/g, '""')}"`
        ].join(","))
      ].join("\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `So_Tay_Tu_Moi_SAT_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    if (window.SATTracker) {
      window.SATTracker.track("EXPORT_EXCEL", {
        type: "Vocab_Notebook",
        total_words: notes.length
      }, {
        result: `XUẤT SỔ TỪ MỚI (${notes.length} từ)`
      });
    }
  } catch (err) {
    console.error("Export vocab notes error:", err);
    alert("Có lỗi khi xuất file từ vựng!");
  }
}

// ================= SMART FEEDBACK & GITHUB LOG SYSTEM =================
async function loadFeedbacksList() {
  // Static-first load from feedback.json to eliminate /api/feedbacks 404 on GitHub Pages
  try {
    const resStatic = await fetch("feedback.json?t=" + Date.now());
    if (resStatic.ok) {
      App.feedbacks = await resStatic.json();
    }
  } catch (e2) {}

  // Also merge any offline feedbacks stored in localStorage
  try {
    const localFbs = JSON.parse(localStorage.getItem("sat_feedback_local_queue") || "[]");
    if (Array.isArray(localFbs) && localFbs.length > 0) {
      if (!App.feedbacks) App.feedbacks = [];
      const existingIds = new Set(App.feedbacks.map(x => x.id));
      for (const item of localFbs) {
        if (!existingIds.has(item.id)) {
          App.feedbacks.unshift(item);
        }
      }
    }
  } catch (e3) {}

  updateFeedbackBadge();
}

function updateFeedbackBadge() {
  if (DOM.fbHistoryCount) {
    DOM.fbHistoryCount.textContent = App.feedbacks ? App.feedbacks.length : 0;
  }
}

function openFeedbackModal(prefilledContext) {
  // Detect current context
  let contextLabel = "Trang chủ / Hệ thống chung";
  const isPractice = DOM.viewPractice && !DOM.viewPractice.classList.contains("hidden");

  if (prefilledContext) {
    contextLabel = prefilledContext;
  } else if (isPractice && App.currentQuestion) {
    const q = App.currentQuestion;
    const qIndex = App.currentIndex + 1;
    const modTitle = DOM.selectModule ? DOM.selectModule.options[DOM.selectModule.selectedIndex].text.split("(")[0].trim() : App.activeModuleCode;
    contextLabel = `${modTitle} • Câu ${qIndex} (Mã #${q.id}) ${q.pdf_page ? `• Trang ${q.pdf_page}` : ""}`;
  }

  App.currentFeedbackContext = contextLabel;

  if (DOM.fbDetectedContext) {
    DOM.fbDetectedContext.textContent = contextLabel;
  }

  // Pre-fill user details if available
  if (DOM.inputFbName && !DOM.inputFbName.value) {
    DOM.inputFbName.value = App.studentState.student_name || "";
  }
  if (DOM.inputFbEmail && !DOM.inputFbEmail.value) {
    DOM.inputFbEmail.value = App.studentState.student_email || "";
  }

  // Pre-select category based on context
  if (DOM.selectFbCategory) {
    if (isPractice) {
      DOM.selectFbCategory.value = "🎯 Báo lỗi câu hỏi / Đáp án";
    } else {
      DOM.selectFbCategory.value = "📝 Góp ý chung & Đánh giá";
    }
  }

  // Reset form state & success banner
  if (DOM.formSubmitFeedback) {
    DOM.formSubmitFeedback.classList.remove("hidden");
    DOM.formSubmitFeedback.reset();
    if (DOM.inputFbName) DOM.inputFbName.value = App.studentState.student_name || "";
    if (DOM.inputFbEmail) DOM.inputFbEmail.value = App.studentState.student_email || "";
    if (DOM.selectFbCategory) DOM.selectFbCategory.value = isPractice ? "🎯 Báo lỗi câu hỏi / Đáp án" : "📝 Góp ý chung & Đánh giá";
  }

  if (DOM.fbSuccessBanner) DOM.fbSuccessBanner.classList.add("hidden");
  if (DOM.groupCustomContext) DOM.groupCustomContext.classList.add("hidden");

  // Show Tab 1 by default
  switchFeedbackTab("new");

  if (DOM.modalFeedback) {
    DOM.modalFeedback.classList.remove("hidden");
  }

  loadFeedbacksList();
}

function closeFeedbackModal() {
  if (DOM.modalFeedback) {
    DOM.modalFeedback.classList.add("hidden");
  }
  syncTimerState();
}

function switchFeedbackTab(tabName) {
  if (tabName === "new") {
    if (DOM.tabBtnFbNew) DOM.tabBtnFbNew.classList.add("active");
    if (DOM.tabBtnFbHistory) DOM.tabBtnFbHistory.classList.remove("active");
    if (DOM.fbTabContentNew) DOM.fbTabContentNew.classList.remove("hidden");
    if (DOM.fbTabContentHistory) DOM.fbTabContentHistory.classList.add("hidden");
  } else {
    if (DOM.tabBtnFbNew) DOM.tabBtnFbNew.classList.remove("active");
    if (DOM.tabBtnFbHistory) DOM.tabBtnFbHistory.classList.add("active");
    if (DOM.fbTabContentNew) DOM.fbTabContentNew.classList.add("hidden");
    if (DOM.fbTabContentHistory) DOM.fbTabContentHistory.classList.remove("hidden");
    renderFeedbackHistoryList();
  }
}

function renderFeedbackHistoryList() {
  if (!DOM.fbHistoryList) return;
  const list = App.feedbacks || [];

  if (list.length === 0) {
    DOM.fbHistoryList.innerHTML = `
      <div style="text-align: center; padding: 32px 16px; color: #64748b;">
        <div style="font-size: 32px; margin-bottom: 8px;">📭</div>
        <div style="font-weight: 600;">Chưa có phản hồi nào được ghi nhận</div>
        <div style="font-size: 12.5px; margin-top: 4px;">Em có thể là người đầu tiên gửi đóng góp ý kiến qua tab bên cạnh!</div>
      </div>
    `;
    return;
  }

  // Render in reverse chronological order (newest first)
  const sorted = [...list].reverse();
  DOM.fbHistoryList.innerHTML = sorted.map((item, idx) => {
    const isResolved = item.status && (item.status.includes("Đã") || item.status.includes("giải quyết") || item.status.includes("triệt tiêu"));
    const statusClass = isResolved ? "fb-status-resolved" : "fb-status-open";
    
    return `
      <div class="fb-card-item">
        <div class="fb-card-top">
          <div class="fb-card-meta">
            <span class="fb-card-id">${escapeHtml(item.id || `FB-${idx+1}`)}</span>
            <span class="fb-card-cat">${escapeHtml(item.category || "Góp ý")}</span>
            <span class="fb-card-date">${escapeHtml(item.date_str || "")}</span>
          </div>
          <span class="fb-card-status ${statusClass}">${escapeHtml(item.status || "Đang xử lý")}</span>
        </div>
        <div class="fb-card-context">📍 ${escapeHtml(item.context_label || item.question_label || "Toàn hệ thống")}</div>
        <div class="fb-card-content">${escapeHtml(item.content || "")}</div>
        <div class="fb-card-footer">
          <span>Người gửi: <strong>${escapeHtml(item.student_name || "Học sinh")}</strong> ${item.student_email ? `(${escapeHtml(item.student_email)})` : ""}</span>
          <span>Ưu tiên: <strong>${escapeHtml(item.priority || "Bình thường")}</strong></span>
        </div>
      </div>
    `;
  }).join("");
}

async function handleFeedbackSubmit(e) {
  e.preventDefault();
  const isEn = (App.currentLang === "en");
  const content = DOM.inputFbContent ? DOM.inputFbContent.value.trim() : "";
  if (!content) {
    alert(isEn ? "Please enter your detailed feedback message!" : "Vui lòng nhập nội dung chi tiết phản hồi của em!");
    return;
  }

  const studentName = (DOM.inputFbName ? DOM.inputFbName.value.trim() : "") || App.studentState.student_name || (isEn ? "Anonymous" : "Ẩn danh");
  const studentEmail = (DOM.inputFbEmail ? DOM.inputFbEmail.value.trim() : "") || App.studentState.student_email || "";
  const category = DOM.selectFbCategory ? DOM.selectFbCategory.value : (isEn ? "🎯 Question / Answer Bug" : "🎯 Báo lỗi câu hỏi / Đáp án");
  const priority = DOM.selectFbPriority ? DOM.selectFbPriority.value : (isEn ? "🟢 Normal" : "🟢 Bình thường");

  let contextLabel = App.currentFeedbackContext || (isEn ? "General System" : "Hệ thống chung");
  if (DOM.groupCustomContext && !DOM.groupCustomContext.classList.contains("hidden")) {
    const customMod = DOM.selectFbCustomModule.value;
    if (customMod !== "CURRENT") {
      contextLabel = DOM.selectFbCustomModule.options[DOM.selectFbCustomModule.selectedIndex].text;
    }
  }

  const payload = {
    student_name: studentName,
    student_email: studentEmail,
    category: category,
    priority: priority,
    context_label: contextLabel,
    content: content
  };

  if (DOM.btnSubmitFeedback) {
    DOM.btnSubmitFeedback.disabled = true;
    DOM.btnSubmitFeedback.innerHTML = isEn ? `<span>⏳ Recording & syncing to GitHub...</span>` : `<span>⏳ Đang ghi nhận & đồng bộ lên GitHub...</span>`;
  }

  let serverSuccess = false;
  let serverResponse = null;

  if (isLocalPythonApiHost()) {
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        serverResponse = await res.json();
        if (serverResponse.success) {
          serverSuccess = true;
        }
      }
    } catch (err) {
      // Expected fallback when backend unavailable
    }
  }

  if (serverSuccess && serverResponse && serverResponse.item) {
    if (!App.feedbacks) App.feedbacks = [];
    App.feedbacks.push(serverResponse.item);
    updateFeedbackBadge();
    showFeedbackSuccess(serverResponse.item.id, true, payload);
  } else {
    // Client-side fallback for GitHub Pages
    const now = new Date();
    const localId = `FB-${now.getFullYear()}${(now.getMonth()+1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}-${Date.now().toString().slice(-3)}`;
    const localItem = {
      id: localId,
      timestamp: now.toISOString(),
      date_str: `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth()+1).toString().padStart(2, '0')}/${now.getFullYear()} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
      student_name: studentName,
      student_email: studentEmail,
      category: category,
      priority: priority,
      context_label: contextLabel,
      content: content,
      status: "⏳ Đã ghi nhận (Local Queue)"
    };

    try {
      const localQueue = JSON.parse(localStorage.getItem("sat_feedback_local_queue") || "[]");
      localQueue.push(localItem);
      localStorage.setItem("sat_feedback_local_queue", JSON.stringify(localQueue));
    } catch (e) {}

    if (!App.feedbacks) App.feedbacks = [];
    App.feedbacks.push(localItem);
    updateFeedbackBadge();
    showFeedbackSuccess(localId, false, payload);
  }

  if (DOM.btnSubmitFeedback) {
    DOM.btnSubmitFeedback.disabled = false;
    DOM.btnSubmitFeedback.innerHTML = isEn ? `<span>🚀 Submit Feedback & Sync to GitHub</span>` : `<span>🚀 Gửi Phản Hồi & Đồng Bộ Lên GitHub</span>`;
  }
}

function showFeedbackSuccess(fbId, isServerSynced, rawPayload) {
  const isEn = (App.currentLang === "en");
  if (DOM.formSubmitFeedback) DOM.formSubmitFeedback.classList.add("hidden");
  if (DOM.fbSuccessBanner) {
    DOM.fbSuccessBanner.classList.remove("hidden");
    if (DOM.fbSuccessMsg) {
      const teacherEmail = "mikepham358@gmail.com";
      const mailSubject = encodeURIComponent(`[SAT Bluebook Feedback - ${fbId}] ${rawPayload.category} - ${rawPayload.context_label}`);
      const mailBody = encodeURIComponent(
`Dear Teacher Mike Pham Ba Hong Son,

Student feedback / bug report from Digital SAT Bluebook App:

- Ticket ID: ${fbId}
- Student: ${rawPayload.student_name} (${rawPayload.student_email || "N/A"})
- Category: ${rawPayload.category}
- Priority: ${rawPayload.priority}
- Context / Question: ${rawPayload.context_label}
- Timestamp: ${new Date().toLocaleString()}

--------------------------------------------------
FEEDBACK DETAILS / BUG REPORT:
${rawPayload.content}
--------------------------------------------------

Thank you Teacher!`
      );
      const mailtoUrl = `mailto:${teacherEmail}?subject=${mailSubject}&body=${mailBody}`;

      const ghIssueTitle = encodeURIComponent(`[Feedback ${rawPayload.category}] ${rawPayload.context_label}`);
      const ghIssueBody = encodeURIComponent(
`### 💬 Feedback from Vinschool SAT Student\n\n` +
`- **Ticket ID:** \`${fbId}\`\n` +
`- **Student:** ${rawPayload.student_name} (${rawPayload.student_email || "N/A"})\n` +
`- **Category:** ${rawPayload.category}\n` +
`- **Priority:** ${rawPayload.priority}\n` +
`- **Context / Question:** ${rawPayload.context_label}\n` +
`- **Timestamp:** ${new Date().toLocaleString()}\n\n` +
`---\n### 📝 Feedback Content:\n${rawPayload.content}\n\n` +
`*(Sent from Digital SAT Bluebook Practice App)*\n\ncc: @mikepham358`
      );
      const ghIssueUrl = `https://github.com/mikepham358/vinschool-sat-team/issues/new?title=${ghIssueTitle}&body=${ghIssueBody}&assignees=mikepham358&labels=student-feedback`;

      // On GitHub Pages: auto open GitHub Issue tab so user doesn't miss posting to GitHub
      if (!isServerSynced) {
        try {
          window.open(ghIssueUrl, "_blank");
        } catch (errOpen) {}
      }

      DOM.fbSuccessMsg.innerHTML = isEn ? `
        <div style="font-size: 14px; line-height: 1.6; color: #1e293b;">
          🎉 Feedback ticket <strong>${escapeHtml(fbId)}</strong> has been recorded successfully!<br>
          ${isServerSynced ? "Data automatically committed and synced to GitHub repo (<code>FEEDBACK_LOG.md</code>)." : "Data is prepared and ready to sync to GitHub."}
        </div>
        ${!isServerSynced ? `
        <div style="margin-top: 14px; padding: 12px 14px; background: #eff6ff; border: 1.5px solid #bfdbfe; border-radius: 10px; font-size: 13.5px; color: #1e40af;">
          🚀 <strong>The system opened the GitHub Issue tab for you!</strong><br>
          Review your message and click the green <strong>"Submit new issue"</strong> button on GitHub to finalize your ticket and notify Teacher Mike.
        </div>
        ` : ""}
        <div style="margin-top: 14px; padding: 12px 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; font-size: 13px; color: #475569;">
          📬 <strong>Direct Contact:</strong> You can also email directly to <strong>${teacherEmail}</strong> via the button below:
        </div>
        <div style="margin-top: 14px; display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="${mailtoUrl}" style="display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px; background: #ea4335; color: #ffffff; text-decoration: none; border-radius: 20px; font-weight: 700; font-size: 13px; box-shadow: 0 2px 6px rgba(234, 67, 53, 0.25);">
            📧 Email Teacher Directly (${teacherEmail}) ↗
          </a>
          <a href="${ghIssueUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px; background: #0969da; color: #ffffff; text-decoration: none; border-radius: 20px; font-weight: 700; font-size: 13px; box-shadow: 0 2px 6px rgba(9, 105, 218, 0.25);">
            🐙 Reopen GitHub Issue (Assign @mikepham358) ↗
          </a>
        </div>
      ` : `
        <div style="font-size: 14px; line-height: 1.6; color: #1e293b;">
          🎉 Phản hồi mã <strong>${escapeHtml(fbId)}</strong> đã được ghi nhận thành công!<br>
          ${isServerSynced ? "Dữ liệu đã tự động commit & push lên kho lưu trữ GitHub (<code>FEEDBACK_LOG.md</code>)." : "Dữ liệu đã được chuẩn bị đầy đủ sẵn sàng đồng bộ lên GitHub."}
        </div>
        ${!isServerSynced ? `
        <div style="margin-top: 14px; padding: 12px 14px; background: #eff6ff; border: 1.5px solid #bfdbfe; border-radius: 10px; font-size: 13.5px; color: #1e40af;">
          🚀 <strong>Hệ thống đã tự động mở trang tạo Issue trên GitHub cho em!</strong><br>
          Em chỉ cần kiểm tra nội dung và nhấn nút xanh <strong>"Submit new issue"</strong> trên GitHub để phản hồi tự động cập nhật vào <code>FEEDBACK_LOG.md</code> và gửi email thông báo cho Thầy Mike.
        </div>
        ` : ""}
        <div style="margin-top: 14px; padding: 12px 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; font-size: 13px; color: #475569;">
          📬 <strong>Kênh liên hệ trực tiếp:</strong> Em cũng có thể gửi email thẳng tới <strong>${teacherEmail}</strong> qua nút bấm bên dưới:
        </div>
        <div style="margin-top: 14px; display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="${mailtoUrl}" style="display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px; background: #ea4335; color: #ffffff; text-decoration: none; border-radius: 20px; font-weight: 700; font-size: 13px; box-shadow: 0 2px 6px rgba(234, 67, 53, 0.25);">
            📧 Gửi Email Trực Tiếp Cho Thầy (mikepham358@gmail.com) ↗
          </a>
          <a href="${ghIssueUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px; background: #0969da; color: #ffffff; text-decoration: none; border-radius: 20px; font-weight: 700; font-size: 13px; box-shadow: 0 2px 6px rgba(9, 105, 218, 0.25);">
            🐙 Mở Lại Trang GitHub Issue (Gán Thầy @mikepham358) ↗
          </a>
        </div>
      `;
    }
  }
}

// ================= GOOGLE NOTEBOOKLM (GEMINI) INTEGRATION =================
window.DEFAULT_NOTEBOOKLM_URL = "https://notebook.google.com/notebook/cd832ba7-4139-46d2-a974-72383855e806/preview";
const NOTEBOOKLM_STORAGE_KEY = "sat_notebooklm_url";

function getNotebookLMUrl() {
  const custom = localStorage.getItem(NOTEBOOKLM_STORAGE_KEY);
  if (!custom || custom === "https://notebooklm.google.com/" || custom === "https://notebooklm.google.com" || custom.trim() === "") {
    return window.DEFAULT_NOTEBOOKLM_URL;
  }
  return custom;
}

function saveNotebookLMUrl(url) {
  if (!url || !url.trim() || url.trim() === window.DEFAULT_NOTEBOOKLM_URL) {
    localStorage.removeItem(NOTEBOOKLM_STORAGE_KEY);
    return;
  }
  let cleanUrl = url.trim();
  if (!cleanUrl.startsWith("http://") && !cleanUrl.startsWith("https://")) {
    cleanUrl = "https://" + cleanUrl;
  }
  localStorage.setItem(NOTEBOOKLM_STORAGE_KEY, cleanUrl);
}

function generateNotebookLMPrompt(q) {
  if (!q) q = App.currentQuestion;
  const isEn = (App.currentLang === "en");

  const testTitle = (App.db && App.db.title) ? App.db.title : (App.activeTestId || "Digital SAT Test");
  const moduleName = App.activeModuleCode || (q && q.module ? `Module ${q.module}` : "SAT Module");
  const qLabel = (q && (q.q_label || `Câu ${q.q_number || q.id}`)) || "SAT Question";
  const skill = (q && (q.domain || q.skill)) || "";

  let attemptStr = isEn ? "Not attempted yet" : "Chưa làm lần nào";
  if (q && App.studentState && App.studentState.attempts && App.studentState.attempts[q.id]) {
    const qState = App.studentState.attempts[q.id];
    const attempts = qState.attempts || [];
    if (attempts.length > 0) {
      attemptStr = attempts.map((a, i) => {
        const c = a.choice || a.val || "-";
        const res = a.correct ? (isEn ? "CORRECT" : "ĐÚNG") : (isEn ? "INCORRECT" : "CHƯA ĐÚNG");
        return isEn ? `Attempt ${i + 1}: selected [${c}] (${res})` : `Lần ${i + 1}: chọn [${c}] (${res})`;
      }).join(" | ");
    }
  }

  let prompt = "";
  if (isEn) {
    prompt += `[SOURCE-ANCHORED SAT QUERY - DIGITAL SAT SOCRATIC NOTEBOOK]\n`;
    prompt += `📚 Reference / Exam: ${testTitle}\n`;
    prompt += `📌 Section & Question: ${moduleName} • ${qLabel}${skill ? ` (${skill})` : ""}\n\n`;

    if (q && q.passage && q.passage.trim()) {
      prompt += `📖 READING PASSAGE / CONTEXT:\n"""\n${q.passage.trim()}\n"""\n\n`;
    }

    if (q && q.prompt && q.prompt.trim()) {
      prompt += `❓ QUESTION STEM:\n${q.prompt.trim()}\n\n`;
    }

    if (q && q.is_grid_in) {
      prompt += `📝 FORMAT: Student-Produced Response (Grid-in Math)\n\n`;
    } else if (q && Array.isArray(q.options) && q.options.length > 0) {
      prompt += `🎯 ANSWER CHOICES:\n`;
      q.options.forEach(opt => {
        const k = opt.key || opt.id || "";
        const txt = opt.text || opt.value || "";
        prompt += `  ${k}) ${txt}\n`;
      });
      prompt += `\n`;
    }

    prompt += `📊 Student Practice State: ${attemptStr}\n\n`;
    prompt += `🧠 REQUEST FOR NOTEBOOKLM (GEMINI) - SOCRATIC COMPANION & SOURCE ANCHORING:\n`;
    prompt += `Using the curated SAT source materials in this Notebook (Erica Meltzer Reading/Grammar, College Panda Math, Princeton Review, Answer Keys, and authentic tests):\n`;
    prompt += `1. Anchor the Source: Cite the exact book, chapter title, page number, grammatical rule, math theorem, or strategy from Teacher Mike's SAT library.\n`;
    prompt += `2. Multi-Tiered Socratic Inquiries (TRIAL & TRIUMPH - DO NOT REVEAL THE DIRECT ANSWER OUTRIGHT):\n`;
    prompt += `   • Tier 1 (Spot Pivotal Clues): Pose 1-2 guiding questions directing me to the decisive clue, transition word, syntactic boundary, or mathematical given in the question stem or passage.\n`;
    prompt += `   • Tier 2 (Dissect SAT Traps): Pose critical counter-questions challenging distractor choices so I actively expose the reasoning traps (too broad, unsupported leap, reversed cause-and-effect, sign error...).\n`;
    prompt += `   • Tier 3 (Independent Deduction): Provide a final deductive logic prompt guiding me to eliminate errors and choose the correct answer myself (honoring the true spirit of "Trial & Triumph").\n`;
    prompt += `3. Key Takeaway for "Trial & Triumph Notebook" (Sổ Thử & Được): Deliver one memorable Socratic reflection rule to convert this learning moment into permanent cognitive mastery.\n`;
  } else {
    prompt += `[YÊU CẦU PHÂN TÍCH NEO NGUỒN TÀI LIỆU - DIGITAL SAT SOCRATIC NOTEBOOK]\n`;
    prompt += `📚 Nguồn tài liệu & Bộ đề: ${testTitle}\n`;
    prompt += `📌 Mô-đun & Câu số: ${moduleName} • ${qLabel}${skill ? ` (${skill})` : ""}\n\n`;

    if (q && q.passage && q.passage.trim()) {
      prompt += `📖 ĐOẠN VĂN / BÀI ĐỌC (PASSAGE):\n"""\n${q.passage.trim()}\n"""\n\n`;
    }

    if (q && q.prompt && q.prompt.trim()) {
      prompt += `❓ CÂU HỎI:\n${q.prompt.trim()}\n\n`;
    }

    if (q && q.is_grid_in) {
      prompt += `📝 HÌNH THỨC: Tự luận điền đáp án (Student-Produced Response / Grid-in)\n\n`;
    } else if (q && Array.isArray(q.options) && q.options.length > 0) {
      prompt += `🎯 CÁC PHƯƠNG ÁN LỰA CHỌN:\n`;
      q.options.forEach(opt => {
        const k = opt.key || opt.id || "";
        const txt = opt.text || opt.value || "";
        prompt += `  ${k}) ${txt}\n`;
      });
      prompt += `\n`;
    }

    prompt += `📊 Tiến trình thực hành của em: ${attemptStr}\n\n`;
    prompt += `🧠 CÂU HỎI NHỜ NOTEBOOKLM (GEMINI) ĐỒNG HÀNH & NEO NGUỒN TÀI LIỆU:\n`;
    prompt += `Dựa trên kho tài liệu nguồn SAT tuyển chọn của Thầy Mike Pham trong Notebook này (Erica Meltzer Reading/Grammar, College Panda Math, Princeton Review, Answer Keys và các bộ đề thật):\n`;
    prompt += `1. Neo nguồn tài liệu: Trích dẫn chính xác quy tắc ngữ pháp / công thức toán / chiến thuật tư duy liên quan (kèm tên chương, số trang hoặc trích dẫn từ sách nguồn của Thầy).\n`;
    prompt += `2. Gợi mở đa tầng Socratic (TINH THẦN THỬ & ĐƯỢC - TUYỆT ĐỐI KHÔNG NÓI NGAY ĐÁP ÁN):\n`;
    prompt += `   • Tầng 1 (Nhận diện manh mối then chốt): Đặt 1-2 câu hỏi gợi mở sâu về từ khóa, liên từ chuyển ý, cấu trúc ngữ pháp hoặc dữ kiện toán học quyết định trong ngữ cảnh bài đọc / câu hỏi.\n`;
    prompt += `   • Tầng 2 (Lật tẩy bẫy SAT ngụy biện): Đặt câu hỏi phản biện dẫn dắt để em tự soi chiếu xem các phương án gây nhiễu đang gài bẫy tư duy gì (quá khái quát, suy diễn vô căn cứ, đảo ngược nguyên nhân - kết quả, nhầm dấu...).\n`;
    prompt += `   • Tầng 3 (Tự suy luận & Về đích): Đặt câu hỏi định hướng logic cuối cùng để em tự loại trừ và tự tin đưa ra phương án chuẩn xác nhất (đúng tôn chỉ "Thử & Được").\n`;
    prompt += `3. Bài học đắt giá cho "Sổ Thử & Được": Đúc kết 1 câu phản tư Socratic cô đọng (Key Takeaway) để em ghi nhớ chiến thuật và làm chủ hoàn toàn dạng bẫy này cho các lần thi tới.\n`;
  }

  return prompt;
}

async function copyTextToClipboard(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) {
    console.warn("navigator.clipboard.writeText failed, using textarea fallback", err);
  }

  // Fallback for older browsers or restricted iframe contexts
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const successful = document.execCommand("copy");
    document.body.removeChild(ta);
    return successful;
  } catch (e) {
    console.error("ExecCommand copy fallback failed", e);
    return false;
  }
}

function openNotebookLMPopup(targetUrl) {
  const url = targetUrl || getNotebookLMUrl();
  // Multi-monitor & Right-Docked Split Screen positioning
  const screenW = (window.screen && window.screen.availWidth) || window.screen.width || 1440;
  const screenH = (window.screen && window.screen.availHeight) || window.screen.height || 900;

  // Dock neatly to the right ~48-50% width of the monitor
  const w = Math.min(1080, Math.max(680, Math.floor(screenW * 0.48)));
  const h = Math.max(650, screenH - 30);
  const left = Math.max(0, screenW - w);
  const top = 0;
  const winFeatures = `width=${w},height=${h},top=${top},left=${left},resizable=yes,scrollbars=yes,status=no,toolbar=no,menubar=no,location=yes`;

  let win = null;
  try {
    win = window.open(url, "SAT_NotebookLM_Window", winFeatures);
  } catch (e) {
    console.warn("window.open with features blocked, trying _blank", e);
  }

  if (!win || win.closed || typeof win.closed === "undefined") {
    // Fallback if popup blocked
    win = window.open(url, "_blank");
  } else {
    try {
      win.focus();
    } catch (e) {}
  }
  return win;
}

// ================= NOTEBOOKLM SOCRATIC PROMPT LIBRARY (GOOGLE UX DESIGN) =================
const NOTEBOOKLM_PROMPT_LIBRARY = [
  // 1. Reading & Writing
  {
    id: "rw-vocab",
    category: "rw",
    icon: "📖",
    title: {
      vi: "Sắc Thái Từ Vựng & Ngữ Cảnh (Erica Meltzer)",
      en: "Vocabulary in Context & Nuance (Erica Meltzer)"
    },
    desc: {
      vi: "Truy tìm manh mối ngữ cảnh (tone, polarity, contrast) và phân tích các sắc thái từ vựng tinh vi.",
      en: "Identify context clues (tone, polarity, contrast) and dissect delicate word connotations."
    },
    prompt: {
      vi: "Dựa vào kho sách của Thầy Mike (đặc biệt là Erica Meltzer Reading - Chương Vocabulary in Context), hãy phân tích sắc thái từ vựng trong câu hỏi này:\n1. Chỉ ra từ khóa đóng vai trò 'manh mối ngữ cảnh' (contrast, explanation hay cause-effect).\n2. Đặt 2 câu hỏi gợi mở để tôi tự phân biệt sắc thái nghĩa (connotation & tone) giữa các phương án.\n3. Trích dẫn số trang và quy tắc tương ứng trong sách Erica Meltzer.",
      en: "Based on Teacher Mike's SAT library (specifically Erica Meltzer Reading - Vocabulary in Context chapter), analyze the vocabulary nuances in this question:\n1. Identify the key context clues (contrast, explanation, or cause-and-effect indicators).\n2. Provide 2 Socratic guiding questions so I can deduce the connotation and tone differences between options myself.\n3. Cite the exact chapter, page number, and rule from Erica Meltzer's guide."
    }
  },
  {
    id: "rw-boundary",
    category: "rw",
    icon: "✒️",
    title: {
      vi: "Ranh Giới Câu & Liên Từ Ngữ Pháp",
      en: "Boundaries & Transition Logic"
    },
    desc: {
      vi: "Kiểm tra cấu trúc mệnh đề độc lập, ranh giới dấu chấm phẩy, phẩy nối (comma splice) và liên từ nối.",
      en: "Audit independent clauses, semicolons, comma splices, and logical discourse markers."
    },
    prompt: {
      vi: "Dựa vào giáo trình Erica Meltzer Grammar của Thầy Mike:\n1. Hãy giúp tôi xác định ranh giới giữa các mệnh đề độc lập (Independent Clauses) và phụ thuộc (Dependent Clauses) trong câu.\n2. Phân tích mối quan hệ logic giữa 2 vế (tiếp nối, tương phản hay giải thích).\n3. Đặt câu hỏi phản biện để tôi tự chọn dấu câu hoặc liên từ chuyển ý (Transition Word) chính xác nhất.",
      en: "Based on Teacher Mike's Erica Meltzer Grammar curriculum:\n1. Help me identify the boundaries between Independent and Dependent clauses in this sentence.\n2. Determine the exact logical relationship between the clauses (continuing, contrast, or cause/result).\n3. Ask me a Socratic question to select the proper punctuation mark or transition word on my own."
    }
  },
  {
    id: "rw-rhetoric",
    category: "rw",
    icon: "📜",
    title: {
      vi: "Tổng Hợp Hùng Biện & Luận Điểm Chính",
      en: "Rhetorical Synthesis & Main Idea"
    },
    desc: {
      vi: "Phân tích mục tiêu của học sinh (student goal) trong dạng câu Rhetorical Synthesis và cấu trúc lập luận.",
      en: "Decode the student's specific goal in Rhetorical Synthesis questions and argument structure."
    },
    prompt: {
      vi: "Hãy phân tích câu hỏi Rhetorical Synthesis / Main Idea theo phương pháp SAT chuẩn của Thầy Mike:\n1. Xác định chính xác 'mục tiêu cụ thể' (specific goal) được nêu trong câu lệnh (ví dụ: nhấn mạnh sự tương phản, giới thiệu một công trình, hay tóm tắt nghiên cứu).\n2. Đặt câu hỏi gợi ý để tôi tự loại trừ các phương án đưa thông tin đúng nhưng sai mục tiêu.\n3. Dẫn chứng quy tắc làm bài dạng này từ sách SAT tuyển chọn.",
      en: "Analyze this Rhetorical Synthesis / Main Idea question using Teacher Mike's SAT protocol:\n1. Pinpoint the exact 'specific goal' stated in the question prompt (e.g., emphasize contrast, introduce a theory, or summarize findings).\n2. Ask guiding questions to help me eliminate options that contain true facts but fail the prompt's specific goal.\n3. Reference the strategic rule for this question type from the curated SAT textbook."
    }
  },

  // 2. Math & Desmos
  {
    id: "math-desmos",
    category: "math",
    icon: "💻",
    title: {
      vi: "Phím Tắt Desmos 30 Giây",
      en: "30-Second Desmos Shortcuts"
    },
    desc: {
      vi: "Khai thác tối đa máy tính đồ thị Desmos: thanh trượt Slider, hàm hồi quy Regression (~), và bảng giá trị Table.",
      en: "Harness Desmos Graphing Calculator power: sliders, linear/quadratic regression (~), and table lookup."
    },
    prompt: {
      vi: "Dựa vào cẩm nang Desmos Mastery và giáo trình College Panda Math của Thầy Mike:\n1. Hãy chỉ ra cú pháp hoặc phím tắt nhanh nhất để nhập câu này vào Desmos (dùng Slider, hồi quy '~', hay tìm giao điểm đồ thị).\n2. Thời gian tối ưu để giải câu này bằng Desmos là bao nhiêu giây?\n3. Đặt 1 câu hỏi để tôi tự nhìn ra mối liên hệ giữa hàm số trên đồ thị và nghiệm bài toán.",
      en: "Based on Teacher Mike's Desmos Mastery and College Panda Math guides:\n1. Provide the fastest Desmos syntax to solve this question (using Sliders, regression '~', or curve intersections).\n2. What is the benchmark solve time for this question using Desmos (target: under 30s)?\n3. Pose a guiding question so I can visualize how the graph's key features correspond to the algebraic solution."
    }
  },
  {
    id: "math-algebra",
    category: "math",
    icon: "📐",
    title: {
      vi: "Đại Số Nâng Cao & Hệ Phương Trình",
      en: "Advanced Algebra & System of Equations"
    },
    desc: {
      vi: "Bẻ khóa các câu hỏi số nghiệm (vô nghiệm, vô số nghiệm), phương trình bậc hai và định lý Viète.",
      en: "Master no-solution/infinite-solution linear systems, discriminant analysis, and Vieta's formulas."
    },
    prompt: {
      vi: "Theo giáo trình College Panda Math - Chương Systems of Equations & Quadratics của Thầy Mike:\n1. Điều kiện để hệ phương trình này có vô số nghiệm / vô nghiệm hoặc 1 nghiệm duy nhất là gì?\n2. Hãy đặt câu hỏi gợi mở về tỷ lệ hệ số (coefficients ratio) hoặc biệt thức Delta để tôi tự tính ra hằng số k.\n3. Trích dẫn số trang và bài học cốt lõi từ sách College Panda.",
      en: "According to Teacher Mike's College Panda Math - Systems of Equations & Quadratics curriculum:\n1. What are the algebraic and geometric conditions for this system to have no solutions, infinitely many, or exactly one solution?\n2. Ask me a Socratic prompt about coefficient ratios or the discriminant (Delta) so I can solve for constant k myself.\n3. Cite the relevant chapter and core lesson from College Panda."
    }
  },
  {
    id: "math-geo",
    category: "math",
    icon: "🔵",
    title: {
      vi: "Hình Học Tọa Độ & Phương Trình Đường Tròn",
      en: "Circle Equations & Coordinate Geometry"
    },
    desc: {
      vi: "Phương pháp hoàn thành bình phương, radian, cung tròn, tam giác đồng dạng và lượng giác chuẩn SAT.",
      en: "Completing the square for circles, arc lengths, radian conversions, and similar triangle shortcuts."
    },
    prompt: {
      vi: "Dựa vào giáo trình College Panda Math của Thầy Mike Pham:\n1. Hướng dẫn tôi các bước hoàn thành bình phương (completing the square) để đưa phương trình về dạng chuẩn (x-h)^2 + (y-k)^2 = r^2.\n2. Bẫy phổ biến nhất về bán kính r so với r^2 hoặc đơn vị đo góc (Radian vs Degree) ở câu này là gì?\n3. Đặt câu hỏi Socratic để tôi tự kiểm tra bán kính hoặc tâm đường tròn.",
      en: "Referencing Teacher Mike Pham's College Panda Math curriculum:\n1. Guide me through completing the square to convert this circle equation into standard form: (x-h)^2 + (y-k)^2 = r^2.\n2. What is the most deceptive trap regarding radius r vs r^2 or radian vs degree measures in this problem?\n3. Ask a Socratic question so I can compute the circle center and radius myself."
    }
  },

  // 3. SAT Traps & POOE
  {
    id: "traps-4classic",
    category: "traps",
    icon: "🎯",
    title: {
      vi: "Vạch Mặt 4 Cạm Bẫy SAT Kinh Điển",
      en: "Deconstruct 4 Classic SAT Distractor Traps"
    },
    desc: {
      vi: "Nhận diện bẫy Quá phạm vi (Too Broad), Quá hẹp (Too Narrow), Đảo ngược nghĩa (Opposite), và Sai chi tiết (False Detail).",
      en: "Identify Too Broad, Too Narrow, Opposite/Reversed Meaning, and Half-Right / False Detail traps."
    },
    prompt: {
      vi: "Dựa trên chiến thuật phân tích bẫy đề của Thầy Mike (từ Princeton Review 2025 & Erica Meltzer):\n1. Hãy gọi tên cụ thể loại bẫy của từng phương án sai trong câu này (Too Extreme, Out of Scope, Opposite, hay False Association).\n2. Tại sao phương án gây nhiễu nguy hiểm nhất lại đánh lừa được nhiều học sinh đạt mức điểm 600-700?\n3. Đặt câu hỏi phản biện để tôi tự phát hiện lỗi sai trong phương án bẫy đó.",
      en: "Based on Teacher Mike's SAT trap analysis framework (from Princeton Review 2025 & Erica Meltzer):\n1. Categorize the exact trap type for each distractor option (Too Extreme, Out of Scope, Opposite, or False Association).\n2. Why is the most tempting distractor so effective against 600-700 level students?\n3. Ask me a counter-question to expose the subtle fallacy in that tempting distractor myself."
    }
  },
  {
    id: "traps-pooe",
    category: "traps",
    icon: "⚡",
    title: {
      vi: "Tháo Gỡ Song Đề 50/50 Bằng POOE",
      en: "Breakthrough 50/50 Dilemma via POOE"
    },
    desc: {
      vi: "Quy trình loại trừ phương án sai (Process of Outright Elimination) khi bị phân vân giữa 2 đáp án cuối cùng.",
      en: "Process of Outright Elimination (POOE) protocol to decisively break 50/50 ties between remaining options."
    },
    prompt: {
      vi: "Tôi đang phân vân giữa 2 phương án cuối cùng trong câu này:\n1. Áp dụng nguyên lý POOE (Process of Outright Elimination): Tìm một từ hoặc chi tiết duy nhất khiến 1 trong 2 phương án sai hoàn toàn.\n2. Đừng chỉ ra trực tiếp đáp án đúng; hãy đặt cho tôi 1 câu hỏi 'sát thương' để tôi tự tay loại bỏ phương án sai còn lại.\n3. Trích dẫn nguyên văn câu văn trong bài đọc hoặc quy tắc chứng minh cho sự lựa chọn.",
      en: "I am stuck in a 50/50 dilemma between two final choices in this question:\n1. Apply the POOE principle (Process of Outright Elimination): find the single word or detail that invalidates one of the two choices.\n2. Do NOT reveal the correct option directly; give me one laser-focused question to eliminate the flawed choice myself.\n3. Quote the exact passage sentence or rule that certifies the survivor as the only valid answer."
    }
  },
  {
    id: "traps-units",
    category: "traps",
    icon: "⚠️",
    title: {
      vi: "Bẫy Đảo Đơn Vị & Giả Định Ẩn Toán Học",
      en: "Unit Conversions & Hidden Constraint Traps"
    },
    desc: {
      vi: "Phát hiện bẫy đổi phút sang giờ, chu vi sang bán kính, điều kiện nguyên dương x > 0 và biến phụ x so với x + 3.",
      en: "Unmask sneaky unit switches (minutes to hours), radius vs diameter, positive integers, and solving for (x+3) instead of x."
    },
    prompt: {
      vi: "Theo phân tích đề thi Digital SAT của Thầy Mike Phạm:\n1. Câu toán này có chứa bẫy đổi đơn vị (ví dụ: mét/giây sang km/giờ, tháng sang năm) hoặc bẫy hỏi đại lượng x+3 thay vì x không?\n2. Các phương án sai đã đón đầu những bước tính sơ suất nào của học sinh?\n3. Đặt câu hỏi nhắc nhở công thái học để tôi kiểm tra lại câu lệnh trước khi chốt kết quả.",
      en: "According to Teacher Mike Pham's Digital SAT test forensics:\n1. Does this math problem harbor a unit conversion trap (e.g., m/s to km/h, months to years) or ask for (x+3) rather than x?\n2. Which common student calculation blunders are anticipated by the distractor options?\n3. Ask an ergonomic check question so I can re-verify the question target before finalizing my response."
    }
  },

  // 4. Socratic "Thử & Được"
  {
    id: "socratic-counter",
    category: "socratic",
    icon: "🧠",
    title: {
      vi: "Phản Biện Socratic 3 Tầng 'Thử & Được'",
      en: "3-Tier Socratic Counter-Questioning"
    },
    desc: {
      vi: "Dẫn dắt suy luận qua 3 cấp độ gợi mở: Manh mối gốc -> Bẫy đề -> Tự chứng minh luận điểm.",
      en: "Guide reasoning via 3 progressive levels: Root clue -> Trap exposure -> Autonomous proof."
    },
    prompt: {
      vi: "Xin chào Thầy AI! Đúng theo tinh thần 'Thử & Được' của Thầy Mike Pham, xin đừng đưa ra đáp án trực tiếp. Hãy đặt cho tôi 3 câu hỏi Socratic đa tầng:\n- Tầng 1 (Quan sát): Manh mối cốt lõi nằm ở dòng nào trong đề bài?\n- Tầng 2 (Phản biện): Nếu chọn phương án sai có vẻ hợp lý nhất, giả định nào sẽ bị đổ vỡ?\n- Tầng 3 (Quyết định): Bằng chứng nào chứng minh phương án còn lại là không thể chối cãi?",
      en: "Hello AI Tutor! In the true 'Trial & Triumph' spirit of Teacher Mike Pham, please do not give away the answer. Prompt me with 3 progressive Socratic questions:\n- Tier 1 (Observation): Which exact line or phrase holds the pivotal clue?\n- Tier 2 (Counter-argument): If I choose the most plausible distractor, what underlying assumption breaks down?\n- Tier 3 (Resolution): What unassailable textual/mathematical evidence validates the correct choice?"
    }
  },
  {
    id: "socratic-twin",
    category: "socratic",
    icon: "🔄",
    title: {
      vi: "Luyện Tập Chuyển Giao - Tạo Câu Tương Đương",
      en: "Transfer Learning: Twin Question Generation"
    },
    desc: {
      vi: "Tạo ngay 1 câu hỏi 'sinh đôi' cùng mô hình tư duy và độ khó để học sinh tự làm lại kiểm chứng mức độ hiểu sâu.",
      en: "Generate an isomorphic 'twin question' with identical cognitive structure to verify authentic mastery."
    },
    prompt: {
      vi: "Sau khi tôi đã hiểu bản chất câu hỏi này dựa trên sách của Thầy Mike:\n1. Hãy tạo cho tôi 1 câu hỏi 'sinh đôi' (isomorphic question) có cùng cấu trúc logic, bẫy tương tự nhưng với ngữ cảnh/số liệu mới.\n2. Cung cấp 4 phương án A, B, C, D kèm theo 1 bẫy tương đương.\n3. Để tôi tự trả lời trước khi nhận xét và giải thích số trang trong sách tương ứng.",
      en: "Now that I have reviewed the mechanics of this question against Teacher Mike's textbooks:\n1. Generate a twin (isomorphic) SAT question with the identical logical structure and trap pattern, but novel context/numbers.\n2. Provide 4 answer options (A, B, C, D) incorporating a parallel distractor trap.\n3. Let me answer first before evaluating and providing textbook citations."
    }
  },
  {
    id: "socratic-aar",
    category: "socratic",
    icon: "🛡️",
    title: {
      vi: "Nhật Ký Sai Sót AAR - Rút Ra Bài Học Bất Biến",
      en: "AAR Root-Cause Extraction & Systematic Defense"
    },
    desc: {
      vi: "Đúc kết nguyên nhân gốc rễ (Root Cause) và câu thần chú phòng thủ cá nhân hóa để lưu vào AAR Error Log.",
      en: "Extract the psychological root-cause and formulate a personal defense mantra for the AAR Error Log."
    },
    prompt: {
      vi: "Tôi vừa làm sai hoặc gặp khó khăn ở câu hỏi này. Hãy giúp tôi điền vào Nhật ký Sai sót Socratic (AAR):\n1. Phân loại nguyên nhân gốc rễ (Đọc lướt mất chi tiết, nhầm thuật ngữ, hay tính toán vội vàng)?\n2. Đúc kết một 'Quy tắc vàng 1 dòng' (Golden Rule) dựa trên giáo trình của Thầy Mike để tôi không bao giờ lặp lại lỗi này.\n3. Gợi ý số trang trong sách để tôi đọc thêm tối nay.",
      en: "I struggled or made an error on this question. Assist me in drafting my Socratic After-Action Review (AAR):\n1. Diagnose the root cause (skimming past critical details, misinterpreting terminology, or algebraic haste)?\n2. Synthesize a concise 1-line 'Golden Rule' grounded in Teacher Mike's guides so I never repeat this mistake.\n3. Recommend the specific textbook pages to study tonight."
    }
  }
];

let currentPromptLibCategory = "all";
let currentPromptLibSearch = "";

function getCombinedPromptForCard(cardPromptText, q) {
  const isEn = (App.currentLang === "en");
  if (!q) return cardPromptText;

  const testTitle = (App.db && App.db.title) ? App.db.title : (App.activeTestId || "Digital SAT Test");
  const moduleName = App.activeModuleCode || (q.module ? `Module ${q.module}` : "SAT Module");
  const qLabel = q.q_label || `Câu ${q.q_number || q.id}` || "SAT Question";
  const skill = q.domain || q.skill || "";

  let header = isEn
    ? `[SOCRATIC SAT PROMPT - EXPERT STRATEGY]\n${cardPromptText}\n\n--------------------------------------------------\n[QUESTION CONTEXT]\n📚 Reference / Exam: ${testTitle}\n📌 Section & Question: ${moduleName} • ${qLabel}${skill ? ` (${skill})` : ""}\n`
    : `[LỆNH HỎI SOCRATIC CHUYÊN SÂU - THẦY MIKE PHAM]\n${cardPromptText}\n\n--------------------------------------------------\n[NGỮ CẢNH CÂU HỎI THI SAT]\n📚 Nguồn tài liệu & Bộ đề: ${testTitle}\n📌 Mô-đun & Câu số: ${moduleName} • ${qLabel}${skill ? ` (${skill})` : ""}\n`;

  if (q.passage && q.passage.trim()) {
    header += isEn
      ? `\n📖 READING PASSAGE / CONTEXT:\n"""\n${q.passage.trim()}\n"""\n`
      : `\n📖 ĐOẠN VĂN / BÀI ĐỌC (PASSAGE):\n"""\n${q.passage.trim()}\n"""\n`;
  }
  if (q.prompt && q.prompt.trim()) {
    header += isEn
      ? `\n❓ QUESTION STEM:\n${q.prompt.trim()}\n`
      : `\n❓ CÂU HỎI:\n${q.prompt.trim()}\n`;
  }
  if (q.is_grid_in) {
    header += isEn
      ? `\n📝 FORMAT: Student-Produced Response (Grid-in Math)\n`
      : `\n📝 HÌNH THỨC: Tự luận điền đáp án (Student-Produced Response / Grid-in)\n`;
  } else if (Array.isArray(q.options) && q.options.length > 0) {
    header += isEn ? `\n🎯 ANSWER CHOICES:\n` : `\n🎯 CÁC PHƯƠNG ÁN LỰA CHỌN:\n`;
    q.options.forEach(opt => {
      const k = opt.key || opt.id || "";
      const txt = opt.text || opt.value || "";
      header += `  ${k}) ${txt}\n`;
    });
  }

  return header;
}

function showLibraryToast(message) {
  const toast = document.getElementById("library-toast");
  const toastText = document.getElementById("library-toast-text");
  if (toast && toastText) {
    toastText.textContent = message;
    toast.classList.remove("hidden");
    if (window._libToastTimer) clearTimeout(window._libToastTimer);
    window._libToastTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 2800);
  }
}

function switchNotebookLMTab(tabName) {
  const tabs = ["library", "guide", "context"];
  if (!tabs.includes(tabName)) tabName = "library";

  document.querySelectorAll(".notebooklm-tab-btn").forEach(btn => {
    const isTarget = (btn.dataset.tab === tabName);
    btn.classList.toggle("active", isTarget);
    btn.setAttribute("aria-selected", isTarget ? "true" : "false");
  });

  tabs.forEach(t => {
    const panel = document.getElementById(`tab-panel-${t}`);
    if (panel) {
      panel.classList.toggle("hidden", t !== tabName);
    }
  });
}

function renderNotebookLMPromptLibrary(category, searchQuery) {
  if (category !== undefined) currentPromptLibCategory = category;
  if (searchQuery !== undefined) currentPromptLibSearch = searchQuery;

  const isEn = (App.currentLang === "en");
  const grid = document.getElementById("library-prompts-grid");
  if (!grid) return;

  const qSearch = (currentPromptLibSearch || "").trim().toLowerCase();
  const filterCat = currentPromptLibCategory || "all";

  const categoryLabels = {
    rw: isEn ? "Reading & Writing" : "Đọc hiểu & Ngôn ngữ",
    math: isEn ? "Math & Desmos" : "Toán & Desmos",
    traps: isEn ? "SAT Traps & POOE" : "Bẫy SAT & Loại trừ",
    socratic: isEn ? "Socratic 'Trial & Triumph'" : "Socratic Thử & Được"
  };

  const filtered = NOTEBOOKLM_PROMPT_LIBRARY.filter(item => {
    // 1. Category match
    if (filterCat !== "all" && item.category !== filterCat) return false;

    // 2. Search query match
    if (qSearch) {
      const titleVi = (item.title?.vi || "").toLowerCase();
      const titleEn = (item.title?.en || "").toLowerCase();
      const descVi = (item.desc?.vi || "").toLowerCase();
      const descEn = (item.desc?.en || "").toLowerCase();
      const promptVi = (item.prompt?.vi || "").toLowerCase();
      const promptEn = (item.prompt?.en || "").toLowerCase();
      const catKey = item.category.toLowerCase();

      return titleVi.includes(qSearch) ||
        titleEn.includes(qSearch) ||
        descVi.includes(qSearch) ||
        descEn.includes(qSearch) ||
        promptVi.includes(qSearch) ||
        promptEn.includes(qSearch) ||
        catKey.includes(qSearch);
    }
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="library-empty-state">
        <div style="font-size: 32px; margin-bottom: 8px;">🔍</div>
        <strong>${isEn ? "No matching prompts found" : "Không tìm thấy prompt phù hợp"}</strong>
        <p style="margin: 4px 0 0 0; font-size: 13px;">${isEn ? "Try adjusting your search terms or clearing the topic filter." : "Hãy thử từ khóa khác hoặc bấm 'Tất cả chủ đề' để xem 12 prompt có sẵn."}</p>
      </div>
    `;
    return;
  }

  const copyLabel = isEn ? "📋 Copy Prompt" : "📋 Sao Chép";
  const combineLabel = isEn ? "🧩 Combine with Question" : "🧩 Ghép với câu hỏi";

  grid.innerHTML = filtered.map(item => {
    const title = (isEn ? item.title?.en : item.title?.vi) || item.title?.vi || "";
    const desc = (isEn ? item.desc?.en : item.desc?.vi) || item.desc?.vi || "";
    const promptText = (isEn ? item.prompt?.en : item.prompt?.vi) || item.prompt?.vi || "";
    const catLabel = categoryLabels[item.category] || item.category;

    return `
      <div class="prompt-card" data-id="${item.id}" data-category="${item.category}">
        <div class="prompt-card-top">
          <span class="prompt-card-tag ${item.category}">${catLabel}</span>
          <span class="prompt-card-icon">${item.icon}</span>
        </div>
        <h4 class="prompt-card-title">${title}</h4>
        <p class="prompt-card-desc">${desc}</p>
        <pre class="prompt-card-code">${escapeHtml(promptText)}</pre>
        <div class="prompt-card-actions">
          <button type="button" class="btn-card-copy" data-id="${item.id}" title="${copyLabel}">
            <span>${copyLabel}</span>
          </button>
          <button type="button" class="btn-card-combine" data-id="${item.id}" title="${combineLabel}">
            <span>${combineLabel}</span>
          </button>
        </div>
      </div>
    `;
  }).join("");

  // Attach card event listeners
  grid.querySelectorAll(".btn-card-copy").forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const item = NOTEBOOKLM_PROMPT_LIBRARY.find(p => p.id === id);
      if (!item) return;
      const text = (isEn ? item.prompt?.en : item.prompt?.vi) || item.prompt?.vi || "";
      await copyTextToClipboard(text);
      if (window.SATTracker) {
        window.SATTracker.track("NOTEBOOKLM_PROMPT_COPY", {
          prompt_id: id,
          prompt_title: item.title?.en || item.title?.vi || id
        }, {
          result: "PROMPT_COPY"
        });
      }
      showLibraryToast(isEn ? "Prompt copied to Clipboard!" : "Đã sao chép prompt vào Clipboard!");
    });
  });

  grid.querySelectorAll(".btn-card-combine").forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const item = NOTEBOOKLM_PROMPT_LIBRARY.find(p => p.id === id);
      if (!item) return;
      const text = (isEn ? item.prompt?.en : item.prompt?.vi) || item.prompt?.vi || "";
      const q = App.currentQuestion;
      const combined = getCombinedPromptForCard(text, q);
      await copyTextToClipboard(combined);
      if (DOM.notebookLMPromptPreview) {
        DOM.notebookLMPromptPreview.value = combined;
      }
      if (window.SATTracker) {
        window.SATTracker.track("NOTEBOOKLM_PROMPT_COMBINE", {
          prompt_id: id,
          prompt_title: item.title?.en || item.title?.vi || id
        }, {
          question: q,
          result: "PROMPT_COMBINE"
        });
      }
      showLibraryToast(isEn
        ? (q ? "Prompt combined with Question & copied to Clipboard!" : "Prompt copied to Clipboard!")
        : (q ? "Đã ghép prompt với câu hỏi & sao chép vào Clipboard!" : "Đã sao chép prompt vào Clipboard!")
      );
    });
  });
}

window.NOTEBOOKLM_PROMPT_LIBRARY = NOTEBOOKLM_PROMPT_LIBRARY;
window.renderNotebookLMPromptLibrary = renderNotebookLMPromptLibrary;
window.switchNotebookLMTab = switchNotebookLMTab;

function openNotebookLMGuide(options = {}) {
  const isEn = (App.currentLang === "en");
  const autoOpenWindow = !!options.autoOpenWindow;
  const isFromQuestion = !!options.isFromQuestion;
  const initialTab = options.activeTab || (isFromQuestion ? "context" : "library");

  const q = options.questionObj || App.currentQuestion;
  const prompt = q ? generateNotebookLMPrompt(q) : "";

  // 1. If requested to auto-launch window (from question button), copy to clipboard & open popup
  if (autoOpenWindow) {
    if (prompt) {
      copyTextToClipboard(prompt);
    }
    openNotebookLMPopup();
  }

  if (window.SATTracker) {
    window.SATTracker.track("NOTEBOOKLM_INTERACTION", {
      action: isFromQuestion ? "QUESTION_DOCK_POPUP" : "GUIDE_VIEW",
      auto_open: autoOpenWindow,
      tab: initialTab
    }, {
      question: q,
      result: "NOTEBOOKLM"
    });
  }

  // 2. Configure modal state and content
  if (DOM.modalNotebookLM) {
    if (DOM.notebookLMPromptPreview) {
      DOM.notebookLMPromptPreview.value = prompt || (isEn ? "No question selected. Practice a question to preview auto-packaged Socratic context." : "Chưa chọn câu hỏi. Hãy làm một câu hỏi để xem trước nội dung Socratic được đóng gói.");
    }
    if (DOM.inputNotebookLMUrl) {
      DOM.inputNotebookLMUrl.value = getNotebookLMUrl();
    }
    if (DOM.notebookLMConfigPanel) {
      DOM.notebookLMConfigPanel.classList.add("hidden");
    }

    const statusBanner = document.getElementById("notebooklm-status-banner");
    const statusIcon = document.getElementById("notebooklm-status-icon");
    const statusTitle = document.getElementById("notebooklm-status-title");
    const statusDesc = document.getElementById("notebooklm-status-p");

    if (isFromQuestion && autoOpenWindow) {
      if (statusBanner) statusBanner.className = "notebooklm-status-banner is-copied";
      if (statusIcon) statusIcon.textContent = "📋";
      if (statusTitle) statusTitle.textContent = isEn ? "Question context copied to Clipboard!" : "Đã tự động đóng gói & sao chép ngữ cảnh vào Clipboard!";
      if (statusDesc) statusDesc.textContent = isEn ? "A dedicated NotebookLM window has been opened. Simply press Ctrl+V (or Cmd+V) into the chat box to get source citations from Teacher Mike's SAT library!" : "Cửa sổ NotebookLM đã sẵn sàng bên phải. Em chỉ cần nhấn Ctrl + V (hoặc Cmd + V) vào ô chat và nhấn Enter để nhận câu hỏi gợi mở từ sách của Thầy Mike!";
    } else {
      // Guide mode from TopBar
      if (statusBanner) statusBanner.className = "notebooklm-status-banner is-guide";
      if (statusIcon) statusIcon.textContent = "💡";
      if (statusTitle) statusTitle.textContent = isEn ? "Smart Socratic Assistant • Authentic SAT Source Library" : "Trợ Lý AI Socratic • Kho Sách Gốc SAT Tuyển Chọn";
      if (statusDesc) statusDesc.textContent = isEn ? "NotebookLM is preloaded with Teacher Mike's full SAT curriculum (Erica Meltzer, College Panda, Princeton Review). It guides you with multi-tier Socratic questions and exact page citations under the 'Trial & Triumph' spirit." : "NotebookLM được Thầy Mike Pham nạp sẵn toàn bộ giáo trình SAT chuẩn (Erica Meltzer, College Panda, Princeton Review). AI sẽ đồng hành giải đáp câu hỏi và dẫn chứng chính xác số trang sách gốc theo phương pháp Socratic 'Thử & Được'.";
    }

    // Activate the requested tab
    switchNotebookLMTab(initialTab);

    // Render the dynamic prompt library
    renderNotebookLMPromptLibrary();

    DOM.modalNotebookLM.classList.remove("hidden");
  }
}

async function triggerNotebookLM(questionObj) {
  openNotebookLMGuide({
    questionObj: questionObj || App.currentQuestion,
    autoOpenWindow: true,
    isFromQuestion: true
  });
}

// ================= TELEMETRY & GOOGLE SHEETS LIVE TRACKER UI =================
function initTelemetryUI() {
  if (!window.SATTracker) return;
  const currentUrl = window.SATTracker.getWebhookUrl();
  const isEn = (App.currentLang === "en");

  if (DOM.inputTelemetryWebhookUrl) {
    DOM.inputTelemetryWebhookUrl.value = currentUrl;
  }

  if (DOM.telemetryStatusDot && DOM.telemetryStatusText) {
    if (currentUrl) {
      DOM.telemetryStatusDot.className = "status-indicator-dot active";
      DOM.telemetryStatusText.textContent = isEn ? "Connected & Real-Time Syncing" : "Đã kết nối & Đồng bộ thời gian thực";
    } else {
      DOM.telemetryStatusDot.className = "status-indicator-dot";
      DOM.telemetryStatusText.textContent = isEn ? "Webhook Not Connected (Tracking stored in local session)" : "Chưa kết nối Webhook (Dữ liệu ghi nhận cục bộ)";
    }
  }
}
window.initTelemetryUI = initTelemetryUI;

// ================= EVENT LISTENERS =================
function setupEventListeners() {
  // Bilingual Language Switchers (Google & Lego UX)
  const btnLangHome = document.getElementById("btn-lang-toggle-home");
  if (btnLangHome) {
    btnLangHome.addEventListener("click", () => {
      if (typeof window.toggleAppLanguage === "function") window.toggleAppLanguage();
    });
  }
  const btnLangPractice = document.getElementById("btn-lang-toggle-practice");
  if (btnLangPractice) {
    btnLangPractice.addEventListener("click", () => {
      if (typeof window.toggleAppLanguage === "function") window.toggleAppLanguage();
    });
  }

  // Module Change
  DOM.selectModule.addEventListener("change", (e) => {
    if (!checkCanNavigate()) {
      DOM.selectModule.value = App.activeModuleCode;
      return;
    }
    App.activeModuleCode = e.target.value;
    App.studentState.active_module = e.target.value;
    saveLocalState();
    setupModuleQuestions();
    startModuleTimer();
  });

  // Student Name input
  DOM.inputStudentName.addEventListener("input", (e) => {
    App.studentState.student_name = e.target.value;
    saveLocalState();
  });

  // Mark for review toggle
  DOM.chkMarkReview.addEventListener("change", (e) => {
    const q = App.currentQuestion;
    if (!q) return;
    const qState = App.studentState.attempts[q.id] || { attempts: [], status: "unanswered", efficiency: 0.0 };
    qState.marked = e.target.checked;
    App.studentState.attempts[q.id] = qState;
    saveLocalState();
    DOM.markReviewLabel.classList.toggle("marked", e.target.checked);
  });

  // Eliminator mode toggle [ABC] (Optional top toggle fallback)
  if (DOM.btnToggleEliminator) {
    DOM.btnToggleEliminator.addEventListener("click", () => {
      App.eliminatorMode = !App.eliminatorMode;
      DOM.btnToggleEliminator.classList.toggle("active", App.eliminatorMode);
      document.body.classList.toggle("eliminator-mode-active", App.eliminatorMode);
    });
  }

  // Check Answer
  DOM.btnCheckAnswer.addEventListener("click", checkAnswer);

  // Grid-in input change
  DOM.gridinInput.addEventListener("input", () => {
    const val = DOM.gridinInput.value.trim();
    DOM.btnCheckAnswer.disabled = (val === "");
    const q = App.currentQuestion;
    if (q) {
      if (isExamUnsubmitted()) {
        if (!App.studentState.exam_selections) App.studentState.exam_selections = {};
        if (val) App.studentState.exam_selections[q.id] = val;
        else delete App.studentState.exam_selections[q.id];
        saveLocalState();
        updateExamProgressBar();
        return;
      }
      const qState = App.studentState.attempts[q.id];
      if (qState && qState.justChecked) {
        qState.justChecked = false;
        saveLocalState();
        syncTimerState();
      }
    }
  });
  DOM.gridinInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !DOM.btnCheckAnswer.disabled) {
      checkAnswer();
    }
  });

  // Navigation Dock
  DOM.btnNavBack.addEventListener("click", () => {
    if (!checkCanNavigate()) return;
    if (App.currentIndex > 0) {
      App.currentIndex--;
      renderCurrentQuestion();
    }
  });

  DOM.btnNavNext.addEventListener("click", () => {
    if (!checkCanNavigate()) return;
    if (App.currentIndex < App.questions.length - 1) {
      App.currentIndex++;
      renderCurrentQuestion();
    }
  });

  // Question Navigator Modal
  DOM.btnOpenNavigator.addEventListener("click", () => {
    renderNavigatorTiles();
    DOM.navigatorOverlay.classList.remove("hidden");
  });
  DOM.btnCloseNavigator.addEventListener("click", () => {
    DOM.navigatorOverlay.classList.add("hidden");
    syncTimerState();
  });
  DOM.navigatorOverlay.addEventListener("click", (e) => {
    if (e.target === DOM.navigatorOverlay) {
      DOM.navigatorOverlay.classList.add("hidden");
      syncTimerState();
    }
  });

  // Timer Controls
  DOM.btnTimerToggleView.addEventListener("click", () => {
    App.timerHidden = !App.timerHidden;
    DOM.timerDisplay.classList.toggle("hidden-time", App.timerHidden);
    DOM.btnTimerToggleView.textContent = App.timerHidden ? "Show" : "Hide";
  });

  DOM.btnTimerPause.addEventListener("click", () => {
    if (App.timerRunning) {
      App.manualPause = true;
      pauseTimer();
    } else {
      App.manualPause = false;
      resumeTimer();
    }
  });

  // Modals
  DOM.btnOpenCalc.addEventListener("click", () => {
    const isHidden = DOM.modalCalculator.classList.contains("hidden");
    DOM.modalCalculator.classList.toggle("hidden");
    if (isHidden) {
      incrementBadgeCounter("desmos_count");
      if (window.SATTracker) {
        window.SATTracker.track("TOOL_USAGE", { tool: "Desmos_Calculator" }, { result: "DESMOS" });
      }
      DOM.modalCalculator.style.zIndex = "1000";
      // Ensure calculator is positioned nicely within viewport
      const rect = DOM.modalCalculator.getBoundingClientRect();
      if (rect.right < 80 || rect.left > window.innerWidth - 80 || rect.top > window.innerHeight - 44) {
        DOM.modalCalculator.style.left = "auto";
        DOM.modalCalculator.style.top = "80px";
        DOM.modalCalculator.style.right = "40px";
      }
    }
    syncTimerState();
  });
  DOM.btnCloseCalculator.addEventListener("click", () => {
    DOM.modalCalculator.classList.add("hidden");
    syncTimerState();
  });

  // Badges Showcase & Unlocked Modals
  if (DOM.btnHomeBadgesView) {
    DOM.btnHomeBadgesView.addEventListener("click", () => {
      renderBadgesShowcase();
      DOM.modalBadgesShowcase.classList.remove("hidden");
    });
  }
  if (DOM.homeBadgesBanner) {
    DOM.homeBadgesBanner.addEventListener("click", (e) => {
      if (e.target.closest("#btn-home-badges-view")) return;
      renderBadgesShowcase();
      DOM.modalBadgesShowcase.classList.remove("hidden");
    });
  }
  if (DOM.btnOpenBadges) {
    DOM.btnOpenBadges.addEventListener("click", () => {
      renderBadgesShowcase();
      DOM.modalBadgesShowcase.classList.remove("hidden");
    });
  }
  if (DOM.btnCloseBadgesModal) {
    DOM.btnCloseBadgesModal.addEventListener("click", () => {
      DOM.modalBadgesShowcase.classList.add("hidden");
      syncTimerState();
    });
  }
  if (DOM.modalBadgesShowcase) {
    DOM.modalBadgesShowcase.addEventListener("click", (e) => {
      if (e.target === DOM.modalBadgesShowcase) {
        DOM.modalBadgesShowcase.classList.add("hidden");
        syncTimerState();
      }
    });
  }
  if (DOM.badgesFilterChips) {
    DOM.badgesFilterChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;
      DOM.badgesFilterChips.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      App.badgesFilterCat = chip.getAttribute("data-cat") || "all";
      renderBadgesShowcase();
    });
  }
  if (DOM.btnUnlockedContinue) {
    DOM.btnUnlockedContinue.addEventListener("click", () => {
      DOM.modalBadgeUnlocked.classList.add("hidden");
    });
  }
  if (DOM.btnUnlockedOpenShowcase) {
    DOM.btnUnlockedOpenShowcase.addEventListener("click", () => {
      DOM.modalBadgeUnlocked.classList.add("hidden");
      renderBadgesShowcase();
      DOM.modalBadgesShowcase.classList.remove("hidden");
    });
  }
  if (DOM.modalBadgeUnlocked) {
    DOM.modalBadgeUnlocked.addEventListener("click", (e) => {
      if (e.target === DOM.modalBadgeUnlocked) {
        DOM.modalBadgeUnlocked.classList.add("hidden");
      }
    });
  }

  // Dictionary Modal (Cambridge & SAT Vocabulary)
  if (DOM.btnOpenDict) {
    DOM.btnOpenDict.addEventListener("click", () => toggleDictionary());
  }
  if (DOM.zenBtnDict) {
    DOM.zenBtnDict.addEventListener("click", () => toggleDictionary());
  }
  if (DOM.btnCloseDictionary) {
    DOM.btnCloseDictionary.addEventListener("click", () => closeDictionary());
  }
  if (DOM.dictBtnSearch && DOM.dictSearchInput) {
    DOM.dictBtnSearch.addEventListener("click", () => searchDictionary(DOM.dictSearchInput.value));
    DOM.dictSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        searchDictionary(DOM.dictSearchInput.value);
      }
    });
    DOM.dictSearchInput.addEventListener("input", () => {
      if (DOM.dictBtnClear) {
        DOM.dictBtnClear.classList.toggle("hidden", !DOM.dictSearchInput.value.trim());
      }
    });
  }
  if (DOM.dictBtnClear && DOM.dictSearchInput) {
    DOM.dictBtnClear.addEventListener("click", () => {
      DOM.dictSearchInput.value = "";
      DOM.dictBtnClear.classList.add("hidden");
      DOM.dictSearchInput.focus();
      searchDictionary("");
    });
  }
  if (DOM.dictChipsContainer) {
    DOM.dictChipsContainer.addEventListener("click", (e) => {
      const chip = e.target.closest(".dict-chip");
      if (!chip) return;
      const w = chip.getAttribute("data-word");
      if (w) searchDictionary(w);
    });
  }
  if (DOM.dictResultContainer) {
    DOM.dictResultContainer.addEventListener("click", (e) => {
      const audioBtn = e.target.closest(".dict-audio-btn");
      if (audioBtn) {
        const url = audioBtn.getAttribute("data-audio-url");
        if (url) {
          try {
            const audio = new Audio(url);
            audio.play().catch(err => console.warn("Audio play prevented:", err));
          } catch (err) {}
        }
        return;
      }
      const synBtn = e.target.closest(".dict-syn-pill");
      if (synBtn) {
        const synWord = synBtn.getAttribute("data-word");
        if (synWord) searchDictionary(synWord);
      }
    });
  }

  // Vocabulary Note-Taking inside Cambridge Dictionary Modal
  if (DOM.btnSaveVocabNote) {
    DOM.btnSaveVocabNote.addEventListener("click", saveCurrentVocabNote);
  }
  if (DOM.dictInputNoteMeaning) {
    DOM.dictInputNoteMeaning.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        saveCurrentVocabNote();
      }
    });
  }
  if (DOM.btnToggleSavedNotes) {
    DOM.btnToggleSavedNotes.addEventListener("click", () => toggleSavedNotesDrawer());
  }
  if (DOM.btnWelcomeOpenNotes) {
    DOM.btnWelcomeOpenNotes.addEventListener("click", () => toggleSavedNotesDrawer(true));
  }
  if (DOM.btnCloseSavedDrawer) {
    DOM.btnCloseSavedDrawer.addEventListener("click", () => toggleSavedNotesDrawer(false));
  }
  if (DOM.btnExportVocabNotes) {
    DOM.btnExportVocabNotes.addEventListener("click", exportSavedVocabNotesExcel);
  }
  if (DOM.dictSavedNotesList) {
    DOM.dictSavedNotesList.addEventListener("click", (e) => {
      const wordBtn = e.target.closest(".dict-saved-word-link");
      if (wordBtn) {
        const w = wordBtn.getAttribute("data-word");
        if (w) searchDictionary(w);
        return;
      }
      const delBtn = e.target.closest(".btn-del-saved-vocab");
      if (delBtn) {
        const id = delBtn.getAttribute("data-id");
        if (id && confirm("Bạn có chắc muốn xóa từ này khỏi sổ từ mới?")) {
          deleteVocabNote(id);
        }
        return;
      }
    });
  }

  // Quick Double-Click to Look Up Word in Question Passage/Text
  document.addEventListener("dblclick", (e) => {
    if (e.target.closest("input, textarea, select, button, a, #modal-dictionary, #modal-calculator")) return;
    const selection = window.getSelection();
    if (!selection) return;
    const selectedText = selection.toString().trim();
    if (/^[a-zA-Z]{2,35}$/.test(selectedText)) {
      if (e.target.closest("#pane-left, #pane-right, .reading-passage, .question-card, .q-text, .passage-text")) {
        openDictionary(selectedText);
      }
    }
  });

  if (DOM.btnOpenRef) DOM.btnOpenRef.addEventListener("click", openReferenceModal);
  if (DOM.btnCloseReference) DOM.btnCloseReference.addEventListener("click", closeReferenceModal);
  if (DOM.modalReference) {
    DOM.modalReference.addEventListener("click", (e) => {
      if (e.target === DOM.modalReference) closeReferenceModal();
    });
  }
  if (DOM.refFilterChips) {
    DOM.refFilterChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".ref-filter-chip");
      if (!chip) return;
      filterReferenceSheet(chip.getAttribute("data-ref-cat") || "all");
    });
  }

  DOM.btnOpenErrorLog.addEventListener("click", () => {
    App.editingLogId = null;
    if (DOM.notebookAddPanel) DOM.notebookAddPanel.classList.add("hidden");
    renderErrorLogs();
    DOM.modalErrorLog.classList.remove("hidden");
  });
  if (DOM.btnHomeReviewErrors) {
    DOM.btnHomeReviewErrors.addEventListener("click", () => {
      App.editingLogId = null;
      if (DOM.notebookAddPanel) DOM.notebookAddPanel.classList.add("hidden");
      App.notebookScope = "all";
      renderErrorLogs();
      DOM.modalErrorLog.classList.remove("hidden");
    });
  }
  if (DOM.notebookScopeChips) {
    DOM.notebookScopeChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".scope-chip");
      if (!chip) return;
      const scopeVal = chip.getAttribute("data-scope");
      if (scopeVal) {
        App.notebookScope = scopeVal;
        renderErrorLogs();
      }
    });
  }
  DOM.btnCloseErrorLog.addEventListener("click", () => {
    DOM.modalErrorLog.classList.add("hidden");
    syncTimerState();
  });
  if (DOM.modalErrorLog) {
    DOM.modalErrorLog.addEventListener("click", (e) => {
      if (e.target === DOM.modalErrorLog) {
        DOM.modalErrorLog.classList.add("hidden");
        syncTimerState();
      }
    });
  }

  if (DOM.btnOpenVocab) {
    DOM.btnOpenVocab.addEventListener("click", () => {
      if (window.SATTracker) window.SATTracker.track("TOOL_USAGE", { tool: "1000_Vocab_AceSAT" }, { result: "VOCAB" });
      if (window.openAceSATVocabModal) window.openAceSATVocabModal("practice");
    });
  }

  const btnHomeOpenVocab = document.getElementById("btn-home-open-vocab");
  if (btnHomeOpenVocab) {
    btnHomeOpenVocab.addEventListener("click", () => {
      if (window.SATTracker) window.SATTracker.track("TOOL_USAGE", { tool: "1000_Vocab_AceSAT" }, { result: "VOCAB" });
      if (window.openAceSATVocabModal) {
        window.openAceSATVocabModal("practice");
      } else {
        const modal = document.getElementById("modal-acesat-vocab");
        if (modal) modal.classList.remove("hidden");
      }
    });
  }

  // Google NotebookLM Integration Listeners
  if (DOM.btnOpenNotebookLM) {
    DOM.btnOpenNotebookLM.addEventListener("click", () => {
      // Topbar icon click: do NOT auto open window, show Smart User Guide
      openNotebookLMGuide({
        autoOpenWindow: false,
        isFromQuestion: false,
        activeTab: "library"
      });
    });
  }
  if (DOM.btnAskNotebookLM) {
    DOM.btnAskNotebookLM.addEventListener("click", () => {
      triggerNotebookLM(App.currentQuestion);
    });
  }
  if (DOM.btnHintNotebookLM) {
    DOM.btnHintNotebookLM.addEventListener("click", () => {
      triggerNotebookLM(App.currentQuestion);
    });
  }
  if (DOM.btnCloseNotebookLM) {
    DOM.btnCloseNotebookLM.addEventListener("click", () => {
      if (DOM.modalNotebookLM) DOM.modalNotebookLM.classList.add("hidden");
    });
  }
  if (DOM.modalNotebookLM) {
    DOM.modalNotebookLM.addEventListener("click", (e) => {
      if (e.target === DOM.modalNotebookLM) {
        DOM.modalNotebookLM.classList.add("hidden");
      }
    });
  }
  if (DOM.btnNotebookLMLaunch) {
    DOM.btnNotebookLMLaunch.addEventListener("click", () => {
      openNotebookLMPopup();
    });
  }
  if (DOM.btnDockRightCompanion) {
    DOM.btnDockRightCompanion.addEventListener("click", () => {
      openNotebookLMPopup();
    });
  }
  if (DOM.btnNotebookLMRecopy) {
    DOM.btnNotebookLMRecopy.addEventListener("click", async () => {
      const q = App.currentQuestion;
      const prompt = q ? generateNotebookLMPrompt(q) : (DOM.notebookLMPromptPreview ? DOM.notebookLMPromptPreview.value : "");
      if (prompt) {
        await copyTextToClipboard(prompt);
        const isEn = (App.currentLang === "en");
        showLibraryToast(isEn ? "Question context copied to Clipboard!" : "Đã sao chép câu hỏi vào Clipboard!");
      }
    });
  }

  // Material 3 Tabs Navigation for NotebookLM Modal
  document.querySelectorAll(".notebooklm-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      switchNotebookLMTab(tab);
    });
  });

  // Prompt Library Search Input & Clear Button
  const inputLibSearch = document.getElementById("input-lib-search");
  const btnClearLibSearch = document.getElementById("btn-clear-lib-search");
  if (inputLibSearch) {
    inputLibSearch.addEventListener("input", (e) => {
      const val = e.target.value;
      if (btnClearLibSearch) {
        btnClearLibSearch.classList.toggle("hidden", !val);
      }
      renderNotebookLMPromptLibrary(undefined, val);
    });
  }
  if (btnClearLibSearch) {
    btnClearLibSearch.addEventListener("click", () => {
      if (inputLibSearch) inputLibSearch.value = "";
      btnClearLibSearch.classList.add("hidden");
      renderNotebookLMPromptLibrary(undefined, "");
    });
  }

  // Prompt Library Category Filter Pills
  const libFilterPills = document.querySelectorAll("#library-filter-pills .filter-pill");
  libFilterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      libFilterPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      const cat = pill.dataset.cat || "all";
      renderNotebookLMPromptLibrary(cat, undefined);
    });
  });
  if (DOM.btnNotebookLMToggleConfig) {
    DOM.btnNotebookLMToggleConfig.addEventListener("click", () => {
      if (DOM.notebookLMConfigPanel) {
        DOM.notebookLMConfigPanel.classList.toggle("hidden");
      }
    });
  }
  if (DOM.btnSaveNotebookLMUrl) {
    DOM.btnSaveNotebookLMUrl.addEventListener("click", () => {
      if (DOM.inputNotebookLMUrl) {
        saveNotebookLMUrl(DOM.inputNotebookLMUrl.value);
        const isEn = (App.currentLang === "en");
        alert(isEn ? "✅ Saved NotebookLM URL!" : "✅ Đã lưu đường link NotebookLM!");
      }
    });
  }
  if (DOM.btnResetNotebookLMUrl) {
    DOM.btnResetNotebookLMUrl.addEventListener("click", () => {
      saveNotebookLMUrl(window.DEFAULT_NOTEBOOKLM_URL);
      if (DOM.inputNotebookLMUrl) DOM.inputNotebookLMUrl.value = window.DEFAULT_NOTEBOOKLM_URL;
      const isEn = (App.currentLang === "en");
      alert(isEn ? "Reset to default NotebookLM URL!" : "Đã chuyển về đường link mặc định!");
    });
  }

  // Telemetry & Google Sheets Live Sync Listeners
  if (DOM.btnHomeOpenTelemetry) {
    DOM.btnHomeOpenTelemetry.addEventListener("click", () => {
      initTelemetryUI();
      if (DOM.modalTelemetryConfig) DOM.modalTelemetryConfig.classList.remove("hidden");
    });
  }
  if (DOM.btnOpenTelemetry) {
    DOM.btnOpenTelemetry.addEventListener("click", () => {
      initTelemetryUI();
      if (DOM.modalTelemetryConfig) DOM.modalTelemetryConfig.classList.remove("hidden");
    });
  }
  if (DOM.btnCloseTelemetryModal) {
    DOM.btnCloseTelemetryModal.addEventListener("click", () => {
      if (DOM.modalTelemetryConfig) DOM.modalTelemetryConfig.classList.add("hidden");
    });
  }
  if (DOM.modalTelemetryConfig) {
    DOM.modalTelemetryConfig.addEventListener("click", (e) => {
      if (e.target === DOM.modalTelemetryConfig) {
        DOM.modalTelemetryConfig.classList.add("hidden");
      }
    });
  }
  if (DOM.btnSaveTelemetryUrl) {
    DOM.btnSaveTelemetryUrl.addEventListener("click", () => {
      const url = DOM.inputTelemetryWebhookUrl ? DOM.inputTelemetryWebhookUrl.value.trim() : "";
      const isEn = (App.currentLang === "en");
      if (window.SATTracker) {
        window.SATTracker.setWebhookUrl(url);
        initTelemetryUI();
        if (url) {
          alert(isEn ? "✅ Saved Google Apps Script Webhook URL!" : "✅ Đã lưu đường link Webhook Google Apps Script thành công!");
        } else {
          alert(isEn ? "ℹ️ Webhook cleared. Tracking will be local only." : "ℹ️ Đã xóa Webhook. Tín hiệu tracking chỉ lưu cục bộ.");
        }
      }
    });
  }
  if (DOM.btnTestTelemetryPing) {
    DOM.btnTestTelemetryPing.addEventListener("click", async () => {
      const url = DOM.inputTelemetryWebhookUrl ? DOM.inputTelemetryWebhookUrl.value.trim() : "";
      const isEn = (App.currentLang === "en");
      if (!url) {
        alert(isEn ? "Please enter a valid Webhook URL before testing!" : "Vui lòng nhập đường link Webhook trước khi kiểm tra!");
        return;
      }
      if (DOM.telemetryStatusDot) DOM.telemetryStatusDot.className = "status-indicator-dot testing";
      if (DOM.telemetryStatusText) DOM.telemetryStatusText.textContent = isEn ? "Sending test ping..." : "Đang gửi tín hiệu test...";

      if (window.SATTracker) {
        window.SATTracker.setWebhookUrl(url);
        const result = await window.SATTracker.testPing(url);
        initTelemetryUI();
        alert(result.message);
      }
    });
  }

  // Notebook Add Entry Panel
  if (DOM.btnAddNewError) {
    DOM.btnAddNewError.addEventListener("click", () => {
      if (!DOM.notebookAddPanel) return;
      const isHidden = DOM.notebookAddPanel.classList.contains("hidden");
      if (isHidden) {
        DOM.notebookAddPanel.classList.remove("hidden");
        const q = App.currentQuestion;
        if (DOM.addPanelQBadge) {
          DOM.addPanelQBadge.textContent = q ? `Câu ${q.q_label} (${q.topic})` : "Ghi chép tự do";
        }
        if (DOM.inputNewDetail) DOM.inputNewDetail.focus();
      } else {
        DOM.notebookAddPanel.classList.add("hidden");
      }
    });
  }

  if (DOM.btnCancelAddError) {
    DOM.btnCancelAddError.addEventListener("click", () => {
      if (DOM.notebookAddPanel) DOM.notebookAddPanel.classList.add("hidden");
    });
  }

  if (DOM.btnSaveNewError) {
    DOM.btnSaveNewError.addEventListener("click", () => {
      const q = App.currentQuestion;
      const detail = DOM.inputNewDetail ? DOM.inputNewDetail.value.trim() : "";
      if (!detail) {
        alert("Vui lòng nhập phân tích nguyên nhân thử & được hoặc bài học rút ra!");
        if (DOM.inputNewDetail) DOM.inputNewDetail.focus();
        return;
      }
      const newEntry = {
        id: `err_man_${Date.now()}`,
        question_id: q ? q.id : "custom",
        q_label: q ? q.q_label : "Ghi chép",
        module: q ? q.module_title : "SAT",
        skill: q ? q.topic : "Luyện thi",
        date: new Date().toLocaleDateString("vi-VN"),
        wrong_attempts: [],
        correct_answer: q ? q.correct_answer : "",
        root_cause: DOM.selectNewTrap ? DOM.selectNewTrap.value : "Bẫy SAT Trap",
        trap_detail: detail,
        student_notes: DOM.inputNewNotes ? DOM.inputNewNotes.value.trim() : "",
        vocabulary: DOM.inputNewVocab ? DOM.inputNewVocab.value.trim() : "",
        socratic_analysis: q ? (q.tier1_hint || q.level1_tip || "") : "",
        status: DOM.selectNewStatus ? DOM.selectNewStatus.value : "Đang theo dõi"
      };

      if (!App.studentState.error_logs) App.studentState.error_logs = [];
      App.studentState.error_logs.unshift(newEntry);

      // Clear add form
      if (DOM.inputNewDetail) DOM.inputNewDetail.value = "";
      if (DOM.inputNewNotes) DOM.inputNewNotes.value = "";
      if (DOM.inputNewVocab) DOM.inputNewVocab.value = "";
      if (DOM.notebookAddPanel) DOM.notebookAddPanel.classList.add("hidden");

      saveLocalState();
      updateErrorBadge();
      renderErrorLogs();
    });
  }

  // Notebook Search Input
  if (DOM.inputFilterErrSearch) {
    DOM.inputFilterErrSearch.addEventListener("input", (e) => {
      App.notebookSearchQuery = e.target.value.trim();
      if (DOM.btnClearErrSearch) {
        DOM.btnClearErrSearch.classList.toggle("hidden", !App.notebookSearchQuery);
      }
      renderErrorLogs();
    });
  }

  if (DOM.btnClearErrSearch) {
    DOM.btnClearErrSearch.addEventListener("click", () => {
      if (DOM.inputFilterErrSearch) DOM.inputFilterErrSearch.value = "";
      App.notebookSearchQuery = "";
      DOM.btnClearErrSearch.classList.add("hidden");
      renderErrorLogs();
    });
  }

  // Notebook Filter Chips
  if (DOM.notebookFilterChips) {
    DOM.notebookFilterChips.querySelectorAll(".filter-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        DOM.notebookFilterChips.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        App.notebookFilterStatus = chip.dataset.status || "all";
        renderErrorLogs();
      });
    });
  }

  if (DOM.btnOpenStrategies) {
    DOM.btnOpenStrategies.addEventListener("click", () => {
      renderStrategiesModal();
      DOM.modalStrategies.classList.remove("hidden");
    });
  }
  if (DOM.btnCloseStrategies) {
    DOM.btnCloseStrategies.addEventListener("click", () => {
      DOM.modalStrategies.classList.add("hidden");
      syncTimerState();
    });
  }

  // Home Button
  if (DOM.btnHome) {
    DOM.btnHome.addEventListener("click", handleHomeClick);
  }

  // Reset Test Controls
  if (DOM.btnResetTest) {
    DOM.btnResetTest.addEventListener("click", () => DOM.modalResetConfirm.classList.remove("hidden"));
  }
  if (DOM.btnCancelReset) {
    DOM.btnCancelReset.addEventListener("click", () => DOM.modalResetConfirm.classList.add("hidden"));
  }
  if (DOM.btnConfirmDoReset) {
    DOM.btnConfirmDoReset.addEventListener("click", handleResetConfirm);
  }

  // Export Excel
  if (DOM.btnExportExcel) {
    DOM.btnExportExcel.addEventListener("click", exportExcelPersonalized);
  }

  // Session Counter -> Open AAR Report
  if (DOM.headerSessionCounter) {
    DOM.headerSessionCounter.addEventListener("click", openAARModal);
  }

  // AAR Report Controls
  if (DOM.btnOpenAar) DOM.btnOpenAar.addEventListener("click", openAARModal);
  if (DOM.btnHomeOpenAar) DOM.btnHomeOpenAar.addEventListener("click", openAARModal);
  if (DOM.btnCloseAar) DOM.btnCloseAar.addEventListener("click", closeAARModal);
  if (DOM.btnAarCancel) DOM.btnAarCancel.addEventListener("click", closeAARModal);
  if (DOM.modalAarReport) {
    DOM.modalAarReport.addEventListener("click", (e) => {
      if (e.target === DOM.modalAarReport) closeAARModal();
    });
  }
  if (DOM.tabBtnAarForm) DOM.tabBtnAarForm.addEventListener("click", () => switchAARTab("form"));
  if (DOM.tabBtnAarHistory) DOM.tabBtnAarHistory.addEventListener("click", () => switchAARTab("history"));
  if (DOM.aarScopePills) {
    DOM.aarScopePills.querySelectorAll(".aar-scope-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        App.aarScope = btn.getAttribute("data-scope") || "session";
        refreshAARPerformanceUI(true);
      });
    });
  }
  if (DOM.aarDatePills) {
    DOM.aarDatePills.addEventListener("click", (e) => {
      const btn = e.target.closest(".aar-date-btn");
      if (!btn) return;
      const fVal = btn.getAttribute("data-date-filter") || "today";
      App.aarDateFilter = fVal;
      if (DOM.aarSelectDateFilter) DOM.aarSelectDateFilter.value = fVal;
      DOM.aarDatePills.querySelectorAll(".aar-date-btn").forEach(b => {
        b.classList.toggle("active", b === btn);
      });
      if (fVal === "today" && DOM.aarInputDate) {
        DOM.aarInputDate.value = getTodayIsoLocal();
      }
      refreshAARPerformanceUI(true);
    });
  }
  if (DOM.aarSelectDateFilter) {
    DOM.aarSelectDateFilter.addEventListener("change", (e) => {
      const fVal = e.target.value;
      App.aarDateFilter = fVal;
      if (DOM.aarDatePills) {
        DOM.aarDatePills.querySelectorAll(".aar-date-btn").forEach(b => {
          b.classList.toggle("active", b.getAttribute("data-date-filter") === fVal);
        });
      }
      if (fVal === "today" && DOM.aarInputDate) {
        DOM.aarInputDate.value = getTodayIsoLocal();
      } else if (fVal !== "all" && DOM.aarInputDate) {
        DOM.aarInputDate.value = fVal;
      }
      refreshAARPerformanceUI(true);
    });
  }
  if (DOM.aarSelectSatModule) {
    DOM.aarSelectSatModule.addEventListener("change", () => {
      toggleAarCustomModuleInput(true);
      captureModalAarDraftFromInputs({ markModuleUserSet: true });
    });
  }
  if (DOM.aarInputSatModuleCustom) {
    DOM.aarInputSatModuleCustom.addEventListener("input", () => captureModalAarDraftFromInputs({ markModuleUserSet: true }));
  }
  if (DOM.aarInputSessionLabel) {
    DOM.aarInputSessionLabel.addEventListener("input", () => captureModalAarDraftFromInputs({ markSessionLabelUserSet: true }));
  }
  if (DOM.aarInputDate) {
    DOM.aarInputDate.addEventListener("change", (e) => {
      const val = e.target.value ? e.target.value.trim() : "";
      const norm = normalizeToIsoDate(val);
      if (norm) {
        captureModalAarDraftFromInputs({ markDateUserSet: true });
        const todayIso = getTodayIsoLocal();
        App.aarDateFilter = (norm === todayIso) ? "today" : norm;
        if (DOM.aarSelectDateFilter) DOM.aarSelectDateFilter.value = App.aarDateFilter;
        if (DOM.aarDatePills) {
          DOM.aarDatePills.querySelectorAll(".aar-date-btn").forEach(b => {
            b.classList.toggle("active", b.getAttribute("data-date-filter") === App.aarDateFilter);
          });
        }
        refreshAARPerformanceUI(true);
      } else if (!val) {
        captureModalAarDraftFromInputs({ markDateCleared: true });
      }
    });
    DOM.aarInputDate.addEventListener("input", (e) => {
      const val = e.target.value ? e.target.value.trim() : "";
      const norm = normalizeToIsoDate(val);
      if (norm) {
        captureModalAarDraftFromInputs({ markDateUserSet: true });
      }
    });
    DOM.aarInputDate.addEventListener("blur", (e) => {
      const val = e.target.value ? e.target.value.trim() : "";
      const norm = normalizeToIsoDate(val);
      if (norm) {
        captureModalAarDraftFromInputs({ markDateUserSet: true });
      }
    });
  }
  if (DOM.aarSelectIste) {
    DOM.aarSelectIste.addEventListener("change", () => {
      updateAARIsteHint();
      captureModalAarDraftFromInputs({ markIsteUserSet: true });
    });
  }
  if (DOM.aarInputGoal) {
    DOM.aarInputGoal.addEventListener("input", () => captureModalAarDraftFromInputs());
  }
  if (DOM.aarInputChallenge) {
    DOM.aarInputChallenge.addEventListener("input", () => captureModalAarDraftFromInputs());
  }
  if (DOM.aarInputStudentName) {
    DOM.aarInputStudentName.addEventListener("input", () => {
      const val = DOM.aarInputStudentName.value.trim();
      App.studentState.student_name = val;
      if (DOM.homeInputName) DOM.homeInputName.value = val;
      if (DOM.homeStudentNameChip) DOM.homeStudentNameChip.textContent = val || "Chưa đăng ký";
      if (DOM.headerStudentName) DOM.headerStudentName.textContent = val || "Học sinh";
      saveLocalState();
    });
  }
  if (DOM.aarInputStudentEmail) {
    DOM.aarInputStudentEmail.addEventListener("input", () => {
      const val = DOM.aarInputStudentEmail.value.trim();
      App.studentState.student_email = val;
      if (DOM.homeInputEmail) DOM.homeInputEmail.value = val;
      if (DOM.aarPreviewCcEmail) {
        DOM.aarPreviewCcEmail.textContent = val || "Chưa nhập email học sinh";
      }
      saveLocalState();
    });
  }
  if (DOM.btnAarPullErrors) {
    DOM.btnAarPullErrors.addEventListener("click", pullErrorsIntoAARGap);
  }
  if (DOM.btnAarSubmitSend) {
    DOM.btnAarSubmitSend.addEventListener("click", submitAARReport);
  }
  if (DOM.btnAarDownloadCombined) {
    DOM.btnAarDownloadCombined.addEventListener("click", downloadConsolidatedCombinedExcel);
  } else if (DOM.btnAarDownloadOnly) {
    DOM.btnAarDownloadOnly.addEventListener("click", downloadConsolidatedCombinedExcel);
  }
  if (DOM.btnAarExportAllHistory) {
    DOM.btnAarExportAllHistory.addEventListener("click", downloadConsolidatedCombinedExcel);
  }

  // Success Modal Controls
  DOM.btnCloseSuccess.addEventListener("click", () => DOM.modalSubmitSuccess.classList.add("hidden"));
  if (DOM.btnRelaunchMail) {
    DOM.btnRelaunchMail.addEventListener("click", () => {
      if (App.lastMailtoUrl) launchMailClient(App.lastMailtoUrl);
    });
  }
  if (DOM.btnOpenGmailWeb) {
    DOM.btnOpenGmailWeb.addEventListener("click", () => {
      const to = AAR_TEACHER_RECIPIENTS;
      const cc = App.lastStudentEmail || (DOM.aarInputStudentEmail ? DOM.aarInputStudentEmail.value.trim() : "");
      const subject = App.lastAarSubject || "[SAT AAR Report]";
      const body = App.lastReportText || "";
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&cc=${encodeURIComponent(cc)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
    });
  }
  if (DOM.btnOpenOutlookWeb) {
    DOM.btnOpenOutlookWeb.addEventListener("click", () => {
      const to = AAR_TEACHER_RECIPIENTS;
      const cc = App.lastStudentEmail || (DOM.aarInputStudentEmail ? DOM.aarInputStudentEmail.value.trim() : "");
      const subject = App.lastAarSubject || "[SAT AAR Report]";
      const body = App.lastReportText || "";
      const outlookUrl = `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(to)}&cc=${encodeURIComponent(cc)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(outlookUrl, "_blank", "noopener,noreferrer");
    });
  }
  if (DOM.btnCopyMailBody) {
    DOM.btnCopyMailBody.addEventListener("click", async () => {
      const textToCopy = App.lastReportText || "";
      if (!textToCopy) return;
      try {
        await navigator.clipboard.writeText(textToCopy);
        const orig = DOM.btnCopyMailBody.textContent;
        DOM.btnCopyMailBody.textContent = "✅ Đã Copy Nội Dung!";
        setTimeout(() => { DOM.btnCopyMailBody.textContent = orig; }, 2000);
      } catch (err) {
        const ta = document.createElement("textarea");
        ta.value = textToCopy;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
    });
  }

  // Mandatory Error Reflection Modal Controls
  if (DOM.btnSaveReflAndReview) {
    DOM.btnSaveReflAndReview.addEventListener("click", () => saveMandatoryReflection(false));
  }
  if (DOM.btnSaveMandatoryReflection) {
    DOM.btnSaveMandatoryReflection.addEventListener("click", () => saveMandatoryReflection(true));
  }

  // PDF External Drive Opener
  if (DOM.btnPdfExternal) {
    DOM.btnPdfExternal.addEventListener("click", () => {
      const q = App.currentQuestion;
      const url = (q && q.pdf_view_url) || (App.activeTest && App.activeTest.pdfViewUrl) || (App.db && App.db.pdf_drive_view) || "https://drive.google.com";
      window.open(url, '_blank');
    });
  }

  // Multi-Exam Selectors Listeners
  if (DOM.selectActiveExam) {
    DOM.selectActiveExam.addEventListener("change", (e) => {
      switchTest(e.target.value);
    });
  }
  if (DOM.selectPracticeExam) {
    DOM.selectPracticeExam.addEventListener("change", (e) => {
      switchTest(e.target.value);
    });
  }

  // Excerpt Accordion (optional)
  if (DOM.excerptHeader) {
    DOM.excerptHeader.addEventListener("click", () => {
      if (DOM.excerptBody) DOM.excerptBody.classList.toggle("collapsed");
      if (DOM.excerptToggleIcon && DOM.excerptBody) {
        DOM.excerptToggleIcon.textContent = DOM.excerptBody.classList.contains("collapsed") ? "▼" : "▲";
      }
    });
  }

  // Hints Accordion
  DOM.hintHead1.addEventListener("click", () => DOM.hintContent1.classList.toggle("collapsed"));
  DOM.hintHead2.addEventListener("click", () => DOM.hintContent2.classList.toggle("collapsed"));
  DOM.hintHead3.addEventListener("click", () => DOM.hintContent3.classList.toggle("collapsed"));
  if (DOM.hintHead4) DOM.hintHead4.addEventListener("click", () => DOM.hintContent4.classList.toggle("collapsed"));

  // --- Google Material UX Home Page Listeners ---
  if (DOM.btnHeroEnterTest) {
    DOM.btnHeroEnterTest.addEventListener("click", () => startPracticeFromHome());
  }
  if (DOM.btnHomeStartPractice) {
    DOM.btnHomeStartPractice.addEventListener("click", () => startPracticeFromHome());
  }
  if (DOM.homeUserChip) {
    DOM.homeUserChip.addEventListener("click", () => {
      if (DOM.homeInputName) DOM.homeInputName.focus();
    });
  }

  // Campus chips selection (Grand Park / Star City)
  if (DOM.campusChipsContainer) {
    DOM.campusChipsContainer.addEventListener("click", (e) => {
      const chip = e.target.closest(".campus-chip");
      if (!chip) return;
      const chosenCampus = normalizeCampusChoice(chip.getAttribute("data-campus") || "");
      if (!chosenCampus) return;

      App.studentState.campus = chosenCampus;
      App.studentState.student_pseudonym = getCurrentStudentPseudonym(chosenCampus);
      if (App.aarDraft) {
        App.aarDraft.campus = chosenCampus;
        App.aarDraft.student_pseudonym = App.studentState.student_pseudonym;
        saveGlobalAARDraft();
      }

      if (window.SATTracker && typeof window.SATTracker.getConsentState === "function") {
        const consent = window.SATTracker.getConsentState();
        if (consent && consent.decided) {
          consent.campus = chosenCampus;
          consent.student_pseudonym = App.studentState.student_pseudonym;
          window.SATTracker.saveConsentState(consent);
        }
      }

      saveLocalState();
      syncHomeProfile();
    });
  }

  // Rotate de-identified student_pseudonym
  if (DOM.btnRotatePseudonym) {
    DOM.btnRotatePseudonym.addEventListener("click", () => {
      const isEn = (App.currentLang === "en");
      if (window.SATTracker && typeof window.SATTracker.rotatePseudonym === "function") {
        const nextPseudo = window.SATTracker.rotatePseudonym(App.studentState.campus);
        App.studentState.student_pseudonym = nextPseudo;
        saveLocalState();
        syncHomeProfile();
        const msg = isEn ? `🔄 Rotated Telemetry ID: ${nextPseudo}` : `🔄 Đã tạo mã giả danh mới: ${nextPseudo}`;
        if (typeof showHomeInlineFeedback === "function") showHomeInlineFeedback(msg, "info", 3200);
        if (typeof showLibraryToast === "function") showLibraryToast(msg);
      }
    });
  }

  // Personal Data Consent Gate Modal (Luật BVDLCN 91/2025/QH15)
  if (DOM.btnHomeConsentStatus) {
    DOM.btnHomeConsentStatus.addEventListener("click", () => openConsentModal());
  }
  if (DOM.btnOpenConsentGate) {
    DOM.btnOpenConsentGate.addEventListener("click", () => openConsentModal());
  }
  if (DOM.btnCloseConsentModal) {
    DOM.btnCloseConsentModal.addEventListener("click", () => closeConsentModal());
  }
  if (DOM.modalConsentGate) {
    DOM.modalConsentGate.addEventListener("click", (e) => {
      if (e.target === DOM.modalConsentGate && !App.pendingPracticeLaunch) {
        closeConsentModal();
      }
    });
  }
  if (DOM.consentAge16Plus) {
    DOM.consentAge16Plus.addEventListener("change", updateConsentAgeVisibility);
  }
  if (DOM.consentAgeUnder16) {
    DOM.consentAgeUnder16.addEventListener("change", updateConsentAgeVisibility);
  }
  if (DOM.btnConsentLocalOnly) {
    DOM.btnConsentLocalOnly.addEventListener("click", () => handleConsentDecision(false));
  }
  if (DOM.btnConsentAcceptTelemetry) {
    DOM.btnConsentAcceptTelemetry.addEventListener("click", () => handleConsentDecision(true));
  }
  if (DOM.btnConsentWithdraw) {
    DOM.btnConsentWithdraw.addEventListener("click", handleWithdrawConsent);
  }
  if (DOM.btnConsentEraseLocal) {
    DOM.btnConsentEraseLocal.addEventListener("click", handleEraseLocalStudentData);
  }
  if (DOM.aarSelectCampus) {
    DOM.aarSelectCampus.addEventListener("change", () => {
      const chosenCampus = normalizeCampusChoice(DOM.aarSelectCampus.value || "");
      App.studentState.campus = chosenCampus;
      App.studentState.student_pseudonym = getCurrentStudentPseudonym(chosenCampus);
      if (App.aarDraft) {
        App.aarDraft.campus = chosenCampus;
        saveGlobalAARDraft();
      }
      saveLocalState();
      syncHomeProfile();
    });
  }

  // Target score chips selection
  if (DOM.targetChipsContainer) {
    DOM.targetChipsContainer.addEventListener("click", (e) => {
      const chip = e.target.closest(".target-chip");
      if (!chip) return;
      DOM.targetChipsContainer.querySelectorAll(".target-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      App.studentState.student_target = chip.getAttribute("data-val");
      saveLocalState();
      syncAarTargetPills();
      if (typeof updateHomeSetupReadiness === "function") updateHomeSetupReadiness();
    });
  }

  // Home Form inputs real-time sync
  if (DOM.homeInputName) {
    DOM.homeInputName.addEventListener("input", (e) => {
      const val = e.target.value.trim();
      App.studentState.student_name = val;
      if (DOM.homeStudentNameChip) {
        DOM.homeStudentNameChip.textContent = val || "Chưa đăng ký";
      }
      if (DOM.headerStudentName) {
        DOM.headerStudentName.textContent = val || "Học sinh";
      }
      if (DOM.aarInputStudentName) {
        DOM.aarInputStudentName.value = val;
      }
      saveLocalState();
      if (typeof updateHomeSetupReadiness === "function") updateHomeSetupReadiness();
    });
  }
  if (DOM.homeInputEmail) {
    DOM.homeInputEmail.addEventListener("input", (e) => {
      const val = e.target.value.trim();
      App.studentState.student_email = val;
      if (DOM.aarInputStudentEmail) DOM.aarInputStudentEmail.value = val;
      if (DOM.aarPreviewCcEmail) DOM.aarPreviewCcEmail.textContent = val || "Chưa nhập email học sinh";
      saveLocalState();
      if (typeof updateHomeSetupReadiness === "function") updateHomeSetupReadiness();
    });
  }

  // Integrated Home Anticipation (Stage 1 AAR) real-time two-way sync
  if (DOM.homeAarSession) {
    DOM.homeAarSession.addEventListener("change", (e) => {
      const val = e.target.value ? e.target.value.trim() : "";
      const norm = normalizeToIsoDate(val);
      if (norm) {
        captureHomeAarDraftFromInputs({ markDateUserSet: true });
      } else if (!val) {
        captureHomeAarDraftFromInputs({ markDateCleared: true });
      }
    });
    DOM.homeAarSession.addEventListener("input", (e) => {
      const val = e.target.value ? e.target.value.trim() : "";
      const norm = normalizeToIsoDate(val);
      if (norm) {
        captureHomeAarDraftFromInputs({ markDateUserSet: true });
      }
    });
    DOM.homeAarSession.addEventListener("blur", (e) => {
      const val = e.target.value ? e.target.value.trim() : "";
      const norm = normalizeToIsoDate(val);
      if (norm) {
        captureHomeAarDraftFromInputs({ markDateUserSet: true });
      }
    });
  }
  if (DOM.homeAarSatModule) {
    DOM.homeAarSatModule.addEventListener("change", () => {
      toggleCustomModuleField(DOM.homeAarSatModule, DOM.homeAarSatModuleCustom, true);
      captureHomeAarDraftFromInputs({ markModuleUserSet: true });
    });
  }
  if (DOM.homeAarSatModuleCustom) {
    DOM.homeAarSatModuleCustom.addEventListener("input", () => captureHomeAarDraftFromInputs({ markModuleUserSet: true }));
  }
  if (DOM.homeAarIste) {
    DOM.homeAarIste.addEventListener("change", () => {
      updateIsteHintFor(DOM.homeAarIste, DOM.homeAarIsteHint);
      captureHomeAarDraftFromInputs({ markIsteUserSet: true });
    });
  }
  if (DOM.homeAarGoal) {
    DOM.homeAarGoal.addEventListener("input", () => captureHomeAarDraftFromInputs());
  }
  if (DOM.homeAarChallenge) {
    DOM.homeAarChallenge.addEventListener("input", () => captureHomeAarDraftFromInputs());
  }

  // View Guide button
  if (DOM.btnHomeViewGuide) {
    DOM.btnHomeViewGuide.addEventListener("click", () => {
      const name = App.studentState.student_name || (DOM.homeInputName ? DOM.homeInputName.value.trim() : "") || "Học sinh";
      const email = App.studentState.student_email || (DOM.homeInputEmail ? DOM.homeInputEmail.value.trim() : "") || "Chưa có email";
      if (DOM.obPreviewName) DOM.obPreviewName.textContent = name;
      if (DOM.obPreviewEmail) DOM.obPreviewEmail.textContent = email;
      if (DOM.modalOnboarding) {
        DOM.modalOnboarding.classList.remove("hidden");
        DOM.modalOnboarding.style.display = "flex";
      }
    });
  }

  // 4 Module Cards & Jump Buttons
  document.querySelectorAll(".module-card").forEach(card => {
    card.addEventListener("click", (e) => {
      const modCode = card.getAttribute("data-module");
      if (modCode) {
        startPracticeFromHome(modCode);
      }
    });
  });

  // Keyboard Shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && DOM.modalConsentGate && !DOM.modalConsentGate.classList.contains("hidden")) {
      closeConsentModal();
      e.preventDefault();
      return;
    }
    if (e.key === "Escape" && DOM.modalNotebookLM && !DOM.modalNotebookLM.classList.contains("hidden")) {
      DOM.modalNotebookLM.classList.add("hidden");
      e.preventDefault();
      return;
    }
    if (e.key === "Escape" && DOM.modalDictionary && !DOM.modalDictionary.classList.contains("hidden")) {
      closeDictionary();
      e.preventDefault();
      return;
    }
    if (e.key === "Escape" && DOM.modalReference && !DOM.modalReference.classList.contains("hidden")) {
      closeReferenceModal();
      e.preventDefault();
      return;
    }
    if (DOM.modalMermaid && !DOM.modalMermaid.classList.contains("hidden")) {
      if (e.key === "Escape") {
        if (DOM.mermaidModalCard && DOM.mermaidModalCard.classList.contains("is-fullscreen")) {
          toggleMermaidFullscreen();
          e.preventDefault();
          return;
        }
        closeMermaidModal();
        e.preventDefault();
        return;
      }
      if (e.key === "F11" || (e.key.toLowerCase() === "f" && !e.ctrlKey && !e.metaKey && e.target.tagName !== "INPUT" && e.target.tagName !== "TEXTAREA")) {
        toggleMermaidFullscreen();
        e.preventDefault();
        return;
      }
      if (e.key === "+" || e.key === "=") {
        if (DOM.btnMmZoomIn) DOM.btnMmZoomIn.click();
        e.preventDefault();
        return;
      }
      if (e.key === "-" || e.key === "_") {
        if (DOM.btnMmZoomOut) DOM.btnMmZoomOut.click();
        e.preventDefault();
        return;
      }
      if (e.key === "0" || e.key.toLowerCase() === "r") {
        if (DOM.btnMmZoomReset) DOM.btnMmZoomReset.click();
        e.preventDefault();
        return;
      }
      return;
    }
    if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;

    const key = e.key.toUpperCase();
    if (key === "Z" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (document.body.classList.contains("in-practice")) {
        toggleZenMode();
        e.preventDefault();
        return;
      }
    }
    if (["A", "B", "C", "D"].includes(key) || ["1", "2", "3", "4"].includes(key)) {
      const optKey = ["1", "2", "3", "4"].includes(key) ? ["A", "B", "C", "D"][parseInt(key) - 1] : key;
      const row = document.querySelector(`.option-row[data-key="${optKey}"]`);
      if (row && !row.classList.contains("eliminated")) {
        row.click();
      }
    } else if (e.key === "Enter") {
      if (!DOM.btnCheckAnswer.disabled) {
        checkAnswer();
      }
    } else if (e.key === "[" || e.key === "ArrowLeft") {
      DOM.btnNavBack.click();
    } else if (e.key === "]" || e.key === "ArrowRight") {
      DOM.btnNavNext.click();
    }
  });

  // Smart Feedback Controls
  if (DOM.btnFloatingFeedback) {
    DOM.btnFloatingFeedback.addEventListener("click", () => openFeedbackModal());
  }
  if (DOM.btnQFeedback) {
    DOM.btnQFeedback.addEventListener("click", () => openFeedbackModal());
  }
  if (DOM.btnCloseFeedback) {
    DOM.btnCloseFeedback.addEventListener("click", closeFeedbackModal);
  }
  if (DOM.modalFeedback) {
    DOM.modalFeedback.addEventListener("click", (e) => {
      if (e.target === DOM.modalFeedback) closeFeedbackModal();
    });
  }
  if (DOM.tabBtnFbNew) {
    DOM.tabBtnFbNew.addEventListener("click", () => switchFeedbackTab("new"));
  }
  if (DOM.tabBtnFbHistory) {
    DOM.tabBtnFbHistory.addEventListener("click", () => switchFeedbackTab("history"));
  }
  if (DOM.btnToggleCustomContext) {
    DOM.btnToggleCustomContext.addEventListener("click", () => {
      if (DOM.groupCustomContext) {
        DOM.groupCustomContext.classList.toggle("hidden");
      }
    });
  }
  if (DOM.btnSendAnotherFb) {
    DOM.btnSendAnotherFb.addEventListener("click", () => {
      if (DOM.fbSuccessBanner) DOM.fbSuccessBanner.classList.add("hidden");
      if (DOM.formSubmitFeedback) {
        DOM.formSubmitFeedback.classList.remove("hidden");
        DOM.formSubmitFeedback.reset();
        if (DOM.inputFbName) DOM.inputFbName.value = App.studentState.student_name || "";
        if (DOM.inputFbEmail) DOM.inputFbEmail.value = App.studentState.student_email || "";
      }
    });
  }
  if (DOM.formSubmitFeedback) {
    DOM.formSubmitFeedback.addEventListener("submit", handleFeedbackSubmit);
  }

  // Mermaid Mindmap Pop-up Modal triggers
  if (DOM.btnQMermaid) {
    DOM.btnQMermaid.addEventListener("click", openMermaidModal);
  }
  if (DOM.btnOpenMermaidModal) {
    DOM.btnOpenMermaidModal.addEventListener("click", openMermaidModal);
  }
  if (DOM.btnCloseMermaid) {
    DOM.btnCloseMermaid.addEventListener("click", closeMermaidModal);
  }
  if (DOM.btnMmFullscreen) {
    DOM.btnMmFullscreen.addEventListener("click", toggleMermaidFullscreen);
  }
  if (DOM.mermaidModalHeader) {
    DOM.mermaidModalHeader.addEventListener("dblclick", (e) => {
      if (e.target.closest("button, .mermaid-zoom-toolbar")) return;
      toggleMermaidFullscreen();
    });
  }
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && DOM.mermaidModalCard && DOM.mermaidModalCard.classList.contains("is-fullscreen")) {
      DOM.mermaidModalCard.classList.remove("is-fullscreen");
      if (DOM.modalMermaid) DOM.modalMermaid.classList.remove("is-fullscreen");
      if (DOM.btnMmFullscreen) DOM.btnMmFullscreen.classList.remove("is-active");
      if (DOM.mmFsIcon) DOM.mmFsIcon.textContent = "⛶";
      if (DOM.mmFsText) DOM.mmFsText.textContent = "Toàn màn hình";
      if (DOM.btnMmFullscreen) DOM.btnMmFullscreen.title = "Phóng to toàn màn hình (F11)";
      setTimeout(() => MermaidPanZoom.fitToView(true), 120);
    }
  });
  if (DOM.modalMermaid) {
    DOM.modalMermaid.addEventListener("click", (e) => {
      if (e.target === DOM.modalMermaid) closeMermaidModal();
    });
  }

  MermaidPanZoom.init();
}

// ================= GOOGLE MATERIAL 3 MATH REFERENCE SHEET CONTROLLER =================
function renderReferenceSheetMath() {
  if (!DOM.modalReference || !window.katex) return;
  DOM.modalReference.querySelectorAll(".ref-tex[data-tex]").forEach(el => {
    if (el.dataset.katexDone === "true") return;
    const tex = el.getAttribute("data-tex") || "";
    if (!tex) return;
    try {
      window.katex.render(tex, el, {
        displayMode: el.dataset.display === "true",
        throwOnError: false
      });
      el.dataset.katexDone = "true";
    } catch (e) {}
  });
}

function filterReferenceSheet(category = "all") {
  if (DOM.refFilterChips) {
    DOM.refFilterChips.querySelectorAll(".ref-filter-chip").forEach(btn => {
      btn.classList.toggle("active", (btn.getAttribute("data-ref-cat") || "all") === category);
    });
  }
  if (DOM.refSectionsWrap) {
    DOM.refSectionsWrap.querySelectorAll("[data-ref-section]").forEach(sec => {
      const secCat = sec.getAttribute("data-ref-section");
      sec.classList.toggle("hidden", category !== "all" && secCat !== category);
    });
  }
}

function openReferenceModal() {
  renderReferenceSheetMath();
  filterReferenceSheet("all");
  if (DOM.modalReference) DOM.modalReference.classList.remove("hidden");
}

function closeReferenceModal() {
  if (DOM.modalReference) DOM.modalReference.classList.add("hidden");
  syncTimerState();
}

// ================= AAR CYCLE REPORT SYSTEM =================
const ISTE_STANDARDS_LOOKUP = {
  "Empowered Learner": {
    concept: "Đặt mục tiêu cá nhân, sử dụng công nghệ để đạt mục tiêu và tự đánh giá quá trình học.",
    concept_en: "Set personal learning goals, leverage technology to achieve them, and reflect on progress.",
    satApp: "Tự theo dõi tiến độ điểm số SAT, chủ động luyện đề Bluebook/Khan Academy và phân bổ thời gian theo điểm yếu.",
    satApp_en: "Track SAT score trajectory, self-direct practice on Bluebook, and target high-yield weak areas."
  },
  "Digital Citizen": {
    concept: "Sử dụng công nghệ an toàn, hợp pháp, có trách nhiệm và giữ kỷ luật tập trung số.",
    concept_en: "Practice safe, ethical, and responsible technology usage while maintaining digital focus.",
    satApp: "Quản lý thời gian dùng thiết bị, tránh xao nhãng khi làm test online và tôn trọng bản quyền tài liệu SAT.",
    satApp_en: "Manage device screen time, eliminate distractions during timed tests, and respect academic honesty."
  },
  "Knowledge Constructor": {
    concept: "Thu thập, phân tích và tổng hợp thông tin từ nhiều nguồn để tạo ra tri thức có ý nghĩa.",
    concept_en: "Critically curate and synthesize information from multiple sources into meaningful understanding.",
    satApp: "Tổng hợp quy tắc Writing, phân tích cấu trúc bài Reading và xây dựng kho từ vựng SAT (Vocabulary Bank) theo ngữ cảnh.",
    satApp_en: "Synthesize Writing grammar rules, deconstruct Reading passage structures, and build context-rich vocab banks."
  },
  "Innovative Designer": {
    concept: "Sử dụng quy trình thiết kế để giải quyết vấn đề và tinh chỉnh giải pháp cá nhân.",
    concept_en: "Apply deliberate design processes to solve problems and iteratively refine solutions.",
    satApp: "Thử nghiệm chiến thuật làm bài và tự thiết kế hệ thống phân loại lỗi sai (Sổ thử & được / Error Log) hiệu quả.",
    satApp_en: "Experiment with pacing strategies and engineer a personalized Socratic Error Log taxonomy."
  },
  "Computational Thinker": {
    concept: "Phân tích bài toán, nhận diện mẫu hình và sử dụng thuật toán/công cụ để giải quyết vấn đề.",
    concept_en: "Formulate problem strategies, recognize patterns, and harness algorithmic digital tools.",
    satApp: "Sử dụng thành thạo Desmos giải nhanh SAT Math, nhận diện bẫy lặp lại và bóc tách bài toán nhiều bước.",
    satApp_en: "Master Desmos graph solver shortcuts, recognize recurring trap patterns, and decompose multi-step problems."
  },
  "Creative Communicator": {
    concept: "Bày tỏ tư tưởng, lập luận rõ ràng qua nhiều phương tiện kỹ thuật số.",
    concept_en: "Communicate complex thoughts and arguments clearly using varied digital media platforms.",
    satApp: "Diễn giải lại cách giải câu SAT Math khó hoặc lập luận chứng cứ (Evidence-Based) khi phân tích bài Reading.",
    satApp_en: "Articulate mathematical reasoning and synthesize evidence-based justifications in Reading & Writing."
  },
  "Global Collaborator": {
    concept: "Kết nối với cộng đồng người học rộng lớn để trao đổi chiến thuật và học hỏi lẫn nhau.",
    concept_en: "Collaborate with peers to broaden perspectives and accelerate collective mastery.",
    satApp: "Thảo luận câu hỏi khó trong nhóm học SAT và chia sẻ kinh nghiệm luyện đề với thầy cô & bạn học.",
    satApp_en: "Engage in peer reviews, share high-yield test insights, and debrief AAR cycles with teachers & study groups."
  }
};

function normalizeToIsoDate(val) {
  if (!val) return "";
  const s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const dmy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (dmy) {
    const day = dmy[1].padStart(2, "0");
    const month = dmy[2].padStart(2, "0");
    const year = dmy[3];
    return `${year}-${month}-${day}`;
  }
  return "";
}

function isValidIsoDate(val) {
  const norm = normalizeToIsoDate(val);
  return /^\d{4}-\d{2}-\d{2}$/.test(norm);
}

function createEmptyAarDraft() {
  return {
    campus: "",
    student_pseudonym: "",
    session_date: "",
    session_date_cleared: false,
    session_label: "",
    session_label_user_set: false,
    sat_module: "",
    sat_module_custom: "",
    sat_module_user_set: false,
    iste_standard: "",
    iste_user_set: false,
    goal: "",
    challenge: "",
    updated_at: null
  };
}

function formatTargetScoreLabel(targetVal) {
  const val = String(targetVal || "1400+").trim();
  if (val === "1300+") return "🎯 1300+";
  if (val === "1500+") return "🎯 1500+ Ivy League";
  if (val === "1400+") return "🎯 1400+ Top 50";
  return `🎯 ${val}`;
}

function getDefaultIsteForModule(modChoice) {
  if (!DOM.aarSelectIste) return "";
  const opts = Array.from(DOM.aarSelectIste.options);
  const low = String(modChoice || "").trim().toLowerCase();
  if (/^(math|toán)\b|\b(math|desmos|algebra|geometry|trig)\b/.test(low)) {
    const m = opts.find(o => o.value.includes("Computational Thinker"));
    if (m) return m.value;
  } else if (/^(reading|writing)\b|\b(reading|writing|grammar|vocab|rhetoric)\b/.test(low)) {
    const rw = opts.find(o => o.value.includes("Knowledge Constructor"));
    if (rw) return rw.value;
  }
  return opts[0] ? opts[0].value : "";
}

function populateMirroredSelect(sourceSel, targetSel) {
  if (!sourceSel || !targetSel) return;
  targetSel.innerHTML = "";
  Array.from(sourceSel.options).forEach(opt => {
    const clone = document.createElement("option");
    clone.value = opt.value;
    clone.textContent = opt.textContent;
    if (opt.disabled) clone.disabled = true;
    if (opt.selected) clone.selected = true;
    targetSel.appendChild(clone);
  });
}

function initHomeAarSelects() {
  populateMirroredSelect(DOM.aarSelectSatModule, DOM.homeAarSatModule);
  populateMirroredSelect(DOM.aarSelectIste, DOM.homeAarIste);
  syncAarAnticipationUI();
}

function toggleCustomModuleField(selectEl, customEl, shouldFocus = false) {
  if (!selectEl || !customEl) return;
  const isCustom = selectEl.value === "Khác (Tự nhập...)";
  customEl.classList.toggle("hidden", !isCustom);
  if (isCustom && shouldFocus) {
    customEl.focus();
  }
}

function loadGlobalAARState() {
  try {
    const raw = localStorage.getItem(GLOBAL_AAR_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      App.aarLogs = Array.isArray(parsed.logs) ? parsed.logs : [];
      App.lastAarReportAt = parsed.last_report_at || null;
    } else {
      App.aarLogs = [];
      App.lastAarReportAt = null;
    }
  } catch (e) {
    App.aarLogs = [];
    App.lastAarReportAt = null;
  }

  // Restore active Anticipation draft from localStorage if present
  try {
    const rawDraft = localStorage.getItem(GLOBAL_AAR_DRAFT_KEY);
    if (rawDraft) {
      const parsedDraft = JSON.parse(rawDraft);
      if (parsedDraft && typeof parsedDraft === "object") {
        App.aarDraft = Object.assign(createEmptyAarDraft(), parsedDraft);
      }
    }
  } catch (e) {
    console.warn("Could not load global AAR draft:", e);
  }

  if (!App.aarDraft) {
    App.aarDraft = createEmptyAarDraft();
  }

  updateAARHistoryBadge();
}

function saveGlobalAARState() {
  try {
    const data = {
      logs: App.aarLogs || [],
      last_report_at: App.lastAarReportAt || null
    };
    localStorage.setItem(GLOBAL_AAR_STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("Could not save global AAR state:", e);
  }
  updateAARHistoryBadge();
}

function saveGlobalAARDraft() {
  try {
    App.aarDraft = Object.assign(createEmptyAarDraft(), App.aarDraft || {}, {
      updated_at: new Date().toISOString()
    });
    localStorage.setItem(GLOBAL_AAR_DRAFT_KEY, JSON.stringify(App.aarDraft));
  } catch (e) {
    console.warn("Could not save global AAR draft:", e);
  }
  updateHomeAarSyncBadge();
}

function syncAarTargetPills() {
  const label = formatTargetScoreLabel((App.studentState && App.studentState.student_target) || "1400+");
  const isEn = (App.currentLang === "en");
  if (DOM.homeGoalTargetPill) DOM.homeGoalTargetPill.textContent = label;
  if (DOM.aarTargetScorePill) DOM.aarTargetScorePill.textContent = `${isEn ? 'Target SAT' : 'Mục tiêu SAT'}: ${label}`;
}

function updateHomeAarSyncBadge() {
  if (!DOM.homeAarSyncBadge) return;
  const d = App.aarDraft || {};
  const isReady = Boolean(String(d.goal || "").trim() && String(d.challenge || "").trim());
  const isEn = (App.currentLang === "en");
  DOM.homeAarSyncBadge.classList.toggle("ready", isReady);
  if (isReady) {
    DOM.homeAarSyncBadge.textContent = isEn ? "✓ AAR Ready" : "✓ Đã lưu AAR";
  } else {
    DOM.homeAarSyncBadge.textContent = isEn ? "💾 Auto-saved" : "💾 Tự lưu AAR";
  }
}

function getEffectiveModuleForIste(satModule, customModule) {
  if (satModule === "Khác (Tự nhập...)") {
    const customTrim = String(customModule || "").trim();
    return customTrim || detectDefaultAarModule();
  }
  return satModule;
}

function resolveAnticipationState() {
  const d = Object.assign(createEmptyAarDraft(), App.aarDraft || {});
  let sessionDate = normalizeToIsoDate(d.session_date);
  if (!sessionDate && DOM.homeAarSession) {
    sessionDate = normalizeToIsoDate(DOM.homeAarSession.value);
  }
  if (!sessionDate && DOM.aarInputDate) {
    sessionDate = normalizeToIsoDate(DOM.aarInputDate.value);
  }
  const dateDisplay = sessionDate ? formatDateViFromIso(sessionDate) : "";
  const sessionLabel = (d.session_label && d.session_label.trim())
    ? d.session_label.trim()
    : (sessionDate ? `Buổi ${dateDisplay}` : "");
  const satModule = d.sat_module || "";
  const effectiveModForIste = getEffectiveModuleForIste(satModule, d.sat_module_custom);
  const isteStandard = d.iste_standard || "";
  return {
    session_date: sessionDate,
    session_label: sessionLabel,
    sat_module: satModule,
    sat_module_custom: d.sat_module_custom || "",
    iste_standard: isteStandard,
    goal: d.goal || "",
    challenge: d.challenge || ""
  };
}

function applyAnticipationFieldsToElements(resolved, targets) {
  targets.forEach(({ dateEl, sessionEl, modEl, modCustomEl, isteEl, hintEl, goalEl, challengeEl }) => {
    if (dateEl && document.activeElement !== dateEl) {
      const targetIso = normalizeToIsoDate(resolved.session_date);
      if (targetIso) {
        if (dateEl.value !== targetIso) dateEl.value = targetIso;
      } else {
        const existingIso = normalizeToIsoDate(dateEl.value);
        if (existingIso) {
          if (App.aarDraft) {
            App.aarDraft.session_date = existingIso;
            App.aarDraft.session_date_cleared = false;
            saveGlobalAARDraft();
          }
        } else {
          dateEl.value = "";
        }
      }
    }
    if (sessionEl && document.activeElement !== sessionEl) {
      sessionEl.value = resolved.session_label || "";
    }
    if (modEl && modEl.options.length > 0 && document.activeElement !== modEl) {
      modEl.value = resolved.sat_module || "";
    }
    if (modCustomEl) {
      if (document.activeElement !== modCustomEl) modCustomEl.value = resolved.sat_module_custom || "";
      toggleCustomModuleField(modEl, modCustomEl, false);
    }
    if (isteEl && isteEl.options.length > 0 && document.activeElement !== isteEl) {
      isteEl.value = resolved.iste_standard || "";
    }
    updateIsteHintFor(isteEl, hintEl);
    if (goalEl && document.activeElement !== goalEl) goalEl.value = resolved.goal || "";
    if (challengeEl && document.activeElement !== challengeEl) challengeEl.value = resolved.challenge || "";
  });
}

function syncAarAnticipationUI() {
  const resolved = resolveAnticipationState();
  applyAnticipationFieldsToElements(resolved, [
    {
      dateEl: DOM.homeAarSession,
      sessionEl: null,
      modEl: DOM.homeAarSatModule,
      modCustomEl: DOM.homeAarSatModuleCustom,
      isteEl: DOM.homeAarIste,
      hintEl: DOM.homeAarIsteHint,
      goalEl: DOM.homeAarGoal,
      challengeEl: DOM.homeAarChallenge
    },
    {
      dateEl: DOM.aarInputDate,
      sessionEl: DOM.aarInputSessionLabel,
      modEl: DOM.aarSelectSatModule,
      modCustomEl: DOM.aarInputSatModuleCustom,
      isteEl: DOM.aarSelectIste,
      hintEl: DOM.aarIsteHint,
      goalEl: DOM.aarInputGoal,
      challengeEl: DOM.aarInputChallenge
    }
  ]);
  syncAarTargetPills();
  updateHomeAarSyncBadge();
  if (typeof updateHomeSetupReadiness === "function") {
    updateHomeSetupReadiness();
  }
}
window.syncAarAnticipationUI = syncAarAnticipationUI;

function captureDraftFromSource(source, { markModuleUserSet = false, markIsteUserSet = false, markSessionLabelUserSet = false, markDateUserSet = false, markDateCleared = false } = {}) {
  const prev = Object.assign(createEmptyAarDraft(), App.aarDraft || {});
  const modVal = source.modEl ? source.modEl.value : prev.sat_module;
  const userSetMod = markModuleUserSet || prev.sat_module_user_set;
  const userSetIste = markIsteUserSet || prev.iste_user_set;

  let nextDate = prev.session_date || "";
  let dateCleared = Boolean(prev.session_date_cleared);
  if (source.dateEl) {
    const rawVal = source.dateEl.value ? source.dateEl.value.trim() : "";
    const norm = normalizeToIsoDate(rawVal);
    if (norm) {
      nextDate = norm;
      dateCleared = false;
    } else if (markDateCleared || (markDateUserSet && !rawVal)) {
      nextDate = "";
      dateCleared = true;
    }
  }

  if (!nextDate && !dateCleared) {
    const homeVal = DOM.homeAarSession ? normalizeToIsoDate(DOM.homeAarSession.value) : "";
    const modalVal = DOM.aarInputDate ? normalizeToIsoDate(DOM.aarInputDate.value) : "";
    if (homeVal) {
      nextDate = homeVal;
    } else if (modalVal) {
      nextDate = modalVal;
    }
  }

  let nextSessionLabel = prev.session_label;
  let userSetSessionLabel = Boolean(prev.session_label_user_set);
  if (source.sessionEl && markSessionLabelUserSet) {
    const rawLbl = source.sessionEl.value ? source.sessionEl.value.trim() : "";
    if (rawLbl) {
      nextSessionLabel = rawLbl;
      userSetSessionLabel = true;
    } else {
      nextSessionLabel = "";
      userSetSessionLabel = false;
    }
  }

  App.aarDraft = {
    session_date: nextDate,
    session_date_cleared: dateCleared,
    session_label: nextSessionLabel,
    session_label_user_set: userSetSessionLabel,
    sat_module: modVal,
    sat_module_custom: source.modCustomEl ? source.modCustomEl.value.trim() : prev.sat_module_custom,
    sat_module_user_set: userSetMod,
    iste_standard: source.isteEl ? source.isteEl.value : prev.iste_standard,
    iste_user_set: userSetIste,
    goal: source.goalEl ? source.goalEl.value : prev.goal,
    challenge: source.challengeEl ? source.challengeEl.value : prev.challenge
  };

  if (markModuleUserSet && !userSetIste && source.isteEl) {
    const autoIste = getDefaultIsteForModule(
      getEffectiveModuleForIste(modVal, App.aarDraft.sat_module_custom)
    );
    if (autoIste) App.aarDraft.iste_standard = autoIste;
  }

  saveGlobalAARDraft();
  syncAarAnticipationUI();
}

function captureHomeAarDraftFromInputs(opts = {}) {
  captureDraftFromSource({
    dateEl: DOM.homeAarSession,
    modEl: DOM.homeAarSatModule,
    modCustomEl: DOM.homeAarSatModuleCustom,
    isteEl: DOM.homeAarIste,
    goalEl: DOM.homeAarGoal,
    challengeEl: DOM.homeAarChallenge
  }, opts);
}

function captureModalAarDraftFromInputs(opts = {}) {
  captureDraftFromSource({
    dateEl: DOM.aarInputDate,
    sessionEl: DOM.aarInputSessionLabel,
    modEl: DOM.aarSelectSatModule,
    modCustomEl: DOM.aarInputSatModuleCustom,
    isteEl: DOM.aarSelectIste,
    goalEl: DOM.aarInputGoal,
    challengeEl: DOM.aarInputChallenge
  }, opts);
}

// ================= CROSS-TEST SESSION TRACKER & COUNTER =================
function loadGlobalSessionTracker() {
  try {
    const raw = localStorage.getItem(GLOBAL_SESSION_TRACKER_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      App.globalSessionItems = (parsed && parsed.items && typeof parsed.items === "object") ? parsed.items : {};
    } else {
      App.globalSessionItems = {};
    }
  } catch (e) {
    App.globalSessionItems = {};
  }
  updateGlobalSessionCounterUI();
}

function saveGlobalSessionTracker() {
  try {
    const payload = {
      updated_at: new Date().toISOString(),
      items: App.globalSessionItems || {}
    };
    localStorage.setItem(GLOBAL_SESSION_TRACKER_KEY, JSON.stringify(payload));
  } catch (e) {
    console.warn("Could not save cross-test session tracker:", e);
  }
  updateGlobalSessionCounterUI();
}

function recordQuestionInGlobalSession(q, qState) {
  if (!q || !qState) return;
  if (!App.globalSessionItems || typeof App.globalSessionItems !== "object") {
    App.globalSessionItems = {};
  }
  const testId = App.activeTestId || "oct-2026";
  const testShort = (App.activeTest && App.activeTest.short_title) || (App.db && App.db.test_title) || testId;
  const eff = parseFloat(qState.efficiency) || 0;
  const isCorrect = (qState.status === "mastered_l1" || qState.status === "mastered_l2" || qState.status === "mastered_l3" || eff > 0);
  const modCode = String(q.module_code || App.activeModuleCode || "");
  const modTitle = String(q.module_title || "");
  const isMath = modCode.toLowerCase().includes("math") || modTitle.toLowerCase().includes("math") || testId.toLowerCase().includes("math");
  const key = `${testId}::${q.id}`;

  App.globalSessionItems[key] = {
    key,
    test_id: testId,
    test_short: testShort,
    qid: q.id,
    q_label: q.q_label || `Q${q.id}`,
    module_code: modCode,
    module_title: modTitle,
    is_math: isMath,
    is_correct: isCorrect,
    l1_correct: eff >= 0.99 || qState.status === "mastered_l1",
    l2_correct: (eff >= 0.6 && eff < 0.99) || qState.status === "mastered_l2",
    l3_correct: (eff >= 0.3 && eff < 0.6) || qState.status === "mastered_l3",
    efficiency: eff,
    status: qState.status || "unanswered",
    practiced_at: qState.last_practiced_at || new Date().toISOString()
  };

  saveGlobalSessionTracker();
}

function updateGlobalSessionCounterUI() {
  const items = Object.values(App.globalSessionItems || {});
  const total = items.length;
  const correct = items.filter(it => it && it.is_correct).length;
  if (DOM.headerSessionCountVal) {
    DOM.headerSessionCountVal.textContent = String(total);
  }
  if (DOM.headerSessionCounter) {
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    DOM.headerSessionCounter.title = total > 0
      ? `Đã thực hành ${total} câu xuyên suốt buổi học (Đúng: ${correct}/${total} - ${pct}%) • Bấm để mở AAR Report`
      : "Tổng số câu đã thực hành trong buổi học (xuyên suốt khi đổi đề) - Bấm để mở AAR Report";
  }
}

function getAllSessionErrorLogs(practicedMapByTest) {
  const collected = [];
  const seen = new Set();
  const testIds = Object.keys(practicedMapByTest || {});
  testIds.forEach(tId => {
    const qSet = practicedMapByTest[tId];
    let logs = [];
    if (tId === App.activeTestId) {
      logs = App.studentState.error_logs || [];
    } else {
      try {
        const raw = localStorage.getItem(getStorageKeyForTest(tId));
        if (raw) {
          const parsed = JSON.parse(raw);
          logs = Array.isArray(parsed.error_logs) ? parsed.error_logs : [];
        }
      } catch (e) {}
    }
    const meta = (App.testsManifest || []).find(t => t.id === tId || t.code === tId);
    const tShort = meta ? meta.short_title : tId;
    logs.forEach(err => {
      const qidStr = String(err.question_id || "");
      if (qSet.has(qidStr)) {
        const uniq = `${tId}::${err.id || qidStr}`;
        if (!seen.has(uniq)) {
          seen.add(uniq);
          collected.push(Object.assign({}, err, { _test_short: tShort }));
        }
      }
    });
  });
  return collected;
}

function toggleAarCustomModuleInput(shouldFocus = true) {
  toggleCustomModuleField(DOM.aarSelectSatModule, DOM.aarInputSatModuleCustom, shouldFocus);
}

function updateAARHistoryBadge() {
  if (DOM.aarHistoryCount) {
    DOM.aarHistoryCount.textContent = String((App.aarLogs || []).length);
  }
}

function detectDefaultAarModule() {
  const sessionItems = Object.values(App.globalSessionItems || {});
  if (sessionItems.length > 0) {
    const distinctTests = new Set(sessionItems.map(it => it.test_id).filter(Boolean));
    const hasMathItem = sessionItems.some(it => it.is_math);
    const hasRwItem = sessionItems.some(it => !it.is_math);
    if (distinctTests.size >= 2 || (hasMathItem && hasRwItem)) {
      return "Mix (Nhiều mô-đun / Tài liệu kết hợp)";
    }
  }

  const testId = (App.activeTestId || "").toLowerCase();
  const modCode = (App.activeModuleCode || "").toLowerCase();
  const activeModMeta = (App.db && Array.isArray(App.db.modules))
    ? App.db.modules.find(m => m.code === App.activeModuleCode)
    : null;
  const modTitle = activeModMeta ? String(activeModMeta.title || "").toLowerCase() : "";

  if (testId.includes("panda") || testId.includes("math") || modCode.includes("math") || modTitle.includes("math")) {
    if (modTitle.includes("geometry") || modTitle.includes("trig") || modTitle.includes("triangle") || modTitle.includes("circle")) {
      return "Math: Geometry & Trig";
    }
    if (modTitle.includes("probability") || modTitle.includes("stat") || modTitle.includes("percent") || modTitle.includes("ratio") || modTitle.includes("rate")) {
      return "Math: Problem-Solving";
    }
    if (modTitle.includes("quadratic") || modTitle.includes("exponent") || modTitle.includes("function") || modTitle.includes("polynomial") || modTitle.includes("complex")) {
      return "Math: Advanced Math";
    }
    return "Math: Algebra";
  }

  if (testId.includes("writing") || testId.includes("grammar")) {
    if (modTitle.includes("transition") || modTitle.includes("student notes") || modCode.startsWith("ch1") || modCode.startsWith("ch2")) {
      return "Writing: Expression of Ideas";
    }
    return "Writing: Standard English";
  }
  if (testId.includes("erica") || testId.includes("eqb") || modCode.startsWith("rw_") || modCode.startsWith("ci_") || modCode.startsWith("inf_") || modTitle.includes("reading")) {
    if (testId.includes("craft") || modCode.includes("crosstext") || modTitle.includes("cross-text") || modTitle.includes("vocabulary") || modTitle.includes("words in context") || modTitle.includes("purpose") || modTitle.includes("structure") || modTitle.includes("rhetoric") || modTitle.includes("tone")) {
      return "Reading: Craft & Structure";
    }
    return "Reading: Information & Ideas";
  }

  if (modCode === "all") {
    return "Digital SAT Full-test";
  }
  return "Digital SAT Full-test";
}

function getLocalDateIsoFromTimestamp(ts) {
  if (!ts) return null;
  const d = new Date(ts);
  if (isNaN(d.getTime())) return null;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getAvailablePracticedDates() {
  const dateCounts = {};
  const globalItems = Object.values(App.globalSessionItems || {});
  const seenKeys = new Set();

  globalItems.forEach(it => {
    if (!it || !it.practiced_at) return;
    const dateStr = getLocalDateIsoFromTimestamp(it.practiced_at);
    if (dateStr) {
      dateCounts[dateStr] = (dateCounts[dateStr] || 0) + 1;
      seenKeys.add(it.key || `${it.test_id || App.activeTestId}::${it.qid}`);
    }
  });

  const attempts = (App.studentState && App.studentState.attempts) ? App.studentState.attempts : {};
  Object.keys(attempts).forEach(qid => {
    const key = `${App.activeTestId}::${qid}`;
    if (seenKeys.has(key)) return;
    const st = attempts[qid];
    if (!st || !st.last_practiced_at || !Array.isArray(st.attempts) || st.attempts.length === 0) return;
    const dateStr = getLocalDateIsoFromTimestamp(st.last_practiced_at);
    if (dateStr) {
      dateCounts[dateStr] = (dateCounts[dateStr] || 0) + 1;
    }
  });

  return Object.keys(dateCounts).sort().reverse().map(dateIso => ({
    dateIso,
    count: dateCounts[dateIso]
  }));
}

function updateAARDateFilterOptions() {
  if (!DOM.aarSelectDateFilter) return;
  const isEn = (App.currentLang === "en");
  const todayIso = getTodayIsoLocal();
  const dates = getAvailablePracticedDates();

  const totalAllItems = Object.values(App.globalSessionItems || {}).length ||
    Object.values((App.studentState && App.studentState.attempts) || {}).filter(st => st && Array.isArray(st.attempts) && st.attempts.length > 0).length;

  const todayItem = dates.find(d => d.dateIso === todayIso);
  const todayCount = todayItem ? todayItem.count : 0;

  let html = `<option value="today">🌟 ${isEn ? "Today" : "Hôm nay"} (${todayIso}) [${todayCount} ${isEn ? "items" : "câu"}]</option>`;

  dates.forEach(d => {
    if (d.dateIso !== todayIso) {
      const displayDate = isEn ? d.dateIso : formatDateViFromIso(d.dateIso);
      html += `<option value="${d.dateIso}">🗓️ ${isEn ? "Date" : "Ngày"} ${displayDate} [${d.count} ${isEn ? "items" : "câu"}]</option>`;
    }
  });

  html += `<option value="all">🌐 ${isEn ? "All Dates (Combined History)" : "Tất cả các ngày (Tổng hợp)"} [${totalAllItems} ${isEn ? "items" : "câu"}]</option>`;
  DOM.aarSelectDateFilter.innerHTML = html;

  const currentVal = App.aarDateFilter || "today";
  const hasVal = Array.from(DOM.aarSelectDateFilter.options).some(o => o.value === currentVal);
  DOM.aarSelectDateFilter.value = hasVal ? currentVal : "today";
  App.aarDateFilter = DOM.aarSelectDateFilter.value;

  if (DOM.aarDatePills) {
    DOM.aarDatePills.querySelectorAll(".aar-date-btn").forEach(btn => {
      const f = btn.getAttribute("data-date-filter");
      btn.classList.toggle("active", f === App.aarDateFilter);
    });
  }
}

function calculateAARSessionSummary(scope = "session", dateFilter = null) {
  const allQs = (App.db && Array.isArray(App.db.questions)) ? App.db.questions : [];
  const attempts = App.studentState.attempts || {};
  const lastAarAt = App.lastAarReportAt;
  const activeTestShort = (App.activeTest && App.activeTest.short_title) || (App.db && App.db.test_title) || "Digital SAT";

  const activeDateFilter = dateFilter || App.aarDateFilter || "today";
  const todayIso = getTodayIsoLocal();
  const isEn = (App.currentLang === "en");

  let dateLabel = "";
  if (activeDateFilter === "today") {
    dateLabel = isEn ? `Today (${todayIso})` : `Hôm nay (${formatDateViFromIso(todayIso)})`;
  } else if (activeDateFilter === "all") {
    dateLabel = isEn ? "All Dates (Combined History)" : "Tất cả các ngày (Tổng hợp)";
  } else {
    dateLabel = isEn ? `Date ${activeDateFilter}` : `Ngày ${formatDateViFromIso(activeDateFilter)}`;
  }

  function matchesDate(ts) {
    if (activeDateFilter === "all") return true;
    const itemDate = getLocalDateIsoFromTimestamp(ts);
    if (!itemDate) {
      return activeDateFilter === "today";
    }
    if (activeDateFilter === "today") {
      return itemDate === todayIso;
    }
    return itemDate === activeDateFilter;
  }

  let practicedCount = 0;
  let correctCount = 0;
  let l1Correct = 0;
  let l2Correct = 0;
  let l3Correct = 0;
  let earnedWeight = 0;
  let hasMath = false;
  let scopedErrors = [];
  let sourceSummary = activeTestShort;
  let isMixedSources = false;

  if (scope === "session") {
    // Merge persistent cross-test globalSessionItems with any active-test items practiced since last AAR report
    const combinedMap = Object.assign({}, App.globalSessionItems || {});
    allQs.forEach(q => {
      const st = attempts[q.id];
      if (!st || !Array.isArray(st.attempts) || st.attempts.length === 0) return;
      const key = `${App.activeTestId}::${q.id}`;
      const inCurrentMem = App.sessionPracticedIds && App.sessionPracticedIds.has(key);
      const isFreshTime = st.last_practiced_at && (!lastAarAt || st.last_practiced_at > lastAarAt);
      if ((inCurrentMem || isFreshTime) && !combinedMap[key]) {
        const eff = parseFloat(st.efficiency) || 0;
        const modCode = String(q.module_code || "");
        combinedMap[key] = {
          key,
          test_id: App.activeTestId,
          test_short: activeTestShort,
          qid: q.id,
          q_label: q.q_label || `Q${q.id}`,
          module_code: modCode,
          is_math: modCode.toLowerCase().includes("math") || (App.activeTestId || "").includes("math"),
          is_correct: (st.status === "mastered_l1" || st.status === "mastered_l2" || st.status === "mastered_l3" || eff > 0),
          l1_correct: eff >= 0.99 || st.status === "mastered_l1",
          l2_correct: (eff >= 0.6 && eff < 0.99) || st.status === "mastered_l2",
          l3_correct: (eff >= 0.3 && eff < 0.6) || st.status === "mastered_l3",
          efficiency: eff,
          practiced_at: st.last_practiced_at || new Date().toISOString()
        };
      }
    });

    const items = Object.values(combinedMap).filter(it => matchesDate(it.practiced_at));
    const bySource = {};
    const practicedMapByTest = {};

    items.forEach(it => {
      practicedCount++;
      if (it.is_correct) correctCount++;
      if (it.l1_correct) l1Correct++;
      else if (it.l2_correct) l2Correct++;
      else if (it.l3_correct) l3Correct++;
      earnedWeight += parseFloat(it.efficiency) || 0;
      if (it.is_math) hasMath = true;

      const sName = it.test_short || it.test_id || activeTestShort;
      if (!bySource[sName]) bySource[sName] = { total: 0, correct: 0 };
      bySource[sName].total++;
      if (it.is_correct) bySource[sName].correct++;

      const tId = it.test_id || App.activeTestId;
      if (!practicedMapByTest[tId]) practicedMapByTest[tId] = new Set();
      practicedMapByTest[tId].add(String(it.qid));
    });

    const sourceNames = Object.keys(bySource);
    isMixedSources = sourceNames.length > 1;
    if (sourceNames.length > 0) {
      sourceSummary = sourceNames.map(n => `${n} (${bySource[n].correct}/${bySource[n].total})`).join(" + ");
    }
    scopedErrors = getAllSessionErrorLogs(practicedMapByTest);
  } else {
    const isMathModule = (q) => String(q.module_code || "").toLowerCase().includes("math") || (App.activeTestId || "").includes("math");
    const targetQs = (scope === "module")
      ? ((App.questions && App.questions.length) ? App.questions : allQs)
      : allQs;
    const practicedIds = new Set();

    targetQs.forEach(q => {
      const st = attempts[q.id];
      if (st && Array.isArray(st.attempts) && st.attempts.length > 0) {
        if (!matchesDate(st.last_practiced_at)) return;
        practicedCount++;
        practicedIds.add(String(q.id));
        if (isMathModule(q)) hasMath = true;
        const eff = parseFloat(st.efficiency) || 0;
        const isMastered = (st.status === "mastered_l1" || st.status === "mastered_l2" || st.status === "mastered_l3" || eff > 0);
        if (isMastered) correctCount++;
        earnedWeight += eff;
        if (eff >= 0.99 || st.status === "mastered_l1") l1Correct++;
        else if (eff >= 0.6 || st.status === "mastered_l2") l2Correct++;
        else if (eff >= 0.3 || st.status === "mastered_l3") l3Correct++;
      }
    });
    scopedErrors = (App.studentState.error_logs || []).filter(e => practicedIds.has(String(e.question_id || "")));
  }

  const missedOrRetry = Math.max(0, practicedCount - correctCount);
  const accuracyPct = practicedCount > 0 ? Math.round((correctCount / practicedCount) * 100) : 0;
  
  // Socratic weighted average: L1 = 100% (1.0), L2 = 66.7% (0.667), L3 = 33.3% (0.333), Missed = 0% (0.0)
  const weightedScore = (l1Correct * 1.0) + (l2Correct * 0.667) + (l3Correct * 0.333);
  const weightedPctRaw = practicedCount > 0 ? (weightedScore / practicedCount) * 100 : 0;
  const weightedPct = Math.round(weightedPctRaw * 10) / 10;
  const weightedPctDisplay = formatWeightedPct(weightedPct);

  return {
    scope,
    dateFilter: activeDateFilter,
    dateLabel,
    practicedCount,
    correctCount,
    l1Correct,
    l2Correct,
    l3Correct,
    l23Correct: l2Correct + l3Correct,
    missedOrRetry,
    accuracyPct,
    weightedPct,
    weightedPctDisplay,
    hasMath,
    scopedErrors,
    testShort: sourceSummary,
    activeTestShort,
    isMixedSources,
    totalInTest: allQs.length
  };
}

function updateIsteHintFor(selectEl, hintEl) {
  if (!selectEl || !hintEl) return;
  const raw = selectEl.value || "";
  const shortKey = raw.split("(")[0].trim();
  const info = ISTE_STANDARDS_LOOKUP[shortKey];
  const isEn = (App.currentLang === "en");
  if (info) {
    const concept = isEn ? (info.concept_en || info.concept) : info.concept;
    const satApp = isEn ? (info.satApp_en || info.satApp) : info.satApp;
    hintEl.innerHTML = `<strong>${isEn ? "Concept:" : "Khái niệm:"}</strong> ${escapeHtmlSafe(concept)}<br><strong>${isEn ? "SAT Application:" : "Ứng dụng SAT:"}</strong> ${escapeHtmlSafe(satApp)}`;
  } else {
    hintEl.textContent = "";
  }
}

function updateAARIsteHint() {
  updateIsteHintFor(DOM.aarSelectIste, DOM.aarIsteHint);
}

function formatWeightedPct(pctNum) {
  if (pctNum == null || isNaN(pctNum)) return "0%";
  const num = Number(pctNum);
  if (num <= 0) return "0%";
  if (num >= 100) return "100%";
  const rounded = Math.round(num * 10) / 10;
  if (rounded % 1 === 0) {
    return `${rounded}%`;
  }
  return `${String(rounded.toFixed(1)).replace(".", ",")}%`;
}

function escapeHtmlSafe(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function refreshAARPerformanceUI(updateFormFields = false) {
  const s = calculateAARSessionSummary(App.aarScope || "session", App.aarDateFilter || "today");
  App.currentAarSummary = s;
  const isEn = (App.currentLang === "en");

  if (DOM.aarScopePills) {
    DOM.aarScopePills.querySelectorAll(".aar-scope-btn").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-scope") === s.scope);
    });
  }

  if (DOM.aarDatePills) {
    DOM.aarDatePills.querySelectorAll(".aar-date-btn").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-date-filter") === (App.aarDateFilter || "today"));
    });
  }

  if (DOM.aarSelectDateFilter && DOM.aarSelectDateFilter.value !== (App.aarDateFilter || "today")) {
    DOM.aarSelectDateFilter.value = App.aarDateFilter || "today";
  }

  const scopeDescMap = {
    session: s.isMixedSources ? (isEn ? "Across multiple exams/books in session" : "Xuyên suốt nhiều đề/sách trong buổi học") : (isEn ? "Current practice session" : "Phiên thực hành hiện tại"),
    module: `${isEn ? "Module/Chapter:" : "Module/Chương:"} ${DOM.selectModule ? (DOM.selectModule.options[DOM.selectModule.selectedIndex]?.text || App.activeModuleCode) : App.activeModuleCode}`,
    all: isEn ? `All questions practiced in ${s.activeTestShort}` : `Toàn bộ câu đã làm trong ${s.activeTestShort}`
  };

  if (DOM.aarPerfHeadline) {
    if (s.practicedCount > 0) {
      DOM.aarPerfHeadline.textContent = isEn
        ? `Efficiency: ${s.weightedPctDisplay} • Correct: ${s.correctCount} / ${s.practicedCount} practiced items [${s.dateLabel}]`
        : `Hiệu suất: ${s.weightedPctDisplay} • Đúng ${s.correctCount} / ${s.practicedCount} câu thực hành [${s.dateLabel}]`;
    } else {
      DOM.aarPerfHeadline.textContent = isEn
        ? `Efficiency: 0% • Correct: 0 / 0 practiced items [${s.dateLabel}]`
        : `Hiệu suất: 0% • Đúng 0 / 0 câu thực hành [${s.dateLabel}]`;
    }
  }
  if (DOM.aarPerfSub) {
    DOM.aarPerfSub.textContent = isEn
      ? `${s.testShort} • ${scopeDescMap[s.scope] || ""} • Timeframe: ${s.dateLabel} • Socratic weighting formula: Attempt 1 (100%) • Attempt 2 (66.7%) • Attempt 3 (33.3%) • Missed (0%)`
      : `${s.testShort} • ${scopeDescMap[s.scope] || ""} • Khung thời gian: ${s.dateLabel} • Công thức tính trung bình: Đúng L1 (100%) • L2 (66,7%) • L3 (33,3%) • Chưa đúng (0%)`;
  }
  if (DOM.aarStatWeighted) DOM.aarStatWeighted.textContent = s.weightedPctDisplay;
  if (DOM.aarStatCorrect) DOM.aarStatCorrect.textContent = `${s.correctCount} / ${s.practicedCount}`;
  if (DOM.aarStatPct) DOM.aarStatPct.textContent = `${s.accuracyPct}%`;
  if (DOM.aarStatL1) DOM.aarStatL1.textContent = String(s.l1Correct);
  if (DOM.aarStatL2) DOM.aarStatL2.textContent = String(s.l2Correct);
  if (DOM.aarStatL3) DOM.aarStatL3.textContent = String(s.l3Correct);
  if (DOM.aarStatL23) DOM.aarStatL23.textContent = String(s.l23Correct);
  if (DOM.aarStatMissed) DOM.aarStatMissed.textContent = String(s.missedOrRetry);

  if (updateFormFields) {
    if (DOM.aarInputEvidence) {
      if (s.practicedCount > 0) {
        DOM.aarInputEvidence.value = isEn
          ? `Session Efficiency [${s.dateLabel}] on ${s.testShort}: ${s.weightedPctDisplay} (Correct ${s.correctCount}/${s.practicedCount} questions - Accuracy: ${s.accuracyPct}%) - Attempt 1 (100%): ${s.l1Correct}, Attempt 2 (66.7%): ${s.l2Correct}, Attempt 3 (33.3%): ${s.l3Correct}, Missed (0%): ${s.missedOrRetry}.`
          : `Hiệu suất luyện tập [${s.dateLabel}] trên ${s.testShort}: ${s.weightedPctDisplay} (Đúng ${s.correctCount}/${s.practicedCount} câu thực hành - Tỷ lệ đúng: ${s.accuracyPct}%) - Đúng Lần 1 (100%): ${s.l1Correct}, Lần 2 (66,7%): ${s.l2Correct}, Lần 3 (33,3%): ${s.l3Correct}, Chưa đúng (0%): ${s.missedOrRetry}.`;
      } else {
        DOM.aarInputEvidence.value = isEn
          ? `Completed session [${s.dateLabel}] on ${s.activeTestShort} (0 automatically scored items; adjust date filter/scope or add learning evidence here).`
          : `Đã hoàn thành buổi học [${s.dateLabel}] trên ${s.activeTestShort} (0 câu chấm điểm tự động trong khung ngày này; chuyển bộ lọc ngày/phạm vi hoặc ghi bổ sung minh chứng tại đây).`;
      }
    }
  }
}

function pullErrorsIntoAARGap() {
  const s = App.currentAarSummary || calculateAARSessionSummary(App.aarScope || "session");
  const allErrors = (s.scopedErrors && s.scopedErrors.length > 0)
    ? s.scopedErrors
    : (App.studentState.error_logs || []);
  const isEn = (App.currentLang === "en");

  if (!allErrors || allErrors.length === 0) {
    alert(isEn ? "No errors recorded in the Error Notebook yet. You can type your learning gap reflections directly here." : "Chưa có lỗi sai nào được ghi trong Sổ thử & được. Em có thể tự nhập nhận xét khoảng cách học tập ở ô này.");
    return;
  }

  const lines = allErrors.slice(0, 6).map(e => {
    const src = e._test_short ? `[${e._test_short}] ` : "";
    const qLbl = e.q_label || `Q${e.question_id || ""}`;
    const cause = e.root_cause || "Bẫy SAT";
    const detail = e.trap_detail ? `: ${e.trap_detail}` : "";
    return `• ${src}${qLbl} [${cause}]${detail}`;
  });
  if (DOM.aarInputGap) {
    DOM.aarInputGap.value = lines.join("\n");
  }
}

function getTodayIsoLocal() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDateViFromIso(isoDate) {
  if (!isoDate || !isoDate.includes("-")) return new Date().toLocaleDateString("vi-VN");
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function switchAARTab(tabName) {
  const isHistory = tabName === "history";
  if (DOM.tabBtnAarForm) DOM.tabBtnAarForm.classList.toggle("active", !isHistory);
  if (DOM.tabBtnAarHistory) DOM.tabBtnAarHistory.classList.toggle("active", isHistory);
  if (DOM.aarTabPanelForm) DOM.aarTabPanelForm.classList.toggle("hidden", isHistory);
  if (DOM.aarTabPanelHistory) DOM.aarTabPanelHistory.classList.toggle("hidden", !isHistory);
  if (isHistory) renderAARHistoryList();
}

function closeAARModal() {
  if (DOM.modalAarReport) DOM.modalAarReport.classList.add("hidden");
  syncTimerState();
}

function openAARModal() {
  // Start stopwatch for AAR session reflection completion
  App.aarModalOpenTime = Date.now();

  loadGlobalAARState();
  loadGlobalSessionTracker();

  const name = App.studentState.student_name || (DOM.homeInputName ? DOM.homeInputName.value.trim() : "") || (App.aarDraft && App.aarDraft.student_name) || "";
  const email = App.studentState.student_email || (DOM.homeInputEmail ? DOM.homeInputEmail.value.trim() : "") || (App.aarDraft && App.aarDraft.student_email) || "";
  const campus = normalizeCampusChoice(App.studentState.campus || (App.aarDraft && App.aarDraft.campus) || "");
  if (DOM.aarInputStudentName) DOM.aarInputStudentName.value = name;
  if (DOM.aarInputStudentEmail) DOM.aarInputStudentEmail.value = email;
  if (DOM.aarSelectCampus) DOM.aarSelectCampus.value = campus;
  if (DOM.aarPreviewCcEmail) DOM.aarPreviewCcEmail.textContent = email || "Chưa nhập email học sinh";

  // If draft has session_date, align date filter with it
  if (App.aarDraft && App.aarDraft.session_date && isValidIsoDate(App.aarDraft.session_date)) {
    const todayIso = getTodayIsoLocal();
    App.aarDateFilter = (App.aarDraft.session_date === todayIso) ? "today" : App.aarDraft.session_date;
  }
  updateAARDateFilterOptions();

  // Prefer persistent cross-test session; only fall back to active module/all if 0 practiced in session
  let initialScope = "session";
  const sessionStats = calculateAARSessionSummary("session", App.aarDateFilter || "today");
  if (sessionStats.practicedCount === 0) {
    const modStats = calculateAARSessionSummary("module", App.aarDateFilter || "today");
    if (modStats.practicedCount > 0) {
      initialScope = "module";
    } else {
      const allStats = calculateAARSessionSummary("all", App.aarDateFilter || "today");
      if (allStats.practicedCount > 0) initialScope = "all";
    }
  }
  App.aarScope = initialScope;

  // Restore saved pre-session Anticipation values (Session date/label, Module, ISTE, Goal, Challenge) & SAT Target
  syncAarAnticipationUI();

  // Explicitly ensure all AAR modal fields are filled from App.aarDraft so student does not have to re-enter
  if (App.aarDraft) {
    if (App.aarDraft.session_date && DOM.aarInputDate && isValidIsoDate(App.aarDraft.session_date)) {
      DOM.aarInputDate.value = App.aarDraft.session_date;
    } else if (DOM.aarInputDate && (!DOM.aarInputDate.value || !isValidIsoDate(DOM.aarInputDate.value))) {
      DOM.aarInputDate.value = getTodayIsoLocal();
    }
    if (App.aarDraft.session_label && DOM.aarInputSessionLabel) {
      DOM.aarInputSessionLabel.value = App.aarDraft.session_label;
    }
    if (App.aarDraft.sat_module && DOM.aarSelectSatModule) {
      DOM.aarSelectSatModule.value = App.aarDraft.sat_module;
    }
    if (DOM.aarInputSatModuleCustom) {
      DOM.aarInputSatModuleCustom.value = App.aarDraft.sat_module_custom || "";
      toggleCustomModuleField(DOM.aarSelectSatModule, DOM.aarInputSatModuleCustom, false);
    }
    if (App.aarDraft.iste_standard && DOM.aarSelectIste) {
      DOM.aarSelectIste.value = App.aarDraft.iste_standard;
      updateIsteHintFor(DOM.aarSelectIste, DOM.aarIsteHint);
    }
    if (App.aarDraft.goal && DOM.aarInputGoal) {
      DOM.aarInputGoal.value = App.aarDraft.goal;
    }
    if (App.aarDraft.challenge && DOM.aarInputChallenge) {
      DOM.aarInputChallenge.value = App.aarDraft.challenge;
    }
  }

  if (DOM.aarInputDate && (!DOM.aarInputDate.value || !isValidIsoDate(DOM.aarInputDate.value))) {
    DOM.aarInputDate.value = getTodayIsoLocal();
  }

  syncAarTargetPills();
  updateAARDateFilterOptions();
  refreshAARPerformanceUI(true);

  switchAARTab("form");
  if (DOM.modalAarReport) DOM.modalAarReport.classList.remove("hidden");
}

window.updateAARDateFilterOptions = updateAARDateFilterOptions;
window.refreshAARPerformanceUI = refreshAARPerformanceUI;
window.openAARModal = openAARModal;
window.closeAARModal = closeAARModal;

function collectAARFormEntry(requireCompleteFields = true) {
  const isEn = (App.currentLang === "en");
  const studentName = DOM.aarInputStudentName ? DOM.aarInputStudentName.value.trim() : "";
  const studentEmail = DOM.aarInputStudentEmail ? DOM.aarInputStudentEmail.value.trim() : "";
  const campusVal = normalizeCampusChoice((DOM.aarSelectCampus && DOM.aarSelectCampus.value) || App.studentState.campus || "");
  if (requireCompleteFields) {
    if (!studentName) {
      alert(isEn ? "Please enter student full name before submitting AAR report!" : "Vui lòng nhập Họ và tên học sinh trước khi gửi báo cáo AAR!");
      if (DOM.aarInputStudentName) DOM.aarInputStudentName.focus();
      return null;
    }
    if (!studentEmail || !studentEmail.includes("@")) {
      alert(isEn ? "Please enter a valid student email address so a copy can be CC'd to you!" : "Vui lòng nhập Email học sinh hợp lệ để hệ thống CC bản sao cho em!");
      if (DOM.aarInputStudentEmail) DOM.aarInputStudentEmail.focus();
      return null;
    }
    if (!campusVal) {
      alert(isEn ? "Please select your Vinschool Campus (Grand Park or Star City)!" : "Vui lòng chọn Cơ sở Vinschool (Grand Park hoặc Star City)!");
      if (DOM.aarSelectCampus) DOM.aarSelectCampus.focus();
      return null;
    }
  }

  if (studentName) App.studentState.student_name = studentName;
  if (studentEmail) App.studentState.student_email = studentEmail;
  if (campusVal) App.studentState.campus = campusVal;
  const studentPseudonym = getCurrentStudentPseudonym(campusVal);
  App.studentState.student_pseudonym = studentPseudonym;
  saveLocalState();
  syncHomeProfile();
  if (DOM.headerStudentName && studentName) DOM.headerStudentName.textContent = studentName;

  let satModuleVal = (DOM.aarSelectSatModule && DOM.aarSelectSatModule.value) || "Digital SAT Full-test";
  if (satModuleVal === "Khác (Tự nhập...)" || satModuleVal === "Other (Custom...)") {
    const customMod = DOM.aarInputSatModuleCustom ? DOM.aarInputSatModuleCustom.value.trim() : "";
    if (requireCompleteFields && !customMod) {
      alert(isEn ? "Please enter SAT Module / topic in the Other box!" : "Vui lòng nhập tên Mô-đun SAT / chủ đề em đã học ở ô Khác!");
      if (DOM.aarInputSatModuleCustom) DOM.aarInputSatModuleCustom.focus();
      return null;
    }
    satModuleVal = customMod || (isEn ? "Other" : "Khác");
  }

  const s = calculateAARSessionSummary(App.aarScope || "session", App.aarDateFilter || "today");
  const dateIso = (DOM.aarInputDate && DOM.aarInputDate.value) ? DOM.aarInputDate.value : getTodayIsoLocal();

  const rawGoal = (DOM.aarInputGoal && DOM.aarInputGoal.value.trim()) || "";
  const targetLabel = formatTargetScoreLabel((App.studentState && App.studentState.student_target) || "1400+");
  const hasTargetHint = /1[345]00\+|Mục tiêu SAT|Target SAT/i.test(rawGoal);
  const fullGoal = rawGoal
    ? (hasTargetHint ? rawGoal : `${rawGoal} (${isEn ? "Target SAT:" : "Mục tiêu SAT:"} ${targetLabel.replace(/^🎯\s*/, "")})`)
    : "";

  const entry = {
    id: `AAR-${Date.now()}`,
    created_at: new Date().toISOString(),
    student_name: studentName || "Hoc_Sinh",
    student_email: studentEmail,
    campus: campusVal || "",
    student_pseudonym: studentPseudonym,
    student_target: targetLabel,
    test_id: s.isMixedSources ? "mix" : App.activeTestId,
    test_title: s.testShort,
    scope: s.scope,
    date_filter: s.dateFilter,
    date_label: s.dateLabel,
    correct_count: s.correctCount,
    practiced_count: s.practicedCount,
    accuracy_pct: s.accuracyPct,
    weighted_pct: s.weightedPct,
    weighted_pct_display: s.weightedPctDisplay,
    l1_correct: s.l1Correct,
    l2_correct: s.l2Correct,
    l3_correct: s.l3Correct,
    missed_count: s.missedOrRetry,
    error_log_count: (s.scopedErrors || []).length,
    session_label: (DOM.aarInputSessionLabel && DOM.aarInputSessionLabel.value.trim()) || (isEn ? `Session ${dateIso}` : `Buổi ${formatDateViFromIso(dateIso)}`),
    date_iso: dateIso,
    date_display: isEn ? dateIso : formatDateViFromIso(dateIso),
    sat_module: satModuleVal,
    iste_standard: (DOM.aarSelectIste && DOM.aarSelectIste.value) || (isEn ? "Empowered Learner" : "Empowered Learner \n(Học sinh Chủ động)"),
    goal: fullGoal,
    challenge: (DOM.aarInputChallenge && DOM.aarInputChallenge.value.trim()) || "",
    tools: (DOM.aarInputTools && DOM.aarInputTools.value.trim()) || "",
    evidence: (DOM.aarInputEvidence && DOM.aarInputEvidence.value.trim()) || (isEn ? `Session Performance: ${s.weightedPctDisplay} (Correct ${s.correctCount}/${s.practicedCount} questions - Accuracy: ${s.accuracyPct}%)` : `Hiệu suất buổi học: ${s.weightedPctDisplay} (Đúng ${s.correctCount}/${s.practicedCount} câu - Tỷ lệ đúng: ${s.accuracyPct}%)`),
    mastery: (DOM.aarSelectMastery && DOM.aarSelectMastery.value) || "",
    gap: (DOM.aarInputGap && DOM.aarInputGap.value.trim()) || "",
    feedforward: (DOM.aarInputFeedforward && DOM.aarInputFeedforward.value.trim()) || "",
    emotion: (DOM.aarSelectEmotion && DOM.aarSelectEmotion.value) || "",
    status: (DOM.aarSelectStatus && DOM.aarSelectStatus.value) || ""
  };

  if (requireCompleteFields) {
    const requiredChecks = [
      { val: entry.goal, el: DOM.aarInputGoal, label: isEn ? "Learning Goal & Target Score" : "Mục tiêu bài học & Điểm kỳ vọng" },
      { val: entry.challenge, el: DOM.aarInputChallenge, label: isEn ? "Anticipated Challenge" : "Thách thức dự kiến" },
      { val: entry.tools, el: DOM.aarInputTools, label: isEn ? "Tools & Methods" : "Công cụ & Kỹ thuật áp dụng" },
      { val: entry.mastery, el: DOM.aarSelectMastery, label: isEn ? "Mastery Level" : "Mức độ làm chủ" },
      { val: entry.gap, el: DOM.aarInputGap, label: isEn ? "Gap & Trial-and-Error Analysis" : "Khoảng cách (Gap) & Nguyên nhân thử & được" },
      { val: entry.feedforward, el: DOM.aarInputFeedforward, label: isEn ? "Feed-forward Next Steps" : "Bài học chuyển hóa cho buổi sau (Feed-forward)" }
    ];
    const missing = requiredChecks.find(c => !c.val);
    if (missing) {
      alert(isEn ? `Please fill in the required field "${missing.label}" to complete the AAR cycle!` : `Vui lòng điền/chọn đầy đủ mục "${missing.label}" để hoàn thiện chu trình AAR nhé!`);
      if (missing.el) missing.el.focus();
      return null;
    }
  }

  return entry;
}

async function generateConsolidatedReportBlob(logsArray, studentName, studentEmail) {
  if (typeof XLSX === "undefined") return null;
  const rows = Array.isArray(logsArray) ? logsArray : [];
  const safeStudent = studentName || (App.studentState && App.studentState.student_name) || "Hoc_Sinh";
  const safeEmail = studentEmail || (App.studentState && App.studentState.student_email) || "";
  const latest = rows[rows.length - 1] || null;

  try {
    let wb = null;
    try {
      const res = await fetch("aar_template.xlsx");
      if (res.ok) {
        const ab = await res.arrayBuffer();
        wb = XLSX.read(ab, { type: "array", cellStyles: true });
      }
    } catch (e) {
      console.warn("Could not fetch aar_template.xlsx:", e);
    }

    if (!wb) {
      wb = XLSX.utils.book_new();
    }

    // 1. Populate or create AAR Journal sheet
    if (wb.Sheets && wb.Sheets["AAR Journal"]) {
      const ws = wb.Sheets["AAR Journal"];
      ws["B1"] = Object.assign({}, ws["B1"] || {}, {
        t: "s",
        v: `HỆ THỐNG THU THẬP & PHẢN TƯ SAU MỖI BUỔI HỌC - CHU TRÌNH AAR (${safeStudent}${safeEmail ? " - " + safeEmail : ""})`
      });
      if (latest) {
        ws["B6"] = {
          t: "s",
          v: `Học sinh: ${safeStudent} (${safeEmail || "N/A"}) | Hiệu suất buổi gần nhất (${latest.session_label}): Đúng ${latest.correct_count}/${latest.practiced_count} câu thực hành (${latest.accuracy_pct}%)`
        };
      }

      const cols = ["B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N"];
      for (let r = 10; r <= 100; r++) {
        cols.forEach(col => { delete ws[`${col}${r}`]; });
      }

      rows.forEach((entry, idx) => {
        const r = 10 + idx;
        if (r > 100) return;
        ws[`B${r}`] = { t: "s", v: String(entry.session_label || `Buổi ${idx + 1}`) };
        ws[`C${r}`] = { t: "s", v: String(entry.date_display || "") };
        ws[`D${r}`] = { t: "s", v: String(entry.sat_module || "") };
        ws[`E${r}`] = { t: "s", v: String(entry.iste_standard || "") };
        ws[`F${r}`] = { t: "s", v: String(entry.goal || "") };
        ws[`G${r}`] = { t: "s", v: String(entry.challenge || "") };
        ws[`H${r}`] = { t: "s", v: String(entry.tools || "") };
        ws[`I${r}`] = { t: "s", v: String(entry.evidence || "") };
        ws[`J${r}`] = { t: "s", v: String(entry.mastery || "") };
        ws[`K${r}`] = { t: "s", v: String(entry.gap || "") };
        ws[`L${r}`] = { t: "s", v: String(entry.feedforward || "") };
        ws[`M${r}`] = { t: "s", v: String(entry.emotion || "") };
        ws[`N${r}`] = { t: "s", v: String(entry.status || "") };
      });

      const totalSessions = rows.length;
      const completedCount = rows.filter(x => x.status === "Hoàn thành").length;
      const rate = totalSessions > 0 ? completedCount / totalSessions : 0;
      const rating = rate >= 0.8
        ? "Xuất sắc (Kỷ luật cao)"
        : (rate >= 0.5 ? "Đang duy trì tốt" : (rate > 0 ? "Cần tăng cường phản tư" : "Chưa bắt đầu"));

      ws["B3"] = Object.assign({}, ws["B3"] || {}, { t: "n", v: totalSessions, f: (ws["B3"] && ws["B3"].f) || "COUNTA(B10:B100)" });
      ws["E3"] = Object.assign({}, ws["E3"] || {}, { t: "n", v: completedCount, f: (ws["E3"] && ws["E3"].f) || 'COUNTIF(N10:N100, "Hoàn thành")' });
      ws["H3"] = Object.assign({}, ws["H3"] || {}, { t: "n", v: rate, f: (ws["H3"] && ws["H3"].f) || "IFERROR(E3/B3, 0)" });
      ws["K3"] = Object.assign({}, ws["K3"] || {}, { t: "s", v: rating, f: (ws["K3"] && ws["K3"].f) || 'IF(H3>=80%, "Xuất sắc (Kỷ luật cao)", IF(H3>=50%, "Đang duy trì tốt", IF(H3>0, "Cần tăng cường phản tư", "Chưa bắt đầu")))' });
      ws["M4"] = Object.assign({}, ws["M4"] || {}, { t: "s", v: `${Math.round(rate * 100)}% Hoàn tất`, f: (ws["M4"] && ws["M4"].f) || 'TEXT(H3, "0%") & " Hoàn tất"' });
    } else {
      const headerRow = [
        "Buổi #", "Ngày học", "Mô-đun SAT", "Tiêu chuẩn ISTE áp dụng",
        "Mục tiêu bài học & Điểm kỳ vọng", "Thách thức dự kiến", "Công cụ & Kỹ thuật áp dụng",
        "Kết quả Thực tế & Minh chứng", "Mức độ làm chủ",
        "Khoảng cách (Gap) & Nguyên nhân thử & được", "Bài học chuyển hóa cho buổi sau (Feed-forward)",
        "Cảm xúc & Mức độ tập trung", "Trạng thái AAR"
      ];
      const aoa = [
        [`BÁO CÁO CHU TRÌNH AAR - HỌC SINH: ${safeStudent} (${safeEmail || "N/A"})`],
        headerRow,
        ...rows.map(entry => [
          entry.session_label, entry.date_display, entry.sat_module, entry.iste_standard,
          entry.goal, entry.challenge, entry.tools, entry.evidence, entry.mastery,
          entry.gap, entry.feedforward, entry.emotion, entry.status
        ])
      ];
      const wsAar = XLSX.utils.aoa_to_sheet(aoa);
      XLSX.utils.book_append_sheet(wb, wsAar, "AAR Journal");
    }

    // 2. Collect comprehensive practice performance across all 8 datasets
    const exportData = await collectConsolidatedExportData(safeStudent);
    const { perfAoa, qAoa, errAoa, vocabAoa } = buildConsolidatedWorkbookAoa(exportData);

    // Clean duplicate sheet names if present
    ["Hieu_Suat_Lam_Bai", "Cau_Hoi_Da_Thuc_Hanh", "So_Tay_Thu_Sai_Socratic", "Tu_Vung_Socratic"].forEach(sName => {
      if (wb.SheetNames.includes(sName)) {
        delete wb.Sheets[sName];
        const sIdx = wb.SheetNames.indexOf(sName);
        if (sIdx > -1) wb.SheetNames.splice(sIdx, 1);
      }
    });

    // 3. Append Sheet 2: Hieu_Suat_Lam_Bai
    const wsPerf = XLSX.utils.aoa_to_sheet(perfAoa);
    wsPerf["!cols"] = [
      { wch: 36 }, { wch: 34 }, { wch: 48 }, { wch: 20 },
      { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 16 }, { wch: 20 }
    ];
    wsPerf["!merges"] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 8 } },
      { s: { r: 1, c: 0 }, e: { r: 1, c: 8 } }
    ];
    XLSX.utils.book_append_sheet(wb, wsPerf, "Hieu_Suat_Lam_Bai");

    // 4. Append Sheet 3: Cau_Hoi_Da_Thuc_Hanh
    const wsQ = XLSX.utils.aoa_to_sheet(qAoa);
    wsQ["!cols"] = [
      { wch: 6 }, { wch: 24 }, { wch: 30 }, { wch: 14 }, { wch: 28 },
      { wch: 18 }, { wch: 12 }, { wch: 52 }, { wch: 10 }, { wch: 10 },
      { wch: 10 }, { wch: 12 }, { wch: 22 }, { wch: 13 }, { wch: 44 },
      { wch: 46 }, { wch: 54 }, { wch: 48 }, { wch: 40 }, { wch: 20 }
    ];
    wsQ["!merges"] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 19 } }];
    XLSX.utils.book_append_sheet(wb, wsQ, "Cau_Hoi_Da_Thuc_Hanh");

    // 5. Append Sheet 4: So_Tay_Thu_Sai_Socratic
    const wsErr = XLSX.utils.aoa_to_sheet(errAoa);
    wsErr["!cols"] = [
      { wch: 6 }, { wch: 24 }, { wch: 14 }, { wch: 28 }, { wch: 26 },
      { wch: 16 }, { wch: 12 }, { wch: 32 }, { wch: 46 }, { wch: 36 },
      { wch: 36 }, { wch: 40 }, { wch: 18 }, { wch: 14 }
    ];
    wsErr["!merges"] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 13 } }];
    XLSX.utils.book_append_sheet(wb, wsErr, "So_Tay_Thu_Sai_Socratic");

    // 6. Append Sheet 5: Tu_Vung_Socratic
    const wsVocab = XLSX.utils.aoa_to_sheet(vocabAoa);
    wsVocab["!cols"] = [
      { wch: 6 }, { wch: 24 }, { wch: 16 }, { wch: 30 },
      { wch: 28 }, { wch: 44 }, { wch: 42 }, { wch: 14 }
    ];
    wsVocab["!merges"] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 7 } }];
    XLSX.utils.book_append_sheet(wb, wsVocab, "Tu_Vung_Socratic");

    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    return new Blob([wbout], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  } catch (err) {
    console.error("Failed generating consolidated report:", err);
    return null;
  }
}

async function generateAARExcelBlob(logsArray, studentName, studentEmail) {
  return generateConsolidatedReportBlob(logsArray, studentName, studentEmail);
}

function buildAAREmailPayload(entry) {
  const weightedStr = entry.weighted_pct_display || formatWeightedPct(entry.weighted_pct);
  const perfStr = `Hiệu suất: ${weightedStr} (Đúng ${entry.correct_count} / ${entry.practiced_count} câu thực hành - Tỷ lệ đúng: ${entry.accuracy_pct}%)`;
  const subject = `[SAT AAR Report] ${entry.student_name} - ${entry.session_label} (${entry.sat_module}) - Hiệu suất: ${weightedStr} (${entry.correct_count}/${entry.practiced_count} câu)`;
  const bodyText = `Kính gửi thầy Mike Phạm,

Em xin gửi Báo cáo Phản tư Sau Buổi học (Chu trình AAR - OECD Learning Compass 2030):

[THÔNG TIN BUỔI HỌC & HIỆU SUẤT THỰC HÀNH]
- Học sinh: ${entry.student_name} (${entry.student_email})${entry.campus ? ` • Cơ sở: Vinschool ${entry.campus}` : ""}
- ${entry.session_label} | Ngày học: ${entry.date_display} | Nguồn: ${entry.test_title}
- Mô-đun SAT: ${entry.sat_module}
- HIỆU SUẤT BUỔI HỌC (TÍNH TRUNG BÌNH): ${weightedStr} (Đúng ${entry.correct_count}/${entry.practiced_count} câu)
- Chi tiết trọng số: Đúng Lần 1 (100%): ${entry.l1_correct} câu | Đúng Lần 2 (66,7%): ${entry.l2_correct} câu | Đúng Lần 3 (33,3%): ${entry.l3_correct} câu | Chưa đúng (0%): ${entry.missed_count} câu | Sổ thử & được: ${entry.error_log_count} thẻ

[1. DỰ ĐOÁN (ANTICIPATION)]
- Mục tiêu điểm số SAT: ${entry.student_target || formatTargetScoreLabel((App.studentState && App.studentState.student_target) || "1400+")}
- Tiêu chuẩn ISTE: ${String(entry.iste_standard || "").replace(/\s*\n\s*/g, " ")}
- Mục tiêu & Điểm kỳ vọng: ${entry.goal}
- Thách thức dự kiến: ${entry.challenge}

[2. HÀNH ĐỘNG (ACTION)]
- Công cụ & Kỹ thuật: ${entry.tools || "(Chưa nhập)"}
- Kết quả Thực tế & Minh chứng: ${entry.evidence}
- Mức độ làm chủ: ${entry.mastery || "(Chưa chọn)"}

[3. PHẢN TƯ (REFLECTION) & ĐÁNH GIÁ]
- Khoảng cách (Gap) & Nguyên nhân thử & được: ${entry.gap}
- Bài học chuyển hóa (Feed-forward): ${entry.feedforward}
- Cảm xúc & Tập trung: ${entry.emotion || "(Chưa chọn)"} | Trạng thái AAR: ${entry.status || "(Chưa chọn)"}

[CHỨNG CHỈ VI MÔ & HUY HIỆU ĐÃ ĐẠT (MICRO-CREDENTIALS)]
${Object.keys(App.badgesState?.unlocked || {}).map(id => {
  const b = (App.badgesDefinitions || []).find(x => x.id === id);
  const u = App.badgesState?.unlocked[id];
  return b ? `• ${b.icon} ${b.title}: ${u.name} (${u.tier.toUpperCase()})` : null;
}).filter(Boolean).join("\n") || "• In progress - working toward next micro-credentials"}

(Báo cáo chu trình AAR & Hiệu suất thực hành SAT chi tiết chuẩn OECD Learning Compass 2030).

Trân trọng,
${entry.student_name}`;

  return { subject, bodyText };
}

function launchMailClient(mailtoUrl) {
  if (!mailtoUrl) return;

  // 1. Direct invisible link click (highest priority for modern browser user-activation)
  try {
    const a = document.createElement("a");
    a.href = mailtoUrl;
    a.target = "_self";
    a.rel = "noopener noreferrer";
    a.style.position = "fixed";
    a.style.top = "-9999px";
    a.style.left = "-9999px";
    a.style.opacity = "0";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      try { a.remove(); } catch (e) {}
    }, 1000);
  } catch (err) {
    console.warn("Anchor dispatch error:", err);
  }

  // 2. Hidden iframe dispatch (essential for desktop Chrome / Firefox / Edge to trigger protocol handler without unloading page)
  try {
    let iframe = document.getElementById("aar-mailto-dispatch-frame");
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = "aar-mailto-dispatch-frame";
      iframe.style.position = "fixed";
      iframe.style.top = "-9999px";
      iframe.style.left = "-9999px";
      iframe.style.width = "1px";
      iframe.style.height = "1px";
      iframe.style.opacity = "0";
      iframe.style.border = "none";
      document.body.appendChild(iframe);
    }
    iframe.src = mailtoUrl;
  } catch (err) {
    console.warn("Iframe dispatch error:", err);
  }

  // 3. Fallback direct window location
  try {
    window.location.href = mailtoUrl;
  } catch (err) {}
}

function buildSafeMailtoUrl(to, cc, subject, fullBodyText, entry) {
  const encTo = to;
  const encCc = encodeURIComponent(cc || "");
  const encSubject = encodeURIComponent(subject || "");

  // If full body fits comfortably under 1850 chars total, use it directly
  const fullMailto = `mailto:${encTo}?cc=${encCc}&subject=${encSubject}&body=${encodeURIComponent(fullBodyText)}`;
  if (fullMailto.length <= 1850) {
    return fullMailto;
  }

  const truncateField = (str, maxChars = 100) => {
    if (!str) return "(Chưa nhập)";
    const clean = String(str).trim();
    return clean.length > maxChars ? clean.slice(0, maxChars) + "..." : clean;
  };

  const weightedStr = entry.weighted_pct_display || formatWeightedPct(entry.weighted_pct);
  const conciseBody = `Kính gửi thầy Mike Phạm,

Báo cáo Phản tư AAR Buổi học SAT (OECD 2030):
• Học sinh: ${entry.student_name} (${entry.student_email})
• ${entry.session_label} | Ngày: ${entry.date_display} | Đề: ${entry.test_title} | ${entry.sat_module}
• HIỆU SUẤT TRUNG BÌNH: ${weightedStr} (Đúng ${entry.correct_count}/${entry.practiced_count} câu)
• Chi tiết: L1 (100%): ${entry.l1_correct} | L2 (66,7%): ${entry.l2_correct} | L3 (33,3%): ${entry.l3_correct} | Chưa đúng: ${entry.missed_count} | Sổ thử & được: ${entry.error_log_count} thẻ

[1. DỰ ĐOÁN] Mục tiêu: ${truncateField(entry.goal, 90)} | Thách thức: ${truncateField(entry.challenge, 90)}
[2. HÀNH ĐỘNG] Minh chứng: ${truncateField(entry.evidence, 100)}
[3. PHẢN TƯ] Gap/Bẫy: ${truncateField(entry.gap, 100)}
• Bài học: ${truncateField(entry.feedforward, 100)}
• Cảm xúc: ${entry.emotion || "Tập trung"} | Trạng thái: ${entry.status || "Hoàn thành"}

(Toàn bộ nội dung chi tiết đã được tự động lưu vào bộ nhớ tạm của em).

Trân trọng,
${entry.student_name}`;

  const conciseMailto = `mailto:${encTo}?cc=${encCc}&subject=${encSubject}&body=${encodeURIComponent(conciseBody)}`;
  if (conciseMailto.length <= 1850) {
    return conciseMailto;
  }

  // Ultra-compact fallback if strings are exceptionally long:
  const ultraCompactBody = `Kính gửi thầy Mike Phạm,

Báo cáo Phản tư AAR SAT:
• Học sinh: ${entry.student_name} (${entry.student_email})
• ${entry.session_label} (${entry.date_display}) | ${entry.sat_module}
• HIỆU SUẤT: ${weightedStr} (Đúng ${entry.correct_count}/${entry.practiced_count} câu: L1 ${entry.l1_correct}, L2 ${entry.l2_correct}, L3 ${entry.l3_correct}, Sai ${entry.missed_count})
• Gap: ${truncateField(entry.gap, 60)}
• Feedforward: ${truncateField(entry.feedforward, 60)}

(Chi tiết đầy đủ đã được copy vào bộ nhớ tạm).
Trân trọng, ${entry.student_name}`;

  return `mailto:${encTo}?cc=${encCc}&subject=${encSubject}&body=${encodeURIComponent(ultraCompactBody)}`;
}

function triggerBlobDownload(blobUrl, filename) {
  if (!blobUrl) return;
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function submitAARReport() {
  const entry = collectAARFormEntry(true);
  if (!entry) return;

  const isEn = (App.currentLang === "en");
  if (DOM.btnAarSubmitSend) DOM.btnAarSubmitSend.disabled = true;
  if (DOM.aarSubmitSpinner) DOM.aarSubmitSpinner.classList.remove("hidden");
  if (DOM.aarSubmitBtnText) DOM.aarSubmitBtnText.textContent = isEn ? "Opening Email client..." : "Đang mở Email AAR...";

  try {
    // 1. Persist entry & reset cross-test session tracker for the reported timeframe
    App.aarLogs = [...(App.aarLogs || []), entry];
    App.lastAarReportAt = entry.created_at;
    if (App.sessionPracticedIds) App.sessionPracticedIds.clear();
    if (App.aarDateFilter === "all") {
      App.globalSessionItems = {};
    } else {
      const targetDate = (App.aarDateFilter === "today") ? getTodayIsoLocal() : App.aarDateFilter;
      if (App.globalSessionItems) {
        Object.keys(App.globalSessionItems).forEach(k => {
          const it = App.globalSessionItems[k];
          if (it && getLocalDateIsoFromTimestamp(it.practiced_at) === targetDate) {
            delete App.globalSessionItems[k];
          }
        });
      }
    }
    saveGlobalAARState();
    saveGlobalSessionTracker();
    incrementBadgeCounter("aar_completed_count");

    // 2. Build email payload & safe URL
    const { subject, bodyText } = buildAAREmailPayload(entry);
    const safeMailtoUrl = buildSafeMailtoUrl(AAR_TEACHER_RECIPIENTS, entry.student_email, subject, bodyText, entry);
    App.lastMailtoUrl = safeMailtoUrl;
    App.lastReportText = bodyText;
    App.lastAarSubject = subject;
    App.lastStudentEmail = entry.student_email;

    // 3. Automatically copy full report to clipboard immediately (synchronous user gesture!)
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(bodyText).catch(() => {});
    }

    // 4. SYNCHRONOUSLY launch mail client right now (preserving user activation!)
    launchMailClient(safeMailtoUrl);

    // 4b. Real-Time Telemetry Tracking for AAR Report Submission
    const aarFillDuration = Math.max(1, Math.round((Date.now() - (App.aarModalOpenTime || Date.now())) / 1000));
    if (window.SATTracker) {
      window.SATTracker.track("AAR_REPORT_SUBMIT", {
        session_label: entry.session_label,
        session_date: entry.date_display,
        sat_module: entry.sat_module,
        iste_standard: entry.iste_standard,
        target_score: entry.student_target,
        performance: `${entry.correct_count}/${entry.practiced_count} (${entry.weighted_pct_display || entry.accuracy_pct + '%'})`,
        correct_count: entry.correct_count,
        practiced_count: entry.practiced_count,
        accuracy_pct: entry.accuracy_pct,
        weighted_pct_display: entry.weighted_pct_display,
        l1_correct: entry.l1_correct,
        l2_correct: entry.l2_correct,
        l3_correct: entry.l3_correct,
        missed_count: entry.missed_count,
        error_log_count: entry.error_log_count,
        goal: entry.goal,
        challenge: entry.challenge,
        tools: entry.tools,
        evidence: entry.evidence,
        mastery: entry.mastery,
        gap: entry.gap,
        feedforward: entry.feedforward,
        emotion: entry.emotion,
        fill_duration_seconds: aarFillDuration
      }, {
        question: {
          q_label: entry.session_label,
          module_title: entry.sat_module
        },
        result: `BÁO CÁO AAR (${entry.correct_count}/${entry.practiced_count} • ${entry.weighted_pct_display || entry.accuracy_pct + '%'})`,
        duration: aarFillDuration
      });
    }

    // 5. Fire-and-forget server sync only on local Python backend
    if (isLocalPythonApiHost()) {
      try {
        fetch("/api/submit-aar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            student_name: entry.student_name,
            student_email: entry.student_email,
            campus: entry.campus,
            entry,
            logs: App.aarLogs,
            email_only: true
          }),
          keepalive: true
        }).catch(() => {});
      } catch (err) {}
    }

    // 6. Reset session draft inputs
    App.aarDraft = createEmptyAarDraft();
    saveGlobalAARDraft();
    if (DOM.aarInputGoal) DOM.aarInputGoal.value = "";
    if (DOM.aarInputChallenge) DOM.aarInputChallenge.value = "";
    if (DOM.aarInputTools) DOM.aarInputTools.value = "";
    if (DOM.aarSelectMastery) DOM.aarSelectMastery.value = "";
    if (DOM.aarInputGap) DOM.aarInputGap.value = "";
    if (DOM.aarInputFeedforward) DOM.aarInputFeedforward.value = "";
    if (DOM.aarSelectEmotion) DOM.aarSelectEmotion.value = "";
    if (DOM.aarSelectStatus) DOM.aarSelectStatus.value = "";
    syncAarAnticipationUI();

    // 7. Show Enhanced Success Modal with 1-click Webmail fallbacks
    closeAARModal();
    if (DOM.successModalTitle) DOM.successModalTitle.textContent = isEn ? "Email Application Triggered!" : "Đã Kích Hoạt Ứng Dụng Email!";
    if (DOM.successStatusText) {
      DOM.successStatusText.textContent = isEn
        ? `Your session report (${entry.correct_count}/${entry.practiced_count} correct - ${entry.weighted_pct_display || entry.accuracy_pct + '%'}) has been prepared. If your email app did not open automatically, choose a quick webmail button below:`
        : `Báo cáo buổi học (${entry.correct_count}/${entry.practiced_count} câu đúng - ${entry.weighted_pct_display || entry.accuracy_pct + '%'}) đã được chuẩn bị sẵn. Nếu ứng dụng Email chưa tự mở trên thiết bị của em, hãy chọn một trong các cách mở nhanh bên dưới:`;
    }
    if (DOM.successRecipientText) {
      DOM.successRecipientText.innerHTML = isEn
        ? `Sending to <code>v.sonpbh1@vinschool.edu.vn</code> &amp; <code>mikepham@baoan.ai.vn</code> (CC: <code>${escapeHtmlSafe(entry.student_email)}</code>)`
        : `Gửi tới <code>v.sonpbh1@vinschool.edu.vn</code> &amp; <code>mikepham@baoan.ai.vn</code> (CC: <code>${escapeHtmlSafe(entry.student_email)}</code>)`;
    }
    if (DOM.modalSubmitSuccess) DOM.modalSubmitSuccess.classList.remove("hidden");
  } finally {
    if (DOM.btnAarSubmitSend) DOM.btnAarSubmitSend.disabled = false;
    if (DOM.aarSubmitSpinner) DOM.aarSubmitSpinner.classList.add("hidden");
    if (DOM.aarSubmitBtnText) DOM.aarSubmitBtnText.textContent = isEn ? "✉️ Send AAR Email" : "✉️ Gửi email AAR";
  }
}

async function downloadConsolidatedCombinedExcel() {
  const currentEntry = collectAARFormEntry(false);
  const isEn = (App.currentLang === "en");
  const safeName = (
    (currentEntry && currentEntry.student_name ? currentEntry.student_name.trim() : "") ||
    (App.studentState && App.studentState.student_name ? String(App.studentState.student_name).trim() : "") ||
    (DOM.inputStudentName ? DOM.inputStudentName.value.trim() : "") ||
    (DOM.homeInputName ? DOM.homeInputName.value.trim() : "") ||
    "Hoc_Sinh"
  ).trim() || "Hoc_Sinh";
  const safeEmail = (
    (currentEntry && currentEntry.student_email ? currentEntry.student_email.trim() : "") ||
    (App.studentState && App.studentState.student_email ? String(App.studentState.student_email).trim() : "") ||
    (DOM.inputStudentEmail ? DOM.inputStudentEmail.value.trim() : "") ||
    ""
  ).trim();

  const btn = DOM.btnAarDownloadCombined || DOM.btnAarDownloadOnly;
  const textSpan = DOM.aarDownloadBtnText || (btn ? btn.querySelector("span:not(.spinner)") : null);
  const origText = textSpan ? textSpan.textContent : (isEn ? "📥 Export Full Report" : "📥 Xuất Báo Cáo Đầy Đủ");
  if (btn) btn.disabled = true;
  if (DOM.aarDownloadSpinner) DOM.aarDownloadSpinner.classList.remove("hidden");
  if (textSpan) textSpan.textContent = isEn ? "Generating consolidated report..." : "Đang tạo báo cáo tổng hợp...";

  try {
    const existingLogs = Array.isArray(App.aarLogs) ? [...App.aarLogs] : [];
    let exportLogs = existingLogs;
    if (currentEntry) {
      const already = existingLogs.some(it => it.created_at === currentEntry.created_at);
      if (!already) exportLogs = [...existingLogs, currentEntry];
    }

    const blob = await generateConsolidatedReportBlob(exportLogs, safeName, safeEmail);
    if (blob) {
      const safeFileStudent = safeName.replace(/[^a-zA-Z0-9\u00C0-\u1EF9_-]+/g, "_").replace(/^_+|_+$/g, "") || "Hoc_Sinh";
      const dateStamp = (new Date().toISOString().slice(0, 10)).replace(/-/g, "");
      const downloadFilename = `SAT_AAR_Consolidated_Report_${safeFileStudent}_${dateStamp}.xlsx`;
      const url = window.URL.createObjectURL(blob);
      triggerBlobDownload(url, downloadFilename);
      setTimeout(() => window.URL.revokeObjectURL(url), 1500);

      if (window.SATTracker) {
        const campus = normalizeCampusChoice(App.studentState && App.studentState.campus);
        window.SATTracker.track("EXPORT_EXCEL", {
          campus: campus || "Unassigned",
          student_pseudonym: getCurrentStudentPseudonym(campus),
          session_count: (App.aarLogs || []).length
        }, {
          campus: campus,
          result: "EXCEL_DOWNLOAD"
        });
      }
    } else {
      alert(isEn ? "Unable to generate consolidated report. Please try again." : "Không thể tạo file báo cáo tổng hợp. Vui lòng thử lại.");
    }
  } catch (err) {
    console.error("Error generating consolidated report:", err);
    alert((isEn ? "Error exporting report: " : "Lỗi khi xuất báo cáo tổng hợp: ") + (err.message || err));
  } finally {
    if (btn) btn.disabled = false;
    if (DOM.aarDownloadSpinner) DOM.aarDownloadSpinner.classList.add("hidden");
    if (textSpan) textSpan.textContent = origText;
  }
}

async function downloadAARExcelOnly() {
  return downloadConsolidatedCombinedExcel();
}

async function exportAllAARHistoryExcel() {
  return downloadConsolidatedCombinedExcel();
}

function renderAARHistoryList() {
  const logs = App.aarLogs || [];
  const isEn = (App.currentLang === "en");
  if (DOM.aarHistorySummary) {
    if (logs.length === 0) {
      DOM.aarHistorySummary.textContent = isEn ? "No AAR sessions recorded yet on this device." : "Chưa có buổi học AAR nào được lưu trên thiết bị này.";
    } else {
      const done = logs.filter(x => x.status === "Hoàn thành" || x.status === "Completed").length;
      const pct = Math.round((done / logs.length) * 100);
      DOM.aarHistorySummary.textContent = isEn
        ? `${logs.length} session(s) recorded • Completed AAR cycle: ${done}/${logs.length} (${pct}%)`
        : `Đã ghi nhận ${logs.length} buổi học • Hoàn thành chu trình AAR: ${done}/${logs.length} (${pct}%)`;
    }
  }
  if (!DOM.aarHistoryList) return;
  if (logs.length === 0) {
    DOM.aarHistoryList.innerHTML = isEn
      ? `<div style="text-align:center;padding:24px;color:#64748b;font-size:13px;">Complete your first AAR reflection in the <strong>New Session Report</strong> tab!</div>`
      : `<div style="text-align:center;padding:24px;color:#64748b;font-size:13px;">Hãy hoàn thiện báo cáo AAR đầu tiên ở tab <strong>Báo Cáo Buổi Học Mới</strong> nhé!</div>`;
    return;
  }

  DOM.aarHistoryList.innerHTML = [...logs].reverse().map(item => `
    <div class="aar-history-card">
      <div class="aar-history-card-top">
        <div>
          <strong>${escapeHtmlSafe(item.session_label)}</strong> • ${escapeHtmlSafe(item.date_display)} • <span style="color:#1e3a8a;font-weight:700;">${escapeHtmlSafe(item.sat_module)}</span>
        </div>
        <span class="aar-history-badge">${escapeHtmlSafe(item.status || (isEn ? "No status" : "Chưa chọn trạng thái"))} • ${isEn ? "Performance" : "Hiệu suất"}: ${item.weighted_pct_display || formatWeightedPct(item.weighted_pct)} (${isEn ? "Correct" : "Đúng"} ${item.correct_count}/${item.practiced_count})</span>
      </div>
      <div class="aar-history-meta">
        <div><strong>${isEn ? "Evidence:" : "Minh chứng:"}</strong> ${escapeHtmlSafe(item.evidence)}</div>
        <div><strong>${isEn ? "Gap:" : "Gap:"}</strong> ${escapeHtmlSafe(item.gap)}</div>
        <div><strong>${isEn ? "Feed-forward:" : "Feed-forward:"}</strong> ${escapeHtmlSafe(item.feedforward)}</div>
      </div>
    </div>
  `).join("");
}


// ============================================================================
// V2 UX UPGRADES: INTERACTIVE PASSAGE + HIGHLIGHTER, EXAM MODE, SMART AAR & BACKUP
// ============================================================================

/** Evaluate whether a student's MCQ or Grid-in response matches correct_answer. */
function evaluateChoiceCorrectness(q, choice) {
  if (!q || !choice) return false;
  if (q.is_grid_in) {
    const cleanUser = String(choice).replace(/\s+/g, "");
    const cleanAns = String(q.correct_answer || "").replace(/\s+/g, "");
    if (cleanUser === cleanAns) return true;
    try {
      const uVal = evalFraction(cleanUser);
      const aVal = evalFraction(cleanAns);
      return uVal !== null && aVal !== null && Math.abs(uVal - aVal) < 0.0001;
    } catch (_) {
      return false;
    }
  }
  return String(choice).trim().toUpperCase() === String(q.correct_answer || "").trim().toUpperCase();
}

/** Shared helper to create, persist, and optionally track an AAR error log entry. */
function buildAndStoreErrorLog(q, qState, trap, detail, notes = "", vocab = "", trackDuration = false) {
  const wrongAttempts = (qState.attempts || []).filter(
    a => String(a).toUpperCase() !== String(q.correct_answer || "").toUpperCase()
  );
  const newLog = {
    id: `err_${q.id}_${Date.now()}`,
    question_id: q.id,
    q_label: q.q_label || `Câu ${q.id}`,
    module: q.module_title || App.activeModuleCode || "",
    skill: q.topic || q.skill || "",
    date: new Date().toLocaleDateString("vi-VN"),
    wrong_attempts: wrongAttempts,
    correct_answer: q.correct_answer,
    root_cause: trap,
    trap_detail: detail,
    student_notes: notes,
    vocabulary: vocab,
    socratic_analysis: q.tier1_hint || q.level1_tip || "",
    status: "Đang theo dõi"
  };

  if (!App.studentState.error_logs) App.studentState.error_logs = [];
  App.studentState.error_logs.unshift(newLog);

  qState.error_logged = true;
  qState.needs_error_log = false;
  qState.needs_quick_log = false;
  qState.reviewAllHints = true;
  App.studentState.attempts[q.id] = qState;

  saveLocalState();
  updateErrorBadge();
  renderErrorLogs();

  const reflDuration = trackDuration
    ? Math.max(1, Math.round((Date.now() - (App.reflectionStartTime || Date.now())) / 1000))
    : 5;

  if (window.SATTracker) {
    window.SATTracker.track("AAR_ERROR_LOGGED", {
      trap: trap,
      detail: detail,
      notes: notes,
      vocab: vocab,
      wrong_attempts: newLog.wrong_attempts,
      correct_answer: newLog.correct_answer,
      reflection_duration_seconds: reflDuration
    }, {
      question: q,
      result: `LỖI: ${trap}`,
      duration: reflDuration
    });
  }
  return reflDuration;
}

/** True when user is actively taking the current module in Timed Exam Mode (not yet graded). */
function isExamUnsubmitted() {
  if (App.practiceMode !== "exam") return false;
  const modKey = App.activeModuleCode || "ALL";
  return !(App.studentState.exam_submitted && App.studentState.exam_submitted[modKey]);
}

/** Safely highlight saved text substrings inside a DOM container without raw HTML injection. */
function applyHighlightsToContainer(containerEl, highlightList) {
  if (!containerEl || !Array.isArray(highlightList) || highlightList.length === 0) return;
  const sorted = [...highlightList]
    .filter(h => h && h.text && h.text.trim().length >= 2)
    .sort((a, b) => b.text.length - a.text.length);

  sorted.forEach(item => {
    const target = item.text;
    const colorCls = item.color === "cyan" ? "rw-hl-cyan" : "rw-hl-yellow";
    const walker = document.createTreeWalker(containerEl, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && node.parentElement.closest("mark.rw-hl")) continue;
      const idx = node.nodeValue.indexOf(target);
      if (idx !== -1) {
        const before = document.createTextNode(node.nodeValue.slice(0, idx));
        const mark = document.createElement("mark");
        mark.className = `rw-hl ${colorCls}`;
        mark.dataset.hlText = target;
        mark.title = App.currentLang === "en" ? "Click to remove highlight" : "Bấm để xóa highlight này";
        mark.textContent = target;
        const after = document.createTextNode(node.nodeValue.slice(idx + target.length));
        const frag = document.createDocumentFragment();
        frag.appendChild(before);
        frag.appendChild(mark);
        frag.appendChild(after);
        node.parentNode.replaceChild(frag, node);
        break;
      }
    }
  });
}

/** Render interactive Passage & Prompt card (with Text 1 / Text 2 blocks and saved highlights). */
function renderPassageCard(q) {
  const card = document.getElementById("passage-card");
  const bodyEl = document.getElementById("passage-body-text");
  const promptEl = document.getElementById("passage-prompt-text");
  const visualEl = document.getElementById("passage-visual-note");
  const pageChip = document.getElementById("passage-pdf-page-chip");
  if (!card || !bodyEl || !promptEl) return;

  const isEn = (App.currentLang === "en");
  const isEqbActive = (App.activeTestId && App.activeTestId.startsWith("eqb"));
  const isExactPdfPage = (App.activeTestId && (App.activeTestId.includes("princeton") || isEqbActive));
  const displayPg = q.book_page || (q.pdf_page ? (isExactPdfPage ? q.pdf_page : q.pdf_page - 1) : 1);
  if (pageChip) {
    pageChip.textContent = isEn ? `PDF p.${displayPg}` : `Trang ${displayPg}`;
  }

  let rawPassage = (q.passage || "").trim();
  const rawPrompt = (q.prompt || q.question || "").trim();
  const isGenericPlaceholder = /^Xem văn bản trên trang đề thi PDF bên trái/i.test(rawPassage);
  if (isGenericPlaceholder) rawPassage = "";

  if (!rawPassage && !rawPrompt) {
    card.classList.add("hidden");
    return;
  }
  card.classList.remove("hidden");

  // Detect Quant graph/table visual cue prefix saved by parser
  let visualNote = "";
  const visualMatch = rawPassage.match(/^\[Dữ liệu Biểu đồ \/ Bảng biểu:[^\]]*\]\s*/i);
  if (visualMatch) {
    visualNote = isEn
      ? `📊 This question references a graph or table on PDF page ${displayPg} (left viewer).`
      : `📊 Câu này dùng biểu đồ/bảng số liệu tại trang PDF ${displayPg} (khung bên trái).`;
    rawPassage = rawPassage.slice(visualMatch[0].length).trim();
  }

  if (visualEl) {
    if (visualNote) {
      visualEl.textContent = visualNote;
      visualEl.classList.remove("hidden");
    } else {
      visualEl.classList.add("hidden");
      visualEl.textContent = "";
    }
  }

  const renderFormattedPassageHtml = (txt) => {
    return escapeHtml(String(txt || ""))
      .replace(/\[\[u\]\]/g, '<u class="rw-underlined">')
      .replace(/\[\[\/u\]\]/g, "</u>");
  };

  bodyEl.innerHTML = "";
  if (rawPassage) {
    bodyEl.classList.remove("hidden");
    const crossTextMatch = rawPassage.match(/^Text 1\s*\n([\s\S]*?)\n\nText 2\s*\n([\s\S]*)$/);
    if (crossTextMatch) {
      const makeTextBlock = (lbl, txt) => {
        const blk = document.createElement("div");
        blk.className = "passage-text-block";
        const tag = document.createElement("span");
        tag.className = "passage-text-tag";
        tag.textContent = lbl;
        const content = document.createElement("div");
        content.innerHTML = renderFormattedPassageHtml(txt.trim());
        blk.appendChild(tag);
        blk.appendChild(content);
        return blk;
      };
      bodyEl.appendChild(makeTextBlock("Text 1", crossTextMatch[1]));
      bodyEl.appendChild(makeTextBlock("Text 2", crossTextMatch[2]));
    } else {
      bodyEl.innerHTML = renderFormattedPassageHtml(rawPassage);
    }
    const savedHighlights = (App.studentState.highlights && App.studentState.highlights[q.id]) || [];
    applyHighlightsToContainer(bodyEl, savedHighlights);
  } else {
    bodyEl.classList.add("hidden");
  }

  if (rawPrompt) {
    promptEl.textContent = rawPrompt;
    promptEl.classList.remove("hidden");
  } else {
    promptEl.textContent = "";
    promptEl.classList.add("hidden");
  }
}

/** Save highlighted text snippet from current DOM selection inside #passage-body-text. */
function applyTextHighlightFromSelection(forcedColor = null) {
  const q = App.currentQuestion;
  const bodyEl = document.getElementById("passage-body-text");
  if (!q || !bodyEl) return;

  const sel = window.getSelection ? window.getSelection() : null;
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;

  const range = sel.getRangeAt(0);
  if (!bodyEl.contains(range.commonAncestorContainer)) return;

  const selectedText = sel.toString().replace(/\s+/g, " ").trim();
  if (selectedText.length < 2 || selectedText.length > 400) return;

  const color = forcedColor || App.activeHighlightColor || "yellow";
  if (!App.studentState.highlights) App.studentState.highlights = {};
  const list = (App.studentState.highlights[q.id] || []).filter(h => h && h.text !== selectedText);
  list.push({ text: selectedText, color: color });
  App.studentState.highlights[q.id] = list;

  try { sel.removeAllRanges(); } catch (_) {}
  saveLocalState();
  renderPassageCard(q);
}

/** Switch between Socratic Tutor Mode ("tutor") and Timed Bluebook Exam Mode ("exam"). */
function setPracticeMode(mode) {
  const cleanMode = mode === "exam" ? "exam" : "tutor";
  App.practiceMode = cleanMode;
  localStorage.setItem("bluebook_practice_mode", cleanMode);

  document.querySelectorAll(".mode-seg-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === cleanMode);
  });
  document.querySelectorAll(".hdr-mode-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === cleanMode);
  });

  if (document.body.classList.contains("in-practice") && App.currentQuestion) {
    renderCurrentQuestion();
  }
}

function updateExamProgressBar() {
  const progressText = document.getElementById("exam-mode-progress-text");
  if (!progressText || !App.questions) return;
  const selections = App.studentState.exam_selections || {};
  const answered = App.questions.filter(item => {
    const v = selections[item.id];
    return v !== undefined && v !== null && String(v).trim() !== "";
  }).length;
  const isEn = (App.currentLang === "en");
  progressText.textContent = isEn
    ? `Bluebook Exam Mode • Answered ${answered}/${App.questions.length}`
    : `Chế độ Thi thử Bluebook • Đã chọn ${answered}/${App.questions.length} câu`;
}

/** Manage Attempt Bar vs Exam Mode Bar, Exam Result Banner, and Hint Hiding during Exam Mode. */
function renderExamModeState(q, qState, isFinished) {
  const attemptBar = document.getElementById("attempt-bar");
  const examBar = document.getElementById("exam-mode-bar");
  const resultBanner = document.getElementById("exam-result-banner");
  const resultScore = document.getElementById("exam-result-score");
  const resultDetail = document.getElementById("exam-result-detail");
  const hintsAccordion = document.querySelector(".hints-accordion");
  const modKey = App.activeModuleCode || "ALL";
  const submittedInfo = App.practiceMode === "exam" && App.studentState.exam_submitted
    ? App.studentState.exam_submitted[modKey]
    : null;
  const unsubmittedExam = isExamUnsubmitted();
  const isEn = (App.currentLang === "en");

  if (attemptBar) attemptBar.classList.toggle("hidden", App.practiceMode === "exam");
  if (examBar) examBar.classList.toggle("hidden", !unsubmittedExam);
  if (hintsAccordion) hintsAccordion.classList.toggle("hidden", unsubmittedExam);
  if (DOM.statusAlert && unsubmittedExam) {
    DOM.statusAlert.className = "status-alert hidden";
  }

  if (unsubmittedExam) {
    updateExamProgressBar();
  }

  if (resultBanner) {
    if (submittedInfo) {
      resultBanner.classList.remove("hidden");
      if (resultScore) {
        resultScore.textContent = isEn
          ? `Bluebook Mock Score: ${submittedInfo.score}/${submittedInfo.total} (${submittedInfo.pct}%)`
          : `Kết quả Thi thử Module: ${submittedInfo.score}/${submittedInfo.total} câu đúng (${submittedInfo.pct}%)`;
      }
      if (resultDetail) {
        resultDetail.textContent = isEn
          ? "Scroll down to review Tier 3 solutions, logic mindmaps, or tag missed items for AAR."
          : "Em xem ngay lời giải chi tiết, sơ đồ tư duy bên dưới hoặc gắn nhãn câu sai vào Sổ Thử & Được.";
      }
    } else {
      resultBanner.classList.add("hidden");
    }
  }
}

/** Grade all questions in current module during Timed Bluebook Exam Mode and unlock Review. */
function submitExamModule() {
  if (!App.questions || App.questions.length === 0) return;
  const isEn = (App.currentLang === "en");
  const selections = App.studentState.exam_selections || {};
  const unansweredCount = App.questions.filter(q => !selections[q.id]).length;

  if (unansweredCount > 0) {
    const ok = confirm(isEn
      ? `You still have ${unansweredCount} unanswered question(s). Submit and grade this module now?`
      : `Vẫn còn ${unansweredCount} câu chưa chọn đáp án. Em chắc chắn muốn nộp bài và chấm điểm luôn không?`);
    if (!ok) return;
  }

  let correctCount = 0;
  App.questions.forEach(q => {
    const pick = selections[q.id] || "";
    const isCorrect = pick ? evaluateChoiceCorrectness(q, pick) : false;
    if (isCorrect) correctCount++;

    const prev = App.studentState.attempts[q.id] || {};
    const nextState = {
      ...prev,
      attempts: pick ? [pick] : [],
      status: isCorrect ? "mastered_l1" : "missed",
      efficiency: isCorrect ? 1.0 : 0.0,
      had_mistake: !isCorrect,
      needs_error_log: false,
      needs_quick_log: !isCorrect && !prev.error_logged,
      error_logged: !!prev.error_logged,
      reviewAllHints: true
    };
    App.studentState.attempts[q.id] = nextState;
    recordQuestionInGlobalSession(q, nextState);
  });

  const total = App.questions.length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const modKey = App.activeModuleCode || "ALL";
  if (!App.studentState.exam_submitted) App.studentState.exam_submitted = {};
  App.studentState.exam_submitted[modKey] = {
    score: correctCount,
    total: total,
    pct: pct,
    submittedAt: new Date().toISOString()
  };

  if (window.SATTracker) {
    window.SATTracker.track("EXAM_MODULE_SUBMIT", {
      module: modKey,
      score: correctCount,
      total: total,
      pct: pct
    });
  }

  pauseTimer();
  evaluateBadges(true);
  saveLocalState();
  renderCurrentQuestion();
}

/** Reset Exam Simulation state for the current module to allow another timed attempt. */
function retakeExamModule() {
  const modKey = App.activeModuleCode || "ALL";
  if (App.studentState.exam_submitted) {
    delete App.studentState.exam_submitted[modKey];
  }
  App.questions.forEach(q => {
    if (App.studentState.exam_selections) delete App.studentState.exam_selections[q.id];
    delete App.studentState.attempts[q.id];
  });
  saveLocalState();
  renderCurrentQuestion();
}

/** Log a quick 1-tap root cause tag without forcing a blocking modal popup. */
function logQuickErrorTag(trapLabel) {
  const q = App.currentQuestion;
  if (!q) return;
  const qState = App.studentState.attempts[q.id];
  if (!qState) return;
  const isEn = (App.currentLang === "en");
  const defaultDetail = isEn
    ? `Quick tagged (${trapLabel}) after self-correction on ${q.q_label || `Q${q.id}`}.`
    : `Ghi nhận nhanh (${trapLabel}) sau khi tự sửa câu ${q.q_label || `#${q.id}`}.`;

  buildAndStoreErrorLog(q, qState, trapLabel, defaultDetail, "", "", false);

  const savedBadge = document.getElementById("sqr-saved-badge");
  if (savedBadge) savedBadge.classList.remove("hidden");
  document.querySelectorAll("#sqr-pills .sqr-pill").forEach(p => {
    p.classList.toggle("selected", p.dataset.trap === trapLabel);
  });
}

/** Render inline 1-tap Quick Error Reflection and Key Strategy Takeaway strip when applicable. */
function renderQuickTakeawayAndSmartAar(q, qState, isFinished) {
  const sqrEl = document.getElementById("smart-quick-reflection");
  const savedBadge = document.getElementById("sqr-saved-badge");
  const qtEl = document.getElementById("quick-takeaway-card");
  const qtText = document.getElementById("qt-text");

  if (sqrEl) {
    const showQuick = isFinished && qState && qState.needs_quick_log && !qState.error_logged;
    sqrEl.classList.toggle("hidden", !showQuick);
    if (savedBadge) savedBadge.classList.add("hidden");
    document.querySelectorAll("#sqr-pills .sqr-pill").forEach(p => p.classList.remove("selected"));
  }

  if (qtEl && qtText) {
    const rawTip = (q.pro_tip || q.strategic_tip || "").trim();
    if (isFinished && rawTip) {
      qtText.textContent = rawTip;
      qtEl.classList.remove("hidden");
    } else {
      qtEl.classList.add("hidden");
      qtText.textContent = "";
    }
  }
}

/** Download all localStorage SAT progress & AAR logs as a portable JSON file. */
function exportProgressBackup() {
  const payload = {
    app: "vinschool-sat-team",
    exported_at: new Date().toISOString(),
    storage: {}
  };
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith("bluebook_")) {
      payload.storage[k] = localStorage.getItem(k);
    }
  }
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const dateTag = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `vinschool_sat_progress_backup_${dateTag}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/** Restore progress backup from a previously exported .json file cleanly. */
function importProgressBackup(file) {
  if (!file) return;
  const isEn = (App.currentLang === "en");
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(String(ev.target.result || ""));
      if (!parsed || !parsed.storage || typeof parsed.storage !== "object") {
        alert(isEn ? "Invalid backup file format." : "Tệp sao lưu không đúng định dạng hợp lệ.");
        return;
      }
      let restoredKeys = 0;
      Object.entries(parsed.storage).forEach(([k, v]) => {
        if (k.startsWith("bluebook_") && typeof v === "string") {
          localStorage.setItem(k, v);
          restoredKeys++;
        }
      });
      loadLocalState();
      updateModuleCardStats();
      renderExamSelectors();
      if (document.body.classList.contains("in-practice") && App.currentQuestion) {
        renderCurrentQuestion();
      }
      alert(isEn
        ? `✅ Restored progress backup (${restoredKeys} data records).`
        : `✅ Đã khôi phục thành công tiến độ từ tệp sao lưu (${restoredKeys} mục dữ liệu).`);
    } catch (err) {
      alert(isEn ? "Could not parse backup JSON file." : "Không thể đọc tệp JSON sao lưu.");
    }
  };
  reader.readAsText(file);
}

/** Wire up V2 event listeners once at startup. */
function initV2Enhancements() {
  // Sync initial Practice Mode UI
  setPracticeMode(App.practiceMode);

  document.querySelectorAll(".mode-seg-btn, .hdr-mode-btn").forEach(btn => {
    btn.addEventListener("click", () => setPracticeMode(btn.dataset.mode));
  });

  // Passage Card Highlighter & Collapse Controls
  const passageBody = document.getElementById("passage-body-text");
  const hlYellow = document.getElementById("btn-hl-yellow");
  const hlCyan = document.getElementById("btn-hl-cyan");
  const hlClear = document.getElementById("btn-hl-clear");
  const btnTogglePassage = document.getElementById("btn-toggle-passage");
  const btnPdfJump = document.getElementById("btn-passage-pdf-jump");

  const activateHlColor = (color) => {
    App.activeHighlightColor = color;
    if (hlYellow) hlYellow.classList.toggle("active", color === "yellow");
    if (hlCyan) hlCyan.classList.toggle("active", color === "cyan");
    applyTextHighlightFromSelection(color);
  };

  if (hlYellow) hlYellow.addEventListener("click", () => activateHlColor("yellow"));
  if (hlCyan) hlCyan.addEventListener("click", () => activateHlColor("cyan"));
  if (hlClear) {
    hlClear.addEventListener("click", () => {
      const q = App.currentQuestion;
      if (!q) return;
      if (App.studentState.highlights) delete App.studentState.highlights[q.id];
      saveLocalState();
      renderPassageCard(q);
    });
  }
  if (btnTogglePassage) {
    btnTogglePassage.addEventListener("click", () => {
      const bodyWrap = document.getElementById("passage-card-body");
      if (!bodyWrap) return;
      const collapsed = bodyWrap.classList.toggle("collapsed");
      btnTogglePassage.textContent = collapsed ? "▸" : "▾";
    });
  }
  if (btnPdfJump) {
    btnPdfJump.addEventListener("click", () => {
      const q = App.currentQuestion;
      if (window.innerWidth <= 900 || (window.innerWidth <= 1024 && window.innerHeight > window.innerWidth)) {
        setTabletPane("pdf");
      } else if (DOM.btnPdfExternal && q && q.pdf_page) {
        const msg = App.currentLang === "en"
          ? `PDF booklet is on the left pane (Page ${q.pdf_page}). Tip: Use "Open in New Tab" in the top bar for native browser #page search.`
          : `Đề PDF gốc nằm ở khung bên trái (Trang ${q.pdf_page}). Mẹo: Có thể bấm mở tab PDF mới ở thanh trên cùng nếu muốn cuộn nhanh theo số trang.`;
        if (DOM.pdfPageBadge) {
          DOM.pdfPageBadge.title = msg;
          DOM.pdfPageBadge.classList.add("input-error");
          setTimeout(() => DOM.pdfPageBadge.classList.remove("input-error"), 1200);
        }
      }
    });
  }
  if (passageBody) {
    passageBody.addEventListener("mouseup", () => applyTextHighlightFromSelection());
    passageBody.addEventListener("touchend", () => setTimeout(() => applyTextHighlightFromSelection(), 60));
    passageBody.addEventListener("click", (e) => {
      const mark = e.target.closest("mark.rw-hl");
      if (!mark || !App.currentQuestion) return;
      const sel = window.getSelection ? window.getSelection() : null;
      if (sel && !sel.isCollapsed) return;
      const txt = mark.dataset.hlText;
      const qid = App.currentQuestion.id;
      if (txt && App.studentState.highlights && Array.isArray(App.studentState.highlights[qid])) {
        App.studentState.highlights[qid] = App.studentState.highlights[qid].filter(h => h.text !== txt);
        saveLocalState();
        renderPassageCard(App.currentQuestion);
      }
    });
  }

  // Exam Mode Actions
  const btnSubmitExam = document.getElementById("btn-submit-exam-mode");
  const btnRetakeExam = document.getElementById("btn-exam-retake");
  if (btnSubmitExam) btnSubmitExam.addEventListener("click", submitExamModule);
  if (btnRetakeExam) btnRetakeExam.addEventListener("click", retakeExamModule);

  // Smart Inline 1-Tap Quick Error Tag Actions
  document.querySelectorAll("#sqr-pills .sqr-pill[data-trap]").forEach(btn => {
    btn.addEventListener("click", () => logQuickErrorTag(btn.dataset.trap));
  });
  const btnSqrModal = document.getElementById("btn-sqr-open-modal");
  if (btnSqrModal) {
    btnSqrModal.addEventListener("click", () => {
      if (App.currentQuestion) {
        const qState = App.studentState.attempts[App.currentQuestion.id];
        if (qState) openMandatoryReflectionModal(App.currentQuestion, qState);
      }
    });
  }

  // Backup / Restore JSON Progress
  const btnExportBackup = document.getElementById("btn-export-progress");
  const btnImportBackup = document.getElementById("btn-import-progress");
  const inputImportBackup = document.getElementById("input-import-progress");
  if (btnExportBackup) btnExportBackup.addEventListener("click", exportProgressBackup);
  if (btnImportBackup && inputImportBackup) {
    btnImportBackup.addEventListener("click", () => inputImportBackup.click());
    inputImportBackup.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        importProgressBackup(e.target.files[0]);
        e.target.value = "";
      }
    });
  }

  // Desmos 5 Quick Tricks Drawer Toggle
  const btnDesmosGuide = document.getElementById("btn-desmos-guide-toggle");
  const desmosSheet = document.getElementById("desmos-cheatsheet");
  if (btnDesmosGuide && desmosSheet) {
    btnDesmosGuide.addEventListener("click", (e) => {
      e.stopPropagation();
      desmosSheet.classList.toggle("hidden");
    });
  }

  // V2.1 Smart Readiness Pill & Smart AAR Plan Auto-Fill
  if (DOM.btnHomeReadiness) {
    DOM.btnHomeReadiness.addEventListener("click", () => {
      const missing = getMissingHomeSetupItems();
      if (missing.length > 0) {
        flagHomeFieldError(missing[0].el, missing[0].message);
      }
    });
  }
  if (DOM.btnSmartFillAar) {
    DOM.btnSmartFillAar.addEventListener("click", smartFillHomeAarPlan);
  }
  updateHomeSetupReadiness();
}

/** Extract clean 1-2 letter student initials for workspace avatar monogram. */
function getStudentInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "🎓";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** Display non-blocking inline status or validation alert inside Student Workspace. */
function showHomeInlineFeedback(message, type = "info", durationMs = 4200) {
  const box = DOM.homeInlineFeedback;
  if (!box) return;
  box.textContent = message;
  box.classList.remove("hidden", "is-error", "is-info");
  box.classList.add(type === "error" ? "is-error" : "is-info");
  if (window._homeInlineFeedbackTimer) clearTimeout(window._homeInlineFeedbackTimer);
  if (durationMs > 0) {
    window._homeInlineFeedbackTimer = setTimeout(() => {
      box.classList.add("hidden");
    }, durationMs);
  }
}

/** Inspect required home setup fields once to power both readiness pill & jump-to-missing focus. */
function getMissingHomeSetupItems() {
  const isEn = (App.currentLang === "en");
  const missing = [];
  const name = (DOM.homeInputName ? DOM.homeInputName.value.trim() : "") || App.studentState.student_name || "";
  const email = (DOM.homeInputEmail ? DOM.homeInputEmail.value.trim() : "") || App.studentState.student_email || "";
  const campus = normalizeCampusChoice(App.studentState.campus || "");
  const activeTarget = DOM.targetChipsContainer ? DOM.targetChipsContainer.querySelector(".target-chip.active") : null;
  const sessionIso = normalizeToIsoDate(DOM.homeAarSession ? DOM.homeAarSession.value.trim() : "");
  const draftMod = DOM.homeAarSatModule ? DOM.homeAarSatModule.value : "";
  const draftModCustom = DOM.homeAarSatModuleCustom ? DOM.homeAarSatModuleCustom.value.trim() : "";
  const draftIste = DOM.homeAarIste ? DOM.homeAarIste.value : "";
  const draftGoal = DOM.homeAarGoal ? DOM.homeAarGoal.value.trim() : "";
  const draftChallenge = DOM.homeAarChallenge ? DOM.homeAarChallenge.value.trim() : "";

  if (!name) {
    missing.push({ el: DOM.homeInputName, message: isEn ? "Please enter student name!" : "Vui lòng điền Họ và tên học sinh!" });
  }
  if (!email || !email.includes("@")) {
    missing.push({ el: DOM.homeInputEmail, message: isEn ? "Please enter a valid student email address!" : "Vui lòng điền chính xác Địa chỉ Email học sinh!" });
  }
  if (!campus) {
    missing.push({ el: DOM.campusChipsContainer, message: isEn ? "Please select your Vinschool Campus (Grand Park or Star City)!" : "Vui lòng chọn Cơ sở Vinschool (Grand Park hoặc Star City)!" });
  }
  if (!activeTarget) {
    missing.push({ el: DOM.targetChipsContainer, message: isEn ? "Please select a target score (1300+, 1400+ or 1500+)!" : "Vui lòng chọn Mục tiêu điểm số kỳ vọng (1300+, 1400+ hoặc 1500+)!" });
  }
  if (!sessionIso) {
    missing.push({ el: DOM.homeAarSession, message: isEn ? "Please select practice date in Session # before starting!" : "Vui lòng chọn ngày thực tập ở mục Buổi #!" });
  }
  if (!draftMod || draftMod.startsWith("--")) {
    missing.push({ el: DOM.homeAarSatModule, message: isEn ? "Please select the planned SAT module!" : "Vui lòng chọn Mô-đun SAT dự kiến luyện tập!" });
  } else if ((draftMod === "Khác (Tự nhập...)" || draftMod === "Other (Custom...)") && !draftModCustom) {
    missing.push({ el: DOM.homeAarSatModuleCustom, message: isEn ? "Please enter your custom SAT module/topic!" : "Vui lòng nhập tên Mô-đun SAT / chủ đề em dự kiến luyện tập!" });
  }
  if (!draftIste || draftIste.startsWith("--")) {
    missing.push({ el: DOM.homeAarIste, message: isEn ? "Please select the applicable ISTE standard for this session!" : "Vui lòng chọn Tiêu chuẩn ISTE áp dụng!" });
  }
  if (!draftGoal) {
    missing.push({ el: DOM.homeAarGoal, message: isEn ? "Please enter Lesson Goal & Target Score before starting!" : "Vui lòng điền Mục tiêu bài học & Điểm kỳ vọng!" });
  }
  if (!draftChallenge) {
    missing.push({ el: DOM.homeAarChallenge, message: isEn ? "Please enter Anticipated Challenges before starting!" : "Vui lòng điền Thách thức dự kiến!" });
  }
  return missing;
}

/** Keep Student Workspace header monogram, personalized greeting, and readiness badge synced live. */
function updateHomeSetupReadiness() {
  const isEn = (App.currentLang === "en");
  const name = (DOM.homeInputName ? DOM.homeInputName.value.trim() : "") || (App.studentState && App.studentState.student_name) || "";
  const campus = normalizeCampusChoice((App.studentState && App.studentState.campus) || "");
  const target = (App.studentState && App.studentState.student_target) || "";

  if (DOM.homeAvatarInitials) {
    DOM.homeAvatarInitials.textContent = getStudentInitials(name);
    DOM.homeAvatarInitials.classList.toggle("has-name", Boolean(name));
  }
  if (DOM.homeProfileGreeting) {
    if (name) {
      const summaryParts = [name];
      if (campus) summaryParts.push(campus);
      if (target) summaryParts.push(`🎯 ${target}`);
      DOM.homeProfileGreeting.textContent = summaryParts.join(" • ");
    } else {
      DOM.homeProfileGreeting.textContent = window.t ? window.t("student_greeting_empty") : (isEn ? "Enter your info once — saved locally on this device" : "Nhập 1 lần — tự động lưu cục bộ trên máy");
    }
  }

  const missing = getMissingHomeSetupItems();
  if (DOM.btnHomeReadiness && DOM.homeReadinessText) {
    const isReady = (missing.length === 0);
    DOM.btnHomeReadiness.classList.toggle("is-ready", isReady);
    DOM.btnHomeReadiness.classList.toggle("is-incomplete", !isReady);
    DOM.homeReadinessText.textContent = isReady
      ? (isEn ? "✓ Ready to Start" : "✓ Sẵn sàng vào bài")
      : (isEn ? `⚡ ${missing.length} step${missing.length > 1 ? "s" : ""} left` : `⚡ Còn ${missing.length} mục`);
  }
  if (missing.length === 0 && DOM.homeInlineFeedback && DOM.homeInlineFeedback.classList.contains("is-error")) {
    DOM.homeInlineFeedback.classList.add("hidden");
  }
}
window.updateHomeSetupReadiness = updateHomeSetupReadiness;

/** Fill only blank Pre-Session AAR fields tailored to the active exam, target score, and Error Log. */
function smartFillHomeAarPlan() {
  const isEn = (App.currentLang === "en");
  const target = (App.studentState && App.studentState.student_target) || "1400+";
  const testTitle = (App.activeTest && (isEn ? (App.activeTest.short_title_en || App.activeTest.short_title) : App.activeTest.short_title)) || "Digital SAT";
  const errCount = Array.isArray(App.studentState && App.studentState.errorLogs) ? App.studentState.errorLogs.length : 0;

  let filledCount = 0;

  if (DOM.homeAarSession && !normalizeToIsoDate(DOM.homeAarSession.value)) {
    DOM.homeAarSession.value = getTodayIsoLocal();
    filledCount++;
  }

  if (DOM.homeAarSatModule && (!DOM.homeAarSatModule.value || DOM.homeAarSatModule.value.startsWith("--"))) {
    const candidate = typeof detectDefaultAarModule === "function" ? detectDefaultAarModule() : "";
    const hasCandidate = candidate && Array.from(DOM.homeAarSatModule.options).some(o => o.value === candidate);
    if (hasCandidate) {
      DOM.homeAarSatModule.value = candidate;
    } else {
      const firstValid = Array.from(DOM.homeAarSatModule.options).find(o => !o.disabled && o.value);
      if (firstValid) DOM.homeAarSatModule.value = firstValid.value;
    }
    toggleCustomModuleField(DOM.homeAarSatModule, DOM.homeAarSatModuleCustom, false);
    filledCount++;
  }

  if (DOM.homeAarIste && (!DOM.homeAarIste.value || DOM.homeAarIste.value.startsWith("--"))) {
    const modChoice = DOM.homeAarSatModule ? DOM.homeAarSatModule.value : "";
    const autoIste = typeof getDefaultIsteForModule === "function" ? getDefaultIsteForModule(modChoice) : "";
    if (autoIste) {
      DOM.homeAarIste.value = autoIste;
      filledCount++;
    }
  }

  if (DOM.homeAarGoal && !DOM.homeAarGoal.value.trim()) {
    const pct = target === "1500+" ? "≥ 90%" : (target === "1300+" ? "≥ 75%" : "≥ 85%");
    DOM.homeAarGoal.value = isEn
      ? `Achieve ${pct} accuracy on ${testTitle} (${target} track); apply POOE elimination and highlight key evidence before choosing.`
      : `Đạt độ chính xác ${pct} ở ${testTitle} (mục tiêu ${target}); loại đáp án nhiễu (POOE) và highlight bằng chứng trước khi chọn.`;
    filledCount++;
  }

  if (DOM.homeAarChallenge && !DOM.homeAarChallenge.value.trim()) {
    const errPartEn = errCount > 0 ? `Revisit ${errCount} logged trap pattern(s) and ` : "";
    const errPartVi = errCount > 0 ? `Tránh lặp lại ${errCount} lỗi đã ghi trong Sổ Thử & Được và ` : "";
    DOM.homeAarChallenge.value = isEn
      ? `${errPartEn}manage pacing on dense paired/evidence items without rushing distractor wording.`
      : `${errPartVi}kiểm soát tốc độ ở các câu suy luận dài, đọc kỹ bẫy đối lập trước khi chốt đáp án.`;
    filledCount++;
  }

  captureHomeAarDraftFromInputs({ markDateUserSet: true, markModuleUserSet: true, markIsteUserSet: true });
  updateHomeSetupReadiness();

  const msg = filledCount > 0
    ? (isEn ? `✨ Smart-filled ${filledCount} empty session field(s) — customize anytime before starting!` : `✨ Đã gợi ý nhanh ${filledCount} mục còn trống — em có thể chỉnh sửa lại trước khi vào bài!`)
    : (isEn ? "✓ Pre-session plan fields are already filled." : "✓ Các mục kế hoạch trước buổi học đã được điền đủ.");
  showHomeInlineFeedback(msg, "info", 4000);
}
