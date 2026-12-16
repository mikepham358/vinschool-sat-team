/**
 * Digital SAT Bluebook App - Internationalization (i18n) Engine
 * Language versions: English (Default) & Vietnamese
 * Designed with Google & Lego UX Design Philosophy:
 * Minimalist, joyful, tactile, mirror-glazed, and crystal clear.
 */

window.I18N_TRANSLATIONS = {
  en: {
    // Brand & App Bar
    brand_title: "Digital SAT Practice Based on Learning Science",
    btn_aar: "AAR Report",
    btn_vocab_1000: "AceSAT: 1,000 Vocab",
    exam_picker_label: "🗓️ Active Exam:",
    lang_toggle_btn: "English",
    lang_toggle_alt: "VI",
    hero_eyebrow: "✨ DESIGNED FOR VINSCHOOL SAT TEAM",

    // Home Page Hero
    hero_tag: "AUTHENTIC DIGITAL SAT ECOSYSTEM",
    hero_desc: "Master every question with authentic test booklets, synchronized Google Drive PDF viewer, Desmos graphing calculator, Socratic 4-tier feedback, and reflective error logging.",
    btn_hero_drive_pdf: "📖 Open Test Booklet PDF (Google Drive)",
    btn_hero_launch_vocab: "📚 1,000 SAT Vocab Hub",
    btn_hero_vocab_flashcard: "⚡ Vocab Flashcards",

    // Symmetrical Anticipation (Goal & Challenge)
    hero_aar_anticipation_title: "2️⃣ Pre-Session Plan (AAR Cycle)",
    hero_aar_anticipation_desc: "Define your learning intentions and anticipate challenges before practicing to build strong metacognition.",
    home_aar_sync_badge: "💾 Auto-saved",
    btn_smart_fill_aar: "⚡ Smart Fill",
    ws_section_identity: "1️⃣ Student Profile & Settings",
    student_greeting_empty: "Enter your info once — saved locally on this device",
    goal_field_label: "Lesson Goal & Target Score *",
    goal_badge_label: "🎯 TARGET SCORE & GOAL",
    goal_placeholder: "e.g. Score ≥ 85% correct; master keyword trap detection & POOE elimination.",
    challenge_field_label: "Anticipated Challenge *",
    challenge_badge_label: "📓 ERROR LOG NOTEBOOK",
    challenge_btn_text: "Review Error Log",
    challenge_placeholder: "e.g. Long inference questions, pacing pressure, or complex Desmos graphing.",

    // Student Information Form
    student_form_title: "Student Information",
    student_form_desc: "Name and email stay local on your device for reports; opt-in telemetry sends only campus + student_pseudonym.",
    secure_badge: "🛡️ Local Profile • Opt-in Telemetry",
    label_student_name: "Student Full Name *",
    placeholder_student_name: "e.g. Mike Pham",
    label_student_email: "Student Email Address *",
    placeholder_student_email: "e.g. mikepham358@gmail.com",
    label_campus: "Vinschool Campus *",
    campus_select_placeholder: "-- Select Campus --",
    label_student_pseudonym: "Telemetry ID:",
    btn_rotate_pseudonym_title: "Rotate de-identified student_pseudonym",
    btn_consent_settings: "⚖️ Consent Gate",
    label_target_score: "Expected Target Score Level *",
    label_session_date: "Session # (Practice Date) *",
    label_sat_module: "Expected SAT Module *",
    label_iste_standard: "Applied ISTE Standard *",
    btn_start_practice: "Start SAT Practice Now 🚀",
    btn_view_guide: "📖 Rules & Guide",
    btn_home_review_errors: "📓 Review Socratic Error Log",
    error_badge_suffix: "errors",

    // Exams Hub & Filters
    exams_hub_tag: "DIGITAL SAT RESOURCE ECOSYSTEM",
    exams_hub_title: "Book Library & Practice Test Bank",
    exams_hub_desc: "Filter by <strong>🏛️ Question Bank (Suite)</strong>, <strong>📚 In-Depth Prep Books (Books)</strong>, or <strong>📝 Real Practice Tests (Tests)</strong>. Your name, email, and progress remain local on your device; if you opt in to live telemetry, only de-identified campus + pseudonym events sync for teacher support.",
    filter_all: "All Sources",
    filter_books: "Prep Books & Guides",
    filter_tests: "Real Timed Tests",
    filter_suite: "Question Bank (Suite)",
    btn_expand_all_tiers: "▾ Show All Tiers",
    btn_collapse_other_tiers: "▴ Active Tier Only",

    // Modules Section
    modules_section_tag: "EXAM STRUCTURE (4 MODULES)",
    modules_section_title: "Select a Module to Start Practicing",
    modules_section_desc: "You can practice each module independently or complete all 98 questions consecutively.",
    btn_enter_module: "Enter Module ➔",
    mod_rw1_title: "Reading & Writing: Module 1",
    mod_rw1_desc: "27 questions testing Words in Context, Text Structure, Inferences, and Standard English Conventions.",
    mod_rw2_title: "Reading & Writing: Module 2 (Harder)",
    mod_rw2_desc: "27 advanced questions with complex scientific passages, quantitative evidence, and cross-text synthesis.",
    mod_math1_title: "Math: Module 1",
    mod_math1_desc: "22 questions covering Linear Equations, Quadratics, Geometry, and Statistics with Desmos.",
    mod_math2_title: "Math: Module 2 (Advanced)",
    mod_math2_desc: "22 high-yield questions featuring non-linear modeling, coordinate geometry, and Grid-in SPR items.",
    time_rw: "⏱️ 32 Mins",
    time_math: "⏱️ 35 Mins",
    qs_count_27: "27 Questions",
    qs_count_22: "22 Questions",

    // AceSAT 1,000 Vocab Section on Home
    vocab_hub_tag: "DIGITAL SAT VOCABULARY HUB (ACESAT)",
    vocab_hub_title: "1,000 High-Yield SAT Vocabulary Words - 100 Word Lists",
    vocab_hub_desc: "Essential vocabulary curated from AceSAT to boost Reading & Writing scores. Integrated 3D flip flashcards, American voice audio (Web Speech API), and smart adaptive SAT trap quizzes.",
    vocab_stat_words: "Words",
    vocab_stat_lists: "Word Lists",
    vocab_stat_aced: "Aced Lists ★",
    vocab_quote: "\"Mastering academic context vocabulary is the golden key to unlocking 700+ scores on Digital SAT Reading & Writing.\"",
    vf_search_title: "Fast 1,000-Word Search",
    vf_search_desc: "Instantly search by English word or definition, opening directly into 3D cards.",
    vf_cards_title: "3D Flip Flashcards",
    vf_cards_desc: "Smooth tactile card flipping with Spacebar and arrow key navigation.",
    vf_quiz_title: "SAT Trap Practice Quiz",
    vf_quiz_desc: "Automatically draws 3 distractor definitions from other lists, awarding Aced! stars at 10/10.",

    // Features Highlights
    feat_desmos_title: "Official Desmos & Bluebook Tools",
    feat_desmos_desc: "Integrated official Desmos graphing calculator and College Board math formulas sheet.",
    feat_socratic_title: "4-Tier Socratic Progressive Hints",
    feat_socratic_desc: "Natural context clues on attempt 1, POOE structural elimination on attempt 2, and detailed core rationale on attempt 3.",
    feat_error_log_title: "Mandatory Socratic Error Log",
    feat_error_log_desc: "Automatically logs trial-and-error analysis and guides trap reflection before unlocking the next question.",
    feat_privacy_title: "Local Profile & Opt-In De-Identified Telemetry",
    feat_privacy_desc: "Name, email, and answers stay in your browser for Excel/email AAR reports. With your Law 91/2025/QH15 opt-in, only de-identified campus + student_pseudonym events sync to class Google Sheets.",

    // Footer
    footer_sources: "📚 Reference materials & question sources:",
    footer_teacher: "Teacher:",

    // V2 UX Upgrades (Backup, Modes, Passage Highlighter, Smart AAR, Desmos Tricks)
    label_progress_backup: "Local Progress Backup:",
    btn_export_backup: "Backup (.json)",
    btn_import_backup: "Restore",
    label_practice_mode: "Practice Mode",
    mode_tutor_full: "🎓 Socratic Tutor (3-Attempt Hints)",
    mode_exam_full: "⏱️ Bluebook Exam (Timed Mock)",
    mode_tutor_short: "🎓 Tutor",
    mode_exam_short: "⏱️ Exam",
    passage_card_title: "📄 Passage & Prompt",
    hl_yellow: "Highlight",
    hl_clear_title: "Clear all highlights on this question",
    btn_submit_exam: "Finish & Grade Module ➔",
    btn_exam_retake: "🔄 Retake Module",
    sqr_title: "⚡ 1-Tap Quick Error Tag (No popup needed — keep your flow):",
    sqr_saved: "✓ Saved to Error Log",
    sqr_careless: "🎯 Careless / Keyword Miss",
    sqr_concept: "🧠 Concept Gap",
    sqr_trap: "🪤 SAT Trap",
    sqr_pacing: "⏱️ Time Pressure",
    sqr_detail: "📝 Detailed Note",
    btn_desmos_guide: "💡 5 SAT Tricks",

    // Practice Header & Controls
    btn_home: "Home",
    timer_hide: "Hide",
    timer_show: "Show",
    session_counter_label: "questions",
    btn_reset: "Reset",
    btn_zen: "Zen",
    btn_dict: "Dictionary",
    btn_error_log: "Error Log",
    btn_badges: "Badges",
    btn_vocab_tool: "1,000 Vocab",
    btn_notebooklm: "NotebookLM",
    btn_ask_notebooklm_question: "Ask NotebookLM",
    btn_hint_notebooklm: "Ask Notebook => Ctrl + V",
    btn_ask_notebooklm_tooltip: "Auto-copy question context & launch Google NotebookLM",
    btn_scratchpad: "Scratchpad",
    btn_calc: "Desmos",
    btn_ref: "Math Formulas",
    btn_aar_header: "AAR",
    student_badge_default: "Student",
    input_student_name_ph: "Enter student name...",
    btn_strike_title: "Eliminate Option",
    tablet_pdf_tab: "📄 Test PDF Booklet",
    tablet_content_tab: "📝 Questions & Answers",
    btn_exit_zen: "✕ Exit Zen (Z)",
    response_instruction_default: "Read the question in the PDF booklet on the left and select the correct answer below:",
    pdf_page_prefix: "📖 This question is on",
    page_label: "Page",

    // Question Practice View
    question_of: "Question {cur} of {total}",
    mark_review: "Mark for Review",
    eliminate_options: "Eliminate Options (Alt+X)",
    btn_check_answer: "Check Answer (Enter)",
    btn_back: "Back",
    btn_next: "Next",
    choice_prefix: "Choice",
    gridin_placeholder: "Enter numeric answer...",
    mermaid_trigger_title: "Visual Logic Mindmap (Mermaid)",
    mermaid_trigger_btn: "Logic mindmap",

    // 4-Tier Socratic Hints
    tier1_title: "💡 Tier 1: Context Clues & Orientation",
    tier2_title: "🔍 Tier 2: Structural Clues & POOE Elimination",
    tier3_title: "🎯 Tier 3: Core Rationale & Detailed Solution",
    tier4_title: "✨ Tier 4: Strategic Tip & Desmos Shortcut",
    tier1_locked: "🔒 Complete Attempt 1 to unlock Context Clues orientation.",
    tier2_locked: "🔒 Complete Attempt 2 to unlock Structural Clues & POOE elimination.",
    tier3_locked: "🔒 Unlocked after 3 attempts or upon answering correctly.",
    tier4_locked: "🔒 Complete this question to unlock strategic pro-tips and shortcuts.",
    exp_correct_badge: "✅ CORRECT ANSWER",
    exp_wrong_badge: "❌ WHY INCORRECT / ELIMINATED",

    // Modals & Notebooks
    modal_error_log_title: "SOCRATIC ERROR LOG & REFLECTION NOTEBOOK",
    error_log_modal_title: "Socratic Error Log & Vocabulary Notebook",
    error_log_modal_desc: "Record exam traps, metacognitive reflections & new English vocabulary - Auto-saved on your device",
    error_log_search_ph: "Search by question, vocab, SAT trap, notes...",
    error_log_btn_add: "Add Note / New Vocab",
    error_log_scope_label: "View Scope:",
    error_log_scope_all: "🌐 Entire Exam",
    error_log_scope_current: "🎯 Current Test",
    chip_all: "All",
    chip_pending: "⏳ Pending Review",
    chip_tracking: "🔄 Under Tracking",
    chip_resolved: "✅ Mastered & Resolved",
    add_panel_title: "➕ New Note / Error Log",
    add_panel_trap_label: "1. SAT Trap Category",
    add_panel_trap_ph: "-- Select SAT trap category --",
    add_panel_detail_label: "2. Trial-and-Error Analysis & Key Takeaway (Required)",
    add_panel_detail_ph: "Why did you pick that option? What clue did you overlook? What will you look out for next time? (Min 5 chars)",
    add_panel_notes_label: "3. 📝 Quick Thinking Notes (Optional)",
    add_panel_notes_ph: "e.g. Underline keywords, watch out for contrast transitions...",
    add_panel_status_label: "4. Status",
    add_panel_vocab_label: "5. 📖 New English Vocabulary / Terms (Optional)",
    add_panel_vocab_ph: "e.g. ubiquitous (adj) = omnipresent; refute (v) = disprove; conjecture (n) = speculation...",
    btn_save_notebook: "💾 Save to Notebook",

    // Mandatory Reflection Modal
    refl_title: "MANDATORY ERROR REFLECTION (AAR)",
    refl_topic_label: "Topic:",
    refl_module_label: "Module:",
    refl_step1: "Status & Deltas",
    refl_step2: "SAT Trap Triage",
    refl_step3: "Lessons & Notes",
    refl_sec1_title: "🎯 Phase 1: Reconcile Error Deltas",
    refl_correct_ans_lbl: "Official Test Answer",
    refl_wrong_ans_lbl: "Incorrect Choices Selected",
    refl_sec2_title: "🏷️ Phase 2: Root Cause Analysis & Action Plan",
    refl_trap_lbl: "1. Classify the encountered SAT trap",
    refl_trap_ph: "-- Select SAT trap category to tag Kanban --",
    refl_detail_lbl: "2. Error Analysis & Action Item Takeaway",
    refl_detail_ph: "Why did you pick that choice? What clue was missed, and what strategy will you apply next time? (Min 5 characters)",
    refl_notes_lbl: "3. 📝 Quick Thinking Tip",
    refl_notes_ph: "e.g. Underline keywords, watch out for opposite transitions...",
    refl_vocab_lbl: "4. 📖 Vocabulary / Terms",
    refl_vocab_ph: "e.g. repudiate (v) = reject; ephemeral (adj) = short-lived...",
    btn_save_reflection: "💾 Save Reflection & Unlock Next Question ➔",

    // AAR Modal
    aar_modal_title: "📝 Post-Session After Action Review (AAR) Report",
    aar_modal_subtitle: "OECD Learning Compass 2030 & ISTE Standards • Synchronized practice performance",
    aar_tab_new: "✍️ New Session Report",
    aar_tab_history: "📚 Saved AAR History",
    aar_lbl_date_filter: "📅 Report Timeframe / Date:",
    aar_date_today: "🌟 Today",
    aar_date_all: "🌐 All Dates",
    aar_sec0_title: "0️⃣ SESSION METADATA",
    aar_lbl_session: "Session #",
    aar_lbl_date: "Practice Date",
    aar_lbl_module: "SAT Module",
    aar_ph_custom_module: "Enter module / topic / book name...",
    aar_sec1_title: "1️⃣ STAGE 1: ANTICIPATION (PRE-SESSION PLANNING)",
    aar_lbl_iste: "Applied ISTE Standard",
    aar_lbl_goal: "Lesson Goal & Target Score",
    aar_lbl_challenge: "Anticipated Challenge",
    btn_aar_pull_errors: "📋 Import from Error Log",
    aar_sec2_title: "2️⃣ STAGE 2: ACTION (DURING PRACTICE)",
    aar_lbl_tools: "Tools & Techniques Applied",
    aar_lbl_mastery: "Mastery Level",
    aar_lbl_evidence: "Actual Performance & Evidence (Correct Count / Total Questions)",
    aar_sec3_title: "3️⃣ STAGE 3: REFLECTION (POST-SESSION EVALUATION)",
    aar_lbl_gap: "Performance Gap & Root Causes",
    aar_lbl_feedforward: "Actionable Feed-Forward for Next Session",
    aar_lbl_emotion: "Emotion & Focus Level",
    aar_lbl_status: "AAR Cycle Status",
    aar_recipients_title: "AAR Report will be delivered to:",
    btn_aar_submit_send: "✉️ Submit AAR via Email",
    btn_aar_download_combined: "📥 Export Full Report",
    btn_aar_copy_text: "📋 Copy Report",
    btn_aar_reset_form: "🗑️ Clear Form",
    aar_history_title: "AAR Reflection History Log",
    aar_history_empty: "No AAR sessions recorded yet on this device.",

    // Mermaid Mindmap Modal
    mermaid_modal_tag: "📊 VISUAL LOGIC MINDMAP",
    mermaid_modal_title: "Visual Logic Mindmap & Elimination Rationale",
    mermaid_modal_subtitle: "Visualizing question structure, core principles, and College Board thinking strategies",
    mermaid_btn_zoom_reset: "↺ Fit View",
    mermaid_btn_fs: "Fullscreen",
    mermaid_hint: "🖐️ Click & drag to pan • 🔍 Scroll or pinch-to-zoom • Double-click to reset view",

    // AceSAT Vocab Modal
    acesat_modal_title: "AceSAT - 1,000 High-Yield SAT Vocabulary Hub",
    acesat_modal_subtitle: "100 standardized word lists • 3D tactile flashcards • Adaptive practice quizzes & American voice audio",
    acesat_lbl_list: "List:",
    acesat_ph_search: "Quick search across 1,000 words...",
    acesat_tab_practice: "🎴 3D Flashcards",
    acesat_tab_test: "⚡ Practice Quiz",
    acesat_tab_search: "🔍 Search Dictionary",
    acesat_btn_shuffle: "🔀 Shuffle",
    acesat_btn_flip: "🔄 Flip Card",
    acesat_btn_speak: "Audio pronunciation",

    // Feedback & Reset Modal
    fb_btn_floating: "Feedback & Bug Report",
    fb_modal_title: "Send Feedback & Suggestions",
    fb_modal_subtitle: "Your feedback will be automatically logged into the Vinschool SAT Team GitHub Logbook",
    fb_tab_new: "📝 Submit Feedback",
    fb_tab_history: "📋 GitHub Logbook",
    reset_modal_title: "Reset Test Progress?",
    reset_modal_desc: "This will clear your answers and attempt history for the current test. Your cumulative error logs and earned badges will be safely preserved.",
    btn_confirm_do_reset: "🔄 Confirm Reset Test Progress",
    btn_cancel: "Cancel",
    btn_close: "Close",

    // Micro-Credentials Banner
    badges_title: "Micro-Credentials Showcase",
    btn_explore: "Explore",

    // Zen Toolbar & Split Screen
    zen_calc_title: "Quick open Desmos Calculator",
    zen_dict_title: "Quick open Cambridge Dictionary",
    split_divider_title: "Drag to adjust split screen width",

    // Attempt Slots & Scoring
    slot_attempt_1: "Attempt 1",
    slot_attempt_2: "Attempt 2",
    slot_attempt_3: "Attempt 3",
    eff_badge_label: "Efficiency:",
    alert_text_default: "Verification Result",

    // Cambridge Dictionary Modal
    dict_modal_header: "📖 Cambridge Dictionary | SAT Vocabulary Lookup",
    dict_aria_label: "Cambridge Dictionary",
    dict_search_ph: "Search English word (e.g. bolster, ambiguous)...",
    dict_btn_search: "Search",
    dict_chips_lbl: "🎯 Common SAT Words:",
    dict_welcome_title: "Cambridge Dictionary Official Vocabulary Lookup",
    dict_welcome_desc: "Enter a word into the search box or click any high-frequency SAT word above to view definitions, audio pronunciation, part of speech, and authentic examples.",
    dict_welcome_tip: "💡 <strong>Tip:</strong> Definitions appear on the left; use the right panel to quickly record words into your personal vocab notebook!",
    dict_btn_open_saved: "📝 Open My Vocab Notebook",
    dict_loading_text: "Searching Cambridge Dictionary...",
    dict_error_title: "No word found",
    dict_error_desc: "Please check your spelling or search directly on official Cambridge Dictionary.",
    dict_btn_fallback: "Open on Cambridge Dictionary ↗",
    dict_panel_heading: "Save Word to Vocab Notebook",
    dict_btn_saved_notes: "📚 Saved Words",
    dict_lbl_word: "Vocabulary Word (Word)",
    dict_ph_word: "e.g. bolster",
    dict_lbl_pos: "Part of Speech & Phonetics",
    dict_ph_pos: "e.g. verb • /ˈboʊl.stɚ/",
    dict_lbl_meaning: "Definition & SAT Context Notes",
    dict_ph_meaning: "Enter definition, SAT trap analysis, collocations, or example sentence...",
    dict_btn_save: "💾 Save to Vocab Notes",
    dict_toast_saved: "✓ Saved to personal vocab notebook!",
    dict_drawer_title: "📖 My Vocab Notebook",
    dict_btn_export: "📥 Export Excel",
    dict_btn_close_drawer: "✕ Close",

    // Math Reference Sheet Modal
    ref_modal_header: "College Board Digital SAT Math Reference Sheet",
    ref_header_sub: "Official Bluebook Plane Geometry, Special Right Triangles & 3D Volume Formulas",
    ref_chip_all: "All Formulas",
    ref_chip_plane: "2D & Pythagorean",
    ref_chip_special: "Special Triangles",
    ref_chip_volume: "3D Volume",
    ref_chip_facts: "Angle & Circle Facts",
    ref_sec1_title: "PLANE GEOMETRY & PYTHAGOREAN THEOREM",
    ref_sec1_badge: "4 Core Formulas",
    ref_sec2_title: "SPECIAL RIGHT TRIANGLES",
    ref_sec2_badge: "2 High-Yield Ratios",
    ref_sec3_title: "3D VOLUME FORMULAS",
    ref_sec3_badge: "5 Official Solids",
    ref_sec4_title: "ANGLE & CIRCLE ESSENTIAL FACTS",
    ref_sec4_badge: "3 Fundamental Rules",
    ref_lbl_area: "Area",
    ref_lbl_circumference: "Circumference",
    ref_lbl_hypotenuse: "Hypotenuse",
    ref_lbl_volume: "Volume",

    // Scratchpad Whiteboard
    scratch_header_title: "Hold & drag to move whiteboard",
    scratch_pen_title: "Freehand Pen mode (Mouse or iPad stylus)",
    scratch_text_title: "Textbox mode (Click canvas to place textbox)",
    scratch_add_box_title: "Create Textbox instantly",
    scratch_clear_title: "Clear all drawings and textboxes",
    scratch_close_title: "Close Whiteboard",
    scratch_pen_lbl: "✏️ Pen",
    scratch_textbox_lbl: "🔤 Textbox",
    scratch_add_tb_lbl: "+ Textbox",
    scratch_clear_lbl: "🗑️ Clear",

    // Onboarding Guide Modal
    guide_modal_title: "📖 Bluebook Practice Rules & Guidelines",
    guide_modal_h2: "Rules & Test Tools",
    guide_step1_title: "Module Timing",
    guide_step1_desc: "Each RW Module: <strong>32 minutes</strong> (27 questions). Each Math Module: <strong>35 minutes</strong> (22 questions). Live countdown timer with <em>Hide</em> feature matching the authentic exam.",
    guide_step2_title: "Google Drive Test Booklets",
    guide_step2_desc: "The left PDF viewer links directly to authentic test booklets; the top-right indicator shows <strong>📖 Page X</strong> for rapid navigation.",
    guide_step3_title: "Official Test Tools",
    guide_step3_desc: "Access the embedded <strong>Desmos Calculator</strong>, <strong>Math Reference Sheet</strong>, and <strong>Scratchpad Whiteboard</strong> anytime from the top bar.",
    guide_step4_title: "3-Attempt Scored Practice & Hints",
    guide_step4_desc: "Attempt 1 gives <strong>100%</strong> credit. If incorrect, Socratic hints unlock for Attempt 2 (<strong>66.7%</strong>) and Attempt 3 (<strong>33.3%</strong>) without spoiling the answer.",
    guide_step5_title: "Mandatory Error Reflection",
    guide_step5_desc: "When an answer is missed, log the trap category and reflective action plan into the Error Notebook before advancing.",
    guide_step6_title: "Cross-Session Tracking & AAR Report",
    guide_step6_desc: "Question counter tracks total progress across books. Click <strong>📝 AAR</strong> at the end of your session to summarize performance and email your report!",
    guide_btn_close: "✕ Close Guide",
    guide_btn_start: "Start Practicing Now 🚀",

    // Feedback Modal
    fb_lbl_category: "Feedback Category *",
    fb_lbl_priority: "Priority Level *",
    fb_lbl_context: "Location / Question Context",
    fb_lbl_content: "Detailed Message *",
    fb_ph_content: "Describe the issue you encountered, which question had an ambiguity, or your suggestion...",
    fb_lbl_name: "Student Full Name / Sender",
    fb_ph_name: "e.g. Mike Pham",
    fb_lbl_email: "Follow-up Email",
    fb_btn_submit: "🚀 Submit Feedback & Sync to GitHub",
    fb_success_title: "Thank you! Your feedback has been received",
    fb_success_desc: "Data has been recorded locally and is syncing to GitHub.",
    fb_btn_view_gh: "📖 View Log on GitHub ↗",
    fb_btn_send_more: "➕ Send Another Feedback",
    fb_history_desc: "Logged feedback stored in <code>FEEDBACK_LOG.md</code> on GitHub:",
    fb_btn_open_gh: "🐙 Open on GitHub ↗",

    // Mermaid Mindmap Controls
    mm_zoom_out_title: "Zoom Out (Scroll Down / Pinch)",
    mm_zoom_in_title: "Zoom In (Scroll Up / Spread)",
    mm_fullscreen_title: "Fullscreen (F11)",
    mm_close_title: "Close Mindmap (Esc)",

    // AceSAT Vocab Modal Templates
    acesat_flashcard_hint: "Card 1 / 10 • Tap card or press Space to flip • Arrow keys to switch",
    acesat_btn_shuffle_title: "Shuffle card order",
    acesat_btn_shuffle_text: "🔀 Shuffle",
    acesat_btn_flip_title: "Flip card to view definition",
    acesat_btn_flip_text: "🔄 Flip Card",
    acesat_card_badge_sat: "📘 SAT VOCABULARY",
    acesat_card_speak_front: "Listen pronunciation (Key S)",
    acesat_card_academic_tag: "Academic • Digital SAT Reading & Writing",
    acesat_card_flip_hint: "Tap card or press <strong>Space</strong> to view definition",
    acesat_card_badge_def: "💡 DEFINITION & CONTEXT",
    acesat_card_counter_def: "SAT Meaning",
    acesat_card_speak_back: "Listen word & definition",
    acesat_card_tip: "🎯 <em>SAT Tip: Commonly appears in Context Clues and text structure questions.</em>",
    acesat_card_flip_back_hint: "Tap card to flip back to word",
    acesat_card_prev: "‹ Previous (←)",
    acesat_card_mastery: "Mark Mastered",
    acesat_card_next: "Next (→) ›",
    acesat_quiz_hint: "Question 1 / 10 • Choose the most accurate definition",
    acesat_quiz_answered: "0/10 Answered",
    acesat_quiz_eyebrow: "Choose the correct definition for:",
    acesat_quiz_prev: "‹ Previous Question",
    acesat_quiz_next: "Next Question ›",
    acesat_res_excellent_title: "EXCELLENT! ACED 10/10!",
    acesat_res_excellent_desc: "You completed this vocabulary list. The ★ Aced badge has been recorded!",
    acesat_res_heading: "Quiz Results",
    acesat_res_desc: "Review your mistakes below to reinforce long-term memory.",
    acesat_res_details_btn: "📋 Review Detailed Answers",
    acesat_res_retake_btn: "🔄 Retake Quiz",
    acesat_res_next_list_btn: "Move to Next List ›",
    acesat_search_title: "Quick Search 1,000 SAT Words",
    acesat_search_hint: "Instant search by English word or definition keyword",

    // AAR Success Modal
    aar_success_title: "Email Application Triggered!",
    aar_btn_relaunch_mail: "🚀 Open Default Email App",
    aar_btn_open_gmail: "📧 Open Gmail Web ↗",
    aar_btn_open_outlook: "🏢 Open Outlook Web ↗",
    aar_btn_copy_report: "📋 Copy Full Report",

    // Google NotebookLM Integration
    notebooklm_modal_title: "Google NotebookLM • Socratic Prompt Library & Smart Guide",
    notebooklm_modal_desc: "Material Design 3 Workspace • Teacher Mike's SAT Curriculum Library & Socratic Mentorship",
    notebooklm_tab_library: "📚 Socratic Prompt Library",
    notebooklm_tab_guide: "🚀 Smart Guide & Pro Tips",
    notebooklm_tab_context: "📋 Current Question & Split-Dock",
    notebooklm_strip_status: "🟢 Authentic Library: Erica Meltzer + College Panda + Princeton Review (Active)",
    notebooklm_filter_all: "All Topics (12)",
    notebooklm_filter_rw: "📖 Reading & Writing",
    notebooklm_filter_math: "📐 Math & Desmos",
    notebooklm_filter_traps: "🎯 SAT Traps & POOE",
    notebooklm_filter_socratic: "🧠 Socratic 'Trial & Error'",
    notebooklm_search_ph: "Search prompts (e.g. Desmos, Erica Meltzer, Traps, Vocab)...",
    notebooklm_btn_copy_card: "📋 Copy Prompt",
    notebooklm_btn_combine_card: "🧩 Combine with Question",
    notebooklm_toast_copied: "✅ Prompt copied to Clipboard!",
    notebooklm_toast_combined: "✅ Combined prompt & question copied to Clipboard!",
    notebooklm_guide_banner_title: "Smart Socratic Assistant • Authentic SAT Source Library",
    notebooklm_guide_banner_desc: "NotebookLM is preloaded with Teacher Mike's full SAT curriculum (Erica Meltzer, College Panda, Princeton Review). It guides you with multi-tier Socratic questions and exact page citations under the 'Trial & Error' spirit.",
    notebooklm_status_copied: "Question context copied to Clipboard!",
    notebooklm_instruction: "A dedicated NotebookLM window has been opened. Simply press Ctrl+V (or Cmd+V) into the chat box to get source citations from Teacher Mike's SAT library!",
    notebooklm_btn_open_now: "Dock & Open on Right ↗",
    notebooklm_btn_copy_prompt: "Copy Current Question",
    notebooklm_btn_settings: "Configure Notebook URL",
    notebooklm_settings_label: "Teacher Mike's Shared NotebookLM URL:",
    notebooklm_btn_save_url: "Save URL",
    notebooklm_prompt_preview_label: "Prompt Preview (Auto-Generated):",
    notebooklm_template_title: "💡 Smart Prompt Templates (Click to Copy):",
    notebooklm_tpl_traps: "🎯 Analyze subtle SAT traps in this question",
    notebooklm_tpl_rules: "📖 Cite book page & grammar rule in Erica Meltzer",
    notebooklm_tpl_desmos: "📐 Optimal College Panda formula & Desmos shortcut",
    notebooklm_tpl_socratic: "💡 Give me 2 counter-questions to verify my answer",
    notebooklm_companion_title: "Right-Docked Companion Window",
    notebooklm_companion_desc: "NotebookLM opens snapped to the right half of your screen for a true side-by-side split-screen workflow.",
    notebooklm_tech_badge: "Security Policy (X-Frame-Options)",
    notebooklm_tech_note: "Google enforces X-Frame-Options: DENY on NotebookLM, which blocks direct iframe embedding. Our Right-Docked Split Window delivers the safest, native Google Workspace experience.",
    notebooklm_step1: "1. Window docks to the right 50% of screen",
    notebooklm_step2: "2. Press Ctrl+V (or Cmd+V) in the chat",
    notebooklm_step3: "3. Explore multi-tier Socratic cues & deduce the answer",
    notebooklm_btn_dock_action: "Activate Right-Docked Window",
    notebooklm_diag_left: "Bluebook SAT (Left)",
    notebooklm_diag_right: "NotebookLM (Right)",

    // Google Sheets Live Telemetry
    telemetry_modal_title: "Vinschool SAT Team • Live Google Sheets Telemetry",
    telemetry_modal_desc: "Real-time interaction tracking into Google Sheet 'Vinschool SAT Team - Live Telemetry'",
    telemetry_open_sheet: "📊 Open Google Sheets Spreadsheet ↗",
    telemetry_btn_save: "💾 Save Webhook",
    telemetry_btn_ping: "⚡ Send Test Ping",
    telemetry_status_unconnected: "Webhook Not Connected",
    telemetry_status_connected: "Connected & Real-Time Syncing",
    telemetry_status_testing: "Sending Test Ping...",
    telemetry_toast_saved: "✅ Saved Telemetry Webhook URL!",
    telemetry_toast_empty: "⚠️ Please enter a valid Google Apps Script Webhook URL",

    // Personal Data Consent Gate (Luật BVDLCN 91/2025/QH15)
    consent_modal_title: "Personal Data Protection & Telemetry Consent (Law 91/2025/QH15)",
    consent_modal_subtitle: "Transparent data split • De-identified student_pseudonym separated from name & email",
    consent_status_pending: "Status: Not decided yet — Live Telemetry is currently OFF.",
    consent_local_card_title: "💻 1. Local Browser Only (On This Device)",
    consent_local_card_desc: "Your <strong>Full Name</strong>, <strong>Email</strong>, practice answers, Error Notebook, and AAR drafts are saved locally in <code>localStorage</code> to export <code>.xlsx</code> files and open your email app (<code>mailto:</code>) only when you click Send.",
    consent_telemetry_card_title: "📊 2. Opt-In De-Identified Live Telemetry",
    consent_telemetry_card_desc: "Sent to teacher Google Sheets <strong>only if you opt in</strong>: transmits <strong>Campus</strong> (<strong id=\"consent-campus-preview\">--</strong>), <strong>student_pseudonym</strong> (<code id=\"consent-pseudonym-preview\">VS-STU-......</code>), question pace (s), attempts, traps &amp; saved words. <strong>Zero Name / Zero Email</strong> (Art. 2.1 De-identification).",
    consent_age_title: "👤 Student Age Confirmation (Art. 24, Law 91/2025/QH15 — Children < 16)",
    consent_age_16plus_lbl: "I am 16 years old or above (providing consent independently).",
    consent_age_under16_lbl: "I am under 16 years old (aged 7 to under 16) — requires both student & parent/legal guardian consent.",
    consent_guardian_chk_lbl: "<strong>Parent / Legal Guardian & Student Co-Consent (Art. 24):</strong> Both the student and their parent/legal guardian have reviewed this notice and jointly agree to the data handling selection below.",
    consent_chk_local_lbl: "<strong>[Required] Local Storage Notice:</strong> I acknowledge that my name, email, and SAT progress are stored locally on this browser and that I may withdraw consent or clear local data at any time.",
    consent_chk_telemetry_lbl: "<strong>[Optional Opt-In] De-Identified Class Telemetry:</strong> I voluntarily agree to share de-identified learning telemetry (<code>campus</code> + <code>student_pseudonym</code> only, no real name/email) with Vinschool teacher analytics for timely in-class coaching & educational improvement.",
    consent_rights_note: "📌 You can complete all SAT practice, Desmos, Socratic logs, Excel exports, and AAR emails in Local-Only Mode even if you do not opt in to Telemetry. No data is shared with commercial third parties.",
    consent_btn_local_only: "🔒 Local-Only Mode (No Telemetry)",
    consent_btn_accept_telemetry: "✅ Opt-In De-Identified Telemetry & Continue",
    consent_btn_withdraw: "🚫 Withdraw Telemetry Consent Now",
    consent_btn_erase_local: "🗑️ Clear Local Profile & Consent on Shared Device"
  },

  vi: {
    // Brand & App Bar
    brand_title: "Hệ Thống Luyện Thi Digital SAT Dựa Trên Khoa Học Học Tập",
    btn_aar: "Báo Cáo AAR",
    btn_vocab_1000: "AceSAT: 1,000 Từ Vựng",
    exam_picker_label: "🗓️ Đề thi:",
    lang_toggle_btn: "Tiếng Việt",
    lang_toggle_alt: "EN",
    hero_eyebrow: "✨ DÀNH CHO ĐỘI NGŨ SAT VINSCHOOL",

    // Home Page Hero
    hero_tag: "HỆ THỐNG LUYỆN THI DIGITAL SAT REAL TEST",
    hero_desc: "Luyện tập với đề thi gốc, trình đọc PDF Google Drive đồng bộ, máy tính vẽ đồ thị Desmos, phản hồi 4 tầng Socratic và sổ thử & được phản tư.",
    btn_hero_drive_pdf: "📖 Mở File Đề PDF (Google Drive)",
    btn_hero_launch_vocab: "📚 Kho 1,000 Từ Vựng SAT",
    btn_hero_vocab_flashcard: "⚡ Thẻ Học Từ Vựng",

    // Symmetrical Anticipation (Goal & Challenge)
    hero_aar_anticipation_title: "2️⃣ Kế Hoạch Trước Buổi Học (Chu Trình AAR)",
    hero_aar_anticipation_desc: "Xác định mục tiêu học tập và dự đoán thách thức trước khi làm bài để phát triển siêu nhận thức.",
    home_aar_sync_badge: "💾 Tự lưu AAR",
    btn_smart_fill_aar: "⚡ Gợi Ý Nhanh",
    ws_section_identity: "1️⃣ Hồ Sơ & Tùy Chọn Luyện Tập",
    student_greeting_empty: "Nhập 1 lần — tự động lưu cục bộ trên máy",
    goal_field_label: "Mục tiêu bài học & Điểm kỳ vọng *",
    goal_badge_label: "🎯 MỤC TIÊU BÀI HỌC & ĐIỂM KỲ VỌNG",
    goal_placeholder: "Ví dụ: Đạt ≥ 85% câu đúng; nắm chắc phương pháp bẫy từ khóa & loại đáp án sai.",
    challenge_field_label: "Thách thức dự kiến *",
    challenge_badge_label: "📓 XEM LẠI SỔ THỬ & ĐƯỢC",
    challenge_btn_text: "Xem lại Sổ thử & được",
    challenge_placeholder: "Ví dụ: Câu suy luận dài, áp lực thời gian hoặc thao tác đồ thị Desmos.",

    // Student Information Form
    student_form_title: "Thông Tin Học Sinh",
    student_form_desc: "Họ tên và email lưu cục bộ trên máy để xuất báo cáo; Telemetry (nếu đồng ý) chỉ gửi campus + mã giả danh.",
    secure_badge: "🛡️ Hồ sơ cục bộ • Telemetry theo đồng ý",
    label_student_name: "Họ và tên học sinh *",
    placeholder_student_name: "Ví dụ: Nguyễn Văn An",
    label_student_email: "Địa chỉ Email học sinh *",
    placeholder_student_email: "Ví dụ: an.nguyen@vinschool.edu.vn",
    label_campus: "Cơ sở Vinschool *",
    campus_select_placeholder: "-- Chọn Cơ sở --",
    label_student_pseudonym: "Mã giả danh Telemetry:",
    btn_rotate_pseudonym_title: "Đổi mã giả danh (student_pseudonym) ngẫu nhiên mới",
    btn_consent_settings: "⚖️ Luật BVDLCN",
    label_target_score: "Mục tiêu điểm số kỳ vọng *",
    label_session_date: "Buổi # (Ngày học) *",
    label_sat_module: "Mô-đun SAT dự kiến *",
    label_iste_standard: "Tiêu chuẩn ISTE áp dụng *",
    btn_start_practice: "Bắt Đầu Làm Bài Ngay 🚀",
    btn_view_guide: "📖 Quy Tắc & Hướng Dẫn",
    btn_home_review_errors: "📓 Xem Sổ Thử & Được Socratic",
    error_badge_suffix: "lỗi",

    // Exams Hub & Filters
    exams_hub_tag: "HỆ SINH THÁI TÀI LIỆU DIGITAL SAT",
    exams_hub_title: "Thư Viện Sách & Kho Đề Thi Luyện Tập",
    exams_hub_desc: "Em có thể lọc theo <strong>🏛️ Ngân hàng câu hỏi (Suite Bank)</strong>, <strong>📚 Sách giáo trình chuyên sâu (Books)</strong> hoặc <strong>📝 Đề thi thực chiến (Tests)</strong>. Họ tên, email và bài làm lưu cục bộ trên thiết bị; Telemetry lớp học (nếu đồng ý) chỉ đồng bộ mã giả danh khử nhận dạng.",
    filter_all: "Tất Cả Nguồn",
    filter_books: "Sách & Giáo Trình",
    filter_tests: "Đề Thi Thực Chiến",
    filter_suite: "Ngân Hàng Suite Bank",
    btn_expand_all_tiers: "▾ Mở Tất Cả Tầng",
    btn_collapse_other_tiers: "▴ Thu Gọn Khác",

    // Modules Section
    modules_section_tag: "CẤU TRÚC ĐỀ THI (4 MODULES)",
    modules_section_title: "Chọn Module Để Bắt Đầu Luyện Tập",
    modules_section_desc: "Em có thể chọn luyện tập từng phần riêng biệt hoặc làm liên tục toàn bộ 98 câu.",
    btn_enter_module: "Vào Thi ➔",
    mod_rw1_title: "Đọc & Viết: Module 1",
    mod_rw1_desc: "27 câu hỏi trắc nghiệm kiểm tra từ vựng ngữ cảnh, cấu trúc văn bản, suy luận và ngữ pháp chuẩn.",
    mod_rw2_title: "Đọc & Viết: Module 2 (Phân Hóa)",
    mod_rw2_desc: "27 câu hỏi nâng cao với các đoạn văn khoa học phức tạp, biểu đồ dữ liệu và cặp văn bản đối chiếu.",
    mod_math1_title: "Toán: Module 1",
    mod_math1_desc: "22 câu hỏi đại số tuyến tính, phương trình bậc hai, hình học và thống kê kèm máy tính Desmos.",
    mod_math2_title: "Toán: Module 2 (Nâng Cao)",
    mod_math2_desc: "22 câu hỏi phân hóa đỉnh cao với hàm phi tuyến tính, hình học không gian và các câu điền số Grid-in.",
    time_rw: "⏱️ 32 Phút",
    time_math: "⏱️ 35 Phút",
    qs_count_27: "27 Câu",
    qs_count_22: "22 Câu",

    // AceSAT 1,000 Vocab Section on Home
    vocab_hub_tag: "KHO TỪ VỰNG DIGITAL SAT (ACESAT)",
    vocab_hub_title: "1,000 Từ Vựng SAT Trọng Tâm - 100 Word Lists",
    vocab_hub_desc: "Bộ từ vựng kinh điển từ AceSAT giúp bứt phá điểm số phần Reading & Writing. Tích hợp Thẻ lật 3D Flashcards, giọng đọc phát âm chuẩn Mỹ (Web Speech API) và bài kiểm tra trắc nghiệm tạo bẫy thông minh.",
    vocab_stat_words: "Từ vựng",
    vocab_stat_lists: "Danh sách (Lists)",
    vocab_stat_aced: "Danh sách đã Aced ★",
    vocab_quote: "\"Nắm vững từ vựng học thuật ngữ cảnh là chìa khóa vàng mở rộng phổ điểm 700+ cho phần thi Digital SAT Reading & Writing.\"",
    vf_search_title: "Tra Cứu Nhanh 1,000 Từ",
    vf_search_desc: "Tìm nhanh tức thì theo từ tiếng Anh hoặc định nghĩa, mở thẳng vào thẻ 3D.",
    vf_cards_title: "3D Flip Flashcards",
    vf_cards_desc: "Lật thẻ tương tác mượt mà, hỗ trợ phím Space & điều hướng phím mũi tên.",
    vf_quiz_title: "Quiz Trắc Nghiệm Bẫy SAT",
    vf_quiz_desc: "Tự động lấy 3 định nghĩa nhiễu từ các list khác, thưởng sao Aced! khi đạt 10/10.",

    // Features Highlights
    feat_desmos_title: "Desmos & Công Cụ Chuẩn Bluebook",
    feat_desmos_desc: "Tích hợp máy tính vẽ đồ thị Desmos chính thức và bảng công thức hình học chuẩn College Board.",
    feat_socratic_title: "Gợi Ý Socratic 4 Cấp Độ",
    feat_socratic_desc: "Định hướng tư duy tự nhiên ở lần 1, cung cấp cấu trúc ở lần 2 và phân tích giải thích ở lần 3.",
    feat_error_log_title: "Sổ Tay Thử & Được Bắt Buộc",
    feat_error_log_desc: "Tự động ghi chép phân tích thử & được và hướng dẫn phản tư bẫy SAT trước khi mở khóa câu tiếp theo.",
    feat_privacy_title: "Hồ Sơ Cục Bộ & Telemetry Khử Nhận Dạng",
    feat_privacy_desc: "Tên, email & điểm lưu trên trình duyệt để xuất Excel/Email AAR. Khi em đồng ý (Luật 91/2025/QH15), chỉ mã giả danh (campus + student_pseudonym) gửi về Google Sheets lớp học.",

    // Footer
    footer_sources: "📚 Nguồn tài liệu tham khảo & câu hỏi:",
    footer_teacher: "Giáo viên:",

    // V2 UX Upgrades (Backup, Modes, Passage Highlighter, Smart AAR, Desmos Tricks)
    label_progress_backup: "Sao lưu Tiến độ Cục bộ:",
    btn_export_backup: "Tải Sao lưu (.json)",
    btn_import_backup: "Khôi phục",
    label_practice_mode: "Chế độ Luyện tập",
    mode_tutor_full: "🎓 Luyện Socratic (Gợi ý 3 lần)",
    mode_exam_full: "⏱️ Thi thử Bluebook (Tính giờ)",
    mode_tutor_short: "🎓 Luyện tập",
    mode_exam_short: "⏱️ Thi thử",
    passage_card_title: "📄 Đoạn trích & Câu hỏi",
    hl_yellow: "Highlight",
    hl_clear_title: "Xóa toàn bộ highlight ở câu này",
    btn_submit_exam: "Nộp Bài & Chấm Điểm ➔",
    btn_exam_retake: "🔄 Thi Lại Module",
    sqr_title: "⚡ Ghi nhận nhanh lý do nhầm (1 chạm, không chặn chuyển câu):",
    sqr_saved: "✓ Đã lưu vào Sổ Thử & Được",
    sqr_careless: "🎯 Đọc ẩu / Sót từ khóa",
    sqr_concept: "🧠 Thiếu kiến thức",
    sqr_trap: "🪤 Dính bẫy đề",
    sqr_pacing: "⏱️ Áp lực thời gian",
    sqr_detail: "📝 Mở Sổ chi tiết",
    btn_desmos_guide: "💡 5 Mẹo Desmos",

    // Practice Header & Controls
    btn_home: "Trang chủ",
    timer_hide: "Ẩn",
    timer_show: "Hiện",
    session_counter_label: "câu",
    btn_reset: "Làm lại",
    btn_zen: "Zen",
    btn_dict: "Từ điển",
    btn_error_log: "Sổ thử & được",
    btn_badges: "Huy hiệu",
    btn_vocab_tool: "Kho 1,000 từ vựng",
    btn_notebooklm: "NotebookLM",
    btn_ask_notebooklm_question: "Hỏi NotebookLM",
    btn_hint_notebooklm: "Hỏi Notebook => Ctrl + V",
    btn_ask_notebooklm_tooltip: "Tự động đóng gói câu hỏi & mở Google NotebookLM neo nguồn tài liệu",
    btn_scratchpad: "Bản nháp",
    btn_calc: "Desmos",
    btn_ref: "Công thức toán",
    btn_aar_header: "AAR",
    student_badge_default: "Học sinh",
    input_student_name_ph: "Nhập tên học sinh...",
    btn_strike_title: "Gạch bỏ phương án",
    tablet_pdf_tab: "📄 Đề Thi Gốc (PDF)",
    tablet_content_tab: "📝 Câu Hỏi & Trả Lời",
    btn_exit_zen: "✕ Thoát (Z)",
    response_instruction_default: "Đọc đề bài trên trang sách PDF bên trái và chọn đáp án đúng:",
    pdf_page_prefix: "📖 Câu này ở",
    page_label: "Trang",

    // Question Practice View
    question_of: "Câu {cur} trên {total}",
    mark_review: "Đánh dấu xem lại",
    eliminate_options: "Gạch bỏ phương án (Alt+X)",
    btn_check_answer: "Kiểm tra đáp án (Enter)",
    btn_back: "Câu trước",
    btn_next: "Câu tiếp",
    choice_prefix: "Lựa chọn",
    gridin_placeholder: "Nhập đáp án số...",
    mermaid_trigger_title: "Sơ đồ tư duy logic (Mermaid)",
    mermaid_trigger_btn: "Logic mindmap",

    // 4-Tier Socratic Hints
    tier1_title: "💡 Tầng 1: Định Hướng Bối Cảnh & Tư Duy Tổng Quan",
    tier2_title: "🔍 Tầng 2: Manh Mối Cấu Trúc & Phân Tích Loại Trừ (POOE)",
    tier3_title: "🎯 Tầng 3: Chốt Phương Pháp & Lời Giải Chi Tiết",
    tier4_title: "✨ Tầng 4: Chiến Thuật Độc Quyền & Mẹo Desmos",
    tier1_locked: "🔒 Thử sức Lần 1 để mở khóa gợi ý định hướng bối cảnh.",
    tier2_locked: "🔒 Thử sức Lần 2 để mở khóa manh mối cấu trúc & loại trừ phương án sai.",
    tier3_locked: "🔒 Mở khóa chốt phương pháp sau 3 lần thử hoặc khi làm đúng.",
    tier4_locked: "🔒 Hoàn thành câu hỏi để mở khóa phân tích chiến thuật & mẹo độc quyền.",
    exp_correct_badge: "✅ ĐÁP ÁN ĐÚNG",
    exp_wrong_badge: "❌ TẠI SAO SAI / BỊ LOẠI",

    // Modals & Notebooks
    modal_error_log_title: "SỔ TAY THỬ & ĐƯỢC & PHẢN TƯ SOCRATIC",
    error_log_modal_title: "Sổ tay Thử & Được & Từ vựng Socratic",
    error_log_modal_desc: "Ghi chép bẫy đề thi, ghi chú tư duy & từ mới tiếng Anh - Tự động lưu trên thiết bị của em",
    error_log_search_ph: "Tìm theo câu hỏi, từ mới, bẫy SAT, ghi chú...",
    error_log_btn_add: "Thêm ghi chép / Từ mới",
    error_log_scope_label: "Phạm vi xem:",
    error_log_scope_all: "🌐 Toàn bộ bài thi",
    error_log_scope_current: "🎯 Đề hiện tại",
    chip_all: "Tất cả",
    chip_pending: "⏳ Chưa xử lý",
    chip_tracking: "🔄 Đang theo dõi",
    chip_resolved: "✅ Đã triệt tiêu",
    add_panel_title: "➕ Ghi chép mới",
    add_panel_trap_label: "1. Nhóm bẫy SAT gặp phải",
    add_panel_trap_ph: "-- Chọn nhóm bẫy SAT --",
    add_panel_detail_label: "2. Phân tích nguyên nhân thử & được & Bài học rút ra (Bắt buộc)",
    add_panel_detail_ph: "Tại sao em lại chọn phương án đó? Em đã nhìn nhận sót manh mối nào và lần sau gặp dạng bài này em sẽ chú ý điều gì? (Tối thiểu 5 ký tự)",
    add_panel_notes_label: "3. 📝 Ghi chú tư duy nhanh (Không bắt buộc)",
    add_panel_notes_ph: "Ví dụ: Gạch chân từ khóa, chú ý liên từ đối lập...",
    add_panel_status_label: "4. Tình trạng xử lý",
    add_panel_vocab_label: "5. 📖 Từ mới / Thuật ngữ tiếng Anh (Không bắt buộc)",
    add_panel_vocab_ph: "Ví dụ: ubiquitous (adj) = phổ biến; refute (v) = bác bỏ; conjecture (n) = phỏng đoán...",
    btn_save_notebook: "💾 Lưu vào sổ",

    // Mandatory Reflection Modal
    refl_title: "GHI CHÉP THỬ - ĐƯỢC CHƯA? (BẮT BUỘC)",
    refl_topic_label: "Chủ đề:",
    refl_module_label: "Phân hệ:",
    refl_step1: "Hiện trạng & Sai lệch",
    refl_step2: "Phân loại bẫy SAT",
    refl_step3: "Bài học & Ghi chú",
    refl_sec1_title: "🎯 Giai Đoạn 1: Đối Chiếu Dữ Liệu Sai Lệch",
    refl_correct_ans_lbl: "Đáp án chuẩn của đề",
    refl_wrong_ans_lbl: "Các lựa chọn chưa chính xác",
    refl_sec2_title: "🏷️ Giai Đoạn 2: Phân Tích & Kế Hoạch Khắc Phục",
    refl_trap_lbl: "1. Phân loại nhóm bẫy SAT gặp phải",
    refl_trap_ph: "-- Chọn nhóm bẫy SAT để gắn thẻ Kanban --",
    refl_detail_lbl: "2. Phân tích nguyên nhân thử & được & Bài học rút ra (Action Item)",
    refl_detail_ph: "Tại sao em lại chọn phương án đó? Em đã nhìn nhận sót manh mối nào và lần sau gặp dạng bài này em sẽ chú ý điều gì? (Tối thiểu 5 ký tự)",
    refl_notes_lbl: "3. 📝 Mẹo tư duy nhanh",
    refl_notes_ph: "Ví dụ: Gạch chân từ khóa, chú ý liên từ đối lập...",
    refl_vocab_lbl: "4. 📖 Từ vựng / Thuật ngữ",
    refl_vocab_ph: "Ví dụ: repudiate (v) = bác bỏ; ephemeral (adj) = ngắn ngủi...",
    btn_save_reflection: "💾 Lưu Phản Tư & Mở Khóa Câu Tiếp Theo ➔",

    // AAR Modal
    aar_modal_title: "📝 Báo Cáo Phản Tư Sau Buổi Học - Chu Trình AAR",
    aar_modal_subtitle: "Chuẩn OECD Learning Compass 2030 & ISTE Standards • Đồng bộ hiệu suất thực hành",
    aar_tab_new: "✍️ Báo Cáo Buổi Học Mới",
    aar_tab_history: "📚 Nhật Ký AAR Đã Lưu",
    aar_lbl_date_filter: "📅 Khung thời gian / Ngày báo cáo:",
    aar_date_today: "🌟 Hôm nay",
    aar_date_all: "🌐 Tất cả các ngày",
    aar_sec0_title: "0️⃣ THÔNG TIN BUỔI HỌC",
    aar_lbl_session: "Buổi #",
    aar_lbl_date: "Ngày học",
    aar_lbl_module: "Mô-đun SAT",
    aar_ph_custom_module: "Nhập tên mô-đun / chủ đề / sách đã luyện...",
    aar_sec1_title: "1️⃣ GIAI ĐOẠN 1: DỰ ĐOÁN (ANTICIPATION - TRƯỚC BUỔI HỌC)",
    aar_lbl_iste: "Tiêu chuẩn ISTE áp dụng",
    aar_lbl_goal: "Mục tiêu bài học & Điểm kỳ vọng",
    aar_lbl_challenge: "Thách thức dự kiến",
    btn_aar_pull_errors: "📋 Lấy từ Sổ thử & được",
    aar_sec2_title: "2️⃣ GIAI ĐOẠN 2: HÀNH ĐỘNG (ACTION - TRONG BUỔI HỌC)",
    aar_lbl_tools: "Công cụ & Kỹ thuật áp dụng",
    aar_lbl_mastery: "Mức độ làm chủ",
    aar_lbl_evidence: "Kết quả Thực tế & Minh chứng (bao gồm số câu đúng / tổng số câu thực hành)",
    aar_sec3_title: "3️⃣ GIAI ĐOẠN 3: PHẢN TƯ (REFLECTION - SAU BUỔI HỌC) & ĐÁNH GIÁ",
    aar_lbl_gap: "Khoảng cách (Gap) & Nguyên nhân thử & được",
    aar_lbl_feedforward: "Bài học chuyển hóa cho buổi sau (Feed-forward)",
    aar_lbl_emotion: "Cảm xúc & Mức độ tập trung",
    aar_lbl_status: "Trạng thái AAR",
    aar_recipients_title: "Báo cáo AAR sẽ được gửi về:",
    btn_aar_submit_send: "✉️ Gửi email AAR",
    btn_aar_download_combined: "📥 Xuất Báo Cáo Đầy Đủ",
    btn_aar_copy_text: "📋 Copy Báo Cáo",
    btn_aar_reset_form: "🗑️ Làm mới form",
    aar_history_title: "Lịch sử chu trình phản tư AAR",
    aar_history_empty: "Chưa có buổi học AAR nào được lưu trên thiết bị này.",

    // Mermaid Mindmap Modal
    mermaid_modal_tag: "📊 SƠ ĐỒ TƯ DUY TRỰC QUAN",
    mermaid_modal_title: "Mindmap Phân Tích Logic & Loại Trừ",
    mermaid_modal_subtitle: "Trực quan hóa cấu trúc câu hỏi, bản chất vấn đề và chiến lược tư duy College Board",
    mermaid_btn_zoom_reset: "↺ Vừa khung",
    mermaid_btn_fs: "Toàn màn hình",
    mermaid_hint: "🖐️ Giữ & kéo để di chuyển • 🔍 Cuộn chuột hoặc dùng 2 ngón tay véo/xòe để phóng to nhỏ • Nhấp đúp để đặt lại",

    // AceSAT Vocab Modal
    acesat_modal_title: "AceSAT - Kho 1,000 Từ Vựng SAT Trọng Tâm",
    acesat_modal_subtitle: "100 danh sách từ vựng chuẩn hóa • Thẻ Flashcards 3D • Bài kiểm tra trắc nghiệm & Giọng phát âm chuẩn",
    acesat_lbl_list: "Danh sách:",
    acesat_ph_search: "Tìm nhanh trong 1,000 từ...",
    acesat_tab_practice: "🎴 Thẻ Lật 3D (Flashcards)",
    acesat_tab_test: "⚡ Kiểm Tra (Test Quiz)",
    acesat_tab_search: "🔍 Tra Cứu Toàn Bộ",
    acesat_btn_shuffle: "🔀 Trộn thẻ",
    acesat_btn_flip: "🔄 Lật thẻ",
    acesat_btn_speak: "Nghe phát âm",

    // Feedback & Reset Modal
    fb_btn_floating: "Góp ý & Báo lỗi",
    fb_modal_title: "Gửi Phản Hồi & Đóng Góp Ý Kiến",
    fb_modal_subtitle: "Phản hồi của em sẽ được ghi nhận tự động vào Nhật ký GitHub của Vinschool SAT Team",
    fb_tab_new: "📝 Gửi phản hồi mới",
    fb_tab_history: "📋 Nhật ký GitHub",
    reset_modal_title: "Làm lại bài thi từ đầu?",
    reset_modal_desc: "Thao tác này sẽ đặt lại toàn bộ câu trả lời của đề thi hiện tại. Lịch sử nhật ký lỗi sai và huy hiệu vẫn được bảo lưu an toàn.",
    btn_confirm_do_reset: "🔄 Xác Nhận Làm Lại Từ Đầu",
    btn_cancel: "Hủy bỏ",
    btn_close: "Đóng",

    // Micro-Credentials Banner
    badges_title: "Bảng Vinh Danh Huy Hiệu & Chứng Chỉ Vi Mô",
    btn_explore: "Khám phá",

    // Zen Toolbar & Split Screen
    zen_calc_title: "Mở nhanh máy tính Desmos",
    zen_dict_title: "Mở nhanh từ điển Cambridge",
    split_divider_title: "Kéo để điều chỉnh độ rộng màn hình",

    // Attempt Slots & Scoring
    slot_attempt_1: "Lần 1",
    slot_attempt_2: "Lần 2",
    slot_attempt_3: "Lần 3",
    eff_badge_label: "Hiệu suất:",
    alert_text_default: "Kết quả kiểm tra",

    // Cambridge Dictionary Modal
    dict_modal_header: "📖 Cambridge Dictionary | Tra Cứu Từ Vựng SAT",
    dict_aria_label: "Từ điển Cambridge",
    dict_search_ph: "Nhập từ tiếng Anh cần tra (ví dụ: bolster, ambiguous)...",
    dict_btn_search: "Tra từ",
    dict_chips_lbl: "🎯 Từ SAT hay gặp:",
    dict_welcome_title: "Tra cứu từ vựng chuẩn Cambridge Dictionary",
    dict_welcome_desc: "Nhập từ vào ô tìm kiếm hoặc bấm vào các từ vựng SAT thường gặp ở trên để tra nghĩa, phát âm audio, từ loại và ví dụ ngữ cảnh.",
    dict_welcome_tip: "💡 <strong>Mẹo:</strong> Định nghĩa hiện bên trái, em có thể ghi chép nhanh từ mới vào sổ tay ở khung bên phải ngay lập tức!",
    dict_btn_open_saved: "📝 Mở Sổ Từ Mới Của Em",
    dict_loading_text: "Đang tra cứu từ điển Cambridge...",
    dict_error_title: "Không tìm thấy từ này",
    dict_error_desc: "Vui lòng kiểm tra lại chính tả hoặc mở trực tiếp trên từ điển Cambridge để tìm các từ phái sinh.",
    dict_btn_fallback: "Mở trên Cambridge Dictionary ↗",
    dict_panel_heading: "Ghi Chép Từ Mới Vào Sổ Tay",
    dict_btn_saved_notes: "📚 Sổ từ đã lưu",
    dict_lbl_word: "Từ vựng (Word)",
    dict_ph_word: "Ví dụ: bolster",
    dict_lbl_pos: "Từ loại & Phát âm",
    dict_ph_pos: "Ví dụ: verb • /ˈboʊl.stɚ/",
    dict_lbl_meaning: "Ghi chú nghĩa & Ngữ cảnh SAT",
    dict_ph_meaning: "Nhập nghĩa tiếng Việt, bẫy từ vựng SAT, collocations hoặc câu ví dụ của em...",
    dict_btn_save: "💾 Lưu Vào Sổ Từ Mới",
    dict_toast_saved: "✓ Đã lưu vào sổ tay cá nhân!",
    dict_drawer_title: "📖 Sổ Từ Mới Của Em",
    dict_btn_export: "📥 Xuất Excel",
    dict_btn_close_drawer: "✕ Đóng",

    // Math Reference Sheet Modal
    ref_modal_header: "College Board Digital SAT Math Reference Sheet",
    ref_header_sub: "Công thức Hình học phẳng, Tam giác vuông đặc biệt & Thể tích khối 3D chuẩn Bluebook",
    ref_chip_all: "Tất cả công thức",
    ref_chip_plane: "2D & Pythagore",
    ref_chip_special: "Tam giác đặc biệt",
    ref_chip_volume: "Thể tích 3D",
    ref_chip_facts: "Quy tắc góc & đường tròn",
    ref_sec1_title: "HÌNH HỌC PHẲNG & ĐỊNH LÝ PYTHAGORE",
    ref_sec1_badge: "4 công thức cơ bản",
    ref_sec2_title: "TAM GIÁC VUÔNG ĐẶC BIỆT",
    ref_sec2_badge: "2 tỉ lệ vàng",
    ref_sec3_title: "CÔNG THỨC THỂ TÍCH 3D",
    ref_sec3_badge: "5 khối chuẩn",
    ref_sec4_title: "QUY TẮC GÓC & ĐƯỜNG TRÒN QUAN TRỌNG",
    ref_sec4_badge: "3 quy tắc cốt lõi",
    ref_lbl_area: "Diện tích",
    ref_lbl_circumference: "Chu vi",
    ref_lbl_hypotenuse: "Cạnh huyền",
    ref_lbl_volume: "Thể tích",

    // Scratchpad Whiteboard
    scratch_header_title: "Giữ và kéo để di chuyển bảng nháp",
    scratch_pen_title: "Chế độ Bút vẽ tay (Chuột hoặc Cảm ứng iPad)",
    scratch_text_title: "Chế độ Ô chữ (Chạm vào bảng để đặt Textbox)",
    scratch_add_box_title: "Tạo ngay một ô gõ văn bản nháp",
    scratch_clear_title: "Xóa toàn bộ nét vẽ và ô chữ",
    scratch_close_title: "Đóng bảng nháp",
    scratch_pen_lbl: "✏️ Vẽ",
    scratch_textbox_lbl: "🔤 Textbox",
    scratch_add_tb_lbl: "+ Textbox",
    scratch_clear_lbl: "🗑️ Xóa",

    // Onboarding Guide Modal
    guide_modal_title: "📖 Hướng Dẫn Luyện Thi Chuẩn Bluebook",
    guide_modal_h2: "Quy Tắc & Công Cụ Làm Bài",
    guide_step1_title: "Thời gian từng Module",
    guide_step1_desc: "Mỗi Module RW: <strong>32 phút</strong> (27 câu). Mỗi Module Math: <strong>35 phút</strong> (22 câu). Có đồng hồ đếm ngược và nút <em>Hide</em> như thi thật.",
    guide_step2_title: "Đề thi Google Drive",
    guide_step2_desc: "Trình đọc PDF bên trái kết nối trực tiếp Google Drive, góc trên luôn ghi rõ <strong>📖 Câu này ở Trang X</strong> để em lướt tới nhanh nhất.",
    guide_step3_title: "Công cụ thi chính thức",
    guide_step3_desc: "Sử dụng <strong>Máy tính Desmos</strong>, <strong>Bảng công thức Reference</strong>, và <strong>Bảng nháp Scratchpad</strong> trên thanh công cụ.",
    guide_step4_title: "Hệ thống 3 lần thử & Gợi ý",
    guide_step4_desc: "Lần 1: <strong>100%</strong> điểm. Nếu sai, hệ thống mở khóa gợi ý chiến thuật cho Lần 2 (<strong>66.7%</strong>) và Lần 3 (<strong>33.3%</strong>). Gợi ý không làm lộ đáp án.",
    guide_step5_title: "Sổ tay thử & được bắt buộc",
    guide_step5_desc: "Khi trả lời chưa đúng, hệ thống hướng dẫn học sinh ghi chép bẫy SAT và giải pháp phản tư trước khi mở khóa câu tiếp theo hoặc xem lại toàn bộ gợi ý.",
    guide_step6_title: "Theo dõi phiên học & Báo cáo AAR",
    guide_step6_desc: "Bộ đếm cạnh đồng hồ tự động cộng dồn số câu em đã làm xuyên suốt cả khi đổi đề/sách. Sau buổi học, bấm nút <strong>📝 AAR</strong> để tổng kết hiệu suất và gửi báo cáo chu trình AAR qua Email!",
    guide_btn_close: "✕ Đóng Hướng Dẫn",
    guide_btn_start: "Bắt Đầu Làm Bài Ngay 🚀",

    // Feedback Modal
    fb_lbl_category: "Phân loại phản hồi *",
    fb_lbl_priority: "Mức độ ưu tiên *",
    fb_lbl_context: "Vị trí / Ngữ cảnh câu hỏi",
    fb_lbl_content: "Nội dung chi tiết *",
    fb_ph_content: "Mô tả cụ thể vấn đề em phát hiện, câu hỏi nào bị nhầm lẫn hoặc đề xuất cải tiến của em...",
    fb_lbl_name: "Họ và tên học sinh / Người gửi",
    fb_ph_name: "Ví dụ: Nguyễn Văn A",
    fb_lbl_email: "Email nhận phản hồi",
    fb_btn_submit: "🚀 Gửi Phản Hồi & Đồng Bộ Lên GitHub",
    fb_success_title: "Cảm ơn em! Phản hồi đã được ghi nhận thành công",
    fb_success_desc: "Dữ liệu đã được lưu vào hệ thống và đang tự động đồng bộ lên GitHub.",
    fb_btn_view_gh: "📖 Xem Nhật Ký Trên GitHub ↗",
    fb_btn_send_more: "➕ Gửi thêm phản hồi khác",
    fb_history_desc: "Các phản hồi đã được lưu trữ trong nhật ký <code>FEEDBACK_LOG.md</code> trên GitHub:",
    fb_btn_open_gh: "🐙 Mở trên GitHub ↗",

    // Mermaid Mindmap Controls
    mm_zoom_out_title: "Thu nhỏ (Cuộn chuột xuống / Véo 2 ngón tay)",
    mm_zoom_in_title: "Phóng to (Cuộn chuột lên / Xòe 2 ngón tay)",
    mm_fullscreen_title: "Phóng to toàn màn hình (F11)",
    mm_close_title: "Đóng sơ đồ (Esc)",

    // AceSAT Vocab Modal Templates
    acesat_flashcard_hint: "Thẻ 1 / 10 • Chạm thẻ hoặc nhấn Space để lật • Phím mũi tên để chuyển",
    acesat_btn_shuffle_title: "Trộn ngẫu nhiên thứ tự thẻ",
    acesat_btn_shuffle_text: "🔀 Trộn thẻ",
    acesat_btn_flip_title: "Lật thẻ xem định nghĩa",
    acesat_btn_flip_text: "🔄 Lật thẻ",
    acesat_card_badge_sat: "📘 TỪ VỰNG SAT",
    acesat_card_speak_front: "Nghe phát âm chuẩn Mỹ (Phím S)",
    acesat_card_academic_tag: "Học thuật • Digital SAT Reading & Writing",
    acesat_card_flip_hint: "Chạm vào thẻ hoặc nhấn <strong>Space</strong> để xem định nghĩa",
    acesat_card_badge_def: "💡 ĐỊNH NGHĨA & NGỮ CẢNH",
    acesat_card_counter_def: "Nghĩa SAT",
    acesat_card_speak_back: "Nghe từ & định nghĩa",
    acesat_card_tip: "🎯 <em>Mẹo SAT: Thường xuất hiện trong câu hỏi Context Clues và Phân tích cấu trúc đoạn văn.</em>",
    acesat_card_flip_back_hint: "Chạm vào thẻ để lật lại từ vựng",
    acesat_card_prev: "Trước (←)",
    acesat_card_mastery: "Đánh dấu đã thuộc",
    acesat_card_next: "Kế tiếp (→)",
    acesat_quiz_hint: "Câu hỏi 1 / 10 • Chọn định nghĩa chính xác nhất",
    acesat_quiz_answered: "0/10 Đã trả lời",
    acesat_quiz_eyebrow: "Chọn định nghĩa chính xác cho từ:",
    acesat_quiz_prev: "‹ Câu Trước",
    acesat_quiz_next: "Câu Kế Tiếp ›",
    acesat_res_excellent_title: "XUẤT SẮC! ACED 10/10!",
    acesat_res_excellent_desc: "Em đã hoàn thành trọn vẹn danh sách từ vựng này. Danh hiệu ★ Aced đã được lưu vào hệ thống!",
    acesat_res_heading: "Kết Quả Bài Kiểm Tra",
    acesat_res_desc: "Hãy rà soát lại các câu sai bên dưới để ghi nhớ sâu hơn nhé.",
    acesat_res_details_btn: "📋 Xem Chi Tiết Đáp Án Đúng / Sai",
    acesat_res_retake_btn: "🔄 Làm Lại Bài Kiểm Tra",
    acesat_res_next_list_btn: "Chuyển Sang Danh Sách Kế Tiếp ›",
    acesat_search_title: "Tra Cứu Nhanh 1,000 Từ Vựng SAT",
    acesat_search_hint: "Tìm kiếm tức thì theo từ tiếng Anh hoặc từ khóa định nghĩa",

    // AAR Success Modal
    aar_success_title: "Đã Kích Hoạt Ứng Dụng Email!",
    aar_btn_relaunch_mail: "🚀 Mở Ứng Dụng Email Mặc Định",
    aar_btn_open_gmail: "📧 Mở Gmail Web ↗",
    aar_btn_open_outlook: "🏢 Mở Outlook Web ↗",
    aar_btn_copy_report: "📋 Copy Báo Cáo AAR",

    // Google NotebookLM Integration
    notebooklm_modal_title: "Google NotebookLM • Thư Viện Prompt & Hướng Dẫn Socratic",
    notebooklm_modal_desc: "Không gian học tập chuẩn Google • Kho giáo trình SAT của Thầy Mike & Cố vấn Socratic",
    notebooklm_tab_library: "📚 Thư Viện Prompt Socratic",
    notebooklm_tab_guide: "🚀 Hướng Dẫn & Mẹo Dùng Thông Minh",
    notebooklm_tab_context: "📋 Ngữ Cảnh Câu Hỏi & Cửa Sổ Neo",
    notebooklm_strip_status: "🟢 Kho sách gốc: Erica Meltzer + College Panda + Princeton Review (Đang kết nối)",
    notebooklm_filter_all: "Tất cả chủ đề (12)",
    notebooklm_filter_rw: "📖 Đọc hiểu & Ngôn ngữ",
    notebooklm_filter_math: "📐 Toán & Phím tắt Desmos",
    notebooklm_filter_traps: "🎯 Bẫy SAT & Loại trừ POOE",
    notebooklm_filter_socratic: "🧠 Socratic 'Thử & Được'",
    notebooklm_search_ph: "Tìm kiếm prompt (vd: Desmos, Erica Meltzer, Bẫy đề, Từ vựng)...",
    notebooklm_btn_copy_card: "📋 Sao chép prompt",
    notebooklm_btn_combine_card: "🧩 Ghép với câu đang làm",
    notebooklm_toast_copied: "✅ Đã sao chép prompt vào Clipboard!",
    notebooklm_toast_combined: "✅ Đã ghép câu hỏi & sao chép vào Clipboard!",
    notebooklm_guide_banner_title: "Trợ Lý AI Socratic • Kho Sách Gốc SAT Tuyển Chọn",
    notebooklm_guide_banner_desc: "NotebookLM được Thầy Mike Pham nạp sẵn toàn bộ giáo trình SAT chuẩn (Erica Meltzer, College Panda, Princeton Review). AI sẽ đồng hành giải đáp câu hỏi và dẫn chứng chính xác số trang sách gốc theo phương pháp Socratic 'Thử & Được'.",
    notebooklm_status_copied: "Đã tự động đóng gói & sao chép ngữ cảnh vào Clipboard!",
    notebooklm_instruction: "Cửa sổ NotebookLM đã sẵn sàng bên phải. Em chỉ cần nhấn Ctrl+V (hoặc Cmd+V) vào ô chat và nhấn Enter để nhận câu trả lời neo nguồn tài liệu từ Thầy Mike!",
    notebooklm_btn_open_now: "Mở & Neo Cửa Sổ Bên Phải ↗",
    notebooklm_btn_copy_prompt: "Sao Chép Câu Hỏi Hiện Tại",
    notebooklm_btn_settings: "Cài Đặt Link NotebookLM",
    notebooklm_settings_label: "Đường link Google NotebookLM của Lớp / Đội tuyển:",
    notebooklm_btn_save_url: "Lưu đường link",
    notebooklm_prompt_preview_label: "Xem trước nội dung đã đóng gói:",
    notebooklm_template_title: "💡 Câu Lệnh Gợi Ý Thông Minh (Bấm 1 chạm để sao chép):",
    notebooklm_tpl_traps: "🎯 Phân tích bẫy SAT tinh vi giữa các phương án",
    notebooklm_tpl_rules: "📖 Trích dẫn số trang & quy tắc ngữ pháp trong sách Erica Meltzer",
    notebooklm_tpl_desmos: "📐 Công thức tối ưu trong College Panda & mẹo bấm Desmos",
    notebooklm_tpl_socratic: "💡 Đặt cho tôi 2 câu hỏi phản biện để tôi tự suy luận đáp án",
    notebooklm_companion_title: "Cửa Sổ Đồng Hành Bên Phải",
    notebooklm_companion_desc: "NotebookLM tự động mở và neo sát nửa bên phải màn hình để tạo không gian làm việc song song (Split-Screen) hoàn hảo.",
    notebooklm_tech_badge: "Bảo Mật Google (X-Frame-Options)",
    notebooklm_tech_note: "Google cài đặt bảo mật X-Frame-Options: DENY trên NotebookLM để chống Clickjacking, chặn hoàn toàn nhúng iframe. Cơ chế Mở Neo Bên Phải mang lại trải nghiệm tối ưu và an toàn tuyệt đối.",
    notebooklm_step1: "1. Cửa sổ tự động mở và neo sát mép phải màn hình",
    notebooklm_step2: "2. Nhấp chuột vào khung chat và nhấn Ctrl + V (hoặc Cmd + V)",
    notebooklm_step3: "3. Nhận câu hỏi gợi mở đa tầng & tự suy luận chọn đáp án",
    notebooklm_btn_dock_action: "Kích Hoạt Neo Cửa Sổ Bên Phải",
    notebooklm_diag_left: "Bluebook SAT (Trái)",
    notebooklm_diag_right: "NotebookLM (Phải)",

    // Google Sheets Live Telemetry
    telemetry_modal_title: "Vinschool SAT Team • Live Google Sheets Telemetry",
    telemetry_modal_desc: "Tracking thời gian thực mọi tương tác của học sinh vào Google Sheet 'Vinschool SAT Team - Live Telemetry'",
    telemetry_open_sheet: "📊 Mở Bảng Tính Google Sheets ↗",
    telemetry_btn_save: "💾 Lưu Webhook",
    telemetry_btn_ping: "⚡ Gửi Test Ping",
    telemetry_status_unconnected: "Chưa kết nối Webhook",
    telemetry_status_connected: "Đã kết nối & Đồng bộ thời gian thực",
    telemetry_status_testing: "Đang gửi tín hiệu kiểm tra...",
    telemetry_toast_saved: "✅ Đã lưu đường link Webhook Telemetry!",
    telemetry_toast_empty: "⚠️ Vui lòng nhập đường link Google Apps Script Webhook hợp lệ",

    // Personal Data Consent Gate (Luật BVDLCN 91/2025/QH15)
    consent_modal_title: "Bảo Vệ Dữ Liệu Cá Nhân & Đồng Ý Telemetry (Luật 91/2025/QH15)",
    consent_modal_subtitle: "Minh bạch luồng dữ liệu • Tách mã giả danh (student_pseudonym) khỏi họ tên & email",
    consent_status_pending: "Trạng thái: Chưa quyết định — Live Telemetry hiện đang TẮT.",
    consent_local_card_title: "💻 1. Lưu Cục Bộ Trên Thiết Bị Này",
    consent_local_card_desc: "<strong>Họ tên</strong>, <strong>Email</strong>, đáp án, Sổ thử sai & nháp AAR chỉ lưu tại <code>localStorage</code> trên trình duyệt của em để xuất file <code>.xlsx</code> và mở ứng dụng Email (<code>mailto:</code>) khi em chủ động bấm gửi.",
    consent_telemetry_card_title: "📊 2. Telemetry Khử Nhận Dạng (Khi Đồng Ý)",
    consent_telemetry_card_desc: "Gửi về Google Sheets lớp học <strong>chỉ khi em đồng ý</strong>: truyền <strong>Cơ sở</strong> (<strong id=\"consent-campus-preview\">--</strong>), <strong>student_pseudonym</strong> (<code id=\"consent-pseudonym-preview\">VS-STU-......</code>), thời gian làm bài (giây), số lần thử, bẫy &amp; từ vựng. <strong>Không gửi Họ tên / Email</strong> (Khoản 1 Điều 2).",
    consent_age_title: "👤 Xác Nhận Nhóm Tuổi (Điều 24 Luật BVDLCN 91/2025/QH15 — Trẻ em < 16 tuổi)",
    consent_age_16plus_lbl: "Em từ đủ 16 tuổi trở lên (tự quyết định sự đồng ý theo quy định pháp luật).",
    consent_age_under16_lbl: "Em dưới 16 tuổi (từ đủ 7 đến dưới 16 tuổi) — bắt buộc có sự đồng ý của cả học sinh và Cha/Mẹ hoặc Người giám hộ hợp pháp.",
    consent_guardian_chk_lbl: "<strong>Đồng thuận kép Phụ huynh & Học sinh (Điều 24):</strong> Cả <strong>Cha/Mẹ (hoặc Người giám hộ hợp pháp)</strong> và <strong>học sinh</strong> đã cùng đọc thông báo này và thống nhất lựa chọn bên dưới.",
    consent_chk_local_lbl: "<strong>[Bắt buộc] Xác nhận lưu cục bộ:</strong> Em hiểu rằng họ tên, email và tiến độ làm bài lưu cục bộ trên trình duyệt này; em có quyền rút lại đồng ý hoặc xóa dữ liệu cục bộ bất kỳ lúc nào.",
    consent_chk_telemetry_lbl: "<strong>[Tùy chọn Opt-In] Telemetry khử nhận dạng:</strong> Em tự nguyện đồng ý bật Live Telemetry chỉ gửi <code>campus</code> + <code>student_pseudonym</code> (tuyệt đối không kèm họ tên hay email) về Google Sheets lớp học để thầy cô theo dõi nhịp độ & hỗ trợ kịp thời.",
    consent_rights_note: "📌 Em vẫn dùng đầy đủ bài thi SAT, Desmos, Sổ lỗi Socratic, xuất Excel và gửi AAR email ở Chế độ Cục bộ ngay cả khi không bật Telemetry. Dữ liệu không chia sẻ thương mại cho bên thứ ba.",
    consent_btn_local_only: "🔒 Chỉ Dùng Cục Bộ (Tắt Telemetry)",
    consent_btn_accept_telemetry: "✅ Đồng Ý & Bật Telemetry Khử Nhận Dạng",
    consent_btn_withdraw: "🚫 Rút Lại Đồng Ý Telemetry Ngay",
    consent_btn_erase_local: "🗑️ Xóa Hồ Sơ & Đồng Ý Trên Máy Dùng Chung"
  }
};

/**
 * Get translation for key in current language (fallback to English)
 */
window.t = function(key, params) {
  const lang = (window.App && window.App.currentLang) ? window.App.currentLang : (localStorage.getItem("bluebook_lang") || "en");
  const dict = window.I18N_TRANSLATIONS[lang] || window.I18N_TRANSLATIONS["en"];
  let text = (dict && dict[key]) ? dict[key] : (window.I18N_TRANSLATIONS["en"][key] || key);

  if (params && typeof params === "object") {
    Object.keys(params).forEach(p => {
      text = text.replace(new RegExp(`\\{${p}\\}`, "g"), params[p]);
    });
  }
  return text;
};

/**
 * Apply language to all elements decorated with data-i18n attributes
 */
window.applyI18nToDOM = function(lang) {
  if (!lang) {
    lang = (window.App && window.App.currentLang) ? window.App.currentLang : (localStorage.getItem("bluebook_lang") || "en");
  }

  // Update HTML lang attribute
  document.documentElement.lang = lang;

  // Translate all [data-i18n]
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const translated = window.t(key);
    if (translated && translated !== key) {
      el.textContent = translated;
    }
  });

  // Translate [data-i18n-html]
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    const translated = window.t(key);
    if (translated && translated !== key) {
      el.innerHTML = translated;
    }
  });

  // Translate placeholders [data-i18n-placeholder]
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    const translated = window.t(key);
    if (translated && translated !== key) {
      el.setAttribute("placeholder", translated);
    }
  });

  // Translate titles [data-i18n-title]
  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    const key = el.getAttribute("data-i18n-title");
    const translated = window.t(key);
    if (translated && translated !== key) {
      el.setAttribute("title", translated);
    }
  });

  // Translate aria-label [data-i18n-aria-label]
  document.querySelectorAll("[data-i18n-aria-label]").forEach(el => {
    const key = el.getAttribute("data-i18n-aria-label");
    const translated = window.t(key);
    if (translated && translated !== key) {
      el.setAttribute("aria-label", translated);
    }
  });

  // Update Language Toggle Buttons display
  const isEn = (lang === "en");
  document.querySelectorAll(".btn-lang-toggle").forEach(btn => {
    const curLabel = btn.querySelector(".lang-cur");
    const altLabel = btn.querySelector(".lang-alt");
    if (curLabel) curLabel.textContent = isEn ? "EN" : "VI";
    if (altLabel) altLabel.textContent = isEn ? "VI" : "EN";
    btn.setAttribute("title", isEn ? "Switch to Vietnamese / Đổi sang Tiếng Việt" : "Switch to English / Đổi sang Tiếng Anh");
  });
};

/**
 * Toggle Language between English and Vietnamese
 */
window.toggleAppLanguage = function() {
  const current = (window.App && window.App.currentLang) ? window.App.currentLang : (localStorage.getItem("bluebook_lang") || "en");
  const nextLang = (current === "en") ? "vi" : "en";
  
  if (window.App) {
    window.App.currentLang = nextLang;
  }
  localStorage.setItem("bluebook_lang", nextLang);

  // Apply to DOM
  window.applyI18nToDOM(nextLang);

  // Trigger app-level re-renders
  const viewPractice = document.getElementById("view-practice");
  const isPracticeActive = viewPractice && !viewPractice.classList.contains("hidden");

  if (typeof window.updateActiveTestUI === "function") {
    window.updateActiveTestUI();
  }
  if (typeof window.renderExamSelectors === "function") {
    window.renderExamSelectors();
  }
  if (typeof window.renderModuleCards === "function") {
    window.renderModuleCards();
  }
  if (typeof window.syncAarAnticipationUI === "function") {
    window.syncAarAnticipationUI();
  }
  if (typeof window.syncHomeProfile === "function") {
    window.syncHomeProfile();
  }
  if (typeof window.syncConsentUI === "function") {
    window.syncConsentUI();
  }
  if (typeof window.renderErrorLogs === "function") {
    window.renderErrorLogs();
  }
  if (isPracticeActive && typeof window.renderCurrentQuestion === "function") {
    window.renderCurrentQuestion();
  }
  if (typeof window.updateAARDateFilterOptions === "function") {
    window.updateAARDateFilterOptions();
  }
  if (typeof window.refreshAARPerformanceUI === "function") {
    const modalAar = document.getElementById("modal-aar-report");
    const isAarOpen = modalAar && !modalAar.classList.contains("hidden");
    window.refreshAARPerformanceUI(isAarOpen);
  }
  if (typeof window.renderNotebookLMPromptLibrary === "function") {
    window.renderNotebookLMPromptLibrary();
  }

  // Toast confirmation
  if (typeof window.showToast === "function") {
    window.showToast(nextLang === "en" ? "🌐 Switched language to English (Default)" : "🌐 Đã chuyển sang Tiếng Việt");
  }
};
