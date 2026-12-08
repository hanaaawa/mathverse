<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mathverse — Petualangan Belajar Matematika SD</title>
    <style>
        
        @import url('https://fonts.googleapis.com/css2?family=Courgette&family=Quicksand:wght@400;500;600;700&display=swap');

        /* =====================================================================
           1. DESIGN TOKENS (KIGEN DESIGN SYSTEM & MATHVERSE PALETTE)
           ===================================================================== */
        :root {
            /* --- Kigen Primary (Purple Palette) --- */
            --color-primary: #704fe6;        /* paint-purple-300 */
            --color-primary-hover: #9b84ee;  /* paint-purple-200 */
            --color-primary-soft: #dec8fe;   /* paint-purple-100 */
            --color-primary-tint: #f5f0ff;
            --color-primary-dark: #5838cc;

            /* --- Kigen Secondary (Yellow Palette) --- */
            --color-secondary: #ffb802;      /* paint-yellow-300 */
            --color-secondary-hover: #ffbe17;/* paint-yellow-200 */
            --color-secondary-soft: #ffd25d; /* paint-yellow-100 */
            --color-secondary-tint: #fff9e6;
            --color-secondary-dark: #d99a00;

            /* --- Kigen Neutral & Surface Colors --- */
            --color-black: #121212;          /* paint-black */
            --color-white: #ffffff;          /* paint-white */
            --color-grey: #636363;           /* paint-grey */
            --color-grey-light: #f4f4f5;

            /* --- Aliases & Backward Compatibility Tokens --- */
            --primary: var(--color-primary);
            --primary-dark: var(--color-primary-dark);
            --primary-soft: var(--color-primary-soft);
            --primary-tint: var(--color-primary-tint);
            --primary-border: #dec8fe;
            --yellow: var(--color-secondary);
            --yellow-dark: var(--color-secondary-dark);
            --yellow-soft: var(--color-secondary-tint);
            --bg-page: #FAF9FE;
            --bg-card: #FFFFFF;
            --text-main: var(--color-black);
            --text-muted: var(--color-grey);
            --success-bg: #DCFCE7;
            --success-text: #15803D;
            --danger-bg: #FEE2E2;
            --danger-text: #B91C1C;
            --radius-xl: 28px;
            --radius-lg: 22px;
            --radius-md: 16px;
            --shadow-card: 0 6px 24px rgba(112, 79, 230, 0.06);
            --shadow-float: 0 18px 40px rgba(112, 79, 230, 0.16);

            /* --- Spacing Scale Tokens (4px base) --- */
            --spacing-1: 4px;
            --spacing-2: 8px;
            --spacing-3: 12px;
            --spacing-4: 16px;
            --spacing-5: 20px;
            --spacing-6: 24px;
            --spacing-7: 28px;
            --spacing-8: 32px;
            --spacing-10: 40px;
            --spacing-12: 48px;
            --spacing-16: 64px;
            --spacing-20: 80px;
            --spacing-24: 96px;

            /* --- Kigen Misc Base Tokens --- */
            --kelas-4-dipilih: true;
            --kelas-5-dipilih: false;
            --kelas-6-dipilih: false;
            --kelas-siswa: "Kelas 4 SD";
            --dunia-siswa: "Dunia 1 · Zona Penjelajah";
            --materi-awal: "Pecahan dan bilangan";
            --pemulihan-formulir-terlihat: true;
            --pemulihan-konfirmasi-terlihat: false;
        }

        /* Tema Dinamis dari Toko Reward */
        body.theme-ocean {
            --primary: #2563EB;
            --primary-dark: #1D4ED8;
            --primary-soft: #DBEAFE;
            --primary-tint: #EFF6FF;
            --primary-border: #BFDBFE;
            --bg-page: #F8FAFC;
        }
        body.theme-berry {
            --primary: #DB2777;
            --primary-dark: #BE185D;
            --primary-soft: #FCE7F3;
            --primary-tint: #FDF2F8;
            --primary-border: #FBCFE8;
            --bg-page: #FFF9FB;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: 'Quicksand', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        body {
            background-color: var(--bg-page);
            color: var(--text-main);
            line-height: 1.5;
            overflow-x: hidden;
        }

        .hidden { display: none; }

        .serif-accent {
            font-family: Georgia, 'Times New Roman', serif;
            font-style: italic;
            font-weight: 700;
        }

        /* =====================================================================
           2. TOP PROTOTYPE ROLE SWITCHER BAR
           ===================================================================== */
        .proto-bar {
            background: #141226;
            color: #FFFFFF;
            padding: 8px 16px;
            position: sticky;
            top: 0;
            z-index: 900;
            border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .proto-bar-inner {
            max-width: 1220px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 8px;
        }
        .proto-label {
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.04em;
            color: #C4B5FD;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .proto-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: var(--yellow);
            display: inline-block;
        }
        .proto-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
        }
        .proto-btn {
            background: rgba(255,255,255,0.08);
            color: #E5E7EB;
            border: 1px solid rgba(255,255,255,0.12);
            padding: 5px 12px;
            border-radius: 999px;
            font-size: 11.5px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .proto-btn:hover { background: rgba(255,255,255,0.18); }
        .proto-btn.active {
            background: var(--yellow);
            color: #18181B;
            border-color: var(--yellow);
        }

        /* =====================================================================
           3. SHARED NAVBAR, BUTTONS, CARDS & FORM CONTROLS
           ===================================================================== */
        .topbar {
            background: #FFFFFF;
            border-bottom: 1px solid #F1EFFB;
            padding: 14px 20px;
        }
        .topbar-inner {
            max-width: 1180px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
        }
        .mv-brand {
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 800;
            font-size: 19px;
            color: var(--text-main);
            cursor: pointer;
        }
        .mv-logo-grid {
            width: 26px;
            height: 26px;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 3px;
        }
        .mv-logo-grid span {
            border-radius: 4px;
            background: var(--primary);
        }
        .mv-logo-grid span:nth-child(2) {
            background: var(--yellow);
        }

        .nav-pills {
            display: flex;
            align-items: center;
            gap: 6px;
            flex-wrap: wrap;
        }
        .nav-pill {
            background: transparent;
            border: 1px solid #E5E7EB;
            color: var(--text-muted);
            padding: 7px 16px;
            border-radius: 999px;
            font-size: 12.5px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s;
        }
        .nav-pill:hover {
            border-color: var(--primary);
            color: var(--primary);
        }
        .nav-pill.active {
            background: var(--primary);
            border-color: var(--primary);
            color: #FFFFFF;
        }

        .user-chip {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .grade-tag {
            font-size: 12px;
            font-weight: 700;
            color: var(--text-muted);
            background: var(--primary-tint);
            padding: 6px 12px;
            border-radius: 999px;
        }
        .profile-pill-btn {
            background: #FFFFFF;
            border: 1.5px solid var(--primary-border);
            color: var(--primary);
            padding: 6px 15px;
            border-radius: 999px;
            font-size: 12.5px;
            font-weight: 800;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .profile-pill-btn:hover { background: var(--primary-tint); }

        .container {
            max-width: 1180px;
            margin: 0 auto;
            padding: 24px 20px 60px;
        }

        .mv-card {
            background: var(--bg-card);
            border: 1px solid #EFEDFB;
            border-radius: var(--radius-lg);
            padding: 22px;
            box-shadow: var(--shadow-card);
        }

        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            border: none;
            border-radius: 999px;
            padding: 11px 22px;
            font-size: 13.5px;
            font-weight: 800;
            cursor: pointer;
            transition: transform 0.15s ease, background 0.2s ease;
        }
        .btn:active { transform: scale(0.98); }
        .btn-primary {
            background: var(--primary);
            color: #FFFFFF;
        }
        .btn-primary:hover { background: var(--primary-dark); }
        .btn-yellow {
            background: var(--yellow);
            color: #18181B;
        }
        .btn-yellow:hover { background: var(--yellow-dark); }
        .btn-white {
            background: #FFFFFF;
            color: var(--primary);
            border: 1.5px solid var(--primary-border);
        }
        .btn-white:hover { background: var(--primary-tint); }
        .btn-outline {
            background: transparent;
            color: var(--primary);
            border: 1.5px solid var(--primary-border);
        }
        .btn-outline:hover { background: var(--primary-tint); }

        .arrow-circle {
            width: 22px;
            height: 22px;
            border-radius: 50%;
            background: #FFFFFF;
            color: var(--primary);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: 900;
        }
        .arrow-circle-purple {
            background: var(--primary);
            color: #FFFFFF;
        }

        .badge-pill {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            padding: 4px 12px;
            border-radius: 999px;
            font-size: 11.5px;
            font-weight: 800;
        }
        .badge-purple-soft { background: var(--primary-soft); color: var(--primary); }
        .badge-yellow { background: var(--yellow); color: #18181B; }
        .badge-yellow-soft { background: var(--yellow-soft); color: #92400E; }
        .badge-success { background: var(--success-bg); color: var(--success-text); }
        .badge-danger { background: var(--danger-bg); color: var(--danger-text); }

        .form-group { margin-bottom: 14px; }
        .form-label {
            display: block;
            font-size: 12px;
            font-weight: 700;
            color: var(--text-main);
            margin-bottom: 6px;
        }
        .form-input, .form-select, .form-textarea {
            width: 100%;
            padding: 11px 16px;
            border-radius: 16px;
            border: 1.5px solid var(--primary-border);
            background: #FFFFFF;
            font-size: 13.5px;
            color: var(--text-main);
            outline: none;
        }
        .form-input:focus, .form-select:focus, .form-textarea:focus {
            border-color: var(--primary);
            box-shadow: 0 0 0 3px var(--primary-soft);
        }
        .pill-input { border-radius: 999px; }

        .grid-2 {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
        }
        .grid-3 {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
        }
        .grid-4 {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 14px;
        }

        /* =====================================================================
           4. STANDALONE AUTH PAGES (LOGIN & REGISTER) + ONBOARDING SCREENS
           ===================================================================== */
        .auth-split-layout {
            display: grid;
            grid-template-columns: 380px 1fr;
            gap: 32px;
            align-items: stretch;
            max-width: 1060px;
            margin: 24px auto 48px;
            padding: 0 20px;
        }
        .auth-hero-panel {
            background: var(--primary);
            border-radius: var(--radius-xl);
            padding: 32px 28px;
            color: #FFFFFF;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            box-shadow: var(--shadow-float);
        }
        .pass-wrap {
            position: relative;
            display: flex;
            align-items: center;
        }
        .pass-toggle-btn {
            position: absolute;
            right: 14px;
            background: none;
            border: none;
            color: var(--primary);
            font-size: 11.5px;
            font-weight: 800;
            cursor: pointer;
        }
        .demo-role-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-top: 8px;
        }
        .demo-chip {
            background: var(--primary-tint);
            border: 1px solid var(--primary-border);
            color: var(--primary);
            padding: 6px 12px;
            border-radius: 999px;
            font-size: 11.5px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .demo-chip:hover {
            background: var(--primary);
            color: #FFFFFF;
        }

        .stepper-wrap {
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 12.5px;
            font-weight: 700;
        }
        .step-item {
            display: flex;
            align-items: center;
            gap: 8px;
            color: var(--text-muted);
        }
        .step-item.active { color: var(--primary); }
        .step-circle {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            background: var(--primary-soft);
            color: var(--primary);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 11.5px;
            font-weight: 800;
        }
        .step-item.active .step-circle {
            background: var(--primary);
            color: #FFFFFF;
        }
        .step-line {
            width: 48px;
            height: 2px;
            background: var(--primary-border);
        }

        .onboard-layout {
            display: grid;
            grid-template-columns: 340px 1fr;
            gap: 36px;
            align-items: center;
            max-width: 1020px;
            margin: 24px auto;
            padding: 0 20px;
        }
        .onboard-purple-panel {
            background: var(--primary);
            border-radius: var(--radius-xl);
            padding: 28px 26px;
            color: #FFFFFF;
            min-height: 450px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            box-shadow: var(--shadow-float);
        }
        .grade-option-card {
            background: #FFFFFF;
            border: 1.5px solid #EAE6FA;
            border-radius: 20px;
            padding: 16px 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            cursor: pointer;
            margin-bottom: 12px;
            transition: all 0.2s;
        }
        .grade-option-card:hover {
            border-color: var(--primary);
            background: var(--primary-tint);
        }
        .grade-option-card.selected {
            border: 2px solid var(--primary);
            background: #F8F6FF;
        }
        .radio-dot {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            border: 1.5px solid #D1D5DB;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            color: #FFFFFF;
            font-weight: 800;
        }
        .grade-option-card.selected .radio-dot {
            background: var(--primary);
            border-color: var(--primary);
        }

        /* =====================================================================
           5. STUDENT DASHBOARD ("BERANDA" — SCREENSHOT 4)
           ===================================================================== */
        .stat-mini-card {
            background: #FFFFFF;
            border: 1px solid #EFEDFB;
            border-radius: 20px;
            padding: 15px 18px;
            display: flex;
            align-items: center;
            gap: 14px;
            box-shadow: var(--shadow-card);
        }
        .stat-icon-circle {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 17px;
            flex-shrink: 0;
        }
        .dash-main-grid {
            display: grid;
            grid-template-columns: 1fr 310px;
            gap: 22px;
            align-items: start;
        }
        .continue-banner {
            background: var(--primary);
            border-radius: var(--radius-xl);
            padding: 26px 30px;
            color: #FFFFFF;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            flex-wrap: wrap;
            box-shadow: var(--shadow-float);
        }
        .progress-track {
            height: 7px;
            border-radius: 999px;
            background: rgba(255,255,255,0.24);
            overflow: hidden;
        }
        .progress-track-light {
            height: 7px;
            border-radius: 999px;
            background: #E5E0FA;
            overflow: hidden;
        }
        .progress-fill-yellow {
            height: 100%;
            background: var(--yellow);
            border-radius: 999px;
        }
        .progress-fill-purple {
            height: 100%;
            background: var(--primary);
            border-radius: 999px;
        }

        .topic-card {
            border-radius: 22px;
            padding: 20px;
            cursor: pointer;
            transition: transform 0.2s ease;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 185px;
        }
        .topic-card:hover { transform: translateY(-3px); }
        .topic-lavender { background: #E3D9FF; color: #18181B; }
        .topic-yellow { background: var(--yellow); color: #18181B; }

        .daily-checks {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 8px;
            margin: 14px 0 8px;
        }
        .check-box-btn {
            height: 34px;
            border-radius: 10px;
            border: 1.5px solid var(--primary-border);
            background: #FFFFFF;
            color: #FFFFFF;
            font-weight: 800;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .check-box-btn.done {
            background: var(--primary);
            border-color: var(--primary);
        }

        .community-banner {
            background: var(--primary);
            border-radius: var(--radius-xl);
            padding: 28px 34px;
            color: #FFFFFF;
            margin-top: 28px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            align-items: center;
            position: relative;
            overflow: hidden;
        }

        /* =====================================================================
           6. "05 · DUNIA BELAJAR" ("DUNIAKU" — SCREENSHOT 8)
           ===================================================================== */
        .dunia-hero-grid {
            display: grid;
            grid-template-columns: 1fr 270px;
            gap: 20px;
            margin-bottom: 26px;
        }
        .dunia-lavender-hero {
            background: #DFD3FF;
            border-radius: var(--radius-xl);
            padding: 28px 32px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
        }
        .dunia-yellow-box {
            background: var(--yellow);
            border-radius: var(--radius-xl);
            padding: 24px;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }
        .path-3-cards {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
        }
        .journey-tall-card {
            border-radius: 26px;
            padding: 22px;
            min-height: 290px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            position: relative;
            overflow: hidden;
        }

        /* =====================================================================
           7. LEARNING PATH — PETA PETUALANGAN (SCREENSHOT 3)
           ===================================================================== */
        .winding-board {
            background: #FFFFFF;
            border: 1px solid #EFEDFB;
            border-radius: var(--radius-xl);
            padding: 26px;
            margin-bottom: 20px;
        }
        .winding-row {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 14px;
            align-items: stretch;
        }
        .mission-node {
            border-radius: 20px;
            padding: 16px;
            cursor: pointer;
            transition: transform 0.18s ease, box-shadow 0.18s ease;
            position: relative;
            border: 2px solid transparent;
        }
        .mission-node:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 24px rgba(99, 68, 232, 0.14);
        }
        .mission-node.active-node {
            background: var(--primary);
            color: #FFFFFF;
            border-color: var(--yellow);
        }
        .mission-node.soft-node {
            background: #EAE3FF;
            color: #18181B;
        }
        .mission-node.boss-node {
            background: var(--yellow);
            color: #18181B;
            border-bottom-right-radius: 64px;
        }
        .winding-connector {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 24px;
            color: var(--primary);
            font-weight: 800;
            font-size: 13px;
        }

        /* =====================================================================
           8. UNIT DETAIL — MATERI PEMBELAJARAN (SCREENSHOTS 5 & 6)
           ===================================================================== */
        .unit-hero {
            background: #F2EEFF;
            border-radius: var(--radius-xl);
            padding: 28px 32px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            flex-wrap: wrap;
            margin-bottom: 24px;
        }
        .timeline-step {
            display: flex;
            gap: 16px;
            padding: 16px 0;
            border-bottom: 1px solid #F3F0FF;
        }
        .timeline-step:last-child { border-bottom: none; }
        .step-node-badge {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 13px;
            font-weight: 800;
            flex-shrink: 0;
        }
        .node-done { background: var(--primary); color: #FFFFFF; }
        .node-current { background: var(--yellow); color: #18181B; }
        .node-todo { background: #F3F4F6; color: var(--text-muted); border: 1px solid #E5E7EB; }

        .sub-activity-row {
            background: #FFFFFF;
            border: 1px solid var(--primary-border);
            border-radius: 14px;
            padding: 12px 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-top: 10px;
            gap: 10px;
        }

        /* =====================================================================
           9. TABLES, MODALS & TOAST
           ===================================================================== */
        .data-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
        }
        .data-table th {
            text-align: left;
            padding: 11px 14px;
            background: var(--primary-tint);
            color: var(--primary);
            font-weight: 800;
            font-size: 11.5px;
        }
        .data-table td {
            padding: 12px 14px;
            border-bottom: 1px solid #F1EFFB;
            vertical-align: middle;
        }

        .modal-backdrop {
            position: fixed;
            inset: 0;
            background: rgba(17, 15, 36, 0.56);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
            z-index: 1000;
        }
        .modal-box {
            background: #FFFFFF;
            border-radius: var(--radius-xl);
            padding: 28px;
            width: 100%;
            max-width: 450px;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
            box-shadow: 0 24px 60px rgba(0,0,0,0.24);
        }
        .modal-close-btn {
            position: absolute;
            top: 20px;
            right: 20px;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            border: none;
            background: var(--primary-soft);
            color: var(--primary);
            font-weight: 800;
            cursor: pointer;
        }

        .toast-banner {
            position: fixed;
            bottom: 22px;
            right: 22px;
            background: #18181B;
            color: #FFFFFF;
            padding: 12px 20px;
            border-radius: 999px;
            font-size: 13px;
            font-weight: 700;
            box-shadow: 0 12px 30px rgba(0,0,0,0.22);
            z-index: 1200;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        /* =====================================================================
           10. RESPONSIVE BREAKPOINTS
           ===================================================================== */
        @media (max-width: 920px) {
            .auth-split-layout,
            .onboard-layout,
            .dash-main-grid,
            .dunia-hero-grid,
            .community-banner {
                grid-template-columns: 1fr;
            }
            .grid-4 { grid-template-columns: repeat(2, 1fr); }
            .grid-3, .path-3-cards, .winding-row { grid-template-columns: 1fr; }
        }
        @media (max-width: 560px) {
            .grid-4, .grid-2 { grid-template-columns: 1fr; }
        }
    
        /* Sembunyikan proto-bar default di topbar agar tampilan role benar-benar terisolasi */
        .proto-bar {
            display: none !important;
        }

        /* Floating demo widget di pojok kanan bawah untuk pengujian cepat */
        #demo-floating-widget {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 99999;
            font-family: var(--font-sans);
        }
        .demo-toggle-pill {
            background: #1E1B4B;
            color: #FFCE47;
            border: 1.5px solid #6344E8;
            border-radius: 999px;
            padding: 8px 18px;
            font-size: 12px;
            font-weight: 800;
            cursor: pointer;
            box-shadow: 0 4px 18px rgba(0,0,0,0.35);
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.2s ease;
        }
        .demo-toggle-pill:hover {
            transform: translateY(-2px);
            background: #2D276A;
        }
        .demo-panel-box {
            display: none;
            position: absolute;
            bottom: 46px;
            right: 0;
            width: 320px;
            background: #18181B;
            color: #FFFFFF;
            border: 1px solid #3F3F46;
            border-radius: 16px;
            padding: 16px;
            box-shadow: 0 12px 32px rgba(0,0,0,0.5);
            font-size: 12px;
        }

        /* Blur overlay untuk dashboard Orang Tua paket Gratis */
        .locked-blur-container {
            position: relative;
            border-radius: 18px;
            overflow: hidden;
        }
        .locked-blur-content {
            filter: blur(5px);
            user-select: none;
            pointer-events: none;
            opacity: 0.65;
        }
        .locked-blur-overlay {
            position: absolute;
            inset: 0;
            background: rgba(255, 255, 255, 0.78);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 20px;
            text-align: center;
            z-index: 10;
        }

        /* Horizontal bar chart untuk Analisis Kelas F08 */
        .error-bar-wrap {
            margin-bottom: 14px;
        }
        .error-bar-track {
            background: #F1EFFB;
            border-radius: 999px;
            height: 14px;
            overflow: hidden;
            margin-top: 6px;
        }
        .error-bar-fill {
            height: 100%;
            border-radius: 999px;
            transition: width 0.5s ease;
        }
        .error-bar-fill-red {
            background: linear-gradient(90deg, #F87171, #EF4444);
        }
        .error-bar-fill-orange {
            background: linear-gradient(90deg, #FBBF24, #F59E0B);
        }
        .error-bar-fill-green {
            background: linear-gradient(90deg, #34D399, #10B981);
        }

        /* Badge & Card Premium */
        .badge-premium {
            background: #FEF3C7;
            color: #92400E;
            border: 1px solid #FDE68A;
            font-size: 10.5px;
            font-weight: 800;
            padding: 3px 8px;
            border-radius: 999px;
            display: inline-flex;
            align-items: center;
            gap: 4px;
        }
        .card-plan {
            background: #FFFFFF;
            border: 2px solid #E4E4E7;
            border-radius: 20px;
            padding: 24px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            transition: all 0.2s ease;
        }
        .card-plan.active-plan {
            border-color: var(--primary);
            box-shadow: 0 8px 24px rgba(99, 68, 232, 0.15);
        }
        .plan-feature-list {
            list-style: none;
            padding: 0;
            margin: 16px 0;
            display: flex;
            flex-direction: column;
            gap: 8px;
            font-size: 12.5px;
        }
        .plan-feature-list li {
            display: flex;
            align-items: center;
            gap: 8px;
        }

    
        /* =====================================================================
           KIGEN TYPOGRAPHY & PAINT UTILITY CLASSES
           ===================================================================== */
        .text-heading-heading-1 {
            font-family: 'Quicksand', sans-serif;
            font-size: 112px;
            font-weight: 600;
            line-height: 1;
        }
        .text-heading-heading-2 {
            font-family: 'Courgette', cursive;
            font-size: 112px;
            font-weight: 400;
            line-height: 1;
        }
        .text-heading-heading-3 {
            font-family: 'Courgette', cursive;
            font-size: 72px;
            font-weight: 400;
            line-height: 1.2;
        }
        .text-heading-heading-4 {
            font-family: 'Quicksand', sans-serif;
            font-size: 64px;
            font-weight: 600;
            line-height: 1.2;
        }
        .text-heading-heading-5 {
            font-family: 'Quicksand', sans-serif;
            font-size: 56px;
            font-weight: 600;
            line-height: 1.2;
        }
        .text-heading-heading-6 {
            font-family: 'Courgette', cursive;
            font-size: 56px;
            font-weight: 400;
            line-height: 1.2;
        }
        .text-heading-heading-7 {
            font-family: 'Quicksand', sans-serif;
            font-size: 48px;
            font-weight: 600;
            line-height: 1.2;
        }
        .text-heading-heading-8 {
            font-family: 'Courgette', cursive;
            font-size: 48px;
            font-weight: 400;
            line-height: 1.2;
        }
        .text-body-body-1 {
            font-family: 'Quicksand', sans-serif;
            font-size: 24px;
            font-weight: 500;
            line-height: 1.4;
        }
        .text-body-body-2 {
            font-family: 'Quicksand', sans-serif;
            font-size: 24px;
            font-weight: 600;
            line-height: 1.2;
        }
        .text-body-body-3 {
            font-family: 'Quicksand', sans-serif;
            font-size: 20px;
            font-weight: 600;
            line-height: 1;
        }
        .text-body-body-4 {
            font-family: 'Quicksand', sans-serif;
            font-size: 18px;
            font-weight: 500;
            line-height: 1.8;
        }
        .text-body-body-5 {
            font-family: 'Quicksand', sans-serif;
            font-size: 16px;
            font-weight: 500;
            line-height: 1;
        }
        .text-body-body-6 {
            font-family: 'Quicksand', sans-serif;
            font-size: 14px;
            font-weight: 500;
            line-height: 24px;
        }

        .paint-purple-300 { background: #704fe6; color: #ffffff; }
        .paint-purple-200 { background: #9b84ee; color: #ffffff; }
        .paint-purple-100 { background: #dec8fe; color: #704fe6; }
        .paint-yellow-300 { background: #ffb802; color: #121212; }
        .paint-yellow-200 { background: #ffbe17; color: #121212; }
        .paint-yellow-100 { background: #ffd25d; color: #121212; }
        .paint-black { background: #121212; color: #ffffff; }
        .paint-white { background: #ffffff; color: #121212; }
        .paint-grey { background: #636363; color: #ffffff; }

    </style>
    <style id="mathverse-animations">
        /* Animasi transisi halus Fade-In + Slide-Up (0.3s, opacity 0->1, Y 20px->0) */
        @keyframes mvFadeSlideUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .mv-animate-in {
            animation: mvFadeSlideUp 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        /* Efek :hover & :active (mengecil halus saat diklik) pada tombol Sidebar & Quiz */
        .lms-sidebar-btn,
        .quiz-action-btn,
        .dq-choice-btn {
            transition: transform 0.16s ease, box-shadow 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
            cursor: pointer;
        }
        .lms-sidebar-btn:hover {
            transform: translateX(4px);
            box-shadow: 0 4px 12px rgba(99, 68, 232, 0.14);
        }
        .lms-sidebar-btn:active {
            transform: scale(0.96);
        }
        .quiz-action-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 22px rgba(99, 68, 232, 0.26);
        }
        .quiz-action-btn:active {
            transform: scale(0.96);
        }
        .dq-choice-btn:hover:not(:disabled) {
            transform: translateY(-2px);
            border-color: #6344E8 !important;
            box-shadow: 0 6px 16px rgba(99, 68, 232, 0.16);
        }
        .dq-choice-btn:active:not(:disabled) {
            transform: scale(0.97);
        }
        .quiz-card-interactive {
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .quiz-card-interactive:hover {
            transform: translateY(-4px);
            box-shadow: 0 14px 30px rgba(99, 68, 232, 0.18);
        }
        .quiz-card-interactive:active {
            transform: scale(0.98);
        }

        /* Animasi Jalur Bulat Duolingo (Menu Quiz) */
        @keyframes mvBounceFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
        }
        .duo-start-bubble {
            animation: mvBounceFloat 1.8s ease-in-out infinite;
        }
        .duo-node-btn {
            transition: transform 0.14s ease, box-shadow 0.14s ease, filter 0.2s ease;
            cursor: pointer;
        }
        .duo-node-btn:hover {
            filter: brightness(1.06);
            transform: translateY(-3px);
        }
        .duo-node-btn:active {
            transform: translateY(4px) scale(0.96);
        }
    </style>
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
</head>
<body>


    <!-- =========================================================================
         VIEW 1: LANDING PAGE PUBLIK (MATHVERSE E-BISNIS)
         ========================================================================= -->
    <section id="view-landing" style="display:block; min-height: 100vh; background: var(--bg-cream);">
        <!-- Navbar Publik -->
        <header class="topbar" style="position: sticky; top: 0; z-index: 100;">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('landing'); setLandingNavActive('beranda'); window.scrollTo({top:0, behavior:'smooth'});">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                </div>

                <!-- Menu Tengah -->
                <nav class="nav-pills" style="margin: 0; gap: 8px;">
                    <button type="button" id="landing-nav-beranda" onclick="switchView('landing'); setLandingNavActive('beranda'); window.scrollTo({top:0, behavior:'smooth'});" class="nav-pill active">
                        Beranda
                    </button>
                    <button type="button" id="landing-nav-kurikulum" onclick="scrollToElement('sec-kurikulum', 'kurikulum')" class="nav-pill">
                        Kurikulum &amp; Sumber
                    </button>
                    <button type="button" id="landing-nav-tentang" onclick="scrollToElement('sec-tentang', 'tentang')" class="nav-pill">
                        Tentang Kami
                    </button>
                    <button type="button" id="landing-nav-paket" onclick="scrollToElement('sec-paket', 'paket')" class="nav-pill">
                        Paket Belajar
                    </button>
                </nav>

                <!-- Tombol Kanan Atas: Masuk & Daftar -->
                <div style="display:flex; align-items:center; gap: 10px;">
                    <button type="button" onclick="switchView('login')" class="btn btn-outline" style="padding: 8px 18px; font-size: 13px;">
                        Masuk
                    </button>
                    <button type="button" onclick="switchView('register')" class="btn btn-yellow" style="padding: 8px 20px; font-size: 13px;">
                        Daftar ↗
                    </button>
                </div>
            </div>
        </header>

        <!-- Hero Section -->
        <main class="container" style="padding: 60px 16px 80px; text-align: center;">
            <div style="max-width: 820px; margin: 0 auto;">
                <div style="margin-bottom: 16px;">
                    <span class="badge-pill badge-yellow" style="font-size: 13px; padding: 6px 18px;">
                        🏛️ Kurikulum Merdeka · Matematika SD Kelas 4–6 (Sumber Resmi Kementerian Pendidikan)
                    </span>
                </div>

                <h1 style="font-size: clamp(34px, 5.5vw, 56px); font-weight: 800; line-height: 1.2; color: var(--text-dark); margin-bottom: 20px;">
                    Belajar Matematika Seperti Bermain Game! 🪐
                </h1>

                <p style="font-size: 17.5px; color: var(--text-muted); line-height: 1.6; max-width: 660px; margin: 0 auto 36px;">
                    Ubah matematika jadi petualangan seru penuh tantangan! Taklukkan misi berlevel, kumpulkan XP &amp; koin, dan ikuti sesi Live Class Zoom mingguan bersama pengajar favoritmu!
                </p>

                <div style="display:flex; justify-content:center; gap: 16px; flex-wrap:wrap; margin-bottom: 60px;">
                    <button type="button" onclick="switchView('register')" class="btn btn-primary" style="padding: 15px 36px; font-size: 16px; font-weight: 800; border-radius: 999px; box-shadow: 0 10px 24px rgba(112,79,230,0.35);">
                        Mulai Petualangan Sekarang 🚀
                    </button>
                    <button type="button" onclick="switchView('login')" class="btn btn-outline" style="padding: 15px 30px; font-size: 15px; font-weight: 800; border-radius: 999px;">
                        Sudah Punya Akun? Masuk
                    </button>
                </div>

                <!-- Banner Ilustrasi Planet Mathverse -->
                <div style="display:flex; justify-content:center; align-items:center; margin-bottom: 70px;">
                    <div style="background: linear-gradient(135deg, #704fe6 0%, #a78bfa 100%); border-radius: 28px; padding: 32px 40px; box-shadow: 0 20px 40px rgba(112,79,230,0.22); max-width: 540px; width: 100%;">
                        <div style="font-size: 64px; margin-bottom: 8px;">🪐 🦉 ⚡</div>
                        <div style="color: #FFFFFF; font-weight: 800; font-size: 22px;">Zona Petualang Matematika</div>
                        <div style="color: #EDE9FE; font-size: 13.5px; margin-top: 6px;">24 Bab Lengkap · 465 Bank Soal · Mengacu Kurikulum Merdeka Kemendikdasmen RI</div>
                    </div>
                </div>
            </div>

            <!-- SECTION: KURIKULUM MERDEKA & SUMBER MATERI / BANK SOAL RESMI KEMENTERIAN PENDIDIKAN -->
            <section id="sec-kurikulum" style="padding-top: 40px; margin-bottom: 80px; scroll-margin-top: 80px;">
                <div style="text-align: center; margin-bottom: 36px;">
                    <span class="badge-pill badge-purple-soft" style="margin-bottom: 8px;">🏛️ Standar Akademik Resmi · Kurikulum Merdeka</span>
                    <h2 style="font-size: 30px; font-weight: 800; color: var(--text-dark); margin-bottom: 10px;">
                        Kurikulum &amp; Sumber Materi Resmi Kementerian Pendidikan
                    </h2>
                    <p style="font-size: 14px; color: var(--text-muted); max-width: 700px; margin: 0 auto; line-height: 1.65;">
                        Seluruh <strong>24 Bab Materi</strong>, <strong>93 Sub-Bab</strong>, dan <strong>465 Bank Soal Quiz</strong> di Mathverse disusun dan diadaptasi langsung dari <strong>Buku Resmi Kementerian Pendidikan (Kurikulum Merdeka)</strong> melalui portal resmi pemerintah (<code>.go.id</code>) untuk menjamin akurasi dan kredibilitas akademik.
                    </p>
                </div>

                <!-- 3 Kartu Sumber Resmi Buku Matematika SD Kelas 4, 5, 6 -->
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 20px; text-align: left; margin-bottom: 24px;">
                    <!-- Sumber Kelas 4 SD -->
                    <div class="mv-card" style="padding: 24px; border-radius: 22px; border: 2px solid #DDD6FE; background: #FFFFFF; display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
                                <span class="badge-pill badge-purple-soft" style="font-size:11px; font-weight:800;">🧭 Kelas 4 SD</span>
                                <span class="badge-pill badge-yellow" style="font-size:10.5px;">8 Bab · 140 Soal</span>
                            </div>
                            <h3 style="font-size: 17px; font-weight: 800; color: #18181B; margin: 0 0 6px 0;">
                                Buku Matematika SD/MI Kelas IV
                            </h3>
                            <div style="font-size: 12px; font-weight: 700; color: var(--primary); margin-bottom: 8px;">
                                Sumber: Repositori Kemendikdasmen RI
                            </div>
                            <p style="font-size: 12.5px; color: var(--text-muted); line-height: 1.55; margin: 0 0 10px 0;">
                                Mencakup Operasi Hitung Bilangan, Kelipatan &amp; Faktor, Pengukuran, Segitiga &amp; Jajargenjang, Bilangan Bulat, Pecahan, Bilangan Romawi, hingga Bangun Ruang &amp; Datar.
                            </p>
                            <div style="font-size: 11px; color: #64748B; background: #F8FAFC; padding: 6px 10px; border-radius: 8px; border: 1px solid #E2E8F0; word-break: break-all;">
                                🏛️ <code>repositori.kemendikdasmen.go.id</code>
                            </div>
                        </div>
                        <a href="https://repositori.kemendikdasmen.go.id/35851/1/Matematika-BG-KLS-IV.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%; padding: 10px 14px; font-size: 12.5px; font-weight: 800; border-radius: 12px; text-decoration:none; justify-content:center;">
                            📄 Buka Dokumen Resmi PDF ↗
                        </a>
                    </div>

                    <!-- Sumber Kelas 5 SD -->
                    <div class="mv-card" style="padding: 24px; border-radius: 22px; border: 2px solid #FDE68A; background: #FFFDF5; display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
                                <span class="badge-pill badge-yellow" style="font-size:11px; font-weight:800;">🚩 Kelas 5 SD</span>
                                <span class="badge-pill badge-purple-soft" style="font-size:10.5px;">9 Bab · 165 Soal</span>
                            </div>
                            <h3 style="font-size: 17px; font-weight: 800; color: #18181B; margin: 0 0 6px 0;">
                                Buku Matematika SD/MI Kelas V
                            </h3>
                            <div style="font-size: 12px; font-weight: 700; color: #B45309; margin-bottom: 8px;">
                                Sumber: LMS SPADA Kemdiktisaintek RI
                            </div>
                            <p style="font-size: 12.5px; color: var(--text-muted); line-height: 1.55; margin: 0 0 10px 0;">
                                Mencakup Bilangan Cacah s.d. 100.000, KPK &amp; FPB, Bilangan Pecahan, Keliling &amp; Luas Bangun Datar, Sudut, Ciri Bangun Datar, Penyajian Data, hingga Bilangan 1.000.000.
                            </p>
                            <div style="font-size: 11px; color: #64748B; background: #FFFFFF; padding: 6px 10px; border-radius: 8px; border: 1px solid #FDE68A; word-break: break-all;">
                                🏛️ <code>lmsspada.kemdiktisaintek.go.id</code>
                            </div>
                        </div>
                        <a href="https://lmsspada.kemdiktisaintek.go.id/pluginfile.php/777067/mod_resource/content/5/Matematika_BG%20Kelas%205.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-yellow" style="width:100%; padding: 10px 14px; font-size: 12.5px; font-weight: 800; border-radius: 12px; text-decoration:none; justify-content:center;">
                            📄 Buka Dokumen Resmi PDF ↗
                        </a>
                    </div>

                    <!-- Sumber Kelas 6 SD -->
                    <div class="mv-card" style="padding: 24px; border-radius: 22px; border: 2px solid #DDD6FE; background: #FFFFFF; display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
                                <span class="badge-pill badge-purple-soft" style="font-size:11px; font-weight:800;">👑 Kelas 6 SD</span>
                                <span class="badge-pill badge-yellow" style="font-size:10.5px;">7 Bab · 160 Soal</span>
                            </div>
                            <h3 style="font-size: 17px; font-weight: 800; color: #18181B; margin: 0 0 6px 0;">
                                Buku Matematika SD/MI Kelas VI
                            </h3>
                            <div style="font-size: 12px; font-weight: 700; color: var(--primary); margin-bottom: 8px;">
                                Sumber: LMS SPADA Kemdiktisaintek RI
                            </div>
                            <p style="font-size: 12.5px; color: var(--text-muted); line-height: 1.55; margin: 0 0 10px 0;">
                                Mencakup Bilangan Bulat &amp; Akar Pangkat Tiga, Satuan Volume &amp; Debit, Bangun Datar &amp; Ruang, Penyajian Data, Pecahan, Sistem Koordinat, dan Pengolahan Data.
                            </p>
                            <div style="font-size: 11px; color: #64748B; background: #F8FAFC; padding: 6px 10px; border-radius: 8px; border: 1px solid #E2E8F0; word-break: break-all;">
                                🏛️ <code>lmsspada.kemdiktisaintek.go.id</code>
                            </div>
                        </div>
                        <a href="https://lmsspada.kemdiktisaintek.go.id/pluginfile.php/763096/mod_resource/content/1/Matematika_BG%20Kelas%206.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%; padding: 10px 14px; font-size: 12.5px; font-weight: 800; border-radius: 12px; text-decoration:none; justify-content:center;">
                            📄 Buka Dokumen Resmi PDF ↗
                        </a>
                    </div>
                </div>

                <!-- Banner Kredibilitas Akademik -->
                <div class="mv-card" style="padding: 16px 22px; border-radius: 16px; background: linear-gradient(135deg, #FAF5FF 0%, #FFFBEB 100%); border: 1.5px solid #DDD6FE; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; text-align:left;">
                    <div style="font-size: 12.5px; color: #18181B; line-height: 1.5; flex:1; min-width: 240px;">
                        <strong style="color: var(--primary);">✓ Terverifikasi Kurikulum Merdeka:</strong> Materi pembelajaran dan bank soal Mathverse bersumber dari buku resmi pemerintah (Kemendikdasmen &amp; SPADA Kemdiktisaintek) yang disajikan ulang menjadi kuis interaktif berlevel untuk siswa SD.
                    </div>
                    <span class="badge-pill badge-success" style="font-size: 11px; font-weight: 800;">📚 24 Bab · 465 Soal Resmi</span>
                </div>
            </section>

            <!-- SECTION: TENTANG KAMI (PENDIRI) -->
            <section id="sec-tentang" style="padding-top: 40px; margin-bottom: 80px; scroll-margin-top: 80px;">
                <div style="text-align: center; margin-bottom: 36px;">
                    <span class="badge-pill badge-purple-soft" style="margin-bottom: 8px;">Kelompok E-Bisnis</span>
                    <h2 style="font-size: 30px; font-weight: 800; color: var(--text-dark); margin-bottom: 8px;">
                        Tentang Kami — Tim Pendiri Mathverse
                    </h2>
                    <p style="font-size: 14px; color: var(--text-muted); max-width: 600px; margin: 0 auto;">
                        Proyek inovasi teknologi pendidikan (EdTech) yang dikembangkan oleh mahasiswa untuk membantu siswa SD belajar matematika dengan metode menyenangkan.
                    </p>
                </div>

                <!-- 4 Kartu Profil Pendiri (.grid-4) -->
                <div class="grid-4" style="gap: 20px; text-align: center;">
                    <!-- Pendiri 1 -->
                    <div class="mv-card" style="padding: 26px 20px; border-radius: 20px; border: 2px solid var(--border-light); transition: all 0.2s;">
                        <div style="width: 72px; height: 72px; border-radius: 50%; background: #FAF5FF; border: 3px solid var(--primary); display: flex; align-items: center; justify-content: center; font-size: 32px; margin: 0 auto 14px;">
                            👩‍🏫
                        </div>
                        <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 4px; color: var(--text-dark);">
                            Mourin Aulia Renata
                        </h3>
                        <div style="font-size: 12px; font-weight: 700; color: var(--primary); margin-bottom: 6px;">
                            NIM: 20240803028
                        </div>
                        <span class="badge-pill badge-purple-soft" style="font-size: 10px;">Fasilitator Kelas 4 SD</span>
                    </div>

                    <!-- Pendiri 2 -->
                    <div class="mv-card" style="padding: 26px 20px; border-radius: 20px; border: 2px solid var(--border-light); transition: all 0.2s;">
                        <div style="width: 72px; height: 72px; border-radius: 50%; background: #FFFDF5; border: 3px solid var(--yellow); display: flex; align-items: center; justify-content: center; font-size: 32px; margin: 0 auto 14px;">
                            👩‍🔬
                        </div>
                        <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 4px; color: var(--text-dark);">
                            Farhana Wahidiyah
                        </h3>
                        <div style="font-size: 12px; font-weight: 700; color: #B45309; margin-bottom: 6px;">
                            NIM: 20240803091
                        </div>
                        <span class="badge-pill badge-yellow" style="font-size: 10px;">Fasilitator Kelas 5 SD</span>
                    </div>

                    <!-- Pendiri 3 -->
                    <div class="mv-card" style="padding: 26px 20px; border-radius: 20px; border: 2px solid var(--border-light); transition: all 0.2s;">
                        <div style="width: 72px; height: 72px; border-radius: 50%; background: #FAF5FF; border: 3px solid var(--primary); display: flex; align-items: center; justify-content: center; font-size: 32px; margin: 0 auto 14px;">
                            👨‍💻
                        </div>
                        <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 4px; color: var(--text-dark);">
                            Rifalsya Dwi Putra S
                        </h3>
                        <div style="font-size: 12px; font-weight: 700; color: var(--primary); margin-bottom: 6px;">
                            NIM: 20240803101
                        </div>
                        <span class="badge-pill badge-purple-soft" style="font-size: 10px;">Fasilitator Kelas 6 SD</span>
                    </div>

                    <!-- Pendiri 4 -->
                    <div class="mv-card" style="padding: 26px 20px; border-radius: 20px; border: 2px solid var(--border-light); transition: all 0.2s;">
                        <div style="width: 72px; height: 72px; border-radius: 50%; background: #ECFDF5; border: 3px solid #10B981; display: flex; align-items: center; justify-content: center; font-size: 32px; margin: 0 auto 14px;">
                            👩‍💼
                        </div>
                        <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 4px; color: var(--text-dark);">
                            Novia Dyah Safitri
                        </h3>
                        <div style="font-size: 12px; font-weight: 700; color: #065F46; margin-bottom: 6px;">
                            NIM: 20250803059
                        </div>
                        <span class="badge-pill badge-success" style="font-size: 10px;">Community &amp; Lead Support</span>
                    </div>
                </div>
            </section>

            <!-- SECTION: PAKET BELAJAR (FREE VS PREMIUM) -->
            <section id="sec-paket" style="padding-top: 40px; margin-bottom: 60px; scroll-margin-top: 80px;">
                <div style="text-align: center; margin-bottom: 36px;">
                    <span class="badge-pill badge-yellow" style="margin-bottom: 8px;">Pilihan Langganan</span>
                    <h2 style="font-size: 30px; font-weight: 800; color: var(--text-dark); margin-bottom: 8px;">
                        Paket Belajar Sesuai Kebutuhan
                    </h2>
                    <p style="font-size: 14px; color: var(--text-muted); max-width: 600px; margin: 0 auto;">
                        Mulai secara gratis atau tingkatkan ke Premium untuk sesi Live Class Zoom interaktif dan video pembelajaran eksklusif.
                    </p>
                </div>

                <!-- 2 Kartu (.grid-2) -->
                <div class="grid-2" style="gap: 24px; max-width: 780px; margin: 0 auto; text-align: left;">
                    <!-- Kartu Free -->
                    <div class="mv-card" style="padding: 32px; border: 2px solid var(--border-light); border-radius: 24px; display:flex; flex-direction:column; justify-content:space-between;">
                        <div>
                            <span class="badge-pill badge-yellow" style="font-size:11px; margin-bottom:8px;">Paket Pemula</span>
                            <h3 style="font-size: 22px; font-weight: 800; margin-bottom: 4px;">Paket Free</h3>
                            <div style="font-size: 28px; font-weight: 800; color: var(--text-dark); margin-bottom: 16px;">
                                Rp 0 <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">/ selamanya</span>
                            </div>
                            <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 20px;">
                                Akses dasar materi ringkasan untuk belajar matematika mandiri di rumah.
                            </p>

                            <ul style="list-style: none; padding: 0; margin: 0 0 24px 0; font-size: 13px; display:flex; flex-direction:column; gap: 10px;">
                                <li style="display:flex; align-items:center; gap: 8px;">
                                    <span style="color: #10B981; font-weight: 800;">✓</span> Materi Ringkasan &amp; PPT Belajar
                                </li>
                                <li style="display:flex; align-items:center; gap: 8px;">
                                    <span style="color: #10B981; font-weight: 800;">✓</span> Kuis Latihan Terbatas
                                </li>
                                <li style="display:flex; align-items:center; gap: 8px; color: var(--text-muted);">
                                    <span style="color: #94A3B8;">✕</span> Live Class Zoom Mingguan
                                </li>
                                <li style="display:flex; align-items:center; gap: 8px; color: var(--text-muted);">
                                    <span style="color: #94A3B8;">✕</span> Video YouTube Pembahasan Eksklusif
                                </li>
                            </ul>
                        </div>

                        <button type="button" onclick="selectPlanAndRegister('free')" class="btn btn-outline" style="width: 100%; padding: 12px; font-weight: 800; border-radius: 14px;">
                            Mulai Belajar Free ↗
                        </button>
                    </div>

                    <!-- Kartu Premium -->
                    <div class="mv-card" style="padding: 32px; border: 2.5px solid var(--primary); background: #FAF5FF; border-radius: 24px; display:flex; flex-direction:column; justify-content:space-between; box-shadow: 0 12px 30px rgba(112,79,230,0.18);">
                        <div>
                            <span class="badge-pill badge-purple-soft" style="font-size:11px; margin-bottom:8px;">Rekomendasi Terbaik ⭐</span>
                            <h3 style="font-size: 22px; font-weight: 800; color: var(--primary); margin-bottom: 4px;">Paket Premium</h3>
                            <div style="font-size: 28px; font-weight: 800; color: var(--primary); margin-bottom: 16px;">
                                Rp 50.000 <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">/ bulan</span>
                            </div>
                            <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 20px;">
                                Pengalaman belajar terbaik dengan bimbingan langsung pengajar dan rekaman materi.
                            </p>

                            <ul style="list-style: none; padding: 0; margin: 0 0 24px 0; font-size: 13px; display:flex; flex-direction:column; gap: 10px;">
                                <li style="display:flex; align-items:center; gap: 8px;">
                                    <span style="color: var(--primary); font-weight: 800;">✓</span> <strong>Video YouTube Eksklusif Pembahasan</strong>
                                </li>
                                <li style="display:flex; align-items:center; gap: 8px;">
                                    <span style="color: var(--primary); font-weight: 800;">✓</span> <strong>Live Class Zoom Mingguan</strong> Bersama Fasilitator
                                </li>
                                <li style="display:flex; align-items:center; gap: 8px;">
                                    <span style="color: var(--primary); font-weight: 800;">✓</span> <strong>Quiz Interaktif Tanpa Batas</strong>
                                </li>
                                <li style="display:flex; align-items:center; gap: 8px;">
                                    <span style="color: var(--primary); font-weight: 800;">✓</span> Laporan Bulanan Terperinci ke Email Orang Tua
                                </li>
                            </ul>
                        </div>

                        <button type="button" onclick="selectPlanAndRegister('premium')" class="btn btn-primary" style="width: 100%; padding: 12px; font-weight: 800; border-radius: 14px;">
                            Berlangganan Sekarang 🚀
                        </button>
                    </div>
                </div>
            </section>
        </main>

        <!-- Footer Publik -->
        <footer style="border-top: 1px solid var(--border-light); background: #FFFFFF; padding: 28px 16px; text-align: center;">
            <div class="container" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 14px; font-size: 12px; color: var(--text-muted);">
                <div>
                    © 2026 <strong>Mathverse EdTech</strong>. Tugas Mata Kuliah E-Bisnis · Kurikulum &amp; Bank Soal mengacu pada Buku Resmi <strong>Kemendikdasmen &amp; SPADA Kemdiktisaintek RI</strong> (Kurikulum Merdeka).
                </div>
                <div style="display:flex; gap: 16px; align-items:center;">
                    <a href="javascript:void(0)" onclick="switchView('guru-login')" style="color: var(--text-muted); text-decoration: none; font-size: 12px; font-weight: 600;">
                        👩‍🏫 Login Fasilitator
                    </a>
                    <span>·</span>
                    <a href="javascript:void(0)" onclick="switchView('admin-login')" style="color: var(--text-muted); text-decoration: none; font-size: 12px; font-weight: 600;">
                        🔒 Admin Login →
                    </a>
                </div>
            </div>
        </footer>
    </section>



    <!-- =========================================================================
         VIEW 1A: 01 · MASUK — MATHVERSE (SCREENSHOT 1)
         ========================================================================= -->
    <section id="view-login" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('landing')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                </div>
                <div style="font-size: 13px; color: var(--text-muted); font-weight: 600;">
                    Belajar seru untuk kelas 4–6 SD
                </div>
            </div>
        </header>

        <div class="auth-split-layout">
            <!-- Kolom Kiri: Panel Ungu Mathverse dengan Ilustrasi Planet Saturnus Tersenyum -->
            <div class="auth-hero-panel">
                <div>
                    <span class="badge-pill badge-yellow">Untuk petualang kelas 4–6 SD</span>
                </div>

                <div style="text-align:center; padding: 20px 0;">
                    <svg width="210" height="190" viewBox="0 0 210 190" fill="none">
                        <circle cx="105" cy="95" r="74" fill="#7C62F2"/>
                        <circle cx="34" cy="42" r="13" fill="#FFCE47"/>
                        <circle cx="176" cy="144" r="9" fill="#FFCE47"/>
                        <path d="M168 50V62M162 56H174" stroke="#FFCE47" stroke-width="3" stroke-linecap="round"/>
                        <path d="M30 138L38 146M38 138L30 146" stroke="#DDD6FE" stroke-width="2.5" stroke-linecap="round"/>
                        <!-- Planet Kuning -->
                        <circle cx="105" cy="95" r="50" fill="#FFCE47"/>
                        <circle cx="84" cy="74" r="10" fill="#F5B800"/>
                        <circle cx="132" cy="112" r="7" fill="#F5B800"/>
                        <!-- Cincin Saturnus -->
                        <path d="M40 105C36 124 68 134 112 122C156 110 178 88 172 72" stroke="#DDD6FE" stroke-width="7" stroke-linecap="round"/>
                        <!-- Wajah Tersenyum -->
                        <ellipse cx="94" cy="90" rx="3.5" ry="5" fill="#18181B"/>
                        <ellipse cx="116" cy="90" rx="3.5" ry="5" fill="#18181B"/>
                        <path d="M97 102C100 109 110 109 113 102" stroke="#18181B" stroke-width="3" stroke-linecap="round"/>
                    </svg>
                </div>

                <div>
                    <h2 style="font-size: 26px; font-weight: 800; line-height: 1.25; margin-bottom: 8px;">
                        Matematika jadi <span class="serif-accent" style="color: var(--yellow);">petualangan seru.</span>
                    </h2>
                    <p style="font-size: 13px; color: #EDE9FE;">Belajar, bermain, dan tumbuh percaya diri.</p>
                </div>
            </div>

            <!-- Kolom Kanan: Kartu Form Login -->
            <div class="mv-card" style="padding: 36px 32px; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                    <h1 style="font-size: 28px; font-weight: 800; color: var(--text-dark); margin-bottom: 4px;">
                        Selamat Datang Kembali!
                    </h1>
                    <p style="font-size: 13.5px; color: var(--text-muted); margin-bottom: 24px;">
                        Yuk, lanjutkan petualangan belajarmu di Mathverse.
                    </p>

                    <form id="form-login-public" onsubmit="handleLoginSubmit(event)">
                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" id="login-identifier" class="form-input pill-input" placeholder="contoh@gmail.com" autocomplete="email" required>
                        </div>

                        <div class="form-group">
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <label class="form-label">Kata Sandi</label>
                                <button type="button" onclick="openForgotModal()" style="background:none; border:none; color:var(--primary); font-size:12px; font-weight:700; cursor:pointer; margin-bottom:6px;">Lupa kata sandi?</button>
                            </div>
                            <div class="pass-wrap">
                                <input type="password" id="login-password" class="form-input pill-input" placeholder="Masukkan kata sandi" autocomplete="current-password" style="padding-right: 84px;" required>
                                <button type="button" id="btn-toggle-login-pass" onclick="togglePassVisibility('login-password', 'btn-toggle-login-pass')" class="pass-toggle-btn">Tampilkan</button>
                            </div>
                        </div>

                        <div id="login-auth-msg" style="display:none; padding: 10px 14px; border-radius: 12px; font-size: 12.5px; font-weight: 600; margin-bottom: 12px; line-height: 1.45;"></div>

                        <button type="submit" id="btn-login-submit" class="btn btn-primary" style="width: 100%; padding: 13px; font-size: 14px; font-weight: 800; border-radius: 999px; margin-top: 10px;">
                            Masuk
                            <span class="arrow-circle">↗</span>
                        </button>
                    </form>

                    <div style="display:flex; align-items:center; gap: 12px; margin: 20px 0;">
                        <div style="flex:1; height:1px; background:var(--border-light);"></div>
                        <span style="font-size: 12px; color: var(--text-muted);">atau</span>
                        <div style="flex:1; height:1px; background:var(--border-light);"></div>
                    </div>

                    <!-- Tombol Masuk dengan Google Sungguhan (Google OAuth via Supabase) -->
                    <button type="button" onclick="handleGoogleOAuth()" class="btn btn-outline" style="width: 100%; padding: 11px; font-size: 13px; font-weight: 700; display:flex; align-items:center; justify-content:center; gap: 10px; border-radius: 999px;">
                        <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
                        <span>Masuk dengan Google</span>
                    </button>
                </div>

                <div style="margin-top: 26px; text-align: center; border-top: 1px solid var(--border-light); padding-top: 14px; font-size: 13px;">
                    <span style="color: var(--text-muted);">Belum punya akun? </span>
                    <a href="javascript:void(0)" onclick="switchView('register')" style="color: var(--primary); font-weight: 700; text-decoration: none;">
                        Daftar sekarang
                    </a>
                </div>
            </div>
        </div>
    </section>


    <!-- =========================================================================
         VIEW 1B: 02 · DAFTAR — MATHVERSE (SCREENSHOT 2)
         ========================================================================= -->
    <section id="view-register" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('landing')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                </div>
                <div style="font-size: 13px; color: var(--text-muted); font-weight: 600;">
                    Belajar seru untuk kelas 4–6 SD
                </div>
            </div>
        </header>

        <div class="auth-split-layout">
            <!-- Kolom Kiri: Panel Ungu Mathverse dengan Ilustrasi Planet Saturnus Tersenyum -->
            <div class="auth-hero-panel">
                <div>
                    <span class="badge-pill badge-yellow">Untuk petualang kelas 4–6 SD</span>
                </div>

                <div style="text-align:center; padding: 20px 0;">
                    <svg width="210" height="190" viewBox="0 0 210 190" fill="none">
                        <circle cx="105" cy="95" r="74" fill="#7C62F2"/>
                        <circle cx="34" cy="42" r="13" fill="#FFCE47"/>
                        <circle cx="176" cy="144" r="9" fill="#FFCE47"/>
                        <path d="M168 50V62M162 56H174" stroke="#FFCE47" stroke-width="3" stroke-linecap="round"/>
                        <path d="M30 138L38 146M38 138L30 146" stroke="#DDD6FE" stroke-width="2.5" stroke-linecap="round"/>
                        <!-- Planet Kuning -->
                        <circle cx="105" cy="95" r="50" fill="#FFCE47"/>
                        <circle cx="84" cy="74" r="10" fill="#F5B800"/>
                        <circle cx="132" cy="112" r="7" fill="#F5B800"/>
                        <!-- Cincin Saturnus -->
                        <path d="M40 105C36 124 68 134 112 122C156 110 178 88 172 72" stroke="#DDD6FE" stroke-width="7" stroke-linecap="round"/>
                        <!-- Wajah Tersenyum -->
                        <ellipse cx="94" cy="90" rx="3.5" ry="5" fill="#18181B"/>
                        <ellipse cx="116" cy="90" rx="3.5" ry="5" fill="#18181B"/>
                        <path d="M97 102C100 109 110 109 113 102" stroke="#18181B" stroke-width="3" stroke-linecap="round"/>
                    </svg>
                </div>

                <div>
                    <h2 style="font-size: 26px; font-weight: 800; line-height: 1.25; margin-bottom: 8px;">
                        Matematika jadi <span class="serif-accent" style="color: var(--yellow);">petualangan seru.</span>
                    </h2>
                    <p style="font-size: 13px; color: #EDE9FE;">Belajar, bermain, dan tumbuh percaya diri.</p>
                </div>
            </div>

            <!-- Kolom Kanan: Form Pendaftaran -->
            <div class="mv-card" style="padding: 36px 32px; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                    <h1 style="font-size: 28px; font-weight: 800; color: var(--text-dark); margin-bottom: 4px;">
                        Buat Akun Mathverse!
                    </h1>
                    <p style="font-size: 13.5px; color: var(--text-muted); margin-bottom: 22px;">
                        Mulai petualangan matematika seru bersama Mathverse.
                    </p>

                    <form id="form-registration" onsubmit="handleRegisterSubmit(event)">
                        <div class="form-group">
                            <label class="form-label">Nama Lengkap</label>
                            <input type="text" id="reg-child-name" class="form-input pill-input" placeholder="Masukkan nama lengkap siswa" autocomplete="name" required>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" id="reg-parent-email" class="form-input pill-input" placeholder="contoh@gmail.com" autocomplete="email" required>
                            <span style="font-size: 11px; color: var(--primary); display:block; margin-top: 3px;">
                                ✉️ Email aktif digunakan untuk verifikasi akun &amp; laporan nilai bulanan.
                            </span>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Kata Sandi</label>
                            <div class="pass-wrap">
                                <input type="password" id="reg-password" class="form-input pill-input" placeholder="Buat kata sandi (min. 8 karakter)" minlength="8" autocomplete="new-password" style="padding-right: 84px;" required>
                                <button type="button" id="btn-toggle-reg-pass" onclick="togglePassVisibility('reg-password', 'btn-toggle-reg-pass')" class="pass-toggle-btn">Tampilkan</button>
                            </div>
                            <span style="font-size: 11px; color: var(--text-muted); display:block; margin-top: 3px;">Gunakan minimal 8 karakter.</span>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Konfirmasi Kata Sandi</label>
                            <div class="pass-wrap">
                                <input type="password" id="reg-password-confirm" class="form-input pill-input" placeholder="Masukkan kembali kata sandi" minlength="8" autocomplete="new-password" style="padding-right: 84px;" required>
                                <button type="button" id="btn-toggle-reg-pass2" onclick="togglePassVisibility('reg-password-confirm', 'btn-toggle-reg-pass2')" class="pass-toggle-btn">Tampilkan</button>
                            </div>
                        </div>

                        <div id="reg-auth-msg" style="display:none; padding: 10px 14px; border-radius: 12px; font-size: 12.5px; font-weight: 600; margin-bottom: 12px; line-height: 1.45;"></div>

                        <button type="submit" id="btn-reg-submit" class="btn btn-primary" style="width: 100%; padding: 13px; font-size: 14px; font-weight: 800; border-radius: 999px; margin-top: 8px;">
                            Daftar Sekarang
                            <span class="arrow-circle">↗</span>
                        </button>
                    </form>

                    <div style="display:flex; align-items:center; gap: 12px; margin: 16px 0;">
                        <div style="flex:1; height:1px; background:var(--border-light);"></div>
                        <span style="font-size: 12px; color: var(--text-muted);">atau daftar cepat dengan</span>
                        <div style="flex:1; height:1px; background:var(--border-light);"></div>
                    </div>

                    <!-- Tombol Daftar dengan Google Sungguhan (Google OAuth via Supabase) -->
                    <button type="button" onclick="handleGoogleOAuth()" class="btn btn-outline" style="width: 100%; padding: 11px; font-size: 13px; font-weight: 700; display:flex; align-items:center; justify-content:center; gap: 10px; border-radius: 999px;">
                        <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
                        <span>Daftar dengan Akun Google</span>
                    </button>

                    <div style="font-size: 11.5px; color: var(--text-muted); text-align: center; margin-top: 14px; line-height: 1.4;">
                        Dengan mendaftar, kamu menyetujui Syarat Layanan dan Kebijakan Privasi Mathverse.
                    </div>
                </div>

                <div style="margin-top: 20px; text-align: center; border-top: 1px solid var(--border-light); padding-top: 14px; font-size: 13px;">
                    <span style="color: var(--text-muted);">Sudah punya akun? </span>
                    <a href="javascript:void(0)" onclick="switchView('login')" style="color: var(--primary); font-weight: 700; text-decoration: none;">
                        Masuk di sini
                    </a>
                </div>
            </div>
        </div>
    </section>


    <!-- =========================================================================
         VIEW 2A: 03 · PILIH KELAS — MATHVERSE (SCREENSHOT 3)
         ========================================================================= -->
    <section id="view-onboard-1" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('landing')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                </div>
                <div class="stepper-wrap">
                    <div class="step-item active"><span class="step-circle">1</span> Pilih kelas</div>
                    <div class="step-line"></div>
                    <div class="step-item"><span class="step-circle">2</span> Siap belajar</div>
                </div>
                <div style="font-size: 12.5px; color: var(--text-muted); font-weight: 600;">
                    Hanya satu pertanyaan
                </div>
            </div>
        </header>

        <div class="onboard-layout">
            <!-- Panel Ungu Kiri: Ilustrasi Planet Saturnus -->
            <div class="onboard-purple-panel">
                <div>
                    <span class="badge-pill badge-yellow">Pilih duniamu</span>
                </div>

                <div style="text-align:center; padding: 20px 0;">
                    <svg width="210" height="190" viewBox="0 0 210 190" fill="none">
                        <circle cx="105" cy="95" r="74" fill="#7C62F2"/>
                        <circle cx="34" cy="42" r="13" fill="#FFCE47"/>
                        <circle cx="176" cy="144" r="9" fill="#FFCE47"/>
                        <path d="M168 50V62M162 56H174" stroke="#FFCE47" stroke-width="3" stroke-linecap="round"/>
                        <path d="M30 138L38 146M38 138L30 146" stroke="#DDD6FE" stroke-width="2.5" stroke-linecap="round"/>
                        <!-- Planet Kuning -->
                        <circle cx="105" cy="95" r="50" fill="#FFCE47"/>
                        <circle cx="84" cy="74" r="10" fill="#F5B800"/>
                        <circle cx="132" cy="112" r="7" fill="#F5B800"/>
                        <!-- Cincin Saturnus -->
                        <path d="M40 105C36 124 68 134 112 122C156 110 178 88 172 72" stroke="#DDD6FE" stroke-width="7" stroke-linecap="round"/>
                        <!-- Wajah Tersenyum -->
                        <ellipse cx="94" cy="90" rx="3.5" ry="5" fill="#18181B"/>
                        <ellipse cx="116" cy="90" rx="3.5" ry="5" fill="#18181B"/>
                        <path d="M97 102C100 109 110 109 113 102" stroke="#18181B" stroke-width="3" stroke-linecap="round"/>
                    </svg>
                </div>

                <div>
                    <h3 style="font-size: 24px; font-weight: 800; line-height: 1.25; margin-bottom: 6px;">
                        Dunia baru,<br>semangat baru!
                    </h3>
                    <p class="serif-accent" style="color: var(--yellow); font-size: 16px;">Ayo, jelajahi bersama!</p>
                </div>
            </div>

            <!-- Panel Kanan: 3 Pilihan Kartu Kelas -->
            <div>
                <h1 style="font-size: 32px; font-weight: 800; line-height: 1.2; margin-bottom: 10px; color: var(--text-dark);">
                    Halo, petualang!<br>Kamu kelas berapa?
                </h1>
                <p style="font-size: 14px; color: var(--text-muted); margin-bottom: 24px;">
                    Pilih kelasmu, lalu temukan dunia matematika yang pas untukmu.
                </p>

                <!-- Kartu Kelas 4 SD -->
                <div onclick="selectOnboardGrade('Kelas 4 SD')" id="gcard-4" class="grade-option-card">
                    <div style="display:flex; align-items:center; gap: 16px;">
                        <div style="width:46px; height:46px; border-radius:50%; background:var(--yellow-soft); display:flex; align-items:center; justify-content:center; font-size:22px;">🧭</div>
                        <div>
                            <div style="font-size: 16px; font-weight: 800; color:var(--text-dark);">Kelas 4 SD</div>
                            <div style="font-size: 12.5px; color: var(--text-muted);">Dunia 1 · Zona Penjelajah</div>
                        </div>
                    </div>
                    <div class="radio-dot" id="radio-dot-4"></div>
                </div>

                <!-- Kartu Kelas 5 SD (Default Selected) -->
                <div onclick="selectOnboardGrade('Kelas 5 SD')" id="gcard-5" class="grade-option-card selected">
                    <div style="display:flex; align-items:center; gap: 16px;">
                        <div style="width:46px; height:46px; border-radius:50%; background:var(--primary-soft); display:flex; align-items:center; justify-content:center; font-size:22px;">🚩</div>
                        <div>
                            <div style="font-size: 16px; font-weight: 800; color:var(--text-dark);">Kelas 5 SD</div>
                            <div style="font-size: 12.5px; color: var(--text-muted);">Dunia 2 · Zona Petualang</div>
                        </div>
                    </div>
                    <div class="radio-dot" id="radio-dot-5">✓</div>
                </div>

                <!-- Kartu Kelas 6 SD -->
                <div onclick="selectOnboardGrade('Kelas 6 SD')" id="gcard-6" class="grade-option-card">
                    <div style="display:flex; align-items:center; gap: 16px;">
                        <div style="width:46px; height:46px; border-radius:50%; background:var(--yellow-soft); display:flex; align-items:center; justify-content:center; font-size:22px;">👑</div>
                        <div>
                            <div style="font-size: 16px; font-weight: 800; color:var(--text-dark);">Kelas 6 SD</div>
                            <div style="font-size: 12.5px; color: var(--text-muted);">Dunia 3 · Zona Master</div>
                        </div>
                    </div>
                    <div class="radio-dot" id="radio-dot-6"></div>
                </div>

                <p style="font-size: 12.5px; color: var(--text-muted); margin-top: 18px;">
                    Kelas menentukan dunia dan materi awalmu. Bisa diubah nanti.
                </p>

                <div style="display:flex; justify-content:space-between; align-items:center; margin-top: 28px;">
                    <button type="button" onclick="switchView('register')" style="background:none; border:none; color:var(--primary); font-weight:700; font-size:13.5px; cursor:pointer;">
                        Kembali
                    </button>
                    <button type="button" onclick="goOnboardStep2()" class="btn btn-primary" style="padding: 12px 28px; font-weight:800; border-radius: 999px;">
                        Lanjutkan
                        <span class="arrow-circle">↗</span>
                    </button>
                </div>
            </div>
        </div>
    </section>


    <!-- =========================================================================
         VIEW 2B: 04 · SIAP BELAJAR — MATHVERSE (SCREENSHOT 4)
         ========================================================================= -->
    <section id="view-onboard-2" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('landing')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                </div>
                <div class="stepper-wrap">
                    <div class="step-item active"><span class="step-circle">✓</span> Pilih kelas</div>
                    <div class="step-line" style="background: var(--primary);"></div>
                    <div class="step-item active"><span class="step-circle">✓</span> Siap belajar</div>
                </div>
                <div style="font-size: 12.5px; color: var(--text-muted); font-weight: 600;">
                    Semua sudah siap
                </div>
            </div>
        </header>

        <div class="onboard-layout">
            <!-- Panel Ungu Kiri: Maskot Kalender "15" Tersenyum -->
            <div class="onboard-purple-panel">
                <div>
                    <span class="badge-pill badge-yellow">Siap melangkah!</span>
                </div>

                <div style="text-align:center; padding: 20px 0;">
                    <svg width="210" height="190" viewBox="0 0 210 190" fill="none">
                        <circle cx="105" cy="95" r="74" fill="#7C62F2"/>
                        <circle cx="38" cy="44" r="12" fill="#FFCE47"/>
                        <circle cx="174" cy="142" r="9" fill="#FFCE47"/>
                        <path d="M166 52V64M160 58H172" stroke="#FFCE47" stroke-width="3" stroke-linecap="round"/>
                        <path d="M32 134L40 142M40 134L32 142" stroke="#DDD6FE" stroke-width="2.5" stroke-linecap="round"/>
                        <!-- Tangan Kalender -->
                        <path d="M56 96C42 96 42 126 60 126" stroke="#FFCE47" stroke-width="6" stroke-linecap="round"/>
                        <path d="M154 96C168 96 168 126 150 126" stroke="#FFCE47" stroke-width="6" stroke-linecap="round"/>
                        <!-- Badan Kalender -->
                        <rect x="58" y="48" width="94" height="98" rx="18" fill="#FFFFFF"/>
                        <path d="M58 66C58 56 66 48 76 48H134C144 48 152 56 152 66V74H58V66Z" fill="#FFCE47"/>
                        <rect x="78" y="40" width="8" height="16" rx="4" fill="#DDD6FE"/>
                        <rect x="124" y="40" width="8" height="16" rx="4" fill="#DDD6FE"/>
                        <text x="105" y="109" text-anchor="middle" fill="#6344E8" font-size="30" font-weight="800">15</text>
                        <circle cx="88" cy="122" r="3" fill="#18181B"/>
                        <circle cx="122" cy="122" r="3" fill="#18181B"/>
                        <path d="M98 124C101 130 109 130 112 124" stroke="#6344E8" stroke-width="2.5" stroke-linecap="round"/>
                    </svg>
                </div>

                <div>
                    <h3 style="font-size: 24px; font-weight: 800; line-height: 1.25; margin-bottom: 6px;">
                        Satu langkah kecil,<br>kemajuan besar.
                    </h3>
                    <p class="serif-accent" style="color: var(--yellow); font-size: 16px;">Kamu pasti bisa!</p>
                </div>
            </div>

            <!-- Panel Kanan: Konfirmasi & 3 Langkah Kecil -->
            <div>
                <h1 style="font-size: 32px; font-weight: 800; line-height: 1.2; margin-bottom: 10px; color: var(--text-dark);">
                    Duniamu<br>sudah siap!
                </h1>
                <p style="font-size: 14px; color: var(--text-muted); margin-bottom: 22px;">
                    Misi yang pas dengan kelasmu sudah menanti. Yuk, mulai!
                </p>

                <!-- Ringkasan Kelas & Zona Terpilih -->
                <div class="mv-card" style="display:flex; align-items:center; gap: 16px; border: 1.5px solid var(--primary-border); margin-bottom: 24px;">
                    <div style="width:52px; height:52px; border-radius:50%; background:var(--yellow-soft); display:flex; align-items:center; justify-content:center; font-size:24px;" id="ob2-icon">🚩</div>
                    <div>
                        <div id="ob2-grade-title" style="font-size: 20px; font-weight: 800; color:var(--text-dark);">Kelas 5 SD</div>
                        <div id="ob2-world-title" style="font-size: 13.5px; color: var(--primary); font-weight: 700;">Dunia 2 · Zona Petualang</div>
                        <div style="font-size: 12px; color: var(--text-muted);">Pecahan dan bilangan</div>
                    </div>
                </div>

                <!-- Petualangan Seru dalam Tiga Langkah Kecil -->
                <h3 style="font-size: 15px; font-weight: 800; margin-bottom: 14px; color:var(--text-dark);">
                    Petualangan seru dalam tiga langkah kecil
                </h3>

                <div class="grid-3" style="gap: 12px; margin-bottom: 22px;">
                    <div class="mv-card" style="padding: 16px; text-align: left; background:#FAF5FF; border:1px solid #E9D5FF; border-radius:16px;">
                        <span class="badge-pill" style="background:#EDE9FE; color:var(--primary); font-size:11px; margin-bottom:8px;">1</span>
                        <h4 style="font-size: 13.5px; font-weight: 800; margin-bottom: 4px;">Pelajari cerita</h4>
                        <p style="font-size: 11.5px; color: var(--text-muted); margin: 0; line-height: 1.4;">Pahami konsep lewat gambar dan cerita sehari-hari.</p>
                    </div>

                    <div class="mv-card" style="padding: 16px; text-align: left; background:#FAF5FF; border:1px solid #E9D5FF; border-radius:16px;">
                        <span class="badge-pill" style="background:#EDE9FE; color:var(--primary); font-size:11px; margin-bottom:8px;">2</span>
                        <h4 style="font-size: 13.5px; font-weight: 800; margin-bottom: 4px;">Coba tantangan</h4>
                        <p style="font-size: 11.5px; color: var(--text-muted); margin: 0; line-height: 1.4;">Latihan kecil untuk menumbuhkan rasa percaya diri.</p>
                    </div>

                    <div class="mv-card" style="padding: 16px; text-align: left; background:#FAF5FF; border:1px solid #E9D5FF; border-radius:16px;">
                        <span class="badge-pill" style="background:#EDE9FE; color:var(--primary); font-size:11px; margin-bottom:8px;">3</span>
                        <h4 style="font-size: 13.5px; font-weight: 800; margin-bottom: 4px;">Rayakan progres</h4>
                        <p style="font-size: 11.5px; color: var(--text-muted); margin: 0; line-height: 1.4;">Setiap langkah berarti. Belajar sesuai ritmemu.</p>
                    </div>
                </div>

                <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 22px;">
                    Tidak perlu terburu-buru. Kita belajar selangkah demi selangkah.
                </p>

                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <button type="button" onclick="switchView('onboard-1')" style="background:none; border:none; color:var(--primary); font-weight:700; font-size:13.5px; cursor:pointer;">
                        Ubah kelas
                    </button>
                    <button type="button" onclick="finishOnboardingAndGoStudent()" class="btn btn-primary" style="padding: 12px 30px; font-weight:800; border-radius: 999px;">
                        Mulai petualangan
                        <span class="arrow-circle">↗</span>
                    </button>
                </div>
            </div>
        </div>
    </section>



    <!-- =========================================================================
         VIEW 3: ALUR 1 — DASHBOARD SISWA (GAYA CEREBRUM / LMS)
         ========================================================================= -->
    <section id="view-student" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <div style="display:flex; min-height: 100vh; flex-wrap: wrap;">

            <!-- ===============================================================
                 SIDEBAR KIRI (GAYA CEREBRUM / LMS)
                 Menu: Beranda, Materi, Quiz, Live Class, Profil
                 =============================================================== -->
            <aside style="width: 260px; flex: 0 0 260px; background: #FFFFFF; border-right: 1.5px solid var(--border-light); padding: 24px 18px; display:flex; flex-direction:column; justify-content:space-between; gap: 20px; box-shadow: 4px 0 20px rgba(99,68,232,0.04);">
                <div>
                    <!-- Brand Mathverse -->
                    <div class="mv-brand" onclick="switchStudentLmsTab('beranda')" style="margin-bottom: 22px; padding-left: 6px;">
                        <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                        <span>Mathverse</span>
                    </div>

                    <!-- Kartu Mini Identitas Siswa di Sidebar -->
                    <div class="mv-card" style="padding: 14px; margin-bottom: 22px; background: linear-gradient(135deg, #F5F3FF 0%, #FFFBEB 100%); border: 1.5px solid #DDD6FE; border-radius: 16px;">
                        <div style="display:flex; align-items:center; gap: 10px; margin-bottom: 10px;">
                            <div onclick="switchView('profile')" id="student-sidebar-avatar" class="quiz-action-btn" style="width: 42px; height: 42px; border-radius: 50%; background: var(--primary); color: #FFFFFF; display:flex; align-items:center; justify-content:center; font-size: 20px; border: 2px solid #FFCE47; cursor:pointer; flex-shrink:0;">
                                🦉
                            </div>
                            <div style="min-width:0;">
                                <div id="student-sidebar-name" style="font-size: 13.5px; font-weight: 800; color: var(--text-dark); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                                    Petualang Mathverse
                                </div>
                                <div id="student-sidebar-grade" style="font-size: 11.5px; font-weight: 700; color: var(--primary);">
                                    Kelas 5 SD
                                </div>
                            </div>
                        </div>
                        <span id="student-plan-badge-tag" class="badge-pill badge-yellow" style="font-size: 10.5px; display:inline-block;">Paket: Free (Gratis)</span>
                    </div>

                    <!-- Daftar 5 Tombol Menu Sidebar Kiri -->
                    <div style="font-size: 11px; font-weight: 800; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.8px; padding: 0 10px; margin-bottom: 8px;">
                        Menu Belajar
                    </div>
                    <nav style="display:flex; flex-direction:column; gap: 8px;">
                        <button type="button" id="lms-nav-beranda" onclick="switchStudentLmsTab('beranda')" class="btn btn-primary lms-sidebar-btn" style="width:100%; justify-content:flex-start; padding: 11px 16px; font-size: 13.5px; font-weight: 800; border-radius: 14px; gap: 10px;">
                            <span>🏠</span> <span>Beranda</span>
                        </button>
                        <button type="button" id="lms-nav-materi" onclick="switchStudentLmsTab('materi')" class="btn btn-outline lms-sidebar-btn" style="width:100%; justify-content:flex-start; padding: 11px 16px; font-size: 13.5px; font-weight: 700; border-radius: 14px; gap: 10px;">
                            <span>📚</span> <span>Materi</span>
                        </button>
                        <button type="button" id="lms-nav-quiz" onclick="switchStudentLmsTab('quiz')" class="btn btn-outline lms-sidebar-btn" style="width:100%; justify-content:flex-start; padding: 11px 16px; font-size: 13.5px; font-weight: 700; border-radius: 14px; gap: 10px;">
                            <span>🎯</span> <span>Quiz</span>
                        </button>
                        <button type="button" id="lms-nav-live" onclick="switchStudentLmsTab('live')" class="btn btn-outline lms-sidebar-btn" style="width:100%; justify-content:flex-start; padding: 11px 16px; font-size: 13.5px; font-weight: 700; border-radius: 14px; gap: 10px;">
                            <span>📹</span> <span>Live Class</span>
                        </button>
                        <button type="button" id="lms-nav-profil" onclick="switchView('profile')" class="btn btn-outline lms-sidebar-btn" style="width:100%; justify-content:flex-start; padding: 11px 16px; font-size: 13.5px; font-weight: 700; border-radius: 14px; gap: 10px;">
                            <span>👤</span> <span>Profil</span>
                        </button>
                    </nav>
                </div>

                <!-- Tombol Aksi Bawah Sidebar: Upgrade Premium (Xendit) & Keluar -->
                <div style="display:flex; flex-direction:column; gap: 8px; border-top: 1px solid var(--border-light); padding-top: 16px;">
                    <button type="button" id="btn-sidebar-upgrade" onclick="handleSidebarPremiumClick()" class="btn btn-yellow lms-sidebar-btn" style="width:100%; padding: 10px 14px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">
                        ⭐ Langganan Premium
                    </button>
                    <button type="button" onclick="handleLogout()" class="btn btn-outline lms-sidebar-btn" style="width:100%; padding: 9px 14px; font-size: 12.5px; font-weight: 700; border-radius: 12px; color: #DC2626; border-color: #FECACA;">
                        Keluar Akun
                    </button>
                </div>
            </aside>

            <!-- ===============================================================
                 AREA KONTEN KANAN (DASHBOARD UTAMA SISWA)
                 =============================================================== -->
            <main style="flex: 1; min-width: 300px; padding: 26px 28px 72px; max-width: 1140px; margin: 0 auto;">

                <!-- HEADER KONTEN: "Halo, [Nama Anak]!" + STATISTIK KECIL (XP, STREAK/API, KOIN) -->
                <header class="mv-card" style="padding: 20px 24px; margin-bottom: 24px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 16px; border: 1.5px solid #E9D5FF; background: #FFFFFF;">
                    <div>
                        <div style="display:flex; align-items:center; gap: 8px; margin-bottom: 4px; flex-wrap:wrap;">
                            <span class="badge-pill badge-purple-soft" style="font-size: 11px; font-weight: 800;" id="dunia-sub-world">Dunia 2 · Zona Petualang</span>
                            <span class="badge-pill" style="background:#EEF2FF; border:1px solid #C7D2FE; color:#3730A3; font-weight:800; font-size:11px;" id="student-header-grade">Kelas 5 SD</span>
                        </div>
                        <h1 style="font-size: 26px; font-weight: 800; color: var(--text-dark); margin: 0;">
                            Halo, <span id="student-welcome-name">Petualang</span>! 👋
                        </h1>
                        <p style="font-size: 13px; color: var(--text-muted); margin: 4px 0 0 0;">
                            Selesaikan misi harianmu dan kumpulkan XP sebanyak-banyaknya hari ini!
                        </p>
                    </div>

                    <!-- Statistik Kecil: Total XP, Streak/Api, Koin & Avatar Profil -->
                    <div style="display:flex; align-items:center; gap: 10px; flex-wrap:wrap;">
                        <div class="badge-pill" style="background:#F5F3FF; border:1.5px solid #DDD6FE; color:var(--primary); font-weight:800; font-size:13px; padding: 8px 14px; display:flex; align-items:center; gap:6px;" title="Total XP Pengalaman">
                            <span style="font-size:15px;">⚡</span>
                            <span id="student-header-xp">100 XP</span>
                        </div>

                        <div class="badge-pill" style="background:#FFFBEB; border:1.5px solid #FDE68A; color:#B45309; font-weight:800; font-size:13px; padding: 8px 14px; display:flex; align-items:center; gap:6px;" title="Streak Belajar Harian">
                            <span style="font-size:15px;">🔥</span>
                            <span id="student-header-streak">1</span>
                            <span style="font-size:11px; font-weight:700;">Hari</span>
                        </div>

                        <div class="badge-pill" style="background:#FEFCE8; border:1.5px solid #FEF08A; color:#A16207; font-weight:800; font-size:13px; padding: 8px 14px; display:flex; align-items:center; gap:6px;" title="Koin Hadiah Quiz">
                            <span style="font-size:15px;">🪙</span>
                            <span id="student-header-coins">50</span>
                        </div>

                        <div onclick="switchView('profile')" id="student-topbar-avatar" class="quiz-action-btn" style="width: 42px; height: 42px; border-radius: 50%; background: var(--primary); color: #FFFFFF; display:flex; align-items:center; justify-content:center; font-size: 20px; cursor:pointer; border: 2.5px solid #FFCE47; box-shadow: 0 3px 10px rgba(99,68,232,0.22);" title="Buka Profil Saya">
                            🦉
                        </div>
                    </div>
                </header>


                <!-- ===============================================================
                     TAB 1: BERANDA (HOME — KHUSUS SAMBUTAN, BANNER LANJUTKAN BELAJAR & MISI HARIAN)
                     Berbeda dari halaman Materi & Quiz!
                     =============================================================== -->
                <div id="student-lms-beranda" class="mv-animate-in">

                    <!-- BANNER UTAMA: "LANJUTKAN BELAJAR" -->
                    <div class="mv-card" style="background: linear-gradient(135deg, #6344E8 0%, #4C2FD6 100%); color: #FFFFFF; border-radius: 24px; padding: 28px; margin-bottom: 26px; box-shadow: 0 14px 32px rgba(99,68,232,0.28); border: 2px solid #8B73F8; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 22px;">
                        <div style="flex: 1; min-width: 240px;">
                            <div style="display:flex; align-items:center; gap: 8px; margin-bottom: 10px; flex-wrap:wrap;">
                                <span class="badge-pill badge-yellow" style="font-size: 11px; font-weight: 800;">🚀 Lanjutkan Belajar</span>
                                <span style="font-size: 12px; font-weight: 700; color: #FEF08A;">Progres Bab Aktif · 60%</span>
                            </div>
                            <h2 id="beranda-continue-title" style="font-size: 24px; font-weight: 800; color: #FFFFFF; margin: 0 0 8px 0; line-height: 1.25;">
                                KPK &amp; FPB — Level 1 Petualang
                            </h2>
                            <p id="beranda-continue-desc" style="font-size: 13.5px; color: #E0E7FF; margin: 0 0 16px 0; line-height: 1.5; max-width: 520px;">
                                Kamu hampir menuntaskan bab ini! Yuk lanjutkan Quiz sekarang untuk meraih <strong>+50 XP</strong> dan membuka hadiah koin baru.
                            </p>

                            <!-- Progress Bar Lanjutkan Belajar -->
                            <div style="width: 100%; max-width: 420px; height: 10px; background: rgba(255,255,255,0.22); border-radius: 999px; overflow: hidden; margin-bottom: 20px;">
                                <div id="beranda-continue-bar" style="width: 60%; height: 100%; background: #FFCE47; border-radius: 999px; transition: width 0.4s ease;"></div>
                            </div>

                            <div style="display:flex; gap: 10px; flex-wrap:wrap;">
                                <button type="button" id="beranda-continue-quiz-btn" onclick="startActiveChapterQuiz()" class="btn btn-yellow quiz-action-btn" style="padding: 12px 24px; font-size: 14px; font-weight: 800; border-radius: 14px; box-shadow: 0 6px 18px rgba(255,206,71,0.35);">
                                    Mulai Quiz Sekarang 🚀
                                </button>
                                <button type="button" onclick="openCurrentUnitGuide()" class="btn btn-outline quiz-action-btn" style="padding: 12px 20px; font-size: 13.5px; font-weight: 700; border-radius: 14px; background: rgba(255,255,255,0.14); color: #FFFFFF; border-color: rgba(255,255,255,0.4);">
                                    📖 Lanjut Baca Materi
                                </button>
                            </div>
                        </div>

                        <!-- Ilustrasi Maskot Planet Mathverse -->
                        <div style="text-align:center; padding: 6px 12px;">
                            <svg width="128" height="128" viewBox="0 0 120 120" fill="none">
                                <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.14)"/>
                                <circle cx="60" cy="60" r="34" fill="#FFCE47"/>
                                <path d="M18 68C16 82 38 89 68 80C98 71 109 55 104 44" stroke="#EDE9FE" stroke-width="5" stroke-linecap="round"/>
                                <circle cx="52" cy="56" r="3" fill="#18181B"/>
                                <circle cx="68" cy="56" r="3" fill="#18181B"/>
                                <path d="M55 65C57.5 69.5 62.5 69.5 65 65" stroke="#18181B" stroke-width="2.5" stroke-linecap="round"/>
                            </svg>
                        </div>
                    </div>

                    <!-- BAGIAN MISI HARIAN (DAILY QUESTS) -->
                    <div style="margin-bottom: 26px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 14px; flex-wrap:wrap; gap: 8px;">
                            <div>
                                <h2 style="font-size: 20px; font-weight: 800; color: var(--text-dark); margin: 0 0 2px 0;">
                                    🎯 Misi Harian
                                </h2>
                                <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
                                    Selesaikan target belajar hari ini untuk mendapatkan bonus XP dan Koin!
                                </p>
                            </div>
                            <span class="badge-pill badge-yellow" style="font-size: 11.5px; font-weight: 800;">Reset setiap pukul 00:00 WIB</span>
                        </div>

                        <div style="display:flex; flex-direction:column; gap: 14px;">
                            <!-- Misi 1: Selesaikan 1 Quiz KPK & FPB -->
                            <div class="mv-card quiz-card-interactive" style="padding: 18px 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 16px; border: 1.5px solid #DDD6FE; background: #FFFFFF;">
                                <div style="display:flex; align-items:center; gap: 14px; flex: 1; min-width: 220px;">
                                    <div style="width: 48px; height: 48px; border-radius: 14px; background: #F5F3FF; border: 1.5px solid #DDD6FE; display:flex; align-items:center; justify-content:center; font-size: 24px; flex-shrink:0;">
                                        ⚡
                                    </div>
                                    <div style="flex:1;">
                                        <div style="display:flex; justify-content:space-between; align-items:center; gap: 8px; margin-bottom: 4px;">
                                            <strong id="mission-quiz-title" style="font-size: 15px; color: var(--text-dark);">Selesaikan 1 Quiz Hari Ini (5 Soal)</strong>
                                            <span id="mission-quiz-badge" class="badge-pill badge-purple-soft" style="font-size: 11px;">+50 XP</span>
                                        </div>
                                        <div style="width: 100%; height: 8px; background: #F3F4F6; border-radius: 999px; overflow: hidden;">
                                            <div id="mission-quiz-bar" style="width: 20%; height: 100%; background: var(--primary); border-radius: 999px; transition: width 0.35s ease;"></div>
                                        </div>
                                        <div id="mission-quiz-status" style="font-size: 11.5px; color: var(--text-muted); margin-top: 4px;">Target: 0 / 1 Quiz selesai hari ini</div>
                                    </div>
                                </div>
                                <button type="button" onclick="startActiveChapterQuiz()" class="btn btn-primary quiz-action-btn" style="padding: 10px 18px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">
                                    Mulai Quiz 🚀
                                </button>
                            </div>

                            <!-- Misi 2: Baca 1 Rangkuman Materi -->
                            <div class="mv-card quiz-card-interactive" style="padding: 18px 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 16px; border: 1.5px solid var(--border-light); background: #FFFFFF;">
                                <div style="display:flex; align-items:center; gap: 14px; flex: 1; min-width: 220px;">
                                    <div style="width: 48px; height: 48px; border-radius: 14px; background: #FFFBEB; border: 1.5px solid #FDE68A; display:flex; align-items:center; justify-content:center; font-size: 24px; flex-shrink:0;">
                                        📖
                                    </div>
                                    <div style="flex:1;">
                                        <div style="display:flex; justify-content:space-between; align-items:center; gap: 8px; margin-bottom: 4px;">
                                            <strong style="font-size: 15px; color: var(--text-dark);">Baca 1 Rangkuman Materi Matematika</strong>
                                            <span id="mission-read-badge" class="badge-pill badge-yellow" style="font-size: 11px;">+20 XP</span>
                                        </div>
                                        <div style="width: 100%; height: 8px; background: #F3F4F6; border-radius: 999px; overflow: hidden;">
                                            <div id="mission-read-bar" style="width: 35%; height: 100%; background: #FFCE47; border-radius: 999px; transition: width 0.35s ease;"></div>
                                        </div>
                                        <div id="mission-read-status" style="font-size: 11.5px; color: var(--text-muted); margin-top: 4px;">Buka menu Materi untuk membaca modul sesuai kelasmu</div>
                                    </div>
                                </div>
                                <button type="button" onclick="switchStudentLmsTab('materi')" class="btn btn-outline quiz-action-btn" style="padding: 10px 18px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">
                                    Buka Materi →
                                </button>
                            </div>

                            <!-- Misi 3: Jaga Streak Harian -->
                            <div class="mv-card" style="padding: 18px 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 16px; border: 1.5px solid #A7F3D0; background: #F0FDF4;">
                                <div style="display:flex; align-items:center; gap: 14px; flex: 1; min-width: 220px;">
                                    <div style="width: 48px; height: 48px; border-radius: 14px; background: #ECFDF5; border: 1.5px solid #6EE7B7; display:flex; align-items:center; justify-content:center; font-size: 24px; flex-shrink:0;">
                                        🔥
                                    </div>
                                    <div style="flex:1;">
                                        <div style="display:flex; justify-content:space-between; align-items:center; gap: 8px; margin-bottom: 4px;">
                                            <strong style="font-size: 15px; color: #065F46;">Login &amp; Pertahankan Streak Harian</strong>
                                            <span class="badge-pill badge-success" style="font-size: 11px;">✓ Tercapai</span>
                                        </div>
                                        <div style="width: 100%; height: 8px; background: #D1FAE5; border-radius: 999px; overflow: hidden;">
                                            <div style="width: 100%; height: 100%; background: #10B981; border-radius: 999px;"></div>
                                        </div>
                                        <div style="font-size: 11.5px; color: #047857; margin-top: 4px;">Keren! Kamu sudah hadir belajar hari ini.</div>
                                    </div>
                                </div>
                                <button type="button" onclick="switchStudentLmsTab('quiz')" class="btn btn-outline quiz-action-btn" style="padding: 10px 18px; font-size: 12.5px; font-weight: 800; border-radius: 12px; border-color: #6EE7B7; color: #065F46;">
                                    Lihat Semua Quiz 🎯
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- PENGINGAT SINGKAT LIVE CLASS ZOOM -->
                    <div id="student-live-alert-banner" style="background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%); color: #FFFFFF; border-radius: 20px; padding: 18px 24px; box-shadow: 0 10px 26px rgba(30,27,75,0.2); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; border-left: 6px solid #FFCE47;">
                        <div style="display:flex; align-items:center; gap: 14px;">
                            <div style="width: 46px; height: 46px; border-radius: 50%; background: #FFCE47; color: #18181B; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink:0;">
                                📹
                            </div>
                            <div>
                                <div style="display:flex; align-items:center; gap: 8px; margin-bottom: 3px; flex-wrap:wrap;">
                                    <span class="badge-pill badge-yellow" style="font-size: 10px; font-weight:800;">🔔 Live Class Zoom Minggu Ini</span>
                                    <span id="beranda-live-time" style="font-size: 11.5px; color: #FEF08A;">Sabtu · Pkl 09:00 - 10:15 WIB</span>
                                </div>
                                <h3 id="beranda-live-title" style="font-size: 15.5px; font-weight: 800; margin: 0; color: #FFFFFF;">
                                    Live Class Matematika Sesuai Kelasmu
                                </h3>
                            </div>
                        </div>

                        <button type="button" onclick="handleStudentZoomClick()" class="btn btn-yellow quiz-action-btn" style="padding: 10px 20px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                            Gabung Live Zoom ↗
                        </button>
                    </div>
                </div>


                <!-- ===============================================================
                     TAB 2: MATERI (HANYA MENAMPILKAN KURIKULUM KELAS YANG DIPILIH USER)
                     =============================================================== -->
                <div id="student-lms-materi" class="hidden" style="display:none;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap: 14px; margin-bottom: 18px;">
                        <div>
                            <h2 id="materi-grade-heading" style="font-size: 22px; font-weight: 800; color: #18181B; margin: 0 0 4px 0;">
                                📚 Materi Belajar Matematika
                            </h2>
                            <p id="materi-grade-subtitle" style="font-size: 13px; color: var(--text-muted); margin: 0;">
                                Menampilkan seluruh Bab &amp; Sub-Bab khusus untuk kelasmu.
                            </p>
                        </div>

                        <!-- Badge Kelas Terdaftar (Hanya Akses Kelas yang Dipilih saat Registrasi) -->
                        <span id="materi-locked-grade-badge" class="badge-pill badge-purple-soft" style="padding: 8px 16px; font-size: 12.5px; font-weight: 800; color: #5838CC;">
                            🧭 Khusus Kelasmu
                        </span>
                    </div>

                    <!-- Kotak Sumber Referensi Resmi Kurikulum Merdeka (Otomatis sesuai kelas siswa) -->
                    <div id="materi-official-source-box" class="mv-card" style="padding: 14px 18px; margin-bottom: 18px; border-radius: 16px; background: linear-gradient(135deg, #FAF5FF 0%, #FFFBEB 100%); border: 1.5px solid #DDD6FE; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 12px;">
                        <div style="font-size: 12.5px; color: #18181B; line-height: 1.5;">
                            <strong style="color: var(--primary);">🏛️ Sumber Resmi Kurikulum Merdeka:</strong>
                            <span id="materi-official-source-text">Buku Matematika SD/MI — Kementerian Pendidikan RI</span>
                        </div>
                        <a id="materi-official-source-link" href="https://repositori.kemendikdasmen.go.id/35851/1/Matematika-BG-KLS-IV.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="padding: 7px 14px; font-size: 11.5px; font-weight: 800; border-radius: 999px; text-decoration:none; white-space:nowrap;">
                            📄 Lihat PDF Resmi Kemendikdasmen ↗
                        </a>
                    </div>

                    <!-- Grid Bab & Sub-Bab (Khusus Kelas yang Dipilih Siswa) -->
                    <div id="materi-chapters-grid" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 18px;"></div>
                </div>


                <!-- ===============================================================
                     TAB 3: QUIZ — JALUR BULAT BERKELOK GAYA DUOLINGO (KHUSUS KELAS USER)
                     Setiap bulatan = 1 Sub-Bab berisi 5 Soal Asli!
                     =============================================================== -->
                <div id="student-lms-quiz" class="hidden" style="display:none;">

                    <!-- Header Kelas Terdaftar & Info Bulatan -->
                    <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap: 10px; margin-bottom: 14px;">
                        <div style="display:flex; align-items:center; gap: 10px; flex-wrap:wrap;">
                            <span id="quiz-locked-grade-badge" class="badge-pill badge-purple-soft" style="padding: 8px 16px; font-size: 12.5px; font-weight: 800; color: #5838CC;">
                                🎯 Jalur Quiz Kelasmu
                            </span>
                        </div>
                        <span id="duo-bab-summary-pill" class="badge-pill badge-yellow" style="font-size: 11.5px; font-weight: 800; color: #18181B;">⭐ Setiap Bulatan = 5 Soal</span>
                    </div>

                    <!-- Pill Pilihan Bab (Khusus Bab dari Kelas yang Dipilih Siswa) -->
                    <div id="duo-bab-pills" style="display:flex; gap: 8px; flex-wrap:wrap; margin-bottom: 20px;"></div>

                    <!-- Layout 2 Kolom Persis Gaya Duolingo (Kiri: Banner Unit + Jalur Bulat Berkelok, Kanan: Liga & Misi Harian) -->
                    <div style="display:flex; flex-wrap:wrap; gap: 24px; align-items:flex-start;">

                        <!-- KOLOM KIRI: BANNER UNIT UNGU + JALUR BULAT-BULAT BERKELOK -->
                        <div style="flex: 1.65 1 400px; min-width: 280px;">

                            <!-- Banner Unit Gaya Duolingo (Ungu Mathverse + Tombol Buku Panduan) -->
                            <div style="background: linear-gradient(135deg, #6344E8 0%, #5838CC 100%); color: #FFFFFF; border-radius: 20px; padding: 20px 24px; margin-bottom: 34px; box-shadow: 0 6px 0 #4326B0, 0 12px 26px rgba(99,68,232,0.25); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 14px;">
                                <div>
                                    <div id="duo-unit-sub" style="font-size: 12px; font-weight: 800; letter-spacing: 0.6px; color: #FEF08A; text-transform: uppercase; margin-bottom: 4px;">
                                        ← BAGIAN 1, UNIT 2 · 5 LEVEL (25 SOAL)
                                    </div>
                                    <h2 id="duo-unit-title" style="font-size: 21px; font-weight: 800; color: #FFFFFF; margin: 0;">
                                        KPK &amp; FPB — Petualangan Kelipatan
                                    </h2>
                                </div>

                                <button type="button" onclick="openCurrentUnitGuide()" class="btn quiz-action-btn" style="background: rgba(255,255,255,0.16); color: #FFFFFF; border: 2px solid rgba(255,255,255,0.45); border-bottom-width: 4px; padding: 10px 16px; font-size: 12.5px; font-weight: 800; border-radius: 14px; display:inline-flex; align-items:center; gap: 8px;">
                                    <span>📖</span> <span>BUKU PANDUAN</span>
                                </button>
                            </div>

                            <!-- Jalur Bulat-Bulat Berkelok (Dirender Dinamis oleh JS: 5 Bulatan Level + Peti Bonus + Maskot) -->
                            <div id="duo-path-container" style="position:relative; padding: 14px 10px 44px; min-height: 540px;"></div>
                        </div>

                        <!-- KOLOM KANAN: LIGA MATHVERSE & MISI HARIAN (GAYA DUOLINGO) -->
                        <div style="flex: 1 1 260px; min-width: 250px; display:flex; flex-direction:column; gap: 18px;">

                            <!-- Kartu Liga -->
                            <div class="mv-card" style="padding: 20px; border: 1.5px solid #E4E4E7; border-radius: 20px; background: #FFFFFF;">
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 14px;">
                                    <strong style="font-size: 15.5px; color: #18181B;">Liga Safir 🏆</strong>
                                    <button type="button" onclick="switchView('profile')" style="background:none; border:none; color: #6344E8; font-size: 12px; font-weight: 800; cursor:pointer;">LIHAT LIGA</button>
                                </div>
                                <div style="display:flex; align-items:center; gap: 14px;">
                                    <div style="width: 52px; height: 52px; border-radius: 16px; background: linear-gradient(135deg, #6344E8 0%, #9B84EE 100%); color: #FFCE47; font-size: 26px; display:flex; align-items:center; justify-content:center; flex-shrink:0; box-shadow: 0 4px 12px rgba(99,68,232,0.25);">
                                        🛡️
                                    </div>
                                    <div>
                                        <div style="font-size: 14.5px; font-weight: 800; color: #18181B; margin-bottom: 2px;">Kamu di peringkat #3</div>
                                        <div style="font-size: 12px; color: #636363; line-height: 1.4;">Selesaikan bulatan Quiz untuk naik ke peringkat #1 minggu ini!</div>
                                    </div>
                                </div>
                            </div>

                            <!-- Kartu Misi Harian (Dengan Bar Progres & Peti Harta Karun) -->
                            <div class="mv-card" style="padding: 20px; border: 1.5px solid #E4E4E7; border-radius: 20px; background: #FFFFFF;">
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px;">
                                    <strong style="font-size: 15.5px; color: #18181B;">Misi Harian</strong>
                                    <button type="button" onclick="switchStudentLmsTab('beranda')" style="background:none; border:none; color: #6344E8; font-size: 12px; font-weight: 800; cursor:pointer;">LIHAT SEMUA</button>
                                </div>

                                <div style="display:flex; flex-direction:column; gap: 16px;">
                                    <!-- Misi Quiz 1 -->
                                    <div style="display:flex; align-items:center; gap: 12px;">
                                        <div style="font-size: 26px; flex-shrink:0;">🔥</div>
                                        <div style="flex:1;">
                                            <div style="font-size: 13px; font-weight: 800; color: #18181B; margin-bottom: 6px;">Perpanjang runtunanmu</div>
                                            <div style="display:flex; align-items:center; gap: 8px;">
                                                <div style="flex:1; height: 14px; background: #F4F4F5; border-radius: 999px; overflow:hidden; position:relative;">
                                                    <div style="width: 100%; height: 100%; background: #FFCE47; border-radius: 999px;"></div>
                                                    <span style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-size: 10px; font-weight: 800; color: #18181B;">1 / 1</span>
                                                </div>
                                                <span style="font-size: 18px;">🎁</span>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Misi Quiz 2 -->
                                    <div style="display:flex; align-items:center; gap: 12px;">
                                        <div style="font-size: 26px; flex-shrink:0;">🎯</div>
                                        <div style="flex:1;">
                                            <div style="font-size: 13px; font-weight: 800; color: #18181B; margin-bottom: 6px;">Selesaikan 1 bulatan Quiz</div>
                                            <div style="display:flex; align-items:center; gap: 8px;">
                                                <div style="flex:1; height: 14px; background: #F4F4F5; border-radius: 999px; overflow:hidden; position:relative;">
                                                    <div id="duo-side-mission-bar" style="width: 0%; height: 100%; background: #6344E8; border-radius: 999px; transition: width 0.35s ease;"></div>
                                                    <span id="duo-side-mission-text" style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-size: 10px; font-weight: 800; color: #52525B;">0 / 1</span>
                                                </div>
                                                <span style="font-size: 18px;">🎁</span>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Misi Quiz 3 -->
                                    <div style="display:flex; align-items:center; gap: 12px;">
                                        <div style="font-size: 26px; flex-shrink:0;">⚡</div>
                                        <div style="flex:1;">
                                            <div style="font-size: 13px; font-weight: 800; color: #18181B; margin-bottom: 6px;">Kumpulkan 50 XP dari Quiz</div>
                                            <div style="display:flex; align-items:center; gap: 8px;">
                                                <div style="flex:1; height: 14px; background: #F4F4F5; border-radius: 999px; overflow:hidden; position:relative;">
                                                    <div id="duo-side-xp-bar" style="width: 0%; height: 100%; background: #10B981; border-radius: 999px; transition: width 0.35s ease;"></div>
                                                    <span id="duo-side-xp-text" style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-size: 10px; font-weight: 800; color: #52525B;">0 / 50</span>
                                                </div>
                                                <span style="font-size: 18px;">🎁</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>


                <!-- ===============================================================
                     TAB 4: LIVE CLASS (KHUSUS JADWAL ZOOM SESUAI KELAS YANG DIPILIH USER)
                     =============================================================== -->
                <div id="student-lms-live" class="hidden" style="display:none;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap: 12px; margin-bottom: 20px;">
                        <div>
                            <h2 style="font-size: 22px; font-weight: 800; color: #18181B; margin: 0 0 4px 0;">
                                📹 Jadwal Live Class Zoom Mingguan
                            </h2>
                            <p id="live-grade-subtitle" style="font-size: 13px; color: var(--text-muted); margin: 0;">
                                Jadwal bimbingan tatap muka Zoom khusus untuk kelasmu.
                            </p>
                        </div>
                        <span id="live-locked-grade-badge" class="badge-pill badge-purple-soft" style="padding: 8px 16px; font-size: 12.5px; font-weight: 800; color: #5838CC;">
                            📹 Khusus Kelasmu
                        </span>
                    </div>

                    <!-- Daftar Jadwal Live Class (Dirender Dinamis Khusus Kelas Siswa) -->
                    <div id="student-live-class-list" style="display:flex; flex-direction:column; gap: 16px;"></div>
                </div>

            </main>
        </div>
    </section>


    <!-- =========================================================================
         VIEW 3B: ALUR 2 — QUIZ INTERAKTIF GAYA DUOLINGO (FULLSCREEN MODE GAME)
         Sidebar & Dashboard disembunyikan total (.hidden) dengan animasi Fade-In & Slide-Up!
         ========================================================================= -->
    <section id="view-quiz-game" class="hidden" style="display:none; min-height: 100vh; background: linear-gradient(155deg, #6344E8 0%, #4C2FD6 58%, #FFCE47 195%); padding: 24px 16px 64px; color: #FFFFFF;">
        <div id="dq-wrapper" style="max-width: 720px; margin: 0 auto;">

            <!-- TOP BAR QUIZ: Tombol "X" Keluar + Progress Bar (Soal X dari 5) + XP Sesi -->
            <div style="display:flex; align-items:center; gap: 14px; margin-bottom: 28px;">
                <button type="button" onclick="exitDuolingoQuiz()" aria-label="Keluar dari Quiz" title="Keluar ke Dashboard" class="quiz-action-btn" style="width: 44px; height: 44px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.45); background: rgba(255,255,255,0.16); color: #FFFFFF; font-size: 20px; font-weight: 800; cursor: pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                    ✕
                </button>

                <div style="flex:1;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px; font-size: 12.5px; font-weight: 800;">
                        <span id="dq-topic-label" style="color: #FEF08A;">Quiz KPK &amp; FPB</span>
                        <span id="dq-progress-text" style="color: #FFFFFF;">Soal 1 dari 5</span>
                    </div>
                    <div style="width: 100%; height: 14px; background: rgba(255,255,255,0.22); border-radius: 999px; overflow: hidden; border: 1px solid rgba(255,255,255,0.25);">
                        <div id="dq-progress-fill" style="width: 20%; height: 100%; background: linear-gradient(90deg, #FFCE47 0%, #FFE58F 100%); border-radius: 999px; transition: width 0.35s ease;"></div>
                    </div>
                </div>

                <div class="badge-pill" style="background: #FFCE47; color: #18181B; font-weight: 800; font-size: 13px; padding: 8px 14px; flex-shrink:0; box-shadow: 0 4px 12px rgba(0,0,0,0.18);">
                    ⚡ <span id="dq-session-xp">+0 XP</span>
                </div>
            </div>


            <!-- ===============================================================
                 STAGE 1: LAYAR PERTANYAAN QUIZ (GAYA DUOLINGO)
                 =============================================================== -->
            <div id="dq-question-stage">
                <div style="text-align:center; margin-bottom: 24px;">
                    <div style="width: 124px; height: 124px; border-radius: 50%; background: #FFCE47; color: #18181B; margin: 0 auto 12px; display:flex; flex-direction:column; align-items:center; justify-content:center; border: 5px solid #FFFFFF; box-shadow: 0 10px 0 #D9A404, 0 18px 36px rgba(0,0,0,0.28);">
                        <div style="font-size: 38px; line-height: 1;">⭐</div>
                        <div id="dq-level-badge" style="font-size: 16px; font-weight: 800; margin-top: 4px; color: #1E1B4B;">Level 1</div>
                    </div>
                    <div id="dq-xp-popup" style="min-height: 30px; font-size: 20px; font-weight: 800; color: #FFCE47; text-shadow: 0 2px 8px rgba(0,0,0,0.28);"></div>
                </div>

                <div id="dq-question-card" class="mv-card" style="padding: 30px 26px; border-radius: 26px; background: #FFFFFF; color: #18181B; box-shadow: 0 20px 50px rgba(24,24,27,0.26); border: 2px solid #EDE9FE;">
                    <div style="text-align:center; margin-bottom: 22px;">
                        <span id="dq-q-chip" class="badge-pill badge-purple-soft" style="font-size: 11.5px; margin-bottom: 10px; display:inline-block; color: #5838CC;">
                            Pertanyaan 1 dari 5
                        </span>
                        <h2 id="dq-question-text" style="font-size: 24px; font-weight: 800; color: #18181B; line-height: 1.35; margin: 0;">
                            Berapakah KPK dari 4 dan 6?
                        </h2>
                    </div>

                    <div id="dq-options-container" style="display:flex; flex-direction:column; gap: 14px; margin-bottom: 20px; color: #18181B;"></div>

                    <div id="dq-feedback-box" class="hidden" style="display:none; padding: 14px 18px; border-radius: 16px; font-size: 14px; font-weight: 800; margin-bottom: 18px; text-align:center;"></div>

                    <button type="button" id="dq-next-btn" onclick="nextDuolingoQuestion()" class="btn btn-primary quiz-action-btn hidden" style="display:none; width: 100%; padding: 15px; font-size: 15.5px; font-weight: 800; border-radius: 16px; box-shadow: 0 6px 18px rgba(99,68,232,0.35);">
                        Lanjut ➔
                    </button>
                </div>
            </div>


            <!-- ===============================================================
                 STAGE 2: LAYAR "KUIS SELESAI!" (SETELAH 5 SOAL SELESAI)
                 =============================================================== -->
            <div id="dq-finish-stage" class="hidden" style="display:none;">
                <div class="mv-card" style="padding: 40px 28px; border-radius: 28px; text-align:center; background: #FFFFFF; color: #18181B; box-shadow: 0 24px 56px rgba(24,24,27,0.3);">
                    <div style="width: 110px; height: 110px; border-radius: 50%; background: #FFFBEB; border: 4px solid #FFCE47; font-size: 56px; display:flex; align-items:center; justify-content:center; margin: 0 auto 18px; box-shadow: 0 10px 26px rgba(255,206,71,0.35);">
                        🏆
                    </div>

                    <span id="dq-finish-badge" class="badge-pill badge-yellow" style="font-size: 12px; font-weight: 800; margin-bottom: 10px; display:inline-block; color: #18181B;">
                        🎉 Level 1 Selesai!
                    </span>
                    <h1 style="font-size: 32px; font-weight: 800; color: #18181B; margin: 0 0 8px 0;">
                        Kuis Selesai!
                    </h1>
                    <p id="dq-finish-subtitle" style="font-size: 14px; color: #636363; margin: 0 0 26px 0;">
                        Keren sekali! Semua 5 soal berhasil kamu selesaikan.
                    </p>

                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 14px; margin-bottom: 28px;">
                        <div class="mv-card" style="padding: 18px 14px; background: #F5F3FF; border: 1.5px solid #DDD6FE;">
                            <div style="font-size: 12px; font-weight: 700; color: #636363; margin-bottom: 4px;">Total Skor</div>
                            <div id="dq-final-score" style="font-size: 28px; font-weight: 800; color: #6344E8;">100</div>
                            <div id="dq-final-correct" style="font-size: 12px; font-weight: 700; color: #4C1D95;">5 dari 5 Benar</div>
                        </div>

                        <div class="mv-card" style="padding: 18px 14px; background: #ECFDF5; border: 1.5px solid #A7F3D0;">
                            <div style="font-size: 12px; font-weight: 700; color: #636363; margin-bottom: 4px;">XP Didapat</div>
                            <div id="dq-final-xp" style="font-size: 28px; font-weight: 800; color: #059669;">+50 XP</div>
                            <div style="font-size: 12px; font-weight: 700; color: #065F46;">Tersimpan ke Profil</div>
                        </div>

                        <div class="mv-card" style="padding: 18px 14px; background: #FFFBEB; border: 1.5px solid #FDE68A;">
                            <div style="font-size: 12px; font-weight: 700; color: #636363; margin-bottom: 4px;">Bonus Koin</div>
                            <div id="dq-final-coins" style="font-size: 28px; font-weight: 800; color: #B45309;">+20 🪙</div>
                            <div style="font-size: 12px; font-weight: 700; color: #92400E;">Hadiah Penyelesaian</div>
                        </div>
                    </div>

                    <div style="display:flex; gap: 12px; flex-wrap:wrap;">
                        <button type="button" onclick="replayCurrentDuolingoQuiz()" class="btn btn-outline quiz-action-btn" style="flex:1; min-width: 160px; padding: 14px; font-size: 14px; font-weight: 800; border-radius: 14px; color: #18181B; border: 2px solid #E4E4E7;">
                            🔄 Main Lagi
                        </button>
                        <button type="button" onclick="finishDuolingoQuizToDashboard()" class="btn btn-primary quiz-action-btn" style="flex:2; min-width: 200px; padding: 14px; font-size: 15px; font-weight: 800; border-radius: 14px; box-shadow: 0 8px 20px rgba(99,68,232,0.35);">
                            Kembali ke Jalur Quiz 🎯
                        </button>
                    </div>
                </div>
            </div>

        </div>
    </section>



    <!-- =========================================================================
         VIEW 4: PROFIL SISWA (PERSIS GAYA SCREENSHOT DUOLINGO)
         ========================================================================= -->
    <section id="view-profile" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <!-- Topbar Profil -->
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('student')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                </div>
                <div style="display:flex; align-items:center; gap: 10px;">
                    <button type="button" onclick="switchView('student')" class="btn btn-outline" style="padding: 7px 16px; font-size: 12.5px; font-weight: 700;">
                        ← Kembali Belajar
                    </button>
                    <button type="button" onclick="handleLogout()" class="btn btn-outline" style="padding: 7px 16px; font-size: 12.5px; font-weight: 700; color: #DC2626; border-color: #FECACA;">
                        Keluar
                    </button>
                </div>
            </div>
        </header>

        <main class="container" style="padding: 36px 16px 80px; max-width: 760px;">

            <!-- Header Profil: Avatar Besar, Nama & Bergabung Sejak -->
            <div class="mv-card" style="padding: 32px 28px; text-align: center; margin-bottom: 24px;">
                <div style="position: relative; display: inline-block; margin-bottom: 14px;">
                    <div id="profile-avatar-display" style="width: 104px; height: 104px; border-radius: 50%; background: var(--primary); color: #FFFFFF; font-size: 52px; display: flex; align-items: center; justify-content: center; margin: 0 auto; border: 4px solid #FFCE47; box-shadow: 0 8px 24px rgba(112,79,230,0.25);">
                        🦉
                    </div>
                    <button type="button" onclick="openCostumeModal()" style="position: absolute; bottom: 0; right: 0; background: #FFCE47; border: 2px solid #FFFFFF; border-radius: 50%; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 16px; box-shadow: 0 2px 6px rgba(0,0,0,0.2);" title="Ganti Kostum / Avatar">
                        🎨
                    </button>
                </div>

                <h1 style="font-size: 24px; font-weight: 800; color: var(--text-dark); margin-bottom: 4px;" id="profile-display-name">
                    Petualang Mathverse
                </h1>
                <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px;">
                    <span id="profile-display-username">@petualang</span> · <span id="profile-display-grade">Kelas 5 SD</span>
                </div>

                <div style="display:flex; justify-content:center; align-items:center; gap: 8px; font-size: 12px; color: var(--text-muted); margin-bottom: 20px; flex-wrap:wrap;">
                    <span>✉️</span>
                    <span id="profile-display-email">-</span>
                    <span>·</span>
                    <span id="profile-display-plan" class="badge-pill badge-yellow" style="font-size: 11px;">Paket Free</span>
                </div>

                <div style="display:flex; justify-content:center; gap: 12px; flex-wrap:wrap;">
                    <button type="button" onclick="openCostumeModal()" class="btn btn-yellow" style="padding: 10px 22px; font-size: 13px; font-weight: 800; border-radius: 12px;">
                        🎨 Ganti Kostum / Avatar (<span id="profile-btn-coins">50</span> Koin)
                    </button>
                    <button type="button" onclick="openUpgradeModal()" class="btn btn-primary" style="padding: 10px 22px; font-size: 13px; font-weight: 800; border-radius: 12px;">
                        ⭐ Tingkatkan ke Premium
                    </button>
                </div>
            </div>

            <!-- Bagian Statistik (Screenshot Duolingo: 4 Mini Cards dalam Grid-2) -->
            <div style="margin-bottom: 24px;">
                <h2 style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin-bottom: 12px;">
                    Statistik Belajar 📊
                </h2>

                <div class="grid-2" style="gap: 14px;">
                    <!-- Stat 1: Streak -->
                    <div class="stat-mini-card" style="padding: 16px 20px; border-radius: 18px;">
                        <div class="stat-icon-circle" style="background: #FFFBEB; font-size: 26px; border: 2px solid #FDE68A;">
                            🔥
                        </div>
                        <div>
                            <div style="font-size: 20px; font-weight: 800; color: #B45309;" id="profile-stat-streak">5 Hari</div>
                            <span style="font-size: 12px; color: var(--text-muted);">Streak Disiplin Harian</span>
                        </div>
                    </div>

                    <!-- Stat 2: Total XP -->
                    <div class="stat-mini-card" style="padding: 16px 20px; border-radius: 18px;">
                        <div class="stat-icon-circle" style="background: #F5F3FF; font-size: 26px; border: 2px solid #DDD6FE;">
                            ⚡
                        </div>
                        <div>
                            <div style="font-size: 20px; font-weight: 800; color: var(--primary);" id="profile-stat-xp">1500 XP</div>
                            <span style="font-size: 12px; color: var(--text-muted);">Total Poin Pengalaman</span>
                        </div>
                    </div>

                    <!-- Stat 3: Koin -->
                    <div class="stat-mini-card" style="padding: 16px 20px; border-radius: 18px;">
                        <div class="stat-icon-circle" style="background: #FEFCE8; font-size: 26px; border: 2px solid #FEF08A;">
                            🪙
                        </div>
                        <div>
                            <div style="font-size: 20px; font-weight: 800; color: #A16207;" id="profile-stat-coins">140 Koin</div>
                            <span style="font-size: 12px; color: var(--text-muted);">Koin Emas Hadiah Kuis</span>
                        </div>
                    </div>

                    <!-- Stat 4: Posisi Liga -->
                    <div class="stat-mini-card" style="padding: 16px 20px; border-radius: 18px;">
                        <div class="stat-icon-circle" style="background: #EFF6FF; font-size: 26px; border: 2px solid #BFDBFE;">
                            🏆
                        </div>
                        <div>
                            <div style="font-size: 20px; font-weight: 800; color: #1D4ED8;">Top 3</div>
                            <span style="font-size: 12px; color: var(--text-muted);">Liga Safir Mingguan</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Bagian Lencana Koleksi Duolingo Style -->
            <div class="mv-card" style="padding: 24px; margin-bottom: 24px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px;">
                    <div>
                        <h2 style="font-size: 18px; font-weight: 800; margin-bottom: 2px;">Lencana &amp; Prestasi 🏅</h2>
                        <span style="font-size: 12px; color: var(--text-muted);">Penghargaan atas pencapaian petualangan matematikamu.</span>
                    </div>
                    <span class="badge-pill badge-yellow">3 Diraih</span>
                </div>

                <div style="display:flex; flex-direction:column; gap: 12px;">
                    <!-- Lencana 1 -->
                    <div style="display:flex; align-items:center; gap: 14px; padding: 12px 16px; background: #F8FAFC; border-radius: 14px; border: 1px solid var(--border-light);">
                        <div style="width: 48px; height: 48px; border-radius: 50%; background: #FEF3C7; display:flex; align-items:center; justify-content:center; font-size: 24px;">
                            🥇
                        </div>
                        <div style="flex:1;">
                            <strong style="font-size: 13.5px; display:block; color:var(--text-dark);">Master Pecahan Senilai</strong>
                            <span style="font-size: 11.5px; color:var(--text-muted);">Menyelesaikan seluruh kuis dan latihan pecahan tanpa salah.</span>
                        </div>
                        <span class="badge-pill badge-purple-soft" style="font-size: 11px;">Level 1 Max</span>
                    </div>

                    <!-- Lencana 2 -->
                    <div style="display:flex; align-items:center; gap: 14px; padding: 12px 16px; background: #F8FAFC; border-radius: 14px; border: 1px solid var(--border-light);">
                        <div style="width: 48px; height: 48px; border-radius: 50%; background: #FEE2E2; display:flex; align-items:center; justify-content:center; font-size: 24px;">
                            🔥
                        </div>
                        <div style="flex:1;">
                            <strong style="font-size: 13.5px; display:block; color:var(--text-dark);">Streak Api 7 Hari</strong>
                            <span style="font-size: 11.5px; color:var(--text-muted);">Belajar berturut-turut selama 7 hari tanpa terputus.</span>
                        </div>
                        <span class="badge-pill badge-yellow" style="font-size: 11px;">Aktif 5/7 Hari</span>
                    </div>

                    <!-- Lencana 3 -->
                    <div style="display:flex; align-items:center; gap: 14px; padding: 12px 16px; background: #F8FAFC; border-radius: 14px; border: 1px solid var(--border-light);">
                        <div style="width: 48px; height: 48px; border-radius: 50%; background: #EDE9FE; display:flex; align-items:center; justify-content:center; font-size: 24px;">
                            🚀
                        </div>
                        <div style="flex:1;">
                            <strong style="font-size: 13.5px; display:block; color:var(--text-dark);">Penjelajah Bintang Mathverse</strong>
                            <span style="font-size: 11.5px; color:var(--text-muted);">Menjelajahi semua zona planet belajar kelas 5 SD.</span>
                        </div>
                        <span class="badge-pill badge-purple-soft" style="font-size: 11px;">Terbuka</span>
                    </div>
                </div>
            </div>

            <!-- Riwayat Transaksi Pembayaran Xendit (Status Real-Time PENDING -> PAID) -->
            <div class="mv-card" style="padding: 24px; margin-bottom: 24px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 14px; flex-wrap:wrap; gap:10px;">
                    <div>
                        <span class="badge-pill badge-purple-soft" style="margin-bottom:4px;">Xendit Payment Gateway</span>
                        <h2 style="font-size: 18px; font-weight: 800; margin: 0;">💳 Riwayat &amp; Status Transaksi Saya</h2>
                        <span style="font-size: 12px; color: var(--text-muted);">Status otomatis berubah menjadi <strong>PAID</strong> setelah pembayaran Xendit terverifikasi Webhook.</span>
                    </div>
                    <button type="button" onclick="fetchMyTransactions(true)" class="btn btn-outline" style="padding: 7px 14px; font-size: 12px; font-weight: 700;">
                        🔄 Cek Status Terbaru
                    </button>
                </div>

                <div style="overflow-x:auto;">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>No. Invoice</th>
                                <th>Nominal</th>
                                <th>Metode</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="profile-transactions-tbody">
                            <tr>
                                <td colspan="5" style="text-align:center; color:var(--text-muted); padding:16px;">Belum ada riwayat transaksi.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Tombol Keluar & Aksi Bawah -->
            <div style="text-align: center;">
                <button type="button" onclick="handleLogout()" class="btn btn-outline" style="padding: 12px 32px; font-weight: 800; border-radius: 12px; color: #DC2626; border-color: #FECACA;">
                    Keluar dari Akun (Logout)
                </button>
            </div>

        </main>
    </section>



    <!-- =========================================================================
         VIEW 6A: LOGIN FASILITATOR
         ========================================================================= -->
    <section id="view-guru-login" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('landing')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                    <span class="badge-pill badge-purple-soft" style="font-size: 11px;">Portal Fasilitator</span>
                </div>
                <div>
                    <button type="button" onclick="switchView('landing')" class="btn btn-outline" style="padding: 7px 16px; font-size: 12px;">
                        ← Kembali ke Web Publik
                    </button>
                </div>
            </div>
        </header>

        <main class="container" style="padding: 40px 16px 80px; max-width: 540px;">
            <div class="mv-card" style="padding: 32px 36px;">
                <div style="text-align: center; margin-bottom: 24px;">
                    <div style="font-size: 44px; margin-bottom: 8px;">👩‍🏫</div>
                    <h1 style="font-size: 24px; font-weight: 800; color: var(--text-dark); margin-bottom: 4px;">
                        Login Fasilitator
                    </h1>
                    <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
                        Portal khusus 3 Fasilitator Pengajar Live Class Mathverse.
                    </p>
                </div>

                <form id="form-guru-login" onsubmit="handleGuruLoginSubmit(event)">
                    <div class="form-group">
                        <label class="form-label">Pilih Akun Fasilitator</label>
                        <select id="guru-login-select" class="form-input pill-input" required onchange="handleGuruSelectChange()">
                            <option value="mourin" selected>Kak Mourin Aulia Renata (Fasilitator Kelas 4 SD)</option>
                            <option value="farhana">Kak Farhana Wahidiyah (Fasilitator Kelas 5 SD)</option>
                            <option value="rifalsya">Kak Rifalsya Dwi Putra S (Fasilitator Kelas 6 SD)</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Email Kedinasan</label>
                        <input type="email" id="guru-login-email" class="form-input pill-input" value="mourin@mathverse.id" readonly style="background:#F8FAFC;">
                    </div>

                    <div class="form-group">
                        <label class="form-label">Kata Sandi</label>
                        <div class="pass-wrap">
                            <input type="password" id="guru-login-pass" class="form-input pill-input" value="fasilitator123" placeholder="Masukkan kata sandi" style="padding-right: 84px;" required>
                            <button type="button" id="btn-toggle-guru-pass" onclick="togglePassVisibility('guru-login-pass', 'btn-toggle-guru-pass')" class="pass-toggle-btn">Tampilkan</button>
                        </div>
                    </div>

                    <button type="submit" class="btn btn-primary" style="width: 100%; padding: 13px; font-size: 14px; font-weight: 800; margin-top: 8px;">
                        Masuk ke Dashboard Fasilitator 🚀
                    </button>
                </form>

                <div style="margin-top: 24px; text-align: center; border-top: 1px solid var(--border-light); padding-top: 14px; font-size: 12px;">
                    <a href="javascript:void(0)" onclick="switchView('landing')" style="color: var(--primary); font-weight: 700; text-decoration: none;">
                        ← Kembali ke Beranda Mathverse
                    </a>
                </div>
            </div>
        </main>
    </section>


    <!-- =========================================================================
         VIEW 6B: DASHBOARD FASILITATOR (2 MENU: JADWAL LIVE & PROGRESS SISWA)
         ========================================================================= -->
    <section id="view-guru" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <!-- Topbar Fasilitator -->
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('guru')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                    <span class="badge-pill badge-purple-soft" style="font-size: 11px;">Portal Fasilitator</span>
                </div>

                <div style="display:flex; align-items:center; gap: 14px;">
                    <div style="text-align:right; line-height:1.2;">
                        <div style="font-size:13.5px; font-weight:800; color:var(--text-dark);" id="guru-name-display">Kak Mourin Aulia Renata</div>
                        <div style="font-size:11px; color:var(--primary); font-weight:700;" id="guru-grade-display">Pengajar Kelas 4 SD</div>
                    </div>
                    <button type="button" onclick="switchView('guru-login')" class="btn btn-outline" style="padding: 6px 14px; font-size: 12px; font-weight:700;">
                        Keluar
                    </button>
                </div>
            </div>
        </header>

        <!-- Sub-Navigation Fasilitator (2 Menu Utama) -->
        <div style="background:#FFFFFF; border-bottom: 1px solid var(--border-light); position: sticky; top: 0; z-index: 50;">
            <div class="container" style="display:flex; justify-content:space-between; align-items:center; padding: 10px 16px;">
                <div class="nav-pills" style="margin: 0; gap: 8px;">
                    <button id="guru-tab-btn-jadwal" type="button" onclick="switchGuruSubTab('jadwal')" class="nav-pill active">
                        ▶️ 1. Jadwal &amp; Link YouTube
                    </button>
                    <button id="guru-tab-btn-progress" type="button" onclick="switchGuruSubTab('progress')" class="nav-pill">
                        📊 2. Progress Siswa
                    </button>
                </div>

                <div>
                    <span class="badge-pill badge-yellow" id="guru-status-pill">Sesi Aktif: 2x Seminggu</span>
                </div>
            </div>
        </div>

        <main class="container" style="padding: 28px 16px 80px; max-width: 960px;">

            <!-- Sapaan Personal Fasilitator Sesuai Prompt: 'Halo, Kak Mourin! Anda mengampu Kelas 4' -->
            <div style="background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%); color:#FFFFFF; border-radius: 20px; padding: 22px 28px; margin-bottom: 24px; box-shadow: 0 8px 24px rgba(30,27,75,0.25); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
                <div>
                    <span class="badge-pill badge-yellow" style="margin-bottom:8px;">Ruang Kerja Fasilitator</span>
                    <h1 style="font-size: 22px; font-weight: 800; margin-bottom: 4px;" id="guru-banner-greeting">
                        Halo, Kak Mourin! Anda mengampu Kelas 4 SD
                    </h1>
                    <p style="font-size: 13px; color: #C7D2FE; margin: 0; max-width: 640px;">
                        Fokus mengelola <strong>Link Video YouTube</strong> pembahasan materi untuk siswa Anda. Link Zoom Live Class diatur oleh Admin (Read-Only), dan pantau progress nilai kuis serta kehadiran siswa di tab Progress Siswa.
                    </p>
                </div>
                <div>
                    <div style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 14px; padding: 10px 18px; text-align:center;">
                        <span style="font-size: 11px; color: #C7D2FE; display:block;">STATUS VERIFIKASI</span>
                        <strong style="color: #34D399; font-size: 13px;">✓ Terverifikasi Admin</strong>
                    </div>
                </div>
            </div>


            <!-- ==================== MENU 1: JADWAL LIVE (ZOOM READ-ONLY) & LINK YOUTUBE MATERI ==================== -->
            <div id="guru-subpage-jadwal">
                <!-- BAGIAN A: KELOLA LINK VIDEO YOUTUBE PER BAB MATERI (TERHUBUNG KE TOMBOL VIDEO SISWA) -->
                <div class="mv-card" style="padding: 24px; margin-bottom: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom: 16px;">
                        <div>
                            <span class="badge-pill badge-yellow" style="margin-bottom:4px;">Terhubung ke Dashboard Siswa</span>
                            <h2 style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin: 0 0 4px 0;">
                                ▶️ Kelola Link Video YouTube Materi (<span id="guru-materi-class-tag">Kelas 4 SD</span>)
                            </h2>
                            <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">
                                Masukkan URL YouTube untuk setiap bab materi. Saat siswa mengklik tombol <strong>"🎬 Video"</strong> di dashboardnya, browser akan langsung membuka link YouTube yang Anda simpan di sini!
                            </p>
                        </div>
                    </div>

                    <div id="guru-materi-youtube-container" style="display:flex; flex-direction:column; gap:12px;">
                        <!-- Rendered dynamically via state.materiVideos -->
                    </div>
                </div>

                <!-- BAGIAN B: JADWAL LIVE CLASS DARI ADMIN (LINK ZOOM READ-ONLY) -->
                <div class="mv-card" style="padding: 24px; margin-bottom: 24px;">
                    <div style="margin-bottom: 16px;">
                        <span class="badge-pill badge-purple-soft" style="margin-bottom:4px;">Jadwal Mingguan (2x Seminggu) · Diatur Admin</span>
                        <h2 style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin: 0 0 4px 0;">
                            📹 Jadwal Live Class dari Admin
                        </h2>
                        <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">
                            <strong>Tautan Zoom Meeting bersifat Read-Only</strong> karena diatur langsung oleh Admin. Anda cukup menginput atau memperbarui <strong>Link Video YouTube Pembahasan</strong> untuk setiap sesi.
                        </p>
                    </div>

                    <!-- Container Kartu Jadwal Fasilitator -->
                    <div id="guru-schedules-cards-container" style="display:flex; flex-direction:column; gap:16px;">
                        <!-- Rendered dynamically via state.liveSessions -->
                    </div>
                </div>
            </div>


            <!-- ==================== MENU 2: PROGRESS SISWA (PROGRESS BAR NILAI KUIS & KEHADIRAN LIVE) ==================== -->
            <div id="guru-subpage-progress" style="display:none;">
                <div class="mv-card" style="padding: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px; flex-wrap:wrap; gap:12px;">
                        <div>
                            <span class="badge-pill badge-yellow" style="margin-bottom:4px;">Pantauan Nilai &amp; Kehadiran</span>
                            <h2 style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin: 0 0 4px 0;">
                                📊 Progress Siswa Binaan
                            </h2>
                            <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">
                                Daftar siswa sesuai kelas yang Anda ampu beserta <strong>progress bar nilai kuis</strong> dan <strong>status kehadiran Live Class (Hadir / Tidak Hadir)</strong>.
                            </p>
                        </div>
                        <div style="display:flex; gap: 8px; align-items:center;">
                            <span class="badge-pill badge-purple-soft" id="guru-progress-class-tag">Kelas 4 SD</span>
                            <button type="button" onclick="renderFacilitatorPortal(); showToast('Data progress siswa telah diperbarui!')" class="btn btn-outline" style="padding: 6px 12px; font-size: 11.5px;">
                                🔄 Refresh
                            </button>
                        </div>
                    </div>

                    <div style="overflow-x:auto;">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Nama Siswa</th>
                                    <th>Paket</th>
                                    <th style="min-width: 230px;">Progress Nilai Kuis</th>
                                    <th>Rata-rata</th>
                                    <th>Status Kehadiran Live Class</th>
                                </tr>
                            </thead>
                            <tbody id="guru-students-tbody">
                                <!-- Populated dynamically based on current facilitator class -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

        </main>
    </section>



    <!-- =========================================================================
         VIEW 5A: LOGIN ADMIN TERPISAH
         ========================================================================= -->
    <section id="view-admin-login" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('landing')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                    <span class="badge-pill badge-yellow" style="font-size: 11px;">Akses Administrator</span>
                </div>
                <div>
                    <button type="button" onclick="switchView('landing')" class="btn btn-outline" style="padding: 7px 16px; font-size: 12px; font-weight:700;">
                        ← Kembali ke Web Publik
                    </button>
                </div>
            </div>
        </header>

        <div class="auth-split-layout">
            <!-- Kolom Kiri Hero Admin -->
            <div class="auth-hero-panel" style="background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%);">
                <div>
                    <span class="badge-pill badge-yellow">Internal System Control</span>
                </div>

                <div style="text-align:center; padding: 24px 0;">
                    <div style="font-size: 72px;">🛡️</div>
                </div>

                <div>
                    <h2 style="font-size: 24px; font-weight: 800; line-height: 1.25; margin-bottom: 8px;">Portal Khusus Administrator</h2>
                    <p class="serif-accent" style="color: var(--yellow); font-size: 15px; margin-bottom: 10px;">Pengendali jadwal, persetujuan video, dan aktivasi premium.</p>
                    <p style="font-size: 12px; color: #C7D2FE;">Halaman ini terpisah dari portal publik dan hanya dapat diakses oleh administrator resmi Mathverse.</p>
                </div>
            </div>

            <!-- Kolom Kanan Form Login Admin -->
            <div class="mv-card" style="padding: 30px; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                    <div style="margin-bottom: 16px;">
                        <span class="badge-pill badge-purple-soft">Login Super Admin</span>
                    </div>

                    <h1 style="font-size: 24px; font-weight: 800; margin-bottom: 4px;">Super Administrator</h1>
                    <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 24px;">
                        Masukkan email administrator dan kata sandi untuk membuka dashboard kendali penuh.
                    </p>

                    <form id="form-admin-login-standalone" onsubmit="handleAdminLoginSubmit(event)">
                        <div class="form-group">
                            <label class="form-label">Email Administrator</label>
                            <input type="email" id="inp-admin-login-email" class="form-input pill-input" value="admin@mathverse.id" placeholder="admin@mathverse.id" required>
                            <span style="font-size: 11px; color: var(--text-muted); display: block; margin-top: 4px;">
                                Akun master: <code>admin@mathverse.id</code>
                            </span>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Kata Sandi</label>
                            <div class="pass-wrap">
                                <input type="password" id="inp-admin-login-pass" class="form-input pill-input" value="admin123" placeholder="Masukkan kata sandi" style="padding-right: 84px;" required>
                                <button type="button" id="btn-toggle-admin-pass" onclick="togglePassVisibility('inp-admin-login-pass', 'btn-toggle-admin-pass')" class="pass-toggle-btn">Tampilkan</button>
                            </div>
                        </div>

                        <button type="submit" class="btn btn-primary" style="width:100%; padding: 13px; margin-top: 8px; font-size: 13.5px; font-weight:800;">
                            Buka Dashboard Admin ↗
                        </button>
                    </form>
                </div>

                <div style="margin-top: 24px; text-align: center; border-top: 1px solid var(--border-light); padding-top: 14px;">
                    <a href="javascript:void(0)" onclick="switchView('landing')" style="font-size: 12px; color: var(--primary); text-decoration: none; font-weight: 700;">
                        ← Kembali ke Halaman Publik (Landing Page)
                    </a>
                </div>
            </div>
        </div>
    </section>


    <!-- =========================================================================
         VIEW 5B: DASHBOARD ADMIN (3 TABEL UTAMA SESUAI PROMPT)
         ========================================================================= -->
    <section id="view-admin-dashboard" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <!-- Topbar Admin -->
        <header class="topbar">
            <div class="topbar-inner">
                <div style="display:flex; align-items:center; gap: 12px;">
                    <div class="mv-brand" onclick="switchView('admin-dashboard')">
                        <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                        <span>Mathverse</span>
                    </div>
                    <span class="badge-pill badge-yellow">Super Admin</span>
                    <span style="font-size: 11.5px; color: var(--text-muted); font-weight: 700;">Pengendali Penuh Sistem</span>
                </div>

                <div style="display:flex; align-items:center; gap: 12px;">
                    <span style="font-size: 12.5px; font-weight: 800; color: var(--text-dark);">admin@mathverse.id</span>
                    <button type="button" onclick="switchView('admin-login')" class="btn btn-outline" style="padding: 6px 14px; font-size: 12px; font-weight:700;">
                        Keluar
                    </button>
                </div>
            </div>
        </header>

        <!-- Sub-Navigation Tab Admin: 3 Tab Sesuai Prompt -->
        <div style="background:#FFFFFF; border-bottom: 1px solid var(--border-light); position: sticky; top: 0; z-index: 50;">
            <div class="container" style="display:flex; justify-content:space-between; align-items:center; padding: 8px 16px; overflow-x:auto;">
                <div class="nav-pills" style="margin: 0; flex-wrap:nowrap; white-space:nowrap; gap: 8px;">
                    <button id="adm-tab-btn-jadwal" type="button" onclick="switchAdminSubTab('jadwal')" class="nav-pill active">
                        📹 1. Jadwal Live Class
                    </button>
                    <button id="adm-tab-btn-video" type="button" onclick="switchAdminSubTab('video')" class="nav-pill">
                        ▶️ 2. Verifikasi Video YouTube
                    </button>
                    <button id="adm-tab-btn-users" type="button" onclick="switchAdminSubTab('users')" class="nav-pill">
                        👥 3. Kelola User &amp; ACC Premium
                    </button>
                    <button id="adm-tab-btn-laporan" type="button" onclick="switchAdminSubTab('laporan')" class="nav-pill">
                        ✉️ 4. Laporan Bulanan Email
                    </button>
                    <button id="adm-tab-btn-banksoal" type="button" onclick="switchAdminSubTab('banksoal')" class="nav-pill">
                        📚 5. Bank Soal &amp; Sumber
                    </button>
                </div>
            </div>
        </div>

        <main class="container" style="padding-top: 24px; padding-bottom: 60px; max-width: 980px;">

            <!-- ==================== TABEL 1: JADWAL LIVE CLASS ==================== -->
            <div id="adm-subpage-jadwal" class="admin-subpage">
                <!-- Form Tambah Jadwal Baru (Mingguan, 2x Seminggu + Input Link Zoom oleh Admin) -->
                <div class="mv-card" style="padding: 22px; margin-bottom: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
                        <span class="badge-pill badge-purple-soft">Wewenang Super Admin</span>
                        <span class="badge-pill badge-yellow">📅 Jadwal Mingguan · 2x Seminggu / Kelas</span>
                    </div>
                    <h3 style="font-size: 17px; font-weight: 800; margin-bottom: 4px;">Buat Jadwal Live Class Zoom Mingguan</h3>
                    <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 16px;">
                        Admin mengatur jadwal Live Class (<strong>2x seminggu</strong> untuk setiap kelas) beserta <strong>Link Zoom Meeting</strong>. Link Zoom ini akan otomatis tampil Read-Only di Panel Fasilitator dan langsung aktif di Dashboard Siswa.
                    </p>

                    <form id="form-adm-create-sched" onsubmit="handleAdminCreateSchedule(event)">
                        <div class="grid-2">
                            <div class="form-group">
                                <label class="form-label">Tingkat Kelas</label>
                                <select id="adm-input-grade" class="form-input" required onchange="handleAdminGradeSelectChange()">
                                    <option value="Kelas 4 SD">Kelas 4 SD</option>
                                    <option value="Kelas 5 SD" selected>Kelas 5 SD</option>
                                    <option value="Kelas 6 SD">Kelas 6 SD</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Tugaskan ke Fasilitator</label>
                                <select id="adm-input-host" class="form-input" required>
                                    <option value="Kak Mourin Aulia Renata">Kak Mourin Aulia Renata (Kelas 4)</option>
                                    <option value="Kak Farhana Wahidiyah" selected>Kak Farhana Wahidiyah (Kelas 5)</option>
                                    <option value="Kak Rifalsya Dwi Putra S">Kak Rifalsya Dwi Putra S (Kelas 6)</option>
                                </select>
                            </div>
                        </div>

                        <div class="grid-2">
                            <div class="form-group">
                                <label class="form-label">Slot Pertemuan Mingguan (2x Seminggu)</label>
                                <select id="adm-input-session-slot" class="form-input" required>
                                    <option value="Sesi 1 / Minggu">Sesi 1 / Minggu (Pertemuan Pertama)</option>
                                    <option value="Sesi 2 / Minggu">Sesi 2 / Minggu (Pertemuan Kedua)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Hari / Jadwal Mingguan</label>
                                <input type="text" id="adm-input-day" class="form-input" placeholder="contoh: Setiap Rabu / Sabtu, 6 Desember 2026" value="Setiap Rabu" required>
                            </div>
                        </div>

                        <div class="grid-2">
                            <div class="form-group">
                                <label class="form-label">Waktu Pelaksanaan</label>
                                <input type="text" id="adm-input-time" class="form-input" placeholder="contoh: 16:00 - 17:15 WIB" value="16:00 - 17:15 WIB" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Link Zoom Meeting (Diisi oleh Admin)</label>
                                <input type="url" id="adm-input-zoom" class="form-input" placeholder="https://zoom.us/j/98451234567" value="https://zoom.us/j/98451234567" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Topik Pembahasan</label>
                            <input type="text" id="adm-input-topic" class="form-input" placeholder="contoh: Kupas Tuntas KPK &amp; FPB Soal Cerita" value="Kupas Tuntas KPK &amp; FPB Soal Cerita" required>
                        </div>

                        <div style="text-align: right;">
                            <button type="submit" class="btn btn-primary" style="padding: 10px 24px; font-weight: 800;">
                                + Terbitkan Jadwal Live Zoom 🚀
                            </button>
                        </div>
                    </form>
                </div>

                <!-- Tabel Jadwal Live Class -->
                <div class="mv-card" style="padding: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 14px; flex-wrap:wrap; gap:8px;">
                        <h3 style="font-size: 16px; font-weight: 800; margin: 0;">Daftar Jadwal Live Class Mingguan Aktif (2x Seminggu/Kelas)</h3>
                        <span class="badge-pill badge-yellow" id="adm-count-schedules">6 Jadwal Aktif</span>
                    </div>

                    <div style="overflow-x:auto;">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Kelas</th>
                                    <th>Sesi &amp; Hari</th>
                                    <th>Waktu</th>
                                    <th>Topik</th>
                                    <th>Fasilitator</th>
                                    <th>Link Zoom (Admin)</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <tbody id="table-admin-schedules">
                                <!-- Populated dynamically -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>


            <!-- ==================== TABEL 2: VERIFIKASI VIDEO YOUTUBE ==================== -->
            <div id="adm-subpage-video" class="admin-subpage" style="display:none;">
                <div class="mv-card" style="padding: 24px;">
                    <div style="margin-bottom: 16px;">
                        <span class="badge-pill badge-yellow" style="margin-bottom:4px;">Kontrol Kualitas Materi</span>
                        <h2 style="font-size: 18px; font-weight: 800;">2. Verifikasi Video Materi YouTube</h2>
                        <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">
                            Periksa kelayakan rekaman dan materi video yang diunggah oleh para Fasilitator sebelum diterbitkan ke siswa Premium.
                        </p>
                    </div>

                    <div style="overflow-x:auto;">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Judul Video Pembahasan</th>
                                    <th>Tingkat</th>
                                    <th>Fasilitator Pengunggah</th>
                                    <th>Tautan Video</th>
                                    <th>Status Verifikasi</th>
                                    <th>Aksi Admin</th>
                                </tr>
                            </thead>
                            <tbody id="table-admin-videos">
                                <!-- Populated dynamically -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>


            <!-- ==================== TABEL 3: KELOLA USER & ACC PREMIUM ==================== -->
            <div id="adm-subpage-users" class="admin-subpage" style="display:none;">
                <div class="mv-card" style="padding: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px; flex-wrap:wrap; gap:10px;">
                        <div>
                            <span class="badge-pill badge-purple-soft" style="margin-bottom:4px;">Manajemen Pelanggan</span>
                            <h2 style="font-size: 18px; font-weight: 800; margin: 0;">3. Kelola Pengguna &amp; ACC Status Premium</h2>
                            <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">
                                Lihat seluruh akun siswa yang terdaftar oleh orang tua, dan ubah / ACC status paket langganan ke Premium.
                            </p>
                        </div>
                        <button type="button" onclick="switchAdminSubTab('laporan')" class="btn btn-outline" style="font-size: 12px; padding: 7px 14px; font-weight:700;">
                            ✉️ Buka Menu Laporan Bulanan
                        </button>
                    </div>

                    <div style="overflow-x:auto;">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Nama Siswa</th>
                                    <th>Username</th>
                                    <th>Kelas</th>
                                    <th>Email Orang Tua</th>
                                    <th>Status Paket</th>
                                    <th>Total XP</th>
                                    <th>Tindakan / ACC</th>
                                </tr>
                            </thead>
                            <tbody id="table-admin-users">
                                <!-- Populated dynamically -->
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- TABEL RIWAYAT TRANSAKSI XENDIT (REAL-TIME WEBHOOK PENDING -> PAID) -->
                <div class="mv-card" style="padding: 24px; margin-top: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px; flex-wrap:wrap; gap:10px;">
                        <div>
                            <span class="badge-pill badge-yellow" style="margin-bottom:4px;">Real-Time Webhook Xendit</span>
                            <h2 style="font-size: 18px; font-weight: 800; margin: 0;">💳 Riwayat Transaksi Payment Gateway Xendit</h2>
                            <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">
                                Pantau status pembayaran siswa secara langsung (<strong>PENDING → PAID</strong>) setelah Xendit mengirim Webhook ke server.
                            </p>
                        </div>
                        <button type="button" onclick="fetchAdminUsersFromSupabase(); showToast('🔄 Memuat ulang status transaksi Xendit dari database...');" class="btn btn-primary" style="font-size: 12px; padding: 8px 16px; font-weight:800;">
                            🔄 Refresh Transaksi
                        </button>
                    </div>

                    <div style="overflow-x:auto;">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>No. Invoice (External ID)</th>
                                    <th>Siswa &amp; Email</th>
                                    <th>Nominal</th>
                                    <th>Metode Bayar</th>
                                    <th>Status Transaksi</th>
                                    <th>Waktu Bayar (WIB)</th>
                                </tr>
                            </thead>
                            <tbody id="table-admin-transactions">
                                <tr>
                                    <td colspan="6" style="text-align:center; color:var(--text-muted); padding:16px;">Memuat data transaksi Xendit...</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>


            <!-- ==================== TABEL 4: LAPORAN PROGRES BULANAN KE EMAIL PESERTA ==================== -->
            <div id="adm-subpage-laporan" class="admin-subpage" style="display:none;">
                <!-- Panel Pengaturan & Kirim Massal Laporan Bulanan -->
                <div class="mv-card" style="padding: 24px; margin-bottom: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
                        <div>
                            <span class="badge-pill badge-purple-soft" style="margin-bottom:4px;">Laporan Progres Bulanan</span>
                            <h2 style="font-size: 18px; font-weight: 800; margin: 0;">✉️ 4. Kirim Laporan Progres Peserta Bulanan ke Email</h2>
                            <p style="font-size: 12.5px; color: var(--text-muted); margin: 4px 0 0 0;">
                                Kirim rangkuman perkembangan belajar bulanan (XP, Streak, Paket, dan Catatan Fasilitator) langsung ke email peserta / orang tua.
                            </p>
                        </div>
                        <span id="adm-email-provider-badge" class="badge-pill badge-yellow" style="font-size:11px;">
                            ✉️ Memeriksa status email server...
                        </span>
                    </div>

                    <div class="grid-2" style="gap:14px; margin-top:16px;">
                        <div class="form-group" style="margin-bottom:0;">
                            <label class="form-label">Periode Laporan Bulanan</label>
                            <select id="adm-report-period" class="form-input" onchange="renderAdminReportsTab()">
                                <option value="Desember 2026" selected>Desember 2026</option>
                                <option value="November 2026">November 2026</option>
                                <option value="Januari 2027">Januari 2027</option>
                                <option value="Februari 2027">Februari 2027</option>
                            </select>
                        </div>
                        <div class="form-group" style="margin-bottom:0;">
                            <label class="form-label">Filter Target Peserta</label>
                            <select id="adm-report-filter" class="form-input" onchange="renderAdminReportsTab()">
                                <option value="all" selected>Semua Peserta Terdaftar</option>
                                <option value="premium">Hanya Peserta Premium ⭐</option>
                                <option value="Kelas 4 SD">Khusus Kelas 4 SD</option>
                                <option value="Kelas 5 SD">Khusus Kelas 5 SD</option>
                                <option value="Kelas 6 SD">Khusus Kelas 6 SD</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group" style="margin-top:14px;">
                        <label class="form-label">Catatan Umum Admin / Fasilitator (Opsional)</label>
                        <input type="text" id="adm-report-note" class="form-input" placeholder="Kosongkan untuk catatan otomatis sesuai progres masing-masing siswa...">
                    </div>

                    <div id="adm-report-status-banner" style="display:none; padding:12px 14px; border-radius:12px; font-size:12.5px; margin-bottom:14px; line-height:1.5;"></div>

                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                        <span id="adm-report-target-count" style="font-size:12.5px; font-weight:700; color:var(--text-muted);">
                            0 peserta siap dikirimi laporan
                        </span>
                        <div style="display:flex; gap:8px; flex-wrap:wrap;">
                            <button type="button" onclick="fetchAdminUsersFromSupabase(); showToast('🔄 Data progres peserta terbaru dimuat!');" class="btn btn-outline" style="padding: 9px 14px; font-size: 12px; font-weight: 700;">
                                🔄 Refresh Peserta
                            </button>
                            <button type="button" id="btn-adm-send-bulk" onclick="handleAdminSendBulkReports()" class="btn btn-primary" style="padding: 9px 20px; font-size: 12.5px; font-weight: 800;">
                                📨 Kirim Laporan ke Semua Target
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Tabel Peserta & Pengiriman Laporan Per Siswa -->
                <div class="mv-card" style="padding: 24px; margin-bottom: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 14px; flex-wrap:wrap; gap:8px;">
                        <h3 style="font-size: 16px; font-weight: 800; margin: 0;">Daftar Peserta &amp; Status Laporan Bulanan</h3>
                        <span class="badge-pill badge-yellow" id="adm-report-period-badge">Periode: Desember 2026</span>
                    </div>

                    <div style="overflow-x:auto;">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Nama Peserta</th>
                                    <th>Email Tujuan</th>
                                    <th>Ringkasan Progres</th>
                                    <th>Status Kirim</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <tbody id="table-admin-reports">
                                <tr>
                                    <td colspan="5" style="text-align:center; color:var(--text-muted); padding:16px;">Memuat daftar peserta...</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Log Riwayat Pengiriman Email Bulanan -->
                <div class="mv-card" style="padding: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px; flex-wrap:wrap; gap:8px;">
                        <h3 style="font-size: 15.5px; font-weight: 800; margin: 0;">📋 Riwayat Pengiriman Laporan Bulanan</h3>
                        <span style="font-size:11.5px; color:var(--text-muted);" id="adm-report-log-count">0 pengiriman tercatat</span>
                    </div>
                    <div id="admin-report-history" style="display:flex; flex-direction:column; gap:8px; font-size:12.5px; color:var(--text-muted);">
                        Belum ada laporan bulanan yang dikirim pada sesi ini.
                    </div>
                </div>
            </div>


            <!-- ==================== TABEL 5: BANK SOAL & SUMBER KURIKULUM MERDEKA ==================== -->
            <div id="adm-subpage-banksoal" class="admin-subpage" style="display:none;">
                <div class="mv-card" style="padding: 24px; margin-bottom: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
                        <div>
                            <span class="badge-pill badge-purple-soft" style="margin-bottom:4px;">🏛️ Referensi Resmi Kementerian Pendidikan · Kurikulum Merdeka</span>
                            <h2 style="font-size: 18px; font-weight: 800; margin: 0;">📚 5. Bank Soal Quiz &amp; Sumber Materi Resmi</h2>
                            <p style="font-size: 12.5px; color: var(--text-muted); margin: 4px 0 0 0;">
                                Seluruh <strong>465 Bank Soal</strong> (24 Bab · 93 Sub-Bab) disusun mengacu pada Buku Resmi Pemerintah (Kemendikdasmen &amp; SPADA Kemdiktisaintek).
                            </p>
                        </div>
                        <span class="badge-pill badge-yellow" id="adm-banksoal-total-badge">465 Soal Terverifikasi</span>
                    </div>

                    <!-- Filter Kelas & Bab -->
                    <div class="grid-2" style="gap: 14px; margin-bottom: 16px;">
                        <div class="form-group" style="margin-bottom:0;">
                            <label class="form-label">Pilih Tingkat Kelas</label>
                            <select id="adm-banksoal-grade" class="form-input" onchange="handleAdminBankSoalGradeChange()">
                                <option value="Kelas 4 SD" selected>Kelas 4 SD (8 Bab · 140 Soal)</option>
                                <option value="Kelas 5 SD">Kelas 5 SD (9 Bab · 165 Soal)</option>
                                <option value="Kelas 6 SD">Kelas 6 SD (7 Bab · 160 Soal)</option>
                            </select>
                        </div>
                        <div class="form-group" style="margin-bottom:0;">
                            <label class="form-label">Filter Bab Materi</label>
                            <select id="adm-banksoal-chapter" class="form-input" onchange="renderAdminBankSoalTab()">
                                <option value="all">Semua Bab</option>
                            </select>
                        </div>
                    </div>

                    <!-- Kartu Referensi Dokumen PDF Resmi Pemerintah untuk Kelas yang Dipilih -->
                    <div id="adm-banksoal-source-card" style="padding: 16px 18px; border-radius: 14px; background: linear-gradient(135deg, #FAF5FF 0%, #FFFBEB 100%); border: 1.5px solid #DDD6FE; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                        <div>
                            <div style="font-size: 11px; font-weight: 800; color: var(--primary); text-transform: uppercase;">Sumber Dokumen Resmi (.go.id)</div>
                            <div id="adm-banksoal-source-title" style="font-size: 14px; font-weight: 800; color: #18181B; margin-top: 2px;">Buku Panduan Guru Matematika SD/MI Kelas IV (Kurikulum Merdeka)</div>
                            <div id="adm-banksoal-source-domain" style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">Repositori Kemendikdasmen RI · repositori.kemendikdasmen.go.id</div>
                        </div>
                        <a id="adm-banksoal-source-link" href="https://repositori.kemendikdasmen.go.id/35851/1/Matematika-BG-KLS-IV.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 8px 16px; font-size: 12px; font-weight: 800; text-decoration:none; white-space:nowrap;">
                            📄 Buka PDF Resmi ↗
                        </a>
                    </div>
                </div>

                <!-- Tabel Daftar Bank Soal -->
                <div class="mv-card" style="padding: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 14px; flex-wrap:wrap; gap:8px;">
                        <h3 style="font-size: 16px; font-weight: 800; margin: 0;">Daftar Pertanyaan Bank Soal</h3>
                        <span class="badge-pill badge-purple-soft" id="adm-banksoal-showing-badge">Menampilkan 140 soal</span>
                    </div>

                    <div style="overflow-x:auto;">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th style="width: 44px;">No</th>
                                    <th style="min-width: 170px;">Bab &amp; Sub-Bab</th>
                                    <th style="min-width: 240px;">Pertanyaan &amp; Opsi</th>
                                    <th style="min-width: 130px;">Kunci Jawaban</th>
                                    <th style="min-width: 200px;">Pembahasan</th>
                                </tr>
                            </thead>
                            <tbody id="table-admin-banksoal">
                                <!-- Populated dynamically from window.MATHVERSE_CURRICULUM -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

        </main>
    </section>



    <!-- =========================================================================
         MODALS & OVERLAYS MATHVERSE
         ========================================================================= -->

    <!-- MODAL 1: BACA MATERI & CERITA KONSEP (MISI PERTAMAMU) -->
    <div id="modal-reading" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 620px; padding: 28px; position:relative;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid var(--border-light); padding-bottom: 12px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span class="badge-pill badge-yellow">Misi Cerita Konsep 📖</span>
                    <strong style="font-size: 14.5px;" id="modal-reading-tag-title">Materi 2: KPK &amp; FPB</strong>
                </div>
                <button type="button" onclick="closeModal('modal-reading')" style="background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-muted);">✕</button>
            </div>

            <!-- Konten Ilustrasi & Cerita Konsep -->
            <div id="modal-reading-body">
                <div style="background: #FAF5FF; border: 1.5px solid #E9D5FF; border-radius: 18px; padding: 22px; margin-bottom: 20px;">
                    <div style="display:flex; justify-content:center; margin-bottom:14px;" id="modal-reading-illustration">
                        <div style="font-size: 54px;">💡 🏮 ⏱️</div>
                    </div>
                    <h3 style="font-size: 18px; font-weight: 800; color: var(--primary); margin-bottom: 8px; text-align:center;" id="modal-reading-heading">
                        Petualangan Lampu Mercusuar: Konsep KPK
                    </h3>
                    <p style="font-size: 13.5px; line-height: 1.6; color: #374151; margin-bottom: 12px;" id="modal-reading-story">
                        Di sebuah pulau, Lampu Merah menyala setiap <strong>6 detik</strong> sekali. Sedangkan Lampu Biru menyala setiap <strong>8 detik</strong> sekali. Kapan kedua lampu itu menyala bersama-sama?
                    </p>
                    <div style="background: #FFFFFF; border-radius: 12px; padding: 14px; border: 1px solid #DDD6FE; font-size: 13px;">
                        <strong>🔑 Konsep Penting:</strong>
                        <ul style="margin: 6px 0 0 18px; padding: 0; line-height: 1.6;">
                            <li>Kelipatan 6: 6, 12, 18, <strong>24</strong>, 30, 36, ...</li>
                            <li>Kelipatan 8: 8, 16, <strong>24</strong>, 32, 40, ...</li>
                            <li>Kelipatan persekutuan terkecil yang sama adalah <strong>24</strong>. Maka kedua lampu menyala bersama di detik ke-24!</li>
                        </ul>
                    </div>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size: 12px; color: var(--text-muted);">Tahap 1 dari 4 Selesai</span>
                    <button type="button" onclick="closeModal('modal-reading'); startDuolingoQuiz(duolingoQuizState.activeChapterId || 'k5_b2', 0);" class="btn btn-primary quiz-action-btn" style="padding: 10px 24px; font-weight: 800; border-radius: 999px;">
                        Lanjut ke Quiz →
                    </button>
                </div>
            </div>
        </div>
    </div>


    <!-- MODAL 2: LATIHAN SOAL BERTINGKAT (LATIHAN SERU) -->
    <div id="modal-exercise" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 600px; padding: 28px; position:relative;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid var(--border-light); padding-bottom: 12px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span class="badge-pill badge-purple-soft">Tantangan Latihan 💡</span>
                    <strong style="font-size: 14.5px;">Latihan Mandiri &amp; Petunjuk</strong>
                </div>
                <button type="button" onclick="closeModal('modal-exercise')" style="background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-muted);">✕</button>
            </div>

            <div style="margin-bottom: 20px;">
                <span class="badge-pill badge-yellow" style="font-size:10px; margin-bottom:6px;">Soal Latihan 1</span>
                <h3 style="font-size: 16.5px; font-weight: 800; line-height: 1.4; color: var(--text-dark); margin-bottom: 14px;" id="exercise-question-title">
                    Bima berlatih renang tiap 4 hari, sedangkan Doni tiap 6 hari. Jika mereka berenang bersama pada hari Minggu, berapa hari lagikah mereka berenang bersama kembali?
                </h3>

                <!-- Petunjuk Interaktif -->
                <div style="background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 12px; padding: 12px 16px; margin-bottom: 16px;">
                    <strong style="font-size: 12.5px; color: #B45309;">💡 Petunjuk Penyelesaian:</strong>
                    <div style="font-size: 12px; color: #92400E; margin-top: 2px;">
                        Cari Kelipatan Persekutuan Terkecil (KPK) dari 4 dan 6.
                    </div>
                </div>

                <!-- Input Jawaban Latihan -->
                <div style="display:flex; gap: 10px; align-items:center; margin-bottom: 14px;">
                    <input type="number" id="inp-exercise-answer" class="form-input pill-input" placeholder="Ketik jawabanmu (contoh: 12)" style="max-width: 220px;">
                    <button type="button" onclick="checkExerciseAnswer()" class="btn btn-primary" style="padding: 10px 20px; font-weight:800; border-radius: 999px;">
                        Periksa Jawaban
                    </button>
                </div>

                <div id="exercise-feedback-box" style="display:none; padding:12px; border-radius:10px; font-size:12.5px; font-weight:700;"></div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-light); padding-top:14px;">
                <button type="button" onclick="closeModal('modal-exercise')" class="btn btn-outline" style="font-size:12px;">Tutup</button>
                <button type="button" onclick="closeModal('modal-exercise'); openQuizModal(state.currentMaterialId);" class="btn btn-yellow" style="font-size:12.5px; font-weight:800; padding:8px 20px; border-radius:999px;">
                    Lanjut ke Kuis Harian ⭐
                </button>
            </div>
        </div>
    </div>


    <!-- MODAL VIDEO SIMULASI TV DIHAPUS: Tombol Video siswa sekarang langsung redirect ke URL YouTube (window.open) -->


    <!-- MODAL 4: KUIS EVALUASI HARIAN (+50 XP, +20 KOIN) -->
    <div id="modal-quiz" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 580px; padding: 28px; position:relative;">
            <!-- Header Modal Kuis -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid var(--border-light); padding-bottom: 12px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span class="badge-pill badge-yellow">Kuis Evaluasi ⭐</span>
                    <strong style="font-size: 14px;" id="quiz-modal-level-title">Materi 2: KPK &amp; FPB</strong>
                </div>
                <button type="button" onclick="closeModal('modal-quiz')" style="background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-muted);">✕</button>
            </div>

            <!-- TAHAP 1: BACA RINGKASAN MATERI SEBELUM SOAL -->
            <div id="quiz-step-reading">
                <div style="padding: 18px; background: #FAF5FF; border: 1.5px solid #E9D5FF; border-radius: 14px; margin-bottom: 20px;">
                    <div style="font-size: 11.5px; font-weight: 800; color: var(--primary); text-transform: uppercase; margin-bottom: 4px;">
                        📖 Ringkasan Konsep Kuis:
                    </div>
                    <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 8px; color: var(--text-dark);" id="quiz-material-title">
                        Memahami KPK (Kelipatan Persekutuan Terkecil)
                    </h3>
                    <p style="font-size: 13px; line-height: 1.6; color: var(--text-dark); margin: 0;" id="quiz-material-desc">
                        KPK adalah bilangan kelipatan terkecil yang sama dari dua bilangan atau lebih. KPK sering digunakan dalam soal cerita seperti lampu yang menyala bersamaan atau jadwal piket berulang.
                    </p>
                </div>

                <div style="text-align: right;">
                    <button type="button" onclick="startQuizQuestions()" class="btn btn-primary" style="padding: 10px 24px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                        Paham, Mulai Jawab Soal! →
                    </button>
                </div>
            </div>

            <!-- TAHAP 2: SOAL KUIS PILIHAN GANDA -->
            <div id="quiz-step-questions" style="display:none;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                    <span style="font-size: 12px; font-weight: 700; color: var(--text-muted);">Pilih Jawaban yang Paling Tepat:</span>
                    <span class="badge-pill badge-purple-soft" style="font-size: 10.5px;">Hadiah: +50 XP &amp; +20 Koin</span>
                </div>

                <h3 style="font-size: 16px; font-weight: 800; line-height: 1.4; margin-bottom: 16px;" id="quiz-question-text">
                    Lampu merah menyala tiap 6 detik, lampu biru tiap 8 detik. Pada detik keberapakah kedua lampu akan menyala bersamaan?
                </h3>

                <div id="quiz-options-container" style="display:flex; flex-direction:column; gap:10px; margin-bottom: 20px;">
                    <!-- Rendered dynamically -->
                </div>

                <div id="quiz-feedback-box" style="display:none; padding:12px; border-radius:10px; margin-bottom:16px; font-size:12.5px; font-weight:700;"></div>
            </div>

            <!-- TAHAP 3: HASIL & DAPATKAN REWARD XP -->
            <div id="quiz-step-result" style="display:none; text-align:center; padding: 10px 0;">
                <div style="font-size: 56px; margin-bottom: 8px;">🎉⚡🪙</div>
                <h2 style="font-size: 22px; font-weight: 800; margin-bottom: 4px;">Luar Biasa, Kamu Hebat!</h2>
                <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px;">
                    Kamu telah menyelesaikan kuis evaluasi matematika dengan sempurna.
                </p>

                <div style="display:inline-flex; gap: 14px; background: #FAF5FF; padding: 12px 24px; border-radius: 999px; margin-bottom: 24px; border: 1.5px solid #E9D5FF;">
                    <span style="font-weight: 800; color: var(--primary);">+50 XP Diterima!</span>
                    <span>·</span>
                    <span style="font-weight: 800; color: #B45309;">+20 Koin Emas!</span>
                </div>

                <div>
                    <button type="button" onclick="claimQuizRewardAndClose()" class="btn btn-yellow" style="padding: 11px 28px; font-size: 13.5px; font-weight: 800; border-radius: 999px;">
                        Klaim XP &amp; Kembali ke Jalur Belajar 🚀
                    </button>
                </div>
            </div>
        </div>
    </div>


    <!-- MODAL SIMULASI ZOOM DIHAPUS: Tombol "Gabung Live Zoom" siswa sekarang langsung redirect ke Link Zoom dari Admin (window.open) -->


    <!-- MODAL 6: UPGRADE KE PAKET PREMIUM (TRIGGERED DARI TOMBOL ZOOM / VIDEO JIKA FREE) -->
    <div id="modal-upgrade" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 520px; padding: 32px; position:relative; border: 2.5px solid var(--primary); background: #FFFFFF;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px;">
                <span class="badge-pill badge-yellow">Mathverse Premium ⭐</span>
                <button type="button" onclick="closeModal('modal-upgrade')" style="background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-muted);">✕</button>
            </div>

            <div style="text-align:center; margin-bottom: 20px;">
                <div style="font-size: 48px; margin-bottom: 8px;">👑</div>
                <h2 style="font-size: 22px; font-weight: 800; color: var(--primary); margin-bottom: 4px;">
                    Tingkatkan ke Mathverse Premium
                </h2>
                <div style="font-size: 26px; font-weight: 800; color: var(--text-dark); margin-bottom: 4px;">
                    Rp 50.000 <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">/ bulan</span>
                </div>
                <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">
                    Buka seluruh fitur eksklusif bimbingan belajar matematika bersama Fasilitator resmi!
                </p>
            </div>

            <div style="background: #FAF5FF; border-radius: 16px; padding: 18px; margin-bottom: 24px; border: 1px solid #E9D5FF;">
                <div style="font-size: 12px; font-weight: 800; color: var(--primary); text-transform: uppercase; margin-bottom: 10px;">
                    Fitur Eksklusif yang Didapatkan:
                </div>
                <ul style="list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:8px; font-size:12.5px;">
                    <li style="display:flex; align-items:center; gap:8px;">
                        <span style="color:var(--primary); font-weight:800;">✓</span> <strong>Live Class Zoom Mingguan</strong> bersama Fasilitator
                    </li>
                    <li style="display:flex; align-items:center; gap:8px;">
                        <span style="color:var(--primary); font-weight:800;">✓</span> <strong>Video YouTube Pembahasan Eksklusif</strong>
                    </li>
                    <li style="display:flex; align-items:center; gap:8px;">
                        <span style="color:var(--primary); font-weight:800;">✓</span> <strong>Latihan &amp; Kuis Soal Tanpa Batas</strong>
                    </li>
                    <li style="display:flex; align-items:center; gap:8px;">
                        <span style="color:var(--primary); font-weight:800;">✓</span> Laporan Perkembangan Belajar ke Email Orang Tua
                    </li>
                </ul>
            </div>

            <div style="display:flex; gap:10px;">
                <button type="button" onclick="closeModal('modal-upgrade')" class="btn btn-outline" style="flex:1; padding: 12px; font-weight:700;">
                    Nanti Saja
                </button>
                <button type="button" onclick="closeModal('modal-upgrade'); openPaymentGatewayModal();" class="btn btn-primary" style="flex:2; padding: 12px; font-weight:800; box-shadow: 0 6px 18px rgba(112,79,230,0.35);">
                    Pilih Metode Pembayaran 💳 ↗
                </button>
            </div>
        </div>
    </div>


    <!-- MODAL 6B: PAYMENT GATEWAY RESMI (POWERED BY XENDIT — QRIS, E-WALLET, TRANSFER BANK VA) -->
    <div id="modal-payment-gateway" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 580px; padding: 0; overflow:hidden; border-radius: 24px; border: 2px solid var(--primary-border); background:#FFFFFF; box-shadow: 0 20px 50px rgba(0,0,0,0.25);">
            <!-- Gateway Header Bar -->
            <div style="background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%); color: #FFFFFF; padding: 18px 24px; display:flex; justify-content:space-between; align-items:center;">
                <div style="display:flex; align-items:center; gap: 12px;">
                    <div style="width: 38px; height: 38px; border-radius: 50%; background: #FFCE47; color: #18181B; display:flex; align-items:center; justify-content:center; font-size: 20px;">
                        💳
                    </div>
                    <div>
                        <div style="font-size: 15px; font-weight: 800;">Mathverse Checkout · Powered by Xendit</div>
                        <div style="font-size: 11.5px; color: #C7D2FE;">Pembayaran Resmi QRIS, E-Wallet &amp; Transfer Bank · SSL 256-Bit</div>
                    </div>
                </div>
                <button type="button" onclick="closeModal('modal-payment-gateway')" style="background:none; border:none; color:#FFFFFF; font-size:22px; cursor:pointer;">✕</button>
            </div>

            <!-- Body Checkout -->
            <div style="padding: 24px;" id="pg-checkout-view">
                <!-- Ringkasan Tagihan Order -->
                <div style="background: #F8FAFC; border: 1.5px solid var(--border-light); border-radius: 16px; padding: 16px 20px; margin-bottom: 18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                    <div>
                        <span class="badge-pill badge-yellow" style="font-size:10px; margin-bottom:4px;" id="pg-mode-badge">Xendit Official Checkout</span>
                        <div style="font-size: 15px; font-weight: 800; color:var(--text-dark);">Paket Langganan Mathverse Premium (30 Hari)</div>
                        <div style="font-size: 12px; color:var(--text-muted); margin-top:2px;">
                            Akun: <strong id="pg-buyer-name">-</strong> (<span id="pg-buyer-email">-</span>)
                        </div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-size: 11px; color:var(--text-muted);">Total Tagihan</div>
                        <div style="font-size: 24px; font-weight: 800; color:var(--primary);">Rp 50.000</div>
                    </div>
                </div>

                <!-- Daftar Metode Pembayaran Resmi Xendit -->
                <div style="margin-bottom: 18px;">
                    <div style="font-size: 12.5px; font-weight: 800; color: var(--text-dark); margin-bottom: 10px;">
                        Metode Pembayaran Resmi yang Tersedia di Halaman Xendit:
                    </div>
                    <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px;">
                        <div style="background:#FAF5FF; border:1.5px solid #E9D5FF; border-radius:14px; padding:12px; text-align:center;">
                            <div style="font-size: 22px; margin-bottom:4px;">📱</div>
                            <div style="font-size: 12px; font-weight: 800; color: var(--primary);">QRIS</div>
                            <div style="font-size: 10.5px; color: var(--text-muted); margin-top:2px;">Scan semua E-Wallet &amp; M-Banking</div>
                        </div>
                        <div style="background:#F0FDF4; border:1.5px solid #BBF7D0; border-radius:14px; padding:12px; text-align:center;">
                            <div style="font-size: 22px; margin-bottom:4px;">👛</div>
                            <div style="font-size: 12px; font-weight: 800; color: #15803D;">E-Wallet</div>
                            <div style="font-size: 10.5px; color: var(--text-muted); margin-top:2px;">OVO, DANA, ShopeePay, LinkAja</div>
                        </div>
                        <div style="background:#EFF6FF; border:1.5px solid #BFDBFE; border-radius:14px; padding:12px; text-align:center;">
                            <div style="font-size: 22px; margin-bottom:4px;">🏦</div>
                            <div style="font-size: 12px; font-weight: 800; color: #1D4ED8;">Transfer Bank</div>
                            <div style="font-size: 10.5px; color: var(--text-muted); margin-top:2px;">VA BCA, Mandiri, BRI, BNI, Permata</div>
                        </div>
                    </div>
                </div>

                <!-- Pesan Error / Status Konfigurasi -->
                <div id="pg-error-box" style="display:none; background:#FEF2F2; border:1px solid #FECACA; color:#991B1B; padding:12px 14px; border-radius:12px; font-size:12.5px; margin-bottom:16px; line-height:1.45;"></div>

                <!-- PEMBAYARAN RESMI XENDIT (REDIRECT KE HALAMAN CHECKOUT XENDIT) -->
                <button type="button" id="btn-pay-xendit" onclick="startXenditCheckout()" class="btn btn-primary" style="width: 100%; padding: 14px; font-size: 14.5px; font-weight: 800; border-radius: 14px; box-shadow: 0 6px 18px rgba(112,79,230,0.35);">
                    Bayar Sekarang via Xendit (Rp 50.000) 💳 ↗
                </button>

                <p style="font-size: 11.5px; color: var(--text-muted); text-align: center; margin: 12px 0 0 0; line-height: 1.5;">
                    Kamu akan diarahkan langsung ke halaman pembayaran resmi <strong>Xendit</strong> untuk memilih QRIS, E-Wallet, atau Virtual Account. Setelah pembayaran diterima (Webhook Xendit <strong>PAID</strong>), akun otomatis menjadi <strong>Premium ⭐</strong>.
                </p>
            </div>

            <!-- Tampilan Loading Verifikasi Gateway -->
            <div id="pg-loading-view" style="display:none; padding: 50px 24px; text-align:center;">
                <div style="font-size: 48px; margin-bottom: 16px;">⏳</div>
                <h3 id="pg-loading-title" style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin-bottom: 8px;">
                    Menghubungkan ke Xendit Payment Gateway...
                </h3>
                <p id="pg-loading-desc" style="font-size: 13px; color: var(--text-muted); margin: 0;">
                    Mohon tunggu sebentar, sedang memverifikasi status pembayaran &amp; mengaktifkan Premium Anda.
                </p>
            </div>

            <!-- Tampilan Berhasil / Kwitansi Lunas Lengkap -->
            <div id="pg-success-view" style="display:none; padding: 30px 26px; text-align:center;">
                <div style="width: 68px; height: 68px; border-radius: 50%; background: #ECFDF5; border: 3px solid #10B981; color: #10B981; font-size: 36px; display:flex; align-items:center; justify-content:center; margin: 0 auto 14px;">
                    ✓
                </div>

                <span id="pg-receipt-badge" class="badge-pill badge-success" style="font-size:11px; margin-bottom:8px;">Transaksi Berhasil · LUNAS</span>
                <h2 style="font-size: 22px; font-weight: 800; color: var(--text-dark); margin-bottom: 6px;">
                    Selamat! Akun Anda Kini Premium ⭐
                </h2>
                <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 18px;">
                    Pembayaran sebesar <strong>Rp 50.000</strong> telah terverifikasi. Akses <strong>Video YouTube Pembahasan</strong> &amp; <strong>Live Class Zoom</strong> otomatis terbuka!
                </p>

                <!-- Kwitansi / Bukti Pembayaran Resmi -->
                <div id="pg-receipt-card" style="background: #F8FAFC; border: 1.5px dashed #CBD5E1; border-radius: 16px; padding: 16px 20px; text-align:left; font-size:12.5px; margin-bottom: 20px; line-height: 1.7;">
                    <div style="text-align:center; padding-bottom: 8px; margin-bottom: 10px; border-bottom: 1px solid #E2E8F0; font-weight:800; color:var(--primary); font-size:12px; letter-spacing:0.6px; text-transform:uppercase;">
                        🧾 KWITANSI PEMBAYARAN RESMI MATHVERSE
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px; gap:8px;">
                        <span style="color:var(--text-muted);">No. Invoice:</span>
                        <strong id="pg-receipt-trx" style="color:#18181B;">-</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px; gap:8px;">
                        <span style="color:var(--text-muted);">Nama Siswa:</span>
                        <strong id="pg-receipt-name" style="color:#18181B;">-</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px; gap:8px;">
                        <span style="color:var(--text-muted);">Email Akun:</span>
                        <strong id="pg-receipt-email" style="color:#18181B;">-</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px; gap:8px;">
                        <span style="color:var(--text-muted);">Metode Bayar:</span>
                        <strong id="pg-receipt-method" style="color:#18181B;">QRIS</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px; gap:8px;">
                        <span style="color:var(--text-muted);">Waktu Lunas:</span>
                        <strong id="pg-receipt-date" style="color:#18181B;">-</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px; gap:8px;">
                        <span style="color:var(--text-muted);">Total Pembayaran:</span>
                        <strong style="color:var(--primary); font-size:14px;">Rp 50.000</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; gap:8px; padding-top:6px; border-top:1px dashed #E2E8F0; margin-top:4px;">
                        <span style="color:var(--text-muted);">Status Langganan:</span>
                        <span style="color:#059669; font-weight:800;">✓ PREMIUM AKTIF (30 Hari)</span>
                    </div>
                </div>

                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <button type="button" onclick="printPaymentReceipt()" class="btn btn-outline" style="flex:1; min-width:140px; padding: 12px; font-size: 13px; font-weight: 800; border-radius: 14px;">
                        🖨️ Cetak Kwitansi
                    </button>
                    <button type="button" onclick="finishPaymentAndEnjoy()" class="btn btn-primary" style="flex:2; min-width:190px; padding: 12px; font-size: 13.5px; font-weight: 800; border-radius: 14px; box-shadow: 0 6px 18px rgba(112,79,230,0.35);">
                        Buka Akses Premium Sekarang 🚀
                    </button>
                </div>
            </div>
        </div>
    </div>


    <!-- MODAL 7: TOKO KOSTUM & AVATAR (GAYA DUOLINGO - PENGGUNAAN KOIN) -->
    <div id="modal-costume" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 560px; padding: 28px; position:relative;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px; border-bottom: 1px solid var(--border-light); padding-bottom: 12px;">
                <div style="display:flex; align-items:center; gap: 8px;">
                    <span class="badge-pill badge-yellow">Toko Avatar 🎨</span>
                    <strong style="font-size: 15px;">Ganti Kostum Karakter</strong>
                </div>
                <div style="display:flex; align-items:center; gap: 12px;">
                    <div class="badge-pill" style="background:#FEFCE8; border:1px solid #FEF08A; color:#A16207; font-weight:800; font-size:12.5px;">
                        🪙 <span id="modal-costume-coins">140</span> Koin
                    </div>
                    <button type="button" onclick="closeModal('modal-costume')" style="background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-muted);">✕</button>
                </div>
            </div>

            <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 18px;">
                Pilih avatar kesukaanmu menggunakan koin yang didapatkan dari menyelesaikan latihan matematika!
            </p>

            <div id="costume-items-container" style="display:grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 20px;">
                <!-- Populated dynamically -->
            </div>

            <div style="text-align:right;">
                <button type="button" onclick="closeModal('modal-costume')" class="btn btn-primary" style="padding: 10px 24px; font-weight: 800; border-radius: 999px;">
                    Selesai &amp; Simpan
                </button>
            </div>
        </div>
    </div>


    <!-- MODAL 8: PREVIEW & KIRIM EMAIL LAPORAN BULANAN KE PESERTA / ORANG TUA -->
    <div id="modal-email-report" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 620px; padding: 0; overflow: hidden;">
            <div style="background: #18181B; color: #FFFFFF; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center; gap: 8px; font-size: 12px;">
                    <span>✉️</span> <strong>Preview Email Laporan Progres Bulanan Mathverse</strong>
                </div>
                <button type="button" onclick="closeModal('modal-email-report')" style="background: none; border: none; color: #FFFFFF; font-size: 18px; cursor: pointer;">✕</button>
            </div>

            <div style="padding: 24px; max-height: 72vh; overflow-y: auto;">
                <div style="padding-bottom: 12px; border-bottom: 1px solid var(--border-light); margin-bottom: 16px; font-size: 12px; line-height:1.6;">
                    <div><strong>Dari:</strong> Mathverse EdTech (admin@mathverse.id)</div>
                    <div><strong>Kepada:</strong> <span id="email-preview-target" style="color:var(--primary); font-weight:700;">-</span></div>
                    <div><strong>Subjek:</strong> 📊 Laporan Progres Belajar Mathverse — <span id="email-preview-subject-name">Peserta</span> (<span id="email-preview-period">Desember 2026</span>)</div>
                </div>

                <div style="font-size: 13px; line-height: 1.65; color: var(--text-dark);">
                    <p style="margin-top:0;">Yth. Orang Tua / Wali dari <strong id="email-preview-student-name">Siswa</strong>,</p>
                    <p>
                        Berikut rangkuman perkembangan belajar ananda <strong id="email-preview-student-name-2">Siswa</strong> (<strong id="email-preview-grade">Kelas 5 SD</strong> · <span id="email-preview-plan-val" class="badge-pill badge-yellow" style="font-size:10.5px;">FREE</span>) selama periode <strong id="email-preview-period-2">Desember 2026</strong> di Mathverse:
                    </p>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 16px 0;">
                        <div style="padding: 12px; background: #F5F3FF; border: 1px solid #DDD6FE; border-radius: 12px;">
                            <div style="font-size: 11px; color: #6D28D9; font-weight:700;">TOTAL XP BELAJAR</div>
                            <div style="font-size: 20px; font-weight: 800; color: var(--primary);" id="email-preview-xp-val">100 XP</div>
                        </div>
                        <div style="padding: 12px; background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 12px;">
                            <div style="font-size: 11px; color: #B45309; font-weight:700;">STREAK BELAJAR</div>
                            <div style="font-size: 20px; font-weight: 800; color: #D97706;" id="email-preview-streak-val">1 Hari 🔥</div>
                        </div>
                    </div>

                    <div style="padding: 14px; background: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 12px; margin-bottom: 16px;">
                        <div style="font-weight: 800; color: #065F46; font-size: 12px; margin-bottom: 4px;">
                            Catatan Fasilitator (<span id="email-preview-facilitator">Kak Farhana Wahidiyah</span>):
                        </div>
                        <p id="email-preview-note" style="margin: 0; font-size: 12px; color: #047857;">
                            Ananda menunjukkan perkembangan belajar yang sangat baik bulan ini.
                        </p>
                    </div>

                    <p style="font-size: 11px; color: var(--text-muted); margin: 0;">
                        Laporan bulanan resmi ini diterbitkan melalui Super Admin Mathverse sesuai email yang terdaftar.
                    </p>
                </div>
            </div>

            <div style="background: #F4F4F5; padding: 12px 20px; display: flex; justify-content: space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <a id="email-preview-gmail-btn" href="https://mail.google.com/mail/?view=cm&fs=1" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="font-size: 12px; padding: 7px 14px; text-decoration:none; font-weight:700;">
                    📧 Buka di Gmail Web ↗
                </a>
                <div style="display:flex; gap:8px;">
                    <button type="button" onclick="closeModal('modal-email-report')" class="btn btn-outline" style="font-size: 12px; padding: 7px 14px;">
                        Tutup
                    </button>
                    <button type="button" id="email-preview-send-btn" onclick="sendPreviewedMonthlyReport()" class="btn btn-primary" style="font-size: 12px; padding: 7px 16px; font-weight:800;">
                        ✉️ Kirim Email Sekarang
                    </button>
                </div>
            </div>
        </div>
    </div>


    <!-- MODAL 9: LUPA KATA SANDI -->
    <div id="modal-forgot" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 400px; padding: 26px;">
            <h3 style="font-size:18px; font-weight:800; margin-bottom:8px;">Atur Ulang Kata Sandi</h3>
            <p style="font-size:12px; color:var(--text-muted); margin-bottom:16px;">
                Masukkan email orang tua atau username anak yang terdaftar untuk menerima tautan pemulihan kata sandi.
            </p>
            <div class="form-group">
                <label class="form-label">Email atau Username</label>
                <input type="text" id="inp-forgot-ident" class="form-input pill-input" placeholder="contoh: sinta.dewi@gmail.com">
            </div>
            <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
                <button type="button" onclick="closeModal('modal-forgot')" class="btn btn-outline">Batal</button>
                <button type="button" onclick="handleForgotSubmit()" class="btn btn-primary">Kirim Tautan</button>
            </div>
        </div>
    </div>

    <!-- TOAST BANNER GLOBAL -->
    <div id="toast-banner" class="toast-banner" style="display:none;">
        <span id="toast-icon">✨</span>
        <span id="toast-message">Pesan notifikasi</span>
    </div>


<script>
window.MATHVERSE_CURRICULUM = {"Kelas 4 SD":{"grade":"Kelas 4 SD","world":"Dunia 1 · Zona Penjelajah","icon":"🧭","chapters":[{"id":"k4_b1","bab":"Bab 1","title":"Operasi Hitung Bilangan","icon":"🧮","desc":"Sifat operasi hitung, bilangan ribuan, perkalian & pembagian, hitung campuran, serta pembulatan & penaksiran.","guide":"<h4>Ringkasan Bab 1: Operasi Hitung Bilangan</h4><ul><li><strong>A. Sifat Operasi Hitung:</strong> Komutatif (a + b = b + a), Asosiatif ((a+b)+c = a+(b+c)), Distributif (a × (b+c) = a×b + a×c).</li><li><strong>B. Bilangan Ribuan:</strong> Contoh 4.528 = 4 ribuan + 5 ratusan + 2 puluhan + 8 satuan.</li><li><strong>C. Perkalian &amp; Pembagian:</strong> Perkalian adalah penjumlahan berulang; pembagian adalah kebalikan perkalian.</li><li><strong>D. Operasi Hitung Campuran:</strong> Kerjakan <em>Tanda Kurung</em> dulu, lalu <em>Kali/Bagi</em>, terakhir <em>Tambah/Kurang</em>.</li><li><strong>E. Pembulatan &amp; Penaksiran:</strong> Angka &lt; 5 dibulatkan ke bawah; angka ≥ 5 dibulatkan ke atas.</li></ul>","subChapters":[{"code":"A","title":"Mengidentifikasi Sifat Operasi Hitung","icon":"⭐","questions":[["Sifat pertukaran seperti 12 + 8 = 8 + 12 disebut sifat...",["Komutatif","Asosiatif","Distributif"],0,"Komutatif adalah sifat pertukaran pada penjumlahan dan perkalian."],["Nilai n yang tepat untuk 15 × 4 = 4 × n adalah...",["4","15","60"],1,"Berdasarkan sifat komutatif perkalian, 15 × 4 = 4 × 15."],["(5 + 7) + 3 = 5 + (7 + 3) menunjukkan sifat...",["Komutatif","Asosiatif","Distributif"],1,"Asosiatif adalah sifat pengelompokan bilangan."],["Bentuk distributif dari 6 × (10 + 2) adalah...",["(6 × 10) + (6 × 2)","(6 + 10) × (6 + 2)","6 × 10 + 2"],0,"Sifat distributif menyebarkan perkalian: (6 × 10) + (6 × 2)."],["Operasi berikut yang TIDAK berlaku sifat komutatif adalah...",["Penjumlahan","Perkalian","Pengurangan"],2,"Pada pengurangan, 8 - 3 tidak sama dengan 3 - 8."]]},{"code":"B","title":"Bilangan Ribuan","icon":"📖","questions":[["Lambang bilangan dari \"empat ribu tiga ratus lima puluh\" adalah...",["4.350","4.305","4.530"],0,"Empat ribu (4.000) + tiga ratus (300) + lima puluh (50) = 4.350."],["Angka 7 pada bilangan 7.842 menempati nilai tempat...",["Ratusan","Ribuan","Puluhan"],1,"Angka paling kiri pada bilangan 4 digit adalah nilai tempat ribuan."],["Nilai angka 6 pada bilangan 3.691 adalah...",["60","6.000","600"],2,"Angka 6 menempati ratusan, sehingga nilainya 600."],["Tanda perbandingan yang tepat untuk 5.420 ... 5.240 adalah...",[">","<","="],0,"Ratusannya 4 > 2, sehingga 5.420 lebih besar dari 5.240."],["Bentuk panjang dari 2.509 adalah...",["2.000 + 50 + 9","2.000 + 500 + 9","2.000 + 500 + 90"],1,"2.509 terdiri dari 2 ribuan, 5 ratusan, 0 puluhan, dan 9 satuan."]]},{"code":"C","title":"Perkalian dan Pembagian Bilangan","icon":"⚡","questions":[["Hasil dari 24 × 5 adalah...",["110","120","125"],1,"24 × 5 = (20 × 5) + (4 × 5) = 100 + 20 = 120."],["Hasil dari 144 ÷ 12 adalah...",["11","12","14"],1,"Karena 12 × 12 = 144, maka 144 ÷ 12 = 12."],["Sebuah kotak berisi 15 pensil. Jika ada 6 kotak, total pensilnya adalah...",["80 pensil","90 pensil","95 pensil"],1,"15 × 6 = 90 pensil."],["Ibu membagi 84 kue ke dalam 7 piring sama banyak. Isi tiap piring adalah...",["12 kue","14 kue","11 kue"],0,"84 ÷ 7 = 12 kue per piring."],["Hasil dari 35 × 10 adalah...",["305","350","3.500"],1,"Mengalikan bilangan dengan 10 cukup menambahkan satu angka 0 di belakangnya: 350."]]},{"code":"D","title":"Operasi Hitungan Campuran","icon":"🔥","questions":[["Hasil dari 10 + 5 × 4 adalah...",["60","30","25"],1,"Kerjakan perkalian dulu: 5 × 4 = 20, lalu 10 + 20 = 30."],["Hasil dari (12 + 8) × 3 adalah...",["60","36","44"],0,"Kerjakan dalam kurung dulu: 12 + 8 = 20, lalu 20 × 3 = 60."],["Hasil dari 50 - 24 ÷ 4 adalah...",["6","44","42"],1,"Kerjakan pembagian dulu: 24 ÷ 4 = 6, lalu 50 - 6 = 44."],["Hasil dari 18 ÷ 3 + 7 × 2 adalah...",["26","20","19"],1,"(18 ÷ 3) + (7 × 2) = 6 + 14 = 20."],["Hasil dari 100 - (15 × 4) adalah...",["40","60","340"],0,"15 × 4 = 60, lalu 100 - 60 = 40."]]},{"code":"E","title":"Pembulatan dan Penaksiran","icon":"🏆","questions":[["Bilangan 47 jika dibulatkan ke puluhan terdekat menjadi...",["40","50","45"],1,"Angka satuannya 7 (≥ 5), sehingga dibulatkan ke atas menjadi 50."],["Bilangan 324 jika dibulatkan ke ratusan terdekat menjadi...",["300","400","320"],0,"Angka puluhannya 2 (< 5), sehingga dibulatkan ke bawah menjadi 300."],["Taksiran terdekat dari 38 + 51 ke puluhan terdekat adalah...",["80","90","100"],1,"38 dibulatkan jadi 40 dan 51 jadi 50, maka 40 + 50 = 90."],["Bilangan 2.680 dibulatkan ke ribuan terdekat menjadi...",["2.000","3.000","2.700"],1,"Angka ratusannya 6 (≥ 5), sehingga dibulatkan ke atas menjadi 3.000."],["Taksiran hasil 19 × 11 ke puluhan terdekat adalah...",["100","200","300"],1,"19 ≈ 20 dan 11 ≈ 10, sehingga 20 × 10 = 200."]]}]},{"id":"k4_b2","bab":"Bab 2","title":"Kelipatan dan Faktor Bilangan","icon":"🔢","desc":"Kelipatan bilangan, faktor bilangan, bilangan prima, serta menentukan KPK dan FPB.","guide":"<h4>Ringkasan Bab 2: Kelipatan dan Faktor Bilangan</h4><ul><li><strong>A. Kelipatan:</strong> Hasil perkalian bilangan dengan 1, 2, 3, ... (contoh kelipatan 4: 4, 8, 12, 16).</li><li><strong>B. Faktor:</strong> Bilangan yang dapat membagi habis suatu bilangan (faktor 12: 1, 2, 3, 4, 6, 12).</li><li><strong>C. Bilangan Prima:</strong> Bilangan > 1 yang hanya punya 2 faktor, yaitu 1 dan dirinya sendiri (2, 3, 5, 7, 11, 13...).</li><li><strong>D. KPK &amp; FPB:</strong> KPK = kelipatan persekutuan terkecil; FPB = faktor persekutuan terbesar.</li></ul>","subChapters":[{"code":"A","title":"Kelipatan Bilangan","icon":"⭐","questions":[["Empat kelipatan pertama dari bilangan 6 adalah...",["6, 12, 18, 24","6, 10, 14, 18","1, 2, 3, 6"],0,"6×1=6, 6×2=12, 6×3=18, 6×4=24."],["Bilangan berikut yang merupakan kelipatan 8 adalah...",["28","32","36"],1,"8 × 4 = 32, jadi 32 adalah kelipatan 8."],["Kelipatan 5 yang terletak di antara 12 dan 24 adalah...",["15 dan 20","10 dan 15","20 dan 25"],0,"Kelipatan 5 antara 12 dan 24 adalah 15 dan 20."],["Kelipatan persekutuan pertama dari 3 dan 4 adalah...",["7","12","24"],1,"Kelipatan 3: 3,6,9,12; kelipatan 4: 4,8,12. Yang sama pertama adalah 12."],["Bilangan 45 adalah kelipatan dari...",["7","9","8"],1,"9 × 5 = 45, sehingga 45 adalah kelipatan 9."]]},{"code":"B","title":"Faktor Bilangan","icon":"📖","questions":[["Semua faktor dari bilangan 10 adalah...",["1, 2, 5, 10","2, 5, 10","1, 5, 10"],0,"10 habis dibagi oleh 1, 2, 5, dan 10."],["Bilangan berikut yang BUKAN merupakan faktor dari 18 adalah...",["3","4","6"],1,"18 tidak habis dibagi 4 (sisa 2)."],["Banyaknya faktor dari bilangan 12 adalah...",["4 faktor","6 faktor","5 faktor"],1,"Faktor 12 adalah 1, 2, 3, 4, 6, 12 (ada 6 faktor)."],["Faktor persekutuan dari 8 dan 12 adalah...",["1, 2, 4","1, 2, 3, 4","2, 4, 8"],0,"Bilangan yang membagi habis 8 dan 12 sekaligus adalah 1, 2, dan 4."],["Angka 7 merupakan faktor dari bilangan...",["25","28","30"],1,"28 ÷ 7 = 4 tanpa sisa."]]},{"code":"C","title":"Bilangan Prima","icon":"⚡","questions":[["Bilangan prima yang paling kecil adalah...",["1","2","3"],1,"2 adalah bilangan prima terkecil dan satu-satunya bilangan prima genap."],["Manakah di bawah ini yang termasuk bilangan prima?",["9","11","15"],1,"11 hanya habis dibagi 1 dan 11."],["Bilangan prima yang terletak antara 10 dan 20 adalah...",["11, 13, 17, 19","11, 13, 15, 17","12, 13, 17, 19"],0,"15 habis dibagi 3 dan 5, jadi bukan prima. Yang prima: 11, 13, 17, 19."],["Faktor prima dari bilangan 20 adalah...",["2 dan 5","4 dan 5","2 dan 10"],0,"20 = 2² × 5, jadi faktor primanya adalah 2 dan 5."],["Bilangan 9 bukan bilangan prima karena habis dibagi...",["2","3","5"],1,"9 memiliki faktor 1, 3, dan 9 (lebih dari 2 faktor)."]]},{"code":"D","title":"KPK dan FPB","icon":"🏆","questions":[["Berapakah KPK dari 4 dan 6?",["12","24","10"],0,"Kelipatan 4 = 4, 8, 12 dan kelipatan 6 = 6, 12. KPK-nya 12!"],["Berapakah FPB dari 12 dan 18?",["3","6","9"],1,"Faktor terbesar yang membagi habis 12 dan 18 adalah 6."],["Berapakah KPK dari 6 dan 8?",["14","24","48"],1,"Kelipatan persekutuan terkecil 6 dan 8 adalah 24."],["Berapakah FPB dari 20 dan 30?",["10","5","15"],0,"20 = 2 × 10 dan 30 = 3 × 10, sehingga FPB-nya 10."],["Lampu A menyala tiap 3 detik dan Lampu B tiap 5 detik. Kapan keduanya menyala bersama lagi?",["8 detik","15 detik","30 detik"],1,"KPK dari 3 dan 5 adalah 15 detik."]]}]},{"id":"k4_b3","bab":"Bab 3","title":"Pengukuran","icon":"📏","desc":"Pengukuran sudut, satuan waktu, satuan panjang, satuan berat, dan satuan kuantitas.","guide":"<h4>Ringkasan Bab 3: Pengukuran</h4><ul><li><strong>A. Sudut:</strong> Lancip (&lt;90°), Siku-siku (=90°), Tumpul (&gt;90° dan &lt;180°), Lurus (=180°).</li><li><strong>B. Satuan Waktu:</strong> 1 jam = 60 menit, 1 menit = 60 detik, 1 hari = 24 jam.</li><li><strong>C. Satuan Panjang:</strong> km - hm - dam - m - dm - cm - mm (turun 1 tangga ×10, naik ÷10).</li><li><strong>D. Satuan Berat:</strong> 1 kg = 1.000 gram, 1 ton = 1.000 kg, 1 kuintal = 100 kg.</li><li><strong>E. Satuan Kuantitas:</strong> 1 lusin = 12 buah, 1 kodi = 20 lembar, 1 rim = 500 lembar, 1 gros = 144 buah.</li></ul>","subChapters":[{"code":"A","title":"Pengukuran Sudut","icon":"⭐","questions":[["Alat yang digunakan untuk mengukur besar sudut adalah...",["Penggaris","Busur derajat","Jangka"],1,"Busur derajat digunakan untuk mengukur sudut dalam satuan derajat (°)."],["Besar sudut siku-siku adalah...",["45°","90°","180°"],1,"Sudut siku-siku tepat berukuran 90°."],["Sudut yang besarnya 60° termasuk jenis sudut...",["Lancip","Siku-siku","Tumpul"],0,"Sudut yang besarnya kurang dari 90° disebut sudut lancip."],["Sudut yang besarnya 120° disebut sudut...",["Lancip","Lurus","Tumpul"],2,"Sudut antara 90° dan 180° disebut sudut tumpul."],["Besar sudut terkecil jarum jam pada pukul 03.00 adalah...",["60°","90°","120°"],1,"Pukul 03.00 membentuk sudut siku-siku 90°."]]},{"code":"B","title":"Satuan Waktu","icon":"📖","questions":[["2 jam sama dengan berapa menit?",["60 menit","120 menit","180 menit"],1,"1 jam = 60 menit, maka 2 × 60 = 120 menit."],["3 menit sama dengan berapa detik?",["120 detik","180 detik","300 detik"],1,"3 × 60 detik = 180 detik."],["Alya mulai belajar pukul 08.15 selama 45 menit. Alya selesai pukul...",["08.50","09.00","09.15"],1,"08.15 + 45 menit = 09.00."],["2 hari sama dengan berapa jam?",["24 jam","48 jam","72 jam"],1,"1 hari = 24 jam, maka 2 hari = 48 jam."],["1 minggu 3 hari sama dengan berapa hari?",["10 hari","9 hari","11 hari"],0,"7 hari + 3 hari = 10 hari."]]},{"code":"C","title":"Satuan Panjang","icon":"⚡","questions":[["3 meter sama dengan berapa sentimeter (cm)?",["30 cm","300 cm","3.000 cm"],1,"1 m = 100 cm, sehingga 3 m = 300 cm."],["2 km + 500 m sama dengan berapa meter?",["2.500 m","700 m","250 m"],0,"2 km = 2.000 m, ditambah 500 m = 2.500 m."],["400 cm sama dengan berapa meter?",["4 m","40 m","0,4 m"],0,"Naik 2 tangga (÷100): 400 ÷ 100 = 4 meter."],["5 cm sama dengan berapa milimeter (mm)?",["50 mm","500 mm","0,5 mm"],0,"1 cm = 10 mm, maka 5 cm = 50 mm."],["Pita panjang 2 m dipotong 75 cm. Sisa pita adalah...",["125 cm","135 cm","25 cm"],0,"200 cm - 75 cm = 125 cm."]]},{"code":"D","title":"Satuan Berat","icon":"🔥","questions":[["2 kg sama dengan berapa gram?",["200 gram","2.000 gram","20 gram"],1,"1 kg = 1.000 gram, maka 2 kg = 2.000 gram."],["1 ton sama dengan berapa kilogram (kg)?",["100 kg","1.000 kg","10 kg"],1,"1 ton = 1.000 kg."],["3 kuintal sama dengan berapa kg?",["30 kg","300 kg","3.000 kg"],1,"1 kuintal = 100 kg, maka 3 kuintal = 300 kg."],["Ibu membeli 1.500 gram gula dan 500 gram tepung. Total berat belanjaan Ibu adalah...",["2 kg","3 kg","1,5 kg"],0,"1.500 + 500 = 2.000 gram = 2 kg."],["1 kg sama dengan berapa ons (hg)?",["10 ons","100 ons","5 ons"],0,"1 kg = 10 hg (ons)."]]},{"code":"E","title":"Satuan Kuantitas","icon":"🏆","questions":[["1 lusin pensil berisi berapa buah?",["10 buah","12 buah","20 buah"],1,"1 lusin = 12 buah."],["1 kodi kain berisi berapa lembar?",["12 lembar","20 lembar","50 lembar"],1,"1 kodi = 20 lembar."],["1 rim kertas HVS berisi berapa lembar?",["100 lembar","250 lembar","500 lembar"],2,"1 rim = 500 lembar."],["Ibu membeli 2 lusin gelas. Total gelas yang dibeli Ibu adalah...",["24 gelas","20 gelas","14 gelas"],0,"2 × 12 = 24 gelas."],["1 gros sama dengan berapa lusin?",["10 lusin","12 lusin","20 lusin"],1,"1 gros = 144 buah = 12 lusin."]]}]},{"id":"k4_b4","bab":"Bab 4","title":"Segitiga dan Jajargenjang","icon":"📐","desc":"Menghitung keliling dan luas bangun datar segitiga serta jajargenjang.","guide":"<h4>Ringkasan Bab 4: Segitiga &amp; Jajargenjang</h4><ul><li><strong>A. Segitiga:</strong> Keliling = sisi 1 + sisi 2 + sisi 3. Luas = ½ × alas × tinggi.</li><li><strong>B. Jajargenjang:</strong> Keliling = 2 × (alas + sisi miring). Luas = alas × tinggi.</li></ul>","subChapters":[{"code":"A","title":"Keliling dan Luas Segitiga","icon":"⭐","questions":[["Segitiga memiliki sisi 6 cm, 8 cm, dan 10 cm. Kelilingnya adalah...",["24 cm","48 cm","14 cm"],0,"Keliling = 6 + 8 + 10 = 24 cm."],["Rumus luas segitiga yang benar adalah...",["alas × tinggi","½ × alas × tinggi","sisi × sisi"],1,"Luas segitiga = ½ × alas × tinggi."],["Segitiga dengan alas 10 cm dan tinggi 6 cm memiliki luas...",["60 cm²","30 cm²","16 cm²"],1,"Luas = ½ × 10 × 6 = 30 cm²."],["Keliling segitiga sama sisi dengan panjang sisi 9 cm adalah...",["18 cm","27 cm","81 cm"],1,"Keliling = 3 × 9 = 27 cm."],["Segitiga alas 12 cm dan tinggi 5 cm memiliki luas...",["30 cm²","60 cm²","17 cm²"],0,"Luas = ½ × 12 × 5 = 30 cm²."]]},{"code":"B","title":"Keliling dan Luas Jajargenjang","icon":"🏆","questions":[["Rumus luas jajargenjang adalah...",["alas × tinggi","½ × alas × tinggi","4 × sisi"],0,"Luas jajargenjang = alas × tinggi."],["Jajargenjang dengan alas 12 cm dan tinggi 5 cm memiliki luas...",["30 cm²","60 cm²","17 cm²"],1,"Luas = 12 × 5 = 60 cm²."],["Jajargenjang memiliki panjang alas 10 cm dan sisi miring 6 cm. Kelilingnya adalah...",["16 cm","32 cm","60 cm"],1,"Keliling = 2 × (10 + 6) = 32 cm."],["Jika luas jajargenjang 48 cm² dan alasnya 8 cm, maka tingginya adalah...",["6 cm","8 cm","4 cm"],0,"tinggi = Luas ÷ alas = 48 ÷ 8 = 6 cm."],["Jajargenjang alas 9 cm dan tinggi 7 cm memiliki luas...",["63 cm²","32 cm²","16 cm²"],0,"Luas = 9 × 7 = 63 cm²."]]}]},{"id":"k4_b5","bab":"Bab 5","title":"Bilangan Bulat","icon":"➕","desc":"Mengenal bilangan bulat positif, nol, dan negatif serta operasi hitung bilangan bulat.","guide":"<h4>Ringkasan Bab 5: Bilangan Bulat</h4><ul><li><strong>A. Mengenal Bilangan Bulat:</strong> Terdiri dari bilangan negatif (-3, -2, -1), nol (0), dan positif (1, 2, 3). Semakin ke kanan di garis bilangan, nilainya semakin besar.</li><li><strong>B. Operasi Bilangan Bulat:</strong> Menjumlahkan dengan positif bergerak ke kanan; menjumlahkan dengan negatif bergerak ke kiri.</li></ul>","subChapters":[{"code":"A","title":"Mengenal Bilangan Bulat","icon":"⭐","questions":[["Suhu 5 derajat di bawah nol ditulis sebagai...",["5°C","-5°C","0,5°C"],1,"Di bawah nol ditulis dengan tanda minus: -5°C."],["Lawan dari bilangan bulat 14 adalah...",["-14","41","0"],0,"Lawan bilangan positif adalah bilangan negatifnya (-14)."],["Manakah bilangan yang nilainya PALING BESAR?",["-10","-2","-5"],1,"Pada garis bilangan, -2 berada paling kanan sehingga nilainya paling besar."],["Urutan dari terkecil ke terbesar untuk 3, -4, 0, -1 adalah...",["-4, -1, 0, 3","-1, -4, 0, 3","0, -1, 3, -4"],0,"Dari kiri ke kanan garis bilangan: -4, -1, 0, 3."],["Tanda yang tepat untuk -7 ... 2 adalah...",[">","<","="],1,"Setiap bilangan negatif selalu lebih kecil (<) dari bilangan positif."]]},{"code":"B","title":"Operasi Bilangan Bulat","icon":"🏆","questions":[["Hasil dari -5 + 8 adalah...",["3","-3","13"],0,"Mulai dari -5 lalu maju 8 langkah ke kanan = 3."],["Hasil dari 4 + (-9) adalah...",["5","-5","-13"],1,"4 dikurangi 9 menghasilkan -5."],["Hasil dari -6 + (-4) adalah...",["-10","10","-2"],0,"Negatif ditambah negatif hasilnya negatif: -(6 + 4) = -10."],["Hasil dari 7 - (-3) adalah...",["4","10","-10"],1,"Mengurangi bilangan negatif sama dengan menjumlahkan: 7 + 3 = 10."],["Suhu awal -2°C lalu naik 7°C. Suhu sekarang menjadi...",["5°C","9°C","-9°C"],0,"-2 + 7 = 5°C."]]}]},{"id":"k4_b6","bab":"Bab 6","title":"Bilangan Pecahan","icon":"🍕","desc":"Mengenal pecahan & urutannya, menyederhanakan, penjumlahan & pengurangan, serta masalah pecahan.","guide":"<h4>Ringkasan Bab 6: Bilangan Pecahan</h4><ul><li><strong>A. Mengenal &amp; Urutan:</strong> Pecahan a/b memiliki pembilang (a) dan penyebut (b).</li><li><strong>B. Menyederhanakan:</strong> Bagi pembilang dan penyebut dengan FPB-nya.</li><li><strong>C. Penjumlahan &amp; Pengurangan:</strong> Samakan penyebutnya terlebih dahulu lalu jumlahkan/kurangkan pembilangnya.</li><li><strong>D. Masalah Pecahan:</strong> Terapkan operasi pecahan pada soal cerita kue, pita, atau pizza.</li></ul>","subChapters":[{"code":"A","title":"Mengenal Pecahan dan Urutannya","icon":"⭐","questions":[["Pada pecahan 3/7, angka 3 disebut...",["Pembilang","Penyebut","Faktor"],0,"Angka di atas garis pecahan disebut pembilang."],["Pecahan yang senilai dengan 1/2 adalah...",["2/4","2/3","1/4"],0,"1/2 × 2/2 = 2/4."],["Manakah pecahan yang nilainya paling besar?",["1/5","1/2","1/4"],1,"Jika pembilang sama, penyebut terkecil memiliki nilai terbesar (1/2)."],["Urutan pecahan dari terkecil: 3/5, 1/5, 4/5 adalah...",["1/5, 3/5, 4/5","4/5, 3/5, 1/5","3/5, 1/5, 4/5"],0,"Penyebut sudah sama (5), urutkan pembilangnya: 1, 3, 4."],["Tanda yang tepat untuk 2/6 ... 4/6 adalah...",[">","<","="],1,"Karena 2 < 4 pada penyebut yang sama, maka 2/6 < 4/6."]]},{"code":"B","title":"Menyederhanakan Pecahan","icon":"📖","questions":[["Bentuk paling sederhana dari 4/8 adalah...",["1/2","2/4","1/4"],0,"Bagi pembilang dan penyebut dengan 4: 4÷4=1, 8÷4=2 -> 1/2."],["Bentuk paling sederhana dari 6/9 adalah...",["1/3","2/3","3/4"],1,"Bagi pembilang dan penyebut dengan 3 -> 2/3."],["Bentuk paling sederhana dari 10/15 adalah...",["2/3","1/3","5/3"],0,"Bagi pembilang dan penyebut dengan 5 -> 2/3."],["Bentuk paling sederhana dari 8/12 adalah...",["2/3","4/6","1/3"],0,"FPB(8,12) = 4, maka 8÷4 = 2 dan 12÷4 = 3 -> 2/3."],["Pecahan yang sudah dalam bentuk paling sederhana adalah...",["4/6","3/5","6/8"],1,"3 dan 5 hanya memiliki FPB = 1, sehingga 3/5 sudah paling sederhana."]]},{"code":"C","title":"Penjumlahan dan Pengurangan Pecahan","icon":"⚡","questions":[["Hasil dari 1/4 + 2/4 adalah...",["3/8","3/4","2/4"],1,"1 + 2 = 3 dengan penyebut tetap 4 -> 3/4."],["Hasil dari 5/7 - 2/7 adalah...",["3/7","3/0","7/7"],0,"5 - 2 = 3 dengan penyebut tetap 7 -> 3/7."],["Hasil dari 1/2 + 1/4 adalah...",["2/6","3/4","2/4"],1,"Samakan penyebut: 2/4 + 1/4 = 3/4."],["Hasil dari 1 - 1/3 adalah...",["2/3","1/3","3/3"],0,"1 = 3/3, maka 3/3 - 1/3 = 2/3."],["Hasil dari 3/5 + 1/5 adalah...",["4/10","4/5","2/5"],1,"3 + 1 = 4 dengan penyebut tetap 5 -> 4/5."]]},{"code":"D","title":"Menyelesaikan Masalah Pecahan","icon":"🏆","questions":[["Alya makan 2/8 pizza dan adiknya 3/8 pizza. Total yang dimakan adalah...",["5/8 bagian","5/16 bagian","1/8 bagian"],0,"2/8 + 3/8 = 5/8 bagian pizza."],["Ibu punya 1 kue utuh. Diberikan 2/5 bagian ke nenek. Sisa kue Ibu adalah...",["3/5 bagian","2/5 bagian","4/5 bagian"],0,"5/5 - 2/5 = 3/5 bagian."],["Pita merah 3/6 m dan pita biru 2/6 m disambung. Panjang seluruhnya adalah...",["5/6 m","5/12 m","1/6 m"],0,"3/6 + 2/6 = 5/6 meter."],["Dari 10 kelereng, 1/2 bagian berwarna biru. Banyak kelereng biru adalah...",["2 buah","5 buah","8 buah"],1,"1/2 × 10 = 5 kelereng."],["Budi menuang 3/4 liter air lalu meminum 1/4 liter. Sisa air adalah...",["2/4 liter","4/4 liter","1/4 liter"],0,"3/4 - 1/4 = 2/4 liter (atau 1/2 liter)."]]}]},{"id":"k4_b7","bab":"Bab 7","title":"Bilangan Romawi","icon":"🏛️","desc":"Mengenal lambang dasar bilangan Romawi (I, V, X, L, C, D, M) dan cara membacanya.","guide":"<h4>Ringkasan Bab 7: Bilangan Romawi</h4><ul><li><strong>A. Lambang Dasar:</strong> I=1, V=5, X=10, L=50, C=100, D=500, M=1.000.</li><li><strong>B. Aturan Membaca:</strong> Lambang kecil di kiri mengurangi (IV = 5-1 = 4, IX = 9); lambang kecil di kanan menambah (VI = 6, XI = 11).</li></ul>","subChapters":[{"code":"A","title":"Mengenal Lambang Bilangan Romawi","icon":"⭐","questions":[["Lambang bilangan Romawi untuk angka 10 adalah...",["V","X","L"],1,"X melambangkan angka 10."],["Lambang bilangan Romawi untuk angka 50 adalah...",["L","C","D"],0,"L melambangkan angka 50."],["Lambang bilangan Romawi untuk angka 4 adalah...",["IIII","IV","VI"],1,"IV = 5 - 1 = 4."],["Lambang bilangan Romawi untuk angka 100 adalah...",["L","C","M"],1,"C (Centum) melambangkan angka 100."],["Lambang bilangan Romawi untuk angka 9 adalah...",["IX","XI","VIIII"],0,"IX = 10 - 1 = 9."]]},{"code":"B","title":"Membaca Bilangan Romawi","icon":"🏆","questions":[["Bilangan Romawi XIV dibaca sebagai angka...",["14","16","24"],0,"X (10) + IV (4) = 14."],["Bilangan Romawi XXIV nilainya adalah...",["24","26","19"],0,"XX (20) + IV (4) = 24."],["Bilangan Romawi XL nilainya adalah...",["60","40","51"],1,"X (10) di kiri L (50) berarti 50 - 10 = 40."],["Bilangan Romawi LXXV nilainya adalah...",["65","75","85"],1,"L (50) + XX (20) + V (5) = 75."],["Angka 19 jika ditulis dalam bilangan Romawi adalah...",["XIX","XXI","IXX"],0,"X (10) + IX (9) = XIX."]]}]},{"id":"k4_b8","bab":"Bab 8","title":"Bangun Ruang dan Bangun Datar","icon":"📦","desc":"Bangun ruang sederhana, jaring-jaring kubus & balok, bangun datar simetris, dan pencerminan.","guide":"<h4>Ringkasan Bab 8: Bangun Ruang &amp; Bangun Datar</h4><ul><li><strong>A. Bangun Ruang Sederhana:</strong> Kubus (6 sisi persegi, 12 rusuk, 8 titik sudut), Balok, Tabung, Kerucut, Bola.</li><li><strong>B. Jaring-Jaring:</strong> Bentangan permukaan kubus/balok pada bidang datar jika dibuka sepanjang rusuknya.</li><li><strong>C. Simetri:</strong> Simetri lipat membagi bangun menjadi 2 bagian sama persis.</li><li><strong>D. Pencerminan:</strong> Bayangan benda memiliki bentuk &amp; ukuran sama, jarak ke cermin sama, tetapi arah kiri-kanan berlawanan.</li></ul>","subChapters":[{"code":"A","title":"Bangun Ruang Sederhana","icon":"⭐","questions":[["Berapakah jumlah sisi pada bangun kubus?",["4 sisi","6 sisi","8 sisi"],1,"Kubus memiliki 6 sisi berbentuk persegi sama besar."],["Berapakah jumlah rusuk pada bangun balok?",["8 rusuk","12 rusuk","6 rusuk"],1,"Balok memiliki tepat 12 rusuk."],["Bangun ruang yang tidak memiliki titik sudut adalah...",["Kubus","Bola","Kerucut"],1,"Bola berbentuk bulat lengkung sempurna tanpa titik sudut."],["Kaleng susu berbentuk bangun ruang...",["Tabung","Limas","Kubus"],0,"Kaleng susu memiliki alas & tutup lingkaran, yaitu tabung."],["Jumlah titik sudut pada sebuah kubus adalah...",["6 titik","8 titik","12 titik"],1,"Kubus memiliki 8 titik sudut (4 di atas, 4 di bawah)."]]},{"code":"B","title":"Jaring-Jaring Kubus dan Balok","icon":"📖","questions":[["Jaring-jaring kubus terdiri dari berapa buah persegi?",["4 persegi","6 persegi","8 persegi"],1,"Karena kubus punya 6 sisi persegi, jaring-jaringnya terdiri dari 6 persegi."],["Pada jaring-jaring balok, sisi yang saling berhadapan memiliki ukuran...",["Sama besar","Berbeda jauh","Selalu segitiga"],0,"Balok punya 3 pasang sisi berhadapan yang sama bentuk dan ukurannya."],["Jika jaring-jaring kubus dilipat, sisi alas akan berhadapan dengan sisi...",["Tutup (atas)","Samping kiri","Samping kanan"],0,"Sisi alas selalu berhadapan sejajar dengan sisi tutup."],["Jaring-jaring balok paling banyak disusun oleh bangun datar...",["Persegi panjang","Lingkaran","Segitiga"],0,"Sisi-sisi balok berbentuk persegi panjang (atau kombinasi persegi)."],["Jika sebuah jaring-jaring hanya memiliki 5 persegi, maka saat dilipat akan menjadi...",["Kubus sempurna","Kubus tanpa tutup","Balok tertutup"],1,"Kubus utuh butuh 6 sisi, jadi 5 persegi membentuk kubus tanpa tutup."]]},{"code":"C","title":"Mengenal Bangun Datar Simetris","icon":"⚡","questions":[["Persegi memiliki berapa sumbu simetri lipat?",["2 sumbu","4 sumbu","1 sumbu"],1,"Persegi punya 4 sumbu simetri (vertikal, horizontal, dan 2 diagonal)."],["Persegi panjang memiliki berapa sumbu simetri lipat?",["2 sumbu","4 sumbu","3 sumbu"],0,"Persegi panjang punya 2 sumbu simetri (vertikal & horizontal)."],["Segitiga sama sisi memiliki berapa sumbu simetri?",["1 sumbu","2 sumbu","3 sumbu"],2,"Ketiga sisinya sama panjang sehingga punya 3 sumbu simetri."],["Bangun datar yang memiliki simetri lipat tak terhingga adalah...",["Persegi","Lingkaran","Trapesium"],1,"Garis lurus mana pun melewati titik pusat lingkaran adalah sumbu simetri."],["Huruf kapital berikut yang memiliki simetri lipat vertikal adalah...",["A","F","R"],0,"Huruf A jika dilipat vertikal di tengah akan tepat saling menutup."]]},{"code":"D","title":"Pencerminan Bangun Datar","icon":"🏆","questions":[["Ukuran bayangan hasil pencerminan dibandingkan benda aslinya adalah...",["Lebih besar","Sama besar","Lebih kecil"],1,"Pencerminan tidak mengubah bentuk maupun ukuran bangun."],["Jika sebuah titik berjarak 4 cm di depan cermin, maka jarak bayangannya ke cermin adalah...",["2 cm","4 cm","8 cm"],1,"Jarak benda ke cermin selalu sama dengan jarak bayangan ke cermin (4 cm)."],["Huruf \"b\" jika dicerminkan terhadap cermin tegak akan tampak seperti huruf...",["d","p","q"],0,"Cermin tegak membalik arah kiri dan kanan, sehingga \"b\" tampak seperti \"d\"."],["Garis cermin pada pencerminan berfungsi seperti...",["Sumbu simetri","Keliling","Volume"],0,"Garis cermin membagi benda dan bayangannya secara simetris."],["Jika kamu mengangkat tangan kanan di depan cermin, bayanganmu tampak mengangkat tangan...",["Kanan","Kiri","Keduanya"],1,"Pencerminan membalik sisi kiri dan kanan secara berlawanan."]]}]}]},"Kelas 5 SD":{"grade":"Kelas 5 SD","world":"Dunia 2 · Zona Petualang","icon":"🚩","chapters":[{"id":"k5_b1","bab":"Bab 1","title":"Bilangan Cacah Sampai 100.000","icon":"🔢","desc":"Nilai tempat, membandingkan & mengurutkan, komposisi & dekomposisi, serta operasi hitung sampai 100.000.","guide":"<h4>Ringkasan Bab 1: Bilangan Cacah Sampai 100.000</h4><ul><li><strong>A. Nilai Tempat:</strong> Puluh ribuan, ribuan, ratusan, puluhan, satuan (contoh: 45.280).</li><li><strong>B. Membandingkan &amp; Mengurutkan:</strong> Bandingkan mulai dari nilai tempat paling kiri (puluh ribuan).</li><li><strong>C. Komposisi &amp; Dekomposisi:</strong> Menguraikan dan menyusun bilangan berdasarkan nilai tempatnya.</li><li><strong>D. Operasi Hitung:</strong> Penjumlahan, pengurangan, perkalian, dan pembagian bilangan cacah hingga 100.000.</li></ul>","subChapters":[{"code":"A","title":"Membaca, Menulis & Nilai Tempat Sampai 100.000","icon":"⭐","questions":[["Lambang bilangan dari \"empat puluh lima ribu dua ratus delapan puluh\" adalah...",["45.280","45.208","40.528"],0,"40.000 + 5.000 + 200 + 80 = 45.280."],["Angka 6 pada bilangan 68.420 menempati nilai tempat...",["Ribuan","Puluh ribuan","Ratusan"],1,"Digit ke-5 dari kanan menempati nilai tempat puluh ribuan."],["Nilai angka 3 pada bilangan 73.500 adalah...",["300","3.000","30.000"],1,"Angka 3 menempati ribuan sehingga nilainya 3.000."],["Bilangan 80.405 dibaca...",["Delapan puluh ribu empat ratus lima","Delapan ribu empat ratus lima","Delapan puluh empat ribu lima"],0,"80.405 dibaca delapan puluh ribu empat ratus lima."],["Pada bilangan 92.174, angka yang menempati ratusan adalah...",["9","2","1"],2,"Urut dari kanan: 4 (satuan), 7 (puluhan), 1 (ratusan)."]]},{"code":"B","title":"Membandingkan & Mengurutkan Sampai 100.000","icon":"📖","questions":[["Tanda yang tepat untuk 54.300 ... 54.030 adalah...",[">","<","="],0,"Ratusannya 3 > 0, maka 54.300 > 54.030."],["Manakah bilangan yang PALING BESAR?",["78.900","87.100","79.999"],1,"Puluh ribuan 8 paling besar, sehingga 87.100 paling besar."],["Urutan dari terkecil ke terbesar: 32.500, 23.500, 35.200 adalah...",["23.500, 32.500, 35.200","32.500, 23.500, 35.200","35.200, 32.500, 23.500"],0,"23 ribu < 32 ribu < 35 ribu."],["Bilangan yang terletak tepat di antara 49.998 dan 50.000 adalah...",["49.990","49.999","50.001"],1,"Setelah 49.998 adalah 49.999 lalu 50.000."],["Tanda yang tepat untuk 61.250 ... 62.150 adalah...",[">","<","="],1,"Ribuannya 1 < 2, sehingga 61.250 < 62.150."]]},{"code":"C","title":"Komposisi & Dekomposisi Sampai 100.000","icon":"⚡","questions":[["Hasil komposisi dari 30.000 + 4.000 + 500 + 20 + 7 adalah...",["34.527","34.572","30.457"],0,"30.000 + 4.000 + 500 + 20 + 7 = 34.527."],["Dekomposisi dari 52.080 yang benar adalah...",["50.000 + 2.000 + 80","50.000 + 200 + 80","5.000 + 2.000 + 80"],0,"52.080 = 5 puluh ribuan + 2 ribuan + 8 puluhan."],["6 puluh ribuan + 3 ratusan + 5 satuan = ...",["60.305","63.005","60.350"],0,"60.000 + 300 + 5 = 60.305."],["2 lembar Rp20.000 + 3 lembar Rp5.000 + 4 koin Rp500 = ...",["Rp57.000","Rp55.000","Rp47.000"],0,"40.000 + 15.000 + 2.000 = Rp57.000."],["Hasil komposisi dari 70.000 + 8.000 + 90 adalah...",["78.900","78.090","70.890"],1,"Ratusannya 0, jadi 78.090."]]},{"code":"D","title":"Operasi Hitung Sampai 100.000","icon":"🏆","questions":[["Hasil dari 25.000 + 17.500 adalah...",["42.500","32.500","43.500"],0,"25.000 + 17.500 = 42.500."],["Hasil dari 50.000 - 18.500 adalah...",["32.500","31.500","38.500"],1,"50.000 - 18.000 = 32.000, dikurangi 500 = 31.500."],["Harga 1 buku Rp12.500. Harga 4 buku adalah...",["Rp48.000","Rp50.000","Rp52.000"],1,"12.500 × 4 = Rp50.000."],["Uang Rp60.000 dibagi rata kepada 5 anak. Tiap anak menerima...",["Rp10.000","Rp12.000","Rp15.000"],1,"60.000 ÷ 5 = Rp12.000."],["Alya membawa Rp50.000 lalu membeli tas Rp36.000. Kembaliannya adalah...",["Rp14.000","Rp16.000","Rp24.000"],0,"50.000 - 36.000 = Rp14.000."]]}]},{"id":"k5_b2","bab":"Bab 2","title":"KPK dan FPB","icon":"🎯","desc":"Kelipatan, kelipatan persekutuan, faktor, faktor persekutuan, dan KPK/FPB dengan faktor prima.","guide":"<h4>Ringkasan Bab 2: KPK dan FPB</h4><ul><li><strong>A. Kelipatan:</strong> Hasil kali bilangan dengan bilangan asli 1, 2, 3...</li><li><strong>B. Kelipatan Persekutuan:</strong> Kelipatan yang sama dari dua bilangan atau lebih.</li><li><strong>C. Faktor:</strong> Pembagi habis suatu bilangan.</li><li><strong>D. Faktor Persekutuan:</strong> Faktor yang sama dari dua bilangan atau lebih.</li><li><strong>E. Faktor Prima:</strong> KPK = kalikan semua faktor prima pangkat terbesar; FPB = kalikan faktor prima yang sama saja dengan pangkat terkecil.</li></ul>","subChapters":[{"code":"A","title":"Kelipatan","icon":"⭐","questions":[["Kelipatan dari 4 yang kurang dari 20 adalah...",["4, 8, 12, 16","4, 8, 12, 16, 20","2, 4, 6, 8"],0,"Kurang dari 20 berarti 20 tidak ikut: 4, 8, 12, 16."],["Bilangan ke-5 pada kelipatan 9 adalah...",["36","45","54"],1,"9 × 5 = 45."],["Manakah yang merupakan kelipatan dari 12?",["30","36","42"],1,"12 × 3 = 36."],["Kelipatan 6 antara 20 dan 35 adalah...",["24 dan 30","18 dan 24","30 dan 36"],0,"6×4=24 dan 6×5=30 berada di antara 20 dan 35."],["Bilangan 56 adalah kelipatan dari...",["8","9","6"],0,"8 × 7 = 56."]]},{"code":"B","title":"Kelipatan Persekutuan","icon":"📖","questions":[["Dua kelipatan persekutuan pertama dari 4 dan 6 adalah...",["12 dan 24","6 dan 12","8 dan 12"],0,"Kelipatan sama dari 4 dan 6: 12, 24, 36..."],["Kelipatan persekutuan terkecil (KPK) dari 4 dan 6 adalah...",["12","24","10"],0,"Kelipatan persekutuan pertama (terkecil) dari 4 dan 6 adalah 12."],["Kelipatan persekutuan pertama dari 3 dan 5 adalah...",["8","15","30"],1,"3 × 5 = 15."],["Bilangan 30 merupakan kelipatan persekutuan dari...",["5 dan 6","4 dan 6","7 dan 5"],0,"30 habis dibagi 5 (6) dan habis dibagi 6 (5)."],["KPK dari 8 dan 12 adalah...",["16","24","48"],1,"Kelipatan 8 = 8,16,24; kelipatan 12 = 12,24. Jadi KPK = 24."]]},{"code":"C","title":"Faktor","icon":"⚡","questions":[["Semua faktor dari 16 adalah...",["1, 2, 4, 8, 16","1, 2, 4, 16","2, 4, 8, 16"],0,"16 = 1×16, 2×8, 4×4. Faktornya: 1, 2, 4, 8, 16."],["Banyaknya faktor dari bilangan 15 adalah...",["3 faktor","4 faktor","5 faktor"],1,"Faktor 15 adalah 1, 3, 5, 15 (ada 4 faktor)."],["Bilangan berikut yang BUKAN faktor dari 24 adalah...",["6","8","9"],2,"24 tidak habis dibagi 9."],["Pasangan faktor dari 20 yang benar adalah...",["4 dan 5","3 dan 7","4 dan 6"],0,"4 × 5 = 20."],["Semua faktor dari bilangan prima 7 adalah...",["1 dan 7","0 dan 7","1, 3, 7"],0,"Bilangan prima hanya memiliki 2 faktor: 1 dan dirinya sendiri."]]},{"code":"D","title":"Faktor Persekutuan","icon":"🔥","questions":[["Faktor persekutuan dari 12 dan 18 adalah...",["1, 2, 3, 6","1, 2, 4, 6","1, 3, 6, 9"],0,"Faktor yang sama dari 12 dan 18 adalah 1, 2, 3, dan 6."],["Faktor persekutuan terbesar (FPB) dari 12 dan 18 adalah...",["3","6","9"],1,"Yang terbesar dari faktor persekutuan 12 dan 18 adalah 6."],["FPB dari 20 dan 30 adalah...",["10","5","15"],0,"10 adalah pembagi terbesar yang membagi habis 20 dan 30."],["Faktor persekutuan dari 9 dan 15 adalah...",["1 dan 3","1 dan 5","3 dan 5"],0,"Faktor 9 (1,3,9) & Faktor 15 (1,3,5,15) -> yang sama 1 dan 3."],["FPB dari 16 dan 24 adalah...",["4","8","12"],1,"8 × 2 = 16 dan 8 × 3 = 24, maka FPB = 8."]]},{"code":"E","title":"KPK & FPB dengan Faktor Prima","icon":"🏆","questions":[["Faktorisasi prima dari 24 adalah...",["2³ × 3","2² × 6","2 × 3²"],0,"24 = 8 × 3 = 2³ × 3."],["Faktorisasi prima dari 30 adalah...",["2 × 3 × 5","3 × 10","2² × 5"],0,"30 = 2 × 3 × 5."],["Jika A = 2² × 3 dan B = 2 × 3², maka FPB(A, B) adalah...",["6","12","36"],0,"Ambil pangkat terkecil yang sama: 2 × 3 = 6."],["Jika A = 2² × 3 dan B = 2 × 3², maka KPK(A, B) adalah...",["12","18","36"],2,"Ambil pangkat terbesar: 2² × 3² = 4 × 9 = 36."],["Lampu A menyala tiap 6 detik & Lampu B tiap 8 detik. Kapan menyala bersama lagi?",["14 detik","24 detik","48 detik"],1,"6 = 2×3, 8 = 2³, maka KPK = 2³ × 3 = 24 detik."]]}]},{"id":"k5_b3","bab":"Bab 3","title":"Bilangan Pecahan","icon":"🍕","desc":"Membandingkan & mengurutkan pecahan, penjumlahan bilangan pecahan, dan pengurangan pecahan.","guide":"<h4>Ringkasan Bab 3: Bilangan Pecahan</h4><ul><li><strong>A. Membandingkan &amp; Mengurutkan:</strong> Samakan penyebut dengan KPK atau gunakan perkalian silang.</li><li><strong>B. Penjumlahan Pecahan:</strong> Samakan penyebut dahulu, lalu jumlahkan pembilang.</li><li><strong>C. Pengurangan Pecahan:</strong> Samakan penyebut dahulu, lalu kurangkan pembilang.</li></ul>","subChapters":[{"code":"A","title":"Membandingkan dan Mengurutkan Pecahan","icon":"⭐","questions":[["Tanda yang tepat untuk 2/3 ... 3/4 adalah...",[">","<","="],1,"Samakan penyebut (12): 8/12 < 9/12, maka 2/3 < 3/4."],["Tanda yang tepat untuk 3/5 ... 1/2 adalah...",[">","<","="],0,"Samakan penyebut (10): 6/10 > 5/10, maka 3/5 > 1/2."],["Urutan pecahan dari terkecil: 1/2, 1/4, 3/4 adalah...",["1/4, 1/2, 3/4","1/2, 1/4, 3/4","3/4, 1/2, 1/4"],0,"Dalam perempat: 1/4, 2/4, 3/4."],["Pecahan yang senilai dengan 2/3 adalah...",["4/6","4/9","3/6"],0,"2/3 × 2/2 = 4/6."],["Manakah yang nilainya PALING BESAR?",["2/5","3/4","1/2"],1,"3/4 = 0,75 paling besar dibandingkan 0,4 dan 0,5."]]},{"code":"B","title":"Penjumlahan Bilangan Pecahan","icon":"⚡","questions":[["Hasil dari 1/2 + 1/3 adalah...",["2/5","5/6","3/6"],1,"Samakan penyebut (6): 3/6 + 2/6 = 5/6."],["Hasil dari 1/4 + 2/5 adalah...",["13/20","3/9","11/20"],0,"5/20 + 8/20 = 13/20."],["Hasil dari 2/3 + 1/6 adalah...",["3/9","5/6","4/6"],1,"4/6 + 1/6 = 5/6."],["Hasil dari 1 1/2 + 2 1/4 adalah...",["3 3/4","3 2/6","4 1/4"],0,"(1+2) + (2/4 + 1/4) = 3 3/4."],["Ibu membeli 1/2 kg gula dan 3/4 kg tepung. Total beratnya adalah...",["1 1/4 kg","1 1/2 kg","4/6 kg"],0,"2/4 + 3/4 = 5/4 = 1 1/4 kg."]]},{"code":"C","title":"Pengurangan Bilangan Pecahan","icon":"🏆","questions":[["Hasil dari 3/4 - 1/2 adalah...",["1/4","2/2","1/2"],0,"3/4 - 2/4 = 1/4."],["Hasil dari 5/6 - 1/3 adalah...",["4/3","3/6","2/6"],1,"5/6 - 2/6 = 3/6 (atau 1/2)."],["Hasil dari 4/5 - 1/2 adalah...",["3/3","3/10","5/10"],1,"8/10 - 5/10 = 3/10."],["Hasil dari 2 3/4 - 1 1/4 adalah...",["1 2/4","1 1/4","2 1/4"],0,"(2-1) + (3/4 - 1/4) = 1 2/4 (atau 1 1/2)."],["Pita 7/8 m dipakai 1/4 m. Sisa pita adalah...",["5/8 m","6/4 m","3/8 m"],0,"7/8 - 2/8 = 5/8 meter."]]}]},{"id":"k5_b4","bab":"Bab 4","title":"Keliling Bangun Datar","icon":"📐","desc":"Konsep keliling, keliling segitiga, segi empat, segi banyak, dan bangun gabungan.","guide":"<h4>Ringkasan Bab 4: Keliling Bangun Datar</h4><ul><li><strong>A. Konsep Keliling:</strong> Jumlah seluruh panjang sisi terluar suatu bangun datar.</li><li><strong>B. Segitiga:</strong> K = s1 + s2 + s3.</li><li><strong>C. Segi Empat:</strong> Persegi K = 4 × s; Persegi Panjang K = 2 × (p + l).</li><li><strong>D. Segi Banyak Beraturan:</strong> K = jumlah sisi × panjang sisi.</li><li><strong>E. Bangun Gabungan:</strong> Jumlahkan hanya sisi-sisi terluarnya saja!</li></ul>","subChapters":[{"code":"A","title":"Apakah Keliling Bangun Datar Itu?","icon":"⭐","questions":[["Keliling bangun datar adalah...",["Jumlah panjang seluruh sisi terluarnya","Luas bagian dalamnya","Tinggi bangunnya"],0,"Keliling diperoleh dengan menjumlahkan panjang seluruh sisi tepi bangun."],["Budi berlari mengelilingi lapangan 1 putaran penuh. Jarak yang ditempuh Budi sama dengan...",["Luas lapangan","Keliling lapangan","Volume lapangan"],1,"Berjalan mengelilingi tepi lapangan = menghitung keliling."],["Satuan yang biasa digunakan untuk keliling bangun datar adalah...",["cm atau m","cm² atau m²","cm³ atau liter"],0,"Keliling adalah besaran panjang (cm, m, km)."],["Jika sebuah bangun memiliki 4 sisi masing-masing 5 cm, 4 cm, 5 cm, 4 cm, kelilingnya adalah...",["18 cm","20 cm","9 cm"],0,"5 + 4 + 5 + 4 = 18 cm."],["Untuk memasang pagar di sekeliling kebun, kita perlu menghitung...",["Keliling kebun","Luas kebun","Berat tanah"],0,"Pagar mengelilingi tepi kebun, sehingga membutuhkan keliling."]]},{"code":"B","title":"Keliling Segitiga","icon":"📖","questions":[["Segitiga dengan panjang sisi 7 cm, 8 cm, dan 9 cm memiliki keliling...",["24 cm","21 cm","27 cm"],0,"7 + 8 + 9 = 24 cm."],["Keliling segitiga sama sisi dengan sisi 12 cm adalah...",["24 cm","36 cm","48 cm"],1,"3 × 12 = 36 cm."],["Segitiga sama kaki memiliki alas 10 cm dan sisi kaki 8 cm. Kelilingnya adalah...",["26 cm","18 cm","28 cm"],0,"10 + 8 + 8 = 26 cm."],["Jika keliling segitiga sama sisi 45 cm, panjang tiap sisinya adalah...",["12 cm","15 cm","18 cm"],1,"45 ÷ 3 = 15 cm."],["Segitiga siku-siku dengan sisi 6 cm, 8 cm, dan 10 cm memiliki keliling...",["24 cm","48 cm","20 cm"],0,"6 + 8 + 10 = 24 cm."]]},{"code":"C","title":"Keliling Segi Empat","icon":"⚡","questions":[["Keliling persegi dengan panjang sisi 11 cm adalah...",["44 cm","22 cm","121 cm"],0,"K = 4 × 11 = 44 cm."],["Persegi panjang berukuran panjang 14 cm dan lebar 6 cm. Kelilingnya adalah...",["20 cm","40 cm","84 cm"],1,"K = 2 × (14 + 6) = 2 × 20 = 40 cm."],["Keliling belah ketupat dengan panjang sisi 9 cm adalah...",["18 cm","36 cm","81 cm"],1,"Keempat sisi belah ketupat sama panjang: 4 × 9 = 36 cm."],["Jika keliling sebuah persegi 60 cm, maka panjang sisinya adalah...",["15 cm","20 cm","12 cm"],0,"sisi = 60 ÷ 4 = 15 cm."],["Jajargenjang memiliki sisi 12 cm dan 8 cm. Kelilingnya adalah...",["20 cm","40 cm","96 cm"],1,"K = 2 × (12 + 8) = 40 cm."]]},{"code":"D","title":"Keliling Segi Banyak","icon":"🔥","questions":[["Segi lima beraturan memiliki panjang sisi 8 cm. Kelilingnya adalah...",["32 cm","40 cm","48 cm"],1,"5 × 8 = 40 cm."],["Segi enam beraturan memiliki panjang sisi 7 cm. Kelilingnya adalah...",["42 cm","35 cm","49 cm"],0,"6 × 7 = 42 cm."],["Segi delapan beraturan memiliki sisi 5 cm. Kelilingnya adalah...",["30 cm","40 cm","45 cm"],1,"8 × 5 = 40 cm."],["Keliling segi lima beraturan adalah 60 cm. Panjang tiap sisinya adalah...",["10 cm","12 cm","15 cm"],1,"60 ÷ 5 = 12 cm."],["Segi enam beraturan kelilingnya 54 cm. Panjang tiap sisinya adalah...",["8 cm","9 cm","6 cm"],1,"54 ÷ 6 = 9 cm."]]},{"code":"E","title":"Keliling Bangun Gabungan","icon":"🏆","questions":[["Saat menghitung keliling bangun gabungan, sisi yang berimpit di bagian dalam...",["Tidak dihitung","Dihitung dua kali","Dikalikan 2"],0,"Keliling hanya menjumlahkan sisi bagian terluar!"],["Dua persegi bersisi 5 cm ditempel bersebelahan membentuk persegi panjang 10 cm × 5 cm. Kelilingnya adalah...",["40 cm","30 cm","50 cm"],1,"K = 2 × (10 + 5) = 30 cm."],["Persegi bersisi 6 cm ditempeli segitiga sama sisi bersisi 6 cm di sisi atasnya. Keliling luar gabungannya adalah...",["30 cm","36 cm","24 cm"],0,"Ada 5 sisi luar masing-masing 6 cm: 5 × 6 = 30 cm."],["Tiga persegi bersisi 4 cm disusun sejajar membentuk persegi panjang 12 cm × 4 cm. Kelilingnya adalah...",["32 cm","48 cm","28 cm"],0,"K = 2 × (12 + 4) = 32 cm."],["Bangun huruf L memiliki sisi-sisi terluar 10 cm, 8 cm, 4 cm, 4 cm, 6 cm, 4 cm. Kelilingnya adalah...",["36 cm","32 cm","40 cm"],0,"10 + 8 + 4 + 4 + 6 + 4 = 36 cm."]]}]},{"id":"k5_b5","bab":"Bab 5","title":"Luas Daerah Bangun Datar","icon":"🟦","desc":"Konsep luas, luas daerah bangun datar, luas gabungan, dan hubungan keliling dengan luas.","guide":"<h4>Ringkasan Bab 5: Luas Daerah Bangun Datar</h4><ul><li><strong>A. Konsep Luas:</strong> Banyaknya persegi satuan yang menutupi permukaan bangun (satuan cm², m²).</li><li><strong>B. Rumus Luas:</strong> Persegi = s×s; Persegi Panjang = p×l; Segitiga = ½×a×t; Jajargenjang = a×t; Trapesium = ½×(a+b)×t.</li><li><strong>C. Luas Gabungan:</strong> Bagi menjadi beberapa bangun sederhana lalu jumlahkan luasnya.</li><li><strong>D. Hubungan Keliling &amp; Luas:</strong> Bangun dengan keliling sama bisa memiliki luas berbeda!</li></ul>","subChapters":[{"code":"A","title":"Konsep Luas Daerah Bangun Datar","icon":"⭐","questions":[["Satuan yang digunakan untuk menyatakan luas daerah adalah...",["cm² atau m²","cm atau m","kg atau gram"],0,"Luas dinyatakan dalam satuan persegi (cm², m²)."],["Sebuah bidang ditutupi tepat oleh 12 persegi satuan. Luas bidang tersebut adalah...",["12 persegi satuan","6 persegi satuan","24 persegi satuan"],0,"Luas sama dengan banyaknya persegi satuan yang menutupi bidang."],["Untuk memasang keramik di lantai kamar, kita harus menghitung...",["Keliling lantai","Luas lantai","Tinggi dinding"],1,"Keramik menutupi seluruh permukaan lantai, jadi yang dihitung adalah luas."],["Persegi panjang terdiri dari 4 baris dan 6 kolom persegi satuan. Luasnya adalah...",["10 persegi satuan","24 persegi satuan","20 persegi satuan"],1,"4 × 6 = 24 persegi satuan."],["1 meter persegi (1 m²) sama dengan berapa cm²?",["100 cm²","1.000 cm²","10.000 cm²"],2,"1 m = 100 cm, maka 1 m² = 100 × 100 = 10.000 cm²."]]},{"code":"B","title":"Luas Daerah Bangun Datar","icon":"📖","questions":[["Luas persegi dengan panjang sisi 9 cm adalah...",["36 cm²","81 cm²","18 cm²"],1,"L = 9 × 9 = 81 cm²."],["Luas persegi panjang dengan panjang 12 cm dan lebar 5 cm adalah...",["60 cm²","34 cm²","30 cm²"],0,"L = 12 × 5 = 60 cm²."],["Luas segitiga dengan alas 14 cm dan tinggi 6 cm adalah...",["84 cm²","42 cm²","20 cm²"],1,"L = ½ × 14 × 6 = 42 cm²."],["Luas jajargenjang dengan alas 10 cm dan tinggi 7 cm adalah...",["35 cm²","70 cm²","34 cm²"],1,"L = 10 × 7 = 70 cm²."],["Luas trapesium dengan sisi sejajar 8 cm & 12 cm dan tinggi 5 cm adalah...",["50 cm²","100 cm²","40 cm²"],0,"L = ½ × (8 + 12) × 5 = 10 × 5 = 50 cm²."]]},{"code":"C","title":"Luas Daerah Bangun Gabungan","icon":"⚡","questions":[["Cara termudah menghitung luas bangun gabungan adalah...",["Memecahnya menjadi bangun sederhana lalu menjumlahkan luasnya","Mengalikan semua sisinya","Mengukur kelilingnya saja"],0,"Pecah menjadi persegi/segitiga lalu jumlahkan luas masing-masing."],["Gabungan persegi bersisi 6 cm dan persegi panjang 8 cm × 4 cm memiliki luas total...",["68 cm²","56 cm²","48 cm²"],0,"36 + 32 = 68 cm²."],["Persegi bersisi 10 cm digabung dengan segitiga alas 10 cm & tinggi 4 cm. Luas totalnya adalah...",["120 cm²","140 cm²","110 cm²"],0,"100 + (½ × 10 × 4) = 100 + 20 = 120 cm²."],["Kertas 10 cm × 8 cm dipotong bagian tengahnya seluas 15 cm². Sisa luas kertas adalah...",["65 cm²","95 cm²","75 cm²"],0,"80 - 15 = 65 cm²."],["Dua persegi identik bersisi 5 cm digabung. Total luasnya adalah...",["25 cm²","50 cm²","40 cm²"],1,"2 × (5 × 5) = 50 cm²."]]},{"code":"D","title":"Hubungan Keliling dan Luas Daerah","icon":"🏆","questions":[["Persegi bersisi 4 cm (K=16 cm) dan persegi panjang 6 cm × 2 cm (K=16 cm). Manakah yang luasnya lebih besar?",["Persegi (16 cm²)","Persegi panjang (12 cm²)","Sama luasnya"],0,"Persegi 4×4=16 cm² lebih luas daripada 6×2=12 cm² meski kelilingnya sama!"],["Jika luas persegi adalah 49 cm², berapakah kelilingnya?",["28 cm","14 cm","24 cm"],0,"sisi = √49 = 7 cm, maka keliling = 4 × 7 = 28 cm."],["Jika keliling persegi adalah 24 cm, berapakah luasnya?",["36 cm²","24 cm²","48 cm²"],0,"sisi = 24 ÷ 4 = 6 cm, maka luas = 6 × 6 = 36 cm²."],["Apakah dua bangun dengan keliling sama PASTI memiliki luas yang sama?",["Ya, selalu sama","Tidak selalu sama","Selalu lebih kecil"],1,"Bangun dengan keliling sama dapat memiliki luas yang berbeda."],["Persegi panjang luasnya 30 cm² dan panjangnya 6 cm. Kelilingnya adalah...",["22 cm","11 cm","24 cm"],0,"lebar = 30 ÷ 6 = 5 cm, maka keliling = 2 × (6 + 5) = 22 cm."]]}]},{"id":"k5_b6","bab":"Bab 6","title":"Sudut","icon":"📐","desc":"Sudut siku-siku, pengertian sudut, mengukur & membandingkan sudut, dan melukis sudut.","guide":"<h4>Ringkasan Bab 6: Sudut</h4><ul><li><strong>A. Sudut Siku-Siku:</strong> Tepat 90°, seperti pojok buku atau meja.</li><li><strong>B. Pengertian Sudut:</strong> Daerah yang dibentuk oleh dua sinar garis yang bertemu pada satu titik sudut.</li><li><strong>C. Mengukur &amp; Membandingkan:</strong> Menggunakan busur derajat (Lancip &lt;90°, Siku-siku 90°, Tumpul &gt;90°, Lurus 180°).</li><li><strong>D. Melukis Sudut:</strong> Letakkan titik pusat busur di titik sudut, sejajarkan garis 0°, tandai derajat yang diinginkan, lalu tarik garis!</li></ul>","subChapters":[{"code":"A","title":"Sudut Siku-Siku","icon":"⭐","questions":[["Besar sudut siku-siku adalah tepat...",["90°","45°","180°"],0,"Sudut siku-siku berukuran tepat 90°."],["Benda berikut yang pojoknya membentuk sudut siku-siku adalah...",["Papan tulis persegi panjang","Bola basket","Topi kerucut"],0,"Keempat sudut persegi panjang adalah sudut siku-siku 90°."],["Berapa jumlah sudut siku-siku pada sebuah persegi?",["2 sudut","4 sudut","3 sudut"],1,"Keempat sudut persegi adalah siku-siku."],["Jarum jam menunjukkan pukul 09.00. Sudut terkecil yang terbentuk adalah...",["Sudut lancip","Sudut siku-siku","Sudut tumpul"],1,"Pukul 09.00 membentuk sudut tegak lurus 90° (siku-siku)."],["Dua garis yang saling berpotongan tegak lurus membentuk sudut...",["60°","90°","120°"],1,"Tegak lurus selalu membentuk sudut 90°."]]},{"code":"B","title":"Pengertian Sudut","icon":"📖","questions":[["Sudut dibentuk oleh dua sinar garis yang bertemu di satu...",["Titik sudut","Garis sejajar","Diagonal"],0,"Titik pertemuan dua kaki sudut disebut titik sudut."],["Dua sinar garis yang membentuk sebuah sudut disebut...",["Kaki sudut","Keliling sudut","Sisi sejajar"],0,"Dua sinar garis pembentuk sudut disebut kaki sudut."],["Pada sudut ∠ABC, huruf yang menunjukkan titik sudutnya adalah...",["A","B","C"],1,"Huruf yang berada di tengah (B) selalu merupakan titik sudut."],["Satuan baku untuk menyatakan besar sudut adalah...",["Sentimeter","Derajat (°)","Kilogram"],1,"Besar sudut diukur dalam derajat (°)."],["Sudut yang besarnya tepat 180° disebut sudut...",["Siku-siku","Lurus","Lancip"],1,"Sudut 180° membentuk garis lurus."]]},{"code":"C","title":"Mengukur dan Membandingkan Sudut","icon":"⚡","questions":[["Sudut yang besarnya 75° termasuk sudut...",["Lancip","Siku-siku","Tumpul"],0,"Karena 75° < 90°, maka termasuk sudut lancip."],["Sudut yang besarnya 135° termasuk sudut...",["Lancip","Tumpul","Lurus"],1,"Karena antara 90° dan 180°, termasuk sudut tumpul."],["Urutan jenis sudut dari yang paling kecil adalah...",["Lancip, Siku-siku, Tumpul","Siku-siku, Lancip, Tumpul","Tumpul, Siku-siku, Lancip"],0,"Lancip (<90°) < Siku-siku (90°) < Tumpul (>90°)."],["Besar sudut yang dibentuk jarum jam pukul 02.00 adalah...",["30°","60°","90°"],1,"Setiap 1 jam = 30°, maka pukul 02.00 = 2 × 30° = 60°."],["Jumlah ketiga sudut dalam sebuah segitiga selalu...",["90°","180°","360°"],1,"Total ketiga sudut dalam segitiga selalu tepat 180°."]]},{"code":"D","title":"Melukis Sudut","icon":"🏆","questions":[["Alat utama untuk melukis sudut 60° dengan tepat adalah...",["Busur derajat dan penggaris","Termometer","Timbangan"],0,"Gunakan busur derajat untuk menandai 60° dan penggaris untuk menarik kaki sudut."],["Langkah pertama saat melukis sudut menggunakan busur derajat adalah...",["Membuat satu garis kaki sudut dan titik sudut","Langsung mewarnai kertas","Mengukur berat busur"],0,"Buat garis kaki sudut awal sebagai acuan skala 0°."],["Saat meletakkan busur derajat, titik pusat busur harus tepat berada di...",["Titik sudut","Ujung kanan garis","Luar garis"],0,"Pusat busur harus berimpit dengan titik sudut agar akurat."],["Jika kamu melukis sudut 90° lalu membaginya tepat dua sama besar, hasilnya sudut...",["30°","45°","60°"],1,"90° ÷ 2 = 45°."],["Untuk melukis sudut tumpul, angka derajat yang harus kamu tandai pada busur adalah...",["Antara 91° sampai 179°","Antara 1° sampai 89°","Tepat 90°"],0,"Sudut tumpul memiliki ukuran lebih dari 90° dan kurang dari 180°."]]}]},{"id":"k5_b7","bab":"Bab 7","title":"Membandingkan Ciri-Ciri Bangun Datar","icon":"🔷","desc":"Membandingkan ciri-ciri berbagai jenis segitiga serta ciri-ciri berbagai bangun segi empat.","guide":"<h4>Ringkasan Bab 7: Ciri-Ciri Bangun Datar</h4><ul><li><strong>A. Segitiga:</strong> Berdasarkan sisi (Sama Sisi, Sama Kaki, Sembarang) dan berdasarkan sudut (Lancip, Siku-siku, Tumpul).</li><li><strong>B. Segi Empat:</strong> Persegi, Persegi Panjang, Jajargenjang, Belah Ketupat, Layang-Layang, dan Trapesium.</li></ul>","subChapters":[{"code":"A","title":"Membandingkan Ciri-Ciri Segitiga","icon":"⭐","questions":[["Segitiga yang ketiga sisinya sama panjang dan ketiga sudutnya 60° adalah...",["Segitiga sama sisi","Segitiga sama kaki","Segitiga sembarang"],0,"Segitiga sama sisi memiliki 3 sisi sama panjang dan 3 sudut 60°."],["Segitiga yang memiliki tepat dua sisi sama panjang disebut...",["Segitiga sama sisi","Segitiga sama kaki","Segitiga tumpul"],1,"Segitiga sama kaki punya 2 sisi kaki sama panjang dan 2 sudut alas sama besar."],["Segitiga yang salah satu sudutnya tepat 90° disebut...",["Segitiga lancip","Segitiga siku-siku","Segitiga sama sisi"],1,"Adanya satu sudut 90° menjadikannya segitiga siku-siku."],["Segitiga yang ketiga sisinya berbeda panjang disebut...",["Segitiga sembarang","Segitiga sama kaki","Segitiga sama sisi"],0,"Ketiga sisi tidak sama panjang = segitiga sembarang."],["Banyaknya sumbu simetri pada segitiga sama kaki adalah...",["1 sumbu","2 sumbu","3 sumbu"],0,"Segitiga sama kaki hanya memiliki 1 sumbu simetri lipat."]]},{"code":"B","title":"Membandingkan Ciri-Ciri Segi Empat","icon":"🏆","questions":[["Segi empat yang keempat sisinya sama panjang dan keempat sudutnya 90° adalah...",["Persegi","Jajargenjang","Trapesium"],0,"Hanya persegi yang keempat sisinya sama panjang DAN semua sudutnya siku-siku."],["Bangun segi empat yang hanya memiliki SEPASANG sisi sejajar adalah...",["Trapesium","Persegi panjang","Belah ketupat"],0,"Trapesium dicirikan oleh tepat 1 pasang sisi yang sejajar."],["Segi empat yang keempat sisinya sama panjang tetapi sudutnya TIDAK harus 90° adalah...",["Belah ketupat","Persegi panjang","Trapesium"],0,"Belah ketupat memiliki 4 sisi sama panjang dan diagonal berpotongan tegak lurus."],["Segi empat yang memiliki dua pasang sisi berdekatan sama panjang adalah...",["Layang-layang","Jajargenjang","Persegi panjang"],0,"Layang-layang punya 2 pasang sisi berdekatan sama panjang."],["Jumlah keempat sudut dalam setiap bangun segi empat selalu...",["180°","360°","270°"],1,"Total sudut dalam semua bangun segi empat adalah 360°."]]}]},{"id":"k5_b8","bab":"Bab 8","title":"Data","icon":"📊","desc":"Mengumpulkan data, membaca & membuat piktogram, serta membaca & membuat diagram batang.","guide":"<h4>Ringkasan Bab 8: Data</h4><ul><li><strong>A. Mengumpulkan Data:</strong> Melalui wawancara, kuesioner, pencatatan langsung, atau turus (tally).</li><li><strong>B. Piktogram:</strong> Diagram gambar di mana 1 simbol gambar mewakili jumlah tertentu (misal 1 gambar = 5 siswa).</li><li><strong>C. Diagram Batang:</strong> Menyajikan frekuensi data menggunakan batang vertikal atau horizontal sesuai skala sumbu.</li></ul>","subChapters":[{"code":"A","title":"Mengumpulkan Data","icon":"⭐","questions":[["Tanda garis tegak berkelompok lima (|||| dengan garis miring) saat menghitung data disebut...",["Turus","Skala","Piktogram"],0,"Turus memudahkan pencacahan data dalam kelompok 5."],["Cara mengumpulkan data dengan menanyakan langsung ke teman sekelas disebut...",["Wawancara","Mengukur berat","Menggambar"],0,"Tanya jawab langsung adalah metode wawancara."],["Dari data nilai 8, 9, 8, 7, 8, 10, frekuensi (banyaknya) nilai 8 adalah...",["2 kali","3 kali","4 kali"],1,"Nilai 8 muncul sebanyak 3 kali."],["Data: Apel 6, Jeruk 9, Mangga 5. Buah yang paling banyak disukai adalah...",["Apel","Jeruk","Mangga"],1,"Jeruk memiliki jumlah terbanyak (9)."],["Total seluruh siswa dari data hobi: Membaca 8, Melukis 7, Olahraga 10 adalah...",["25 siswa","20 siswa","24 siswa"],0,"8 + 7 + 10 = 25 siswa."]]},{"code":"B","title":"Piktogram","icon":"⚡","questions":[["Diagram yang menyajikan data menggunakan simbol gambar disebut...",["Piktogram","Diagram garis","Histogram"],0,"Piktogram (diagram gambar) memakai ikon gambar untuk mewakili jumlah data."],["Jika 1 gambar buku mewakili 5 buku, maka 4 gambar buku artinya...",["9 buku","20 buku","25 buku"],1,"4 × 5 = 20 buku."],["Jika 1 gambar bintang mewakili 10 siswa, untuk menyatakan 30 siswa dibutuhkan...",["3 gambar bintang","4 gambar bintang","30 gambar bintang"],0,"30 ÷ 10 = 3 gambar bintang."],["Jika 1 gambar apel mewakili 4 buah, maka setengah gambar apel mewakili...",["1 buah","2 buah","3 buah"],1,"½ × 4 = 2 buah apel."],["Kelas 5A punya 5 ikon anak (1 ikon = 6 siswa). Jumlah siswa Kelas 5A adalah...",["30 siswa","11 siswa","25 siswa"],0,"5 × 6 = 30 siswa."]]},{"code":"C","title":"Diagram Batang","icon":"🏆","questions":[["Pada diagram batang vertikal, tinggi batang menunjukkan...",["Banyaknya data (frekuensi)","Warna kesukaan","Nama hari"],0,"Semakin tinggi batang, semakin banyak jumlah datanya."],["Batang Senin = 12, Selasa = 18, Rabu = 15. Hari dengan pengunjung terbanyak adalah...",["Senin","Selasa","Rabu"],1,"Selasa paling tinggi (18)."],["Selisih antara batang tertinggi (20) dan terendah (8) adalah...",["12","28","10"],0,"Selisih = 20 - 8 = 12."],["Jika skala sumbu tegak lompat 5 (0, 5, 10, 15, 20), titik tengah antara 10 dan 15 menunjukkan...",["12 atau 12,5","18","5"],0,"Tepat di tengah antara 10 dan 15 adalah 12,5."],["Data ekstrakurikuler: Pramuka 15, Futsal 10, Tari 5. Total seluruh peserta adalah...",["30 siswa","25 siswa","35 siswa"],0,"15 + 10 + 5 = 30 siswa."]]}]},{"id":"k5_b9","bab":"Bab 9","title":"Bilangan Cacah Sampai 1.000.000","icon":"🚀","desc":"Membaca, menulis & nilai tempat, mengurutkan & membandingkan, serta komposisi & dekomposisi sampai 1.000.000.","guide":"<h4>Ringkasan Bab 9: Bilangan Cacah Sampai 1.000.000</h4><ul><li><strong>A. Nilai Tempat:</strong> Jutaan, ratus ribuan, puluh ribuan, ribuan, ratusan, puluhan, satuan.</li><li><strong>B. Membandingkan &amp; Mengurutkan:</strong> Cek mulai dari ratus ribuan, lalu puluh ribuan, dst.</li><li><strong>C. Komposisi &amp; Dekomposisi:</strong> Menyusun &amp; menguraikan bilangan 6 digit hingga 1.000.000.</li></ul>","subChapters":[{"code":"A","title":"Membaca, Menulis & Nilai Tempat Sampai 1.000.000","icon":"⭐","questions":[["Lambang bilangan dari \"tiga ratus lima puluh ribu\" adalah...",["350.000","35.000","3.500.000"],0,"Tiga ratus lima puluh ribu memiliki 6 angka: 350.000."],["Angka 4 pada bilangan 475.200 menempati nilai tempat...",["Puluh ribuan","Ratus ribuan","Jutaan"],1,"Digit ke-6 dari kanan adalah ratus ribuan (400.000)."],["Bilangan 1.000.000 memiliki berapa banyak angka nol?",["5 nol","6 nol","7 nol"],1,"Satu juta ditulis 1 diikuti 6 angka nol: 1.000.000."],["Nilai angka 8 pada bilangan 682.500 adalah...",["8.000","80.000","800.000"],1,"Angka 8 di puluh ribuan nilainya 80.000."],["Bilangan 504.300 dibaca...",["Lima ratus empat ribu tiga ratus","Lima puluh empat ribu tiga ratus","Lima ratus empat puluh ribu tiga ratus"],0,"504.300 = lima ratus empat ribu tiga ratus."]]},{"code":"B","title":"Mengurutkan & Membandingkan Sampai 1.000.000","icon":"⚡","questions":[["Tanda perbandingan yang tepat untuk 625.000 ... 652.000 adalah...",[">","<","="],1,"Puluh ribuan 2 < 5, sehingga 625.000 < 652.000."],["Manakah bilangan yang PALING BESAR?",["899.000","901.000","890.999"],1,"Ratus ribuan 9 paling besar -> 901.000."],["Urutan dari terbesar ke terkecil: 250.000, 520.000, 205.000 adalah...",["520.000, 250.000, 205.000","205.000, 250.000, 520.000","520.000, 205.000, 250.000"],0,"520 ribu > 250 ribu > 205 ribu."],["Bilangan tepat sebelum 1.000.000 adalah...",["999.999","999.000","900.000"],0,"1.000.000 - 1 = 999.999."],["Tanda yang tepat untuk 410.500 ... 410.050 adalah...",[">","<","="],0,"Ratusannya 5 > 0, maka 410.500 > 410.050."]]},{"code":"C","title":"Komposisi & Dekomposisi Sampai 1.000.000","icon":"🏆","questions":[["Hasil komposisi dari 400.000 + 50.000 + 6.000 + 200 adalah...",["456.200","450.620","465.200"],0,"400.000 + 50.000 + 6.000 + 200 = 456.200."],["Dekomposisi dari 708.500 adalah...",["700.000 + 8.000 + 500","700.000 + 80.000 + 500","70.000 + 8.000 + 500"],0,"7 ratus ribuan + 8 ribuan + 5 ratusan = 708.500."],["5 lembar Rp100.000 + 4 lembar Rp50.000 sama dengan...",["Rp700.000","Rp650.000","Rp540.000"],0,"500.000 + 200.000 = Rp700.000."],["Jika 850.000 diuraikan menjadi 800.000 + n, maka nilai n adalah...",["5.000","50.000","500"],1,"850.000 - 800.000 = 50.000."],["9 ratus ribuan + 9 puluh ribuan + 10 ribuan sama dengan...",["1.000.000","990.000","910.000"],0,"900.000 + 90.000 + 10.000 = 1.000.000!"]]}]}]},"Kelas 6 SD":{"grade":"Kelas 6 SD","world":"Dunia 3 · Zona Master","icon":"👑","chapters":[{"id":"k6_b1","bab":"Bab 1","title":"Bilangan Bulat","icon":"🧮","desc":"Sifat-sifat operasi hitung, perpangkatan & akar pangkat tiga, menentukan FPB & KPK, dan Latihan Bab 1.","guide":"<h4>Ringkasan Bab 1: Bilangan Bulat</h4><ul><li><strong>A. Sifat Operasi Hitung:</strong> Komutatif, Asosiatif, Distributif, serta aturan tanda perkalian/pembagian bilangan bulat (+ × - = -, - × - = +).</li><li><strong>B. Pangkat &amp; Akar Pangkat Tiga:</strong> a³ = a × a × a; ∛(a³) = a (contoh: 4³ = 64, ∛125 = 5).</li><li><strong>C. FPB &amp; KPK:</strong> Menggunakan faktorisasi prima untuk 2 atau 3 bilangan.</li></ul>","subChapters":[{"code":"A","title":"Sifat-Sifat Operasi Hitung","icon":"⭐","questions":[["Hasil dari (-6) × 4 adalah...",["-24","24","-10"],0,"Negatif dikali positif menghasilkan negatif: -24."],["Hasil dari (-5) × (-7) adalah...",["-35","35","-12"],1,"Negatif dikali negatif menghasilkan positif: 35."],["Bentuk distributif dari 8 × (20 - 3) adalah...",["(8 × 20) - (8 × 3)","8 × 20 - 3","(8 - 20) × 3"],0,"Distributif terhadap pengurangan: (8 × 20) - (8 × 3) = 136."],["Hasil dari (-36) ÷ 9 adalah...",["4","-4","-27"],1,"Negatif dibagi positif hasilnya negatif: -4."],["Hasil dari 12 + (-8) × 2 adalah...",["8","-4","4"],1,"Kerjakan perkalian dulu: (-8) × 2 = -16, lalu 12 + (-16) = -4."]]},{"code":"B","title":"Perpangkatan & Akar Pangkat Tiga","icon":"📖","questions":[["Hasil dari 4³ (empat pangkat tiga) adalah...",["12","16","64"],2,"4³ = 4 × 4 × 4 = 64."],["Hasil dari ∛125 (akar pangkat tiga dari 125) adalah...",["5","15","25"],0,"Karena 5 × 5 × 5 = 125, maka ∛125 = 5."],["Hasil dari 6³ adalah...",["36","216","180"],1,"6 × 6 × 6 = 216."],["Hasil dari ∛1.000 adalah...",["10","100","20"],0,"10 × 10 × 10 = 1.000, maka ∛1.000 = 10."],["Hasil dari 3³ + 2³ adalah...",["15","35","125"],1,"27 + 8 = 35."]]},{"code":"C","title":"Menentukan FPB dan KPK","icon":"⚡","questions":[["FPB dari 24, 36, dan 48 adalah...",["6","12","24"],1,"12 adalah faktor terbesar yang membagi habis 24, 36, dan 48."],["KPK dari 12, 15, dan 20 adalah...",["30","60","120"],1,"60 habis dibagi 12 (5), 15 (4), dan 20 (3)."],["Faktorisasi prima dari 36 adalah...",["2² × 3²","2³ × 3","4 × 9"],0,"36 = 4 × 9 = 2² × 3²."],["Tiga lampu berkedip tiap 4, 6, dan 8 detik. Kapan ketiganya berkedip bersamaan?",["12 detik","24 detik","48 detik"],1,"KPK dari 4, 6, dan 8 adalah 24 detik."],["Ada 40 apel dan 60 jeruk dibagi dalam parsel sama rata. Maksimal berapa parsel?",["10 parsel","20 parsel","15 parsel"],1,"FPB dari 40 dan 60 adalah 20 parsel."]]},{"code":"★","title":"Latihan Bab 1 (Evaluasi)","icon":"🏆","questions":[["Hasil dari 5³ - ∛64 adalah...",["121","117","129"],0,"125 - 4 = 121."],["Hasil dari (-48) ÷ (-6) + 12 adalah...",["4","20","-20"],1,"(-48) ÷ (-6) = 8, lalu 8 + 12 = 20."],["Sebuah kubus volumenya 343 cm³. Panjang rusuk kubus tersebut adalah...",["6 cm","7 cm","8 cm"],1,"∛343 = 7 cm karena 7 × 7 × 7 = 343."],["KPK dari 18 dan 24 adalah...",["36","72","48"],1,"18 = 2×3² dan 24 = 2³×3 -> KPK = 2³×3² = 72."],["FPB dari 30 dan 45 adalah...",["5","15","10"],1,"30 = 2×3×5 dan 45 = 3²×5 -> FPB = 3×5 = 15."]]}]},{"id":"k6_b2","bab":"Bab 2","title":"Satuan Volume dan Debit","icon":"💧","desc":"Konversi satuan volume (m³, dm³/liter, cm³/cc), satuan debit, dan Latihan Bab 2.","guide":"<h4>Ringkasan Bab 2: Satuan Volume &amp; Debit</h4><ul><li><strong>A. Satuan Volume:</strong> Tangga kubik (km³..mm³) tiap turun 1 tangga ×1.000, naik ÷1.000. Hubungan penting: <strong>1 dm³ = 1 liter</strong>, <strong>1 cm³ = 1 ml = 1 cc</strong>, <strong>1 m³ = 1.000 liter</strong>.</li><li><strong>B. Satuan Debit:</strong> Debit (D) = Volume (V) ÷ Waktu (W). Volume = D × W. Waktu = V ÷ D.</li></ul>","subChapters":[{"code":"A","title":"Satuan Volume","icon":"⭐","questions":[["1 dm³ sama dengan berapa liter?",["1 liter","10 liter","1.000 liter"],0,"1 dm³ tepat sama dengan 1 liter!"],["2 m³ sama dengan berapa liter (dm³)?",["200 liter","2.000 liter","20 liter"],1,"Turun 1 tangga kubik (×1.000): 2 × 1.000 = 2.000 liter."],["3 liter sama dengan berapa cm³ (ml)?",["300 cm³","3.000 cm³","30 cm³"],1,"1 liter = 1.000 ml = 1.000 cm³, jadi 3 liter = 3.000 cm³."],["5.000 cm³ sama dengan berapa liter?",["5 liter","50 liter","0,5 liter"],0,"5.000 ÷ 1.000 = 5 dm³ = 5 liter."],["1.500 ml + 2 liter sama dengan berapa liter?",["3,5 liter","1.502 liter","2,5 liter"],0,"1,5 liter + 2 liter = 3,5 liter."]]},{"code":"B","title":"Satuan Debit","icon":"⚡","questions":[["Rumus untuk menghitung Debit air adalah...",["Volume ÷ Waktu","Volume × Waktu","Waktu ÷ Volume"],0,"Debit = Volume ÷ Waktu."],["Air sebanyak 60 liter mengalir dalam 3 menit. Debitnya adalah...",["20 liter/menit","180 liter/menit","30 liter/menit"],0,"60 ÷ 3 = 20 liter/menit."],["Debit keran 5 liter/menit. Dalam 8 menit, volume air yang keluar adalah...",["40 liter","13 liter","35 liter"],0,"Volume = Debit × Waktu = 5 × 8 = 40 liter."],["Debit 120 liter/menit sama dengan berapa liter/detik?",["2 liter/detik","20 liter/detik","60 liter/detik"],0,"1 menit = 60 detik, maka 120 ÷ 60 = 2 liter/detik."],["Bak 100 liter diisi keran berdebit 25 liter/menit. Waktu yang dibutuhkan adalah...",["4 menit","5 menit","25 menit"],0,"Waktu = Volume ÷ Debit = 100 ÷ 25 = 4 menit."]]},{"code":"★","title":"Latihan Bab 2 (Evaluasi)","icon":"🏆","questions":[["4.000 ml + 3 dm³ sama dengan berapa liter?",["7 liter","43 liter","70 liter"],0,"4 liter + 3 liter = 7 liter."],["Keran mengalirkan 240 liter dalam 4 menit. Debitnya adalah...",["60 liter/menit","40 liter/menit","80 liter/menit"],0,"240 ÷ 4 = 60 liter/menit."],["Debit 3 liter/detik selama 1 menit menghasilkan volume...",["180 liter","30 liter","63 liter"],0,"3 liter/detik × 60 detik = 180 liter."],["Kolam 600 liter diisi selang berdebit 30 liter/menit. Kolam penuh dalam...",["20 menit","15 menit","30 menit"],0,"600 ÷ 30 = 20 menit."],["0,5 m³ sama dengan berapa liter?",["50 liter","500 liter","5.000 liter"],1,"0,5 × 1.000 = 500 liter."]]}]},{"id":"k6_b3","bab":"Bab 3","title":"Bangun Datar dan Bangun Ruang","icon":"📦","desc":"Luas bangun datar (termasuk lingkaran), volume & luas permukaan bangun ruang, serta Latihan Bab 3.","guide":"<h4>Ringkasan Bab 3: Bangun Datar &amp; Bangun Ruang</h4><ul><li><strong>A. Luas Bangun Datar:</strong> Lingkaran L = π × r² (π = 22/7 atau 3,14), Layang-layang/Belah Ketupat L = ½ × d1 × d2, Trapesium L = ½ × (a+b) × t.</li><li><strong>B. Bangun Ruang:</strong> Prisma V = Luas Alas × t; Tabung V = π × r² × t; Kubus V = s³; Balok V = p × l × t.</li></ul>","subChapters":[{"code":"A","title":"Luas Bangun Datar","icon":"⭐","questions":[["Luas lingkaran berjari-jari 7 cm (π = 22/7) adalah...",["44 cm²","154 cm²","77 cm²"],1,"L = 22/7 × 7 × 7 = 154 cm²."],["Luas belah ketupat dengan diagonal 10 cm dan 8 cm adalah...",["40 cm²","80 cm²","18 cm²"],0,"L = ½ × 10 × 8 = 40 cm²."],["Luas lingkaran berjari-jari 10 cm (π = 3,14) adalah...",["31,4 cm²","314 cm²","62,8 cm²"],1,"L = 3,14 × 10 × 10 = 314 cm²."],["Luas trapesium sisi sejajar 10 cm & 14 cm dengan tinggi 6 cm adalah...",["72 cm²","144 cm²","60 cm²"],0,"L = ½ × (10 + 14) × 6 = 12 × 6 = 72 cm²."],["Jika diameter lingkaran 14 cm, maka panjang jari-jarinya (r) adalah...",["7 cm","28 cm","14 cm"],0,"Jari-jari = ½ × diameter = 14 ÷ 2 = 7 cm."]]},{"code":"B","title":"Bangun Ruang","icon":"⚡","questions":[["Volume tabung dengan jari-jari 7 cm dan tinggi 10 cm (π = 22/7) adalah...",["1.540 cm³","770 cm³","440 cm³"],0,"V = π × r² × t = 154 × 10 = 1.540 cm³."],["Volume prisma segitiga dengan luas alas 24 cm² dan tinggi 10 cm adalah...",["240 cm³","120 cm³","34 cm³"],0,"Volume prisma = Luas Alas × tinggi = 24 × 10 = 240 cm³."],["Volume balok berukuran 12 cm × 5 cm × 4 cm adalah...",["240 cm³","120 cm³","210 cm³"],0,"12 × 5 × 4 = 240 cm³."],["Volume kubus dengan rusuk 8 cm adalah...",["64 cm³","512 cm³","256 cm³"],1,"8 × 8 × 8 = 512 cm³."],["Rumus volume tabung adalah...",["π × r² × t","2 × π × r","⅓ × s³"],0,"Tabung = Luas alas lingkaran (πr²) × tinggi (t)."]]},{"code":"★","title":"Latihan Bab 3 (Evaluasi)","icon":"🏆","questions":[["Luas setengah lingkaran berjari-jari 7 cm adalah...",["77 cm²","154 cm²","44 cm²"],0,"½ × 154 = 77 cm²."],["Prisma segitiga alas 6 cm, tinggi segitiga 4 cm, tinggi prisma 10 cm. Volumenya...",["120 cm³","240 cm³","60 cm³"],0,"Luas alas = ½×6×4 = 12 cm², V = 12 × 10 = 120 cm³."],["Tabung luas alasnya 100 cm² dan tingginya 15 cm. Volumenya adalah...",["1.500 cm³","115 cm³","750 cm³"],0,"100 × 15 = 1.500 cm³."],["Luas layang-layang dengan diagonal 12 cm dan 9 cm adalah...",["54 cm²","108 cm²","42 cm²"],0,"½ × 12 × 9 = 54 cm²."],["Keliling lingkaran berdiameter 14 cm (π = 22/7) adalah...",["44 cm","22 cm","88 cm"],0,"K = π × d = 22/7 × 14 = 44 cm."]]}]},{"id":"k6_b4","bab":"Bab 4","title":"Pengumpulan dan Penyajian Data","icon":"📈","desc":"Mengumpulkan & menyajikan data (tabel, diagram batang, garis, lingkaran), menafsirkan data, dan Latihan Bab 4.","guide":"<h4>Ringkasan Bab 4: Pengumpulan &amp; Penyajian Data</h4><ul><li><strong>A. Menyajikan Data:</strong> Tabel frekuensi, Diagram Batang, Diagram Garis (cocok untuk perkembangan dari waktu ke waktu), dan Diagram Lingkaran (100% atau 360°).</li><li><strong>B. Menafsirkan Data:</strong> Membaca nilai tertinggi, terendah, selisih, dan persentase bagian pada diagram lingkaran.</li></ul>","subChapters":[{"code":"A","title":"Mengumpulkan dan Menyajikan Data","icon":"⭐","questions":[["Diagram yang paling cocok untuk menyajikan perubahan suhu tubuh dari pagi hingga malam adalah...",["Diagram garis","Diagram lingkaran","Piktogram"],0,"Diagram garis paling baik menampilkan perubahan data dari waktu ke waktu."],["Satu lingkaran penuh pada diagram lingkaran persen bernilai...",["100%","180%","360%"],0,"Total seluruh persentase pada diagram lingkaran selalu 100%."],["Satu lingkaran penuh pada diagram lingkaran derajat bernilai...",["180°","360°","100°"],1,"Satu putaran lingkaran penuh adalah 360°."],["Jika 25% siswa suka Futsal dari total 40 siswa, jumlah siswa yang suka Futsal adalah...",["10 siswa","15 siswa","20 siswa"],0,"25% × 40 = ¼ × 40 = 10 siswa."],["Besar sudut 90° pada diagram lingkaran sama dengan berapa persen?",["25%","50%","30%"],0,"90°/360° × 100% = ¼ × 100% = 25%."]]},{"code":"B","title":"Menafsirkan Data","icon":"⚡","questions":[["Diagram lingkaran panen: Padi 50%, Jagung 30%, sisanya Kedelai. Persentase Kedelai adalah...",["20%","25%","15%"],0,"100% - (50% + 30%) = 20%."],["Dari 200 ton panen, 50% adalah Padi. Berat panen Padi adalah...",["50 ton","100 ton","150 ton"],1,"50% × 200 = 100 ton."],["Nilai ulangan kelas 6: nilai 6 (3 anak), nilai 7 (5 anak), nilai 8 (10 anak), nilai 9 (2 anak). Nilai terbanyak adalah...",["Nilai 8","Nilai 9","Nilai 7"],0,"Nilai 8 diperoleh 10 anak (paling banyak)."],["Pada data di atas, banyaknya siswa yang mendapat nilai di atas 7 adalah...",["12 anak","10 anak","17 anak"],0,"Nilai di atas 7 = nilai 8 (10) + nilai 9 (2) = 12 anak."],["Penjualan Senin 30 buku, Selasa 45 buku. Kenaikan penjualan dari Senin ke Selasa adalah...",["15 buku","75 buku","25 buku"],0,"45 - 30 = 15 buku."]]},{"code":"★","title":"Latihan Bab 4 (Evaluasi)","icon":"🏆","questions":[["Diagram lingkaran: 180° menunjukkan hobi Membaca. Persentase hobi Membaca adalah...",["50%","25%","40%"],0,"180°/360° = ½ = 50%."],["Dari 60 siswa, 20% ikut Pramuka. Banyak siswa Pramuka adalah...",["12 siswa","20 siswa","15 siswa"],0,"20/100 × 60 = 12 siswa."],["Data berat badan (kg): 32, 35, 30, 38, 34. Selisih berat tertinggi dan terendah adalah...",["8 kg","6 kg","4 kg"],0,"38 - 30 = 8 kg."],["Pada diagram batang, total pengunjung 3 hari adalah 120 orang. Hari 1 = 40, Hari 2 = 35. Hari 3 adalah...",["45 orang","55 orang","35 orang"],0,"120 - (40 + 35) = 45 orang."],["Besar sudut untuk bagian 10% pada diagram lingkaran adalah...",["36°","10°","45°"],0,"10% × 360° = 36°."]]}]},{"id":"k6_b5","bab":"Bab 5","title":"Pecahan","icon":"🍕","desc":"Pecahan senilai, menyederhanakan, mengurutkan, bentuk desimal, nilai pecahan, operasi hitung, campuran, perbandingan, & Latihan Bab 5.","guide":"<h4>Ringkasan Bab 5: Pecahan &amp; Perbandingan</h4><ul><li><strong>A–D:</strong> Pecahan senilai, menyederhanakan dengan FPB, mengurutkan, serta mengubah pecahan ke desimal (pembilang ÷ penyebut).</li><li><strong>E–G:</strong> Nilai pecahan dari suatu bilangan (a/b × N), perkalian (atas×atas / bawah×bawah), pembagian (balik pecahan kedua lalu kali), dan operasi campuran.</li><li><strong>H. Perbandingan:</strong> Rasio a : b dan skala peta (Skala = Jarak Peta : Jarak Sebenarnya).</li></ul>","subChapters":[{"code":"A","title":"Pecahan yang Senilai","icon":"⭐","questions":[["Pecahan yang senilai dengan 3/5 adalah...",["6/10","6/15","9/10"],0,"3/5 × 2/2 = 6/10."],["Nilai n agar 2/7 = n/21 adalah...",["4","6","8"],1,"Penyebut dikali 3 (7×3=21), maka pembilang 2×3 = 6."],["Pecahan berikut yang senilai dengan 4/6 adalah...",["2/3","3/4","1/3"],0,"4/6 dibagi 2/2 menjadi 2/3."],["Nilai x agar 5/8 = 15/x adalah...",["16","24","32"],1,"Pembilang dikali 3 (5×3=15), maka penyebut 8×3 = 24."],["Manakah pecahan yang TIDAK senilai dengan 1/3?",["2/6","3/9","4/10"],2,"4/10 = 2/5, bukan 1/3."]]},{"code":"B","title":"Menyederhanakan Pecahan","icon":"📖","questions":[["Bentuk paling sederhana dari 12/18 adalah...",["2/3","3/4","4/6"],0,"Bagi pembilang dan penyebut dengan FPB(12,18)=6 -> 2/3."],["Bentuk paling sederhana dari 15/25 adalah...",["3/5","5/3","1/5"],0,"Bagi dengan 5 -> 3/5."],["Bentuk paling sederhana dari 20/32 adalah...",["5/8","4/8","10/16"],0,"Bagi dengan FPB = 4 -> 5/8."],["Bentuk paling sederhana dari 14/21 adalah...",["2/3","3/4","1/2"],0,"Bagi dengan 7 -> 2/3."],["Bentuk paling sederhana dari 24/36 adalah...",["2/3","3/4","4/9"],0,"Bagi dengan 12 -> 2/3."]]},{"code":"C","title":"Mengurutkan Pecahan","icon":"⚡","questions":[["Urutan dari terkecil ke terbesar: 0,5; 1/4; 75% adalah...",["1/4; 0,5; 75%","0,5; 1/4; 75%","75%; 0,5; 1/4"],0,"Dalam desimal: 0,25 < 0,50 < 0,75."],["Urutan dari terbesar: 2/3, 1/2, 5/6 adalah...",["5/6, 2/3, 1/2","2/3, 5/6, 1/2","1/2, 2/3, 5/6"],0,"Dalam perenam: 5/6 > 4/6 > 3/6."],["Tanda yang tepat untuk 0,6 ... 3/5 adalah...",[">","<","="],2,"3/5 = 6/10 = 0,6, jadi sama besar (=)."],["Manakah yang nilainya PALING KECIL?",["0,4","1/2","35%"],2,"35% = 0,35 < 0,40 < 0,50."],["Urutan dari terkecil: 2/5, 1/2, 3/10 adalah...",["3/10, 2/5, 1/2","2/5, 3/10, 1/2","1/2, 2/5, 3/10"],0,"Dalam persepuluh: 3/10 < 4/10 < 5/10."]]},{"code":"D","title":"Mengubah Pecahan ke Bentuk Desimal","icon":"🔥","questions":[["Bentuk desimal dari 3/4 adalah...",["0,75","0,34","0,5"],0,"3 ÷ 4 = 0,75 (atau 75/100)."],["Bentuk desimal dari 2/5 adalah...",["0,25","0,4","0,2"],1,"2/5 = 4/10 = 0,4."],["Bentuk desimal dari 1/8 adalah...",["0,125","0,18","0,25"],0,"1 ÷ 8 = 0,125."],["Bentuk desimal dari 7/20 adalah...",["0,35","0,72","0,27"],0,"7/20 = 35/100 = 0,35."],["Bentuk pecahan paling sederhana dari 0,6 adalah...",["3/5","6/100","2/3"],0,"0,6 = 6/10 = 3/5."]]},{"code":"E","title":"Nilai Pecahan Suatu Bilangan","icon":"⭐","questions":[["Nilai dari 2/5 bagian dari 30 adalah...",["12","15","10"],0,"(2 × 30) ÷ 5 = 60 ÷ 5 = 12."],["Nilai dari 3/4 bagian dari 40 siswa adalah...",["30 siswa","25 siswa","20 siswa"],0,"3/4 × 40 = 3 × 10 = 30 siswa."],["25% dari Rp80.000 adalah...",["Rp20.000","Rp25.000","Rp16.000"],0,"¼ × 80.000 = Rp20.000."],["Nilai dari 2/3 dari 1 lusin (12 buah) adalah...",["8 buah","6 buah","9 buah"],0,"2/3 × 12 = 8 buah."],["0,5 dari 60 menit sama dengan...",["30 menit","20 menit","45 menit"],0,"½ × 60 = 30 menit."]]},{"code":"F","title":"Operasi Hitung pada Pecahan","icon":"📖","questions":[["Hasil dari 2/3 × 3/5 adalah...",["2/5","5/8","6/8"],0,"6/15 disederhanakan menjadi 2/5."],["Hasil dari 4/5 ÷ 2/5 adalah...",["2","8/25","1/2"],0,"4/5 × 5/2 = 20/10 = 2."],["Hasil dari 1/2 ÷ 1/4 adalah...",["2","1/8","4"],0,"1/2 × 4/1 = 4/2 = 2."],["Hasil dari 0,4 × 0,5 adalah...",["0,2","2,0","0,02"],0,"4/10 × 5/10 = 20/100 = 0,2."],["Hasil dari 3/4 × 8 adalah...",["6","4","12"],0,"(3 × 8) ÷ 4 = 24 ÷ 4 = 6."]]},{"code":"G","title":"Operasi Hitung Campuran Pecahan","icon":"⚡","questions":[["Hasil dari 1/2 + 1/4 × 2 adalah...",["1","1 1/2","3/4"],0,"Kerjakan perkalian dulu: 1/4 × 2 = 1/2, lalu 1/2 + 1/2 = 1."],["Hasil dari (1/2 + 1/4) × 4 adalah...",["3","2","4"],0,"3/4 × 4 = 3."],["Hasil dari 2 - 0,5 × 2 adalah...",["1","3","0,5"],0,"0,5 × 2 = 1, lalu 2 - 1 = 1."],["Hasil dari 3/4 + 0,25 - 1/2 adalah...",["0,5","1","0,25"],0,"0,75 + 0,25 - 0,5 = 0,5."],["Hasil dari 50% + 1/4 adalah...",["0,75","0,55","0,6"],0,"0,5 + 0,25 = 0,75 (atau 75%)."]]},{"code":"H","title":"Perbandingan","icon":"🔥","questions":[["Perbandingan kelereng Andi dan Budi 2 : 3. Jika kelereng Andi 10, kelereng Budi adalah...",["15","12","20"],0,"(3/2) × 10 = 15 kelereng."],["Bentuk paling sederhana dari perbandingan 12 : 18 adalah...",["2 : 3","3 : 4","4 : 6"],0,"Bagi keduanya dengan 6 -> 2 : 3."],["Umur kakak dan adik 5 : 3 dengan jumlah umur 24 tahun. Umur adik adalah...",["9 tahun","15 tahun","12 tahun"],0,"3/(5+3) × 24 = 3/8 × 24 = 9 tahun."],["Skala peta 1 : 100.000. Jarak 4 cm di peta sama dengan jarak sebenarnya...",["4 km","40 km","0,4 km"],0,"4 × 100.000 cm = 400.000 cm = 4 km."],["Perbandingan buku dan pensil 3 : 4. Jika selisihnya 5 buah, banyak pensil adalah...",["20 buah","15 buah","12 buah"],0,"4/(4-3) × 5 = 4 × 5 = 20 pensil."]]},{"code":"★","title":"Latihan Bab 5 (Evaluasi)","icon":"🏆","questions":[["Bentuk desimal dari 4/5 adalah...",["0,8","0,45","0,4"],0,"4/5 = 8/10 = 0,8."],["Hasil dari 3/5 × 15 + 1 adalah...",["10","9","12"],0,"3/5 × 15 = 9, ditambah 1 = 10."],["Harga baju Rp100.000 diskon 20%. Harga yang harus dibayar adalah...",["Rp80.000","Rp20.000","Rp85.000"],0,"Diskon Rp20.000, bayar = 100.000 - 20.000 = Rp80.000."],["Hasil dari 2/3 ÷ 4/9 adalah...",["1 1/2","8/27","2/3"],0,"2/3 × 9/4 = 18/12 = 3/2 = 1 1/2."],["Perbandingan uang Rina : Sinta = 2 : 5. Jika uang Rina Rp14.000, uang Sinta adalah...",["Rp35.000","Rp28.000","Rp40.000"],0,"(5/2) × 14.000 = Rp35.000."]]}]},{"id":"k6_b6","bab":"Bab 6","title":"Sistem Koordinat","icon":"🗺️","desc":"Denah letak benda, koordinat, sistem koordinat Kartesius (x, y), menggambar bangun datar, & Latihan Bab 6.","guide":"<h4>Ringkasan Bab 6: Sistem Koordinat</h4><ul><li><strong>A. Denah &amp; Mata Angin:</strong> Utara (atas), Selatan (bawah), Timur (kanan), Barat (kiri).</li><li><strong>B–C. Koordinat Kartesius (x, y):</strong> Sumbu X mendatar (absis), Sumbu Y tegak (ordinat), titik asal O(0, 0). Selalu baca <strong>X dulu, baru Y</strong>!</li><li><strong>D. Bangun Datar di Koordinat:</strong> Hubungkan titik-titik (x, y) untuk membentuk persegi, persegi panjang, atau segitiga.</li></ul>","subChapters":[{"code":"A","title":"Membaca & Membuat Denah Letak Benda","icon":"⭐","questions":[["Pada peta atau denah, arah mata angin yang umumnya menunjuk ke atas adalah...",["Utara","Selatan","Timur"],0,"Arah Utara selalu ditempatkan di bagian atas peta."],["Arah yang berlawanan langsung dengan arah Timur adalah...",["Barat","Utara","Selatan"],0,"Timur (kanan) berlawanan dengan Barat (kiri)."],["Jika sekolah berada di sebelah Timur rumah, maka rumah berada di sebelah ... sekolah.",["Barat","Utara","Timur"],0,"Kebalikan dari Timur adalah Barat."],["Arah mata angin di antara Utara dan Timur adalah...",["Timur Laut","Barat Daya","Tenggara"],0,"Antara Utara dan Timur adalah Timur Laut."],["Pada papan catur, posisi kotak ditulis kombinasi kolom huruf dan baris angka, misalnya...",["(C, 4)","(4, 4, 4)","(Utara)"],0,"Koordinat denah ditulis (Kolom, Baris) seperti (C, 4)."]]},{"code":"B","title":"Koordinat","icon":"📖","questions":[["Dalam penulisan koordinat titik A(3, 5), angka 3 menunjukkan posisi pada sumbu...",["Sumbu X (mendatar)","Sumbu Y (tegak)","Sumbu Z"],0,"Aturan koordinat selalu (x, y): angka pertama adalah sumbu X."],["Pada titik B(4, 2), nilai ordinat (sumbu Y) adalah...",["4","2","6"],1,"Ordinat adalah nilai y = 2."],["Titik potong antara sumbu X dan sumbu Y disebut titik asal dengan koordinat...",["(0, 0)","(1, 1)","(0, 1)"],0,"Titik pusat koordinat adalah O(0, 0)."],["Titik yang bergerak 5 langkah ke kanan dan 3 langkah ke atas dari (0, 0) berada di...",["(5, 3)","(3, 5)","(-5, 3)"],0,"Ke kanan berarti x = +5, ke atas berarti y = +3 -> (5, 3)."],["Sumbu mendatar pada bidang koordinat disebut sumbu...",["Sumbu X (absis)","Sumbu Y (ordinat)","Sumbu simetri"],0,"Sumbu mendatar/horizontal adalah sumbu X."]]},{"code":"C","title":"Sistem Koordinat Kartesius","icon":"⚡","questions":[["Titik (-3, 4) terletak pada kuadran berapa?",["Kuadran I","Kuadran II","Kuadran IV"],1,"x negatif dan y positif berada di Kuadran II (kiri atas)."],["Titik (5, -2) terletak pada kuadran berapa?",["Kuadran I","Kuadran III","Kuadran IV"],2,"x positif dan y negatif berada di Kuadran IV (kanan bawah)."],["Titik (-4, -5) terletak pada kuadran berapa?",["Kuadran III","Kuadran II","Kuadran I"],0,"x negatif dan y negatif berada di Kuadran III (kiri bawah)."],["Jarak titik P(2, 1) ke titik Q(7, 1) pada bidang Kartesius adalah...",["5 satuan","6 satuan","8 satuan"],0,"Karena y sama (1), jarak = 7 - 2 = 5 satuan."],["Titik yang berada di Kuadran I memiliki tanda koordinat...",["(+, +)","(-, +)","(-, -)"],0,"Kuadran I (kanan atas) memiliki x positif dan y positif."]]},{"code":"D","title":"Menggambar Bangun Datar di Koordinat","icon":"🔥","questions":[["Titik A(1,1), B(5,1), C(5,5), dan D(1,5) jika dihubungkan membentuk bangun...",["Persegi","Segitiga","Trapesium"],0,"Panjang sisi mendatar 4 satuan dan tegak 4 satuan -> Persegi!"],["Titik P(0,0), Q(6,0), R(6,3), S(0,3) membentuk persegi panjang dengan luas...",["18 satuan luas","9 satuan luas","12 satuan luas"],0,"p = 6 dan l = 3, sehingga luas = 6 × 3 = 18 satuan luas."],["Jika A(2,1), B(6,1), C(6,4), maka titik D agar menjadi persegi panjang adalah...",["(2, 4)","(4, 2)","(6, 2)"],0,"D sejajar vertikal dengan A(x=2) dan horizontal dengan C(y=4) -> (2, 4)."],["Tiga titik K(0,0), L(4,0), M(0,3) jika dihubungkan membentuk...",["Segitiga siku-siku","Persegi","Jajargenjang"],0,"Sudut di (0,0) tepat siku-siku 90°."],["Luas segitiga dengan titik (0,0), (6,0), dan (0,4) adalah...",["12 satuan luas","24 satuan luas","10 satuan luas"],0,"alas = 6, tinggi = 4 -> ½ × 6 × 4 = 12 satuan luas."]]},{"code":"★","title":"Latihan Bab 6 (Evaluasi)","icon":"🏆","questions":[["Koordinat titik yang terletak 4 satuan ke kiri dan 2 satuan ke atas dari O(0,0) adalah...",["(-4, 2)","(4, -2)","(2, -4)"],0,"Ke kiri berarti x = -4, ke atas y = +2 -> (-4, 2)."],["Absis dari titik K(-7, 9) adalah...",["-7","9","2"],0,"Absis adalah nilai koordinat x = -7."],["Jarak titik A(3, 2) ke titik B(3, 8) adalah...",["6 satuan","5 satuan","10 satuan"],0,"x sama (3), jarak = 8 - 2 = 6 satuan."],["Titik yang terletak tepat pada sumbu X adalah...",["(5, 0)","(0, 5)","(5, 5)"],0,"Setiap titik di sumbu X memiliki nilai y = 0."],["Agar A(-2,1), B(2,1), C(2,5), D membentuk persegi, koordinat titik D adalah...",["(-2, 5)","(5, -2)","(-2, -5)"],0,"x sejajar A(-2) dan y sejajar C(5) -> (-2, 5)."]]}]},{"id":"k6_b7","bab":"Bab 7","title":"Pengelolaan Data","icon":"📊","desc":"Menyajikan data, mengurutkan data, menentukan rata-rata (mean) & modus, menafsirkan data, & Latihan Bab 7.","guide":"<h4>Ringkasan Bab 7: Pengelolaan Data</h4><ul><li><strong>A–B. Menyajikan &amp; Mengurutkan:</strong> Urutkan data dari terkecil ke terbesar untuk memudahkan mencari median, nilai minimum, dan maksimum.</li><li><strong>C. Rata-Rata (Mean) &amp; Modus:</strong> <strong>Mean</strong> = Jumlah seluruh data ÷ Banyaknya data. <strong>Modus</strong> = nilai yang paling sering muncul. <strong>Median</strong> = nilai tengah setelah data diurutkan.</li><li><strong>D. Menafsirkan Data:</strong> Menyimpulkan tren, rata-rata kelas, dan perbandingan data.</li></ul>","subChapters":[{"code":"A","title":"Menyajikan Data","icon":"⭐","questions":[["Data nilai: 7, 8, 9, 8, 10, 8. Jika disajikan dalam tabel, frekuensi nilai 8 adalah...",["3","2","4"],0,"Angka 8 muncul 3 kali."],["Jumlah seluruh data pada daftar: 5, 6, 7, 8, 9 adalah...",["35","30","40"],0,"5 + 6 + 7 + 8 + 9 = 35."],["Banyaknya data pada himpunan nilai: 80, 90, 70, 85, 95, 75 adalah...",["6 data","5 data","7 data"],0,"Terdapat 6 buah angka nilai."],["Data tinggi badan (cm): 140, 145, 138, 150. Tinggi tertinggi adalah...",["150 cm","145 cm","138 cm"],0,"Nilai maksimum adalah 150 cm."],["Tabel frekuensi memudahkan kita untuk melihat...",["Banyak kemunculan tiap nilai dengan cepat","Warna buku","Jarak rumah"],0,"Tabel frekuensi mengelompokkan nilai beserta jumlah kemunculannya."]]},{"code":"B","title":"Mengurutkan Data","icon":"📖","questions":[["Urutan data dari terkecil: 8, 5, 9, 6, 7 adalah...",["5, 6, 7, 8, 9","9, 8, 7, 6, 5","5, 7, 6, 8, 9"],0,"Dari terkecil ke terbesar: 5, 6, 7, 8, 9."],["Nilai tengah (median) dari data terurut 5, 6, 7, 8, 9 adalah...",["7","6","8"],0,"Data ke-3 tepat berada di tengah = 7."],["Jangkauan (selisih nilai tertinggi & terendah) dari data 65, 70, 80, 95, 75 adalah...",["30","25","20"],0,"95 - 65 = 30."],["Median dari data: 10, 6, 8, 4, 12 adalah...",["8","6","10"],0,"Urutkan dulu: 4, 6, 8, 10, 12 -> nilai tengahnya 8!"],["Data 4 angka terurut: 6, 8, 10, 12. Nilai median (tengah)-nya adalah...",["9","8","10"],0,"Rata-rata dua angka tengah: (8 + 10) ÷ 2 = 9."]]},{"code":"C","title":"Menentukan Rata-Rata dan Modus","icon":"⚡","questions":[["Rata-rata (mean) dari data 6, 8, 10 adalah...",["8","7","9"],0,"(6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8."],["Modus dari data: 7, 8, 9, 7, 6, 7, 8 adalah...",["7","8","9"],0,"Modus adalah nilai yang paling sering muncul -> 7 (muncul 3 kali)."],["Rata-rata dari nilai 70, 80, 90, 80 adalah...",["80","85","75"],0,"320 ÷ 4 = 80."],["Modus dari data sepatu: 36, 37, 38, 37, 39, 37, 38 adalah...",["37","38","36"],0,"Ukuran 37 muncul paling sering (3 kali)."],["Rata-rata 5 bilangan adalah 10. Jumlah kelima bilangan tersebut adalah...",["50","15","25"],0,"Jumlah = Rata-rata × Banyak data = 10 × 5 = 50."]]},{"code":"D","title":"Menafsirkan Data","icon":"🔥","questions":[["Rata-rata nilai kelas adalah 75. Siswa dengan nilai 80 berarti nilainya...",["Di atas rata-rata","Di bawah rata-rata","Sama dengan rata-rata"],0,"80 > 75, berarti di atas rata-rata kelas."],["Nilai 4 ulangan Alya: 80, 85, 90, 85. Rata-rata nilai Alya adalah...",["85","82","88"],0,"340 ÷ 4 = 85."],["Data nilai: 60, 70, 80, 90, 100. Banyak siswa yang nilainya di atas rata-rata (80) adalah...",["2 siswa","3 siswa","1 siswa"],0,"Nilai di atas 80 adalah 90 dan 100 (2 siswa)."],["Jika modus penjualan buah adalah Mangga, artinya buah yang paling laris adalah...",["Mangga","Apel","Jeruk"],0,"Modus menunjukkan frekuensi terbanyak / paling laris."],["Selisih rata-rata 82 dan nilai tertinggi 96 adalah...",["14","12","16"],0,"96 - 82 = 14."]]},{"code":"★","title":"Latihan Bab 7 (Evaluasi)","icon":"🏆","questions":[["Rata-rata dari data 5, 7, 8, 10, 10 adalah...",["8","7","9"],0,"(5 + 7 + 8 + 10 + 10) ÷ 5 = 40 ÷ 5 = 8."],["Modus dari data 5, 7, 8, 10, 10 adalah...",["10","8","5"],0,"10 muncul 2 kali (paling sering)."],["Median dari data 5, 7, 8, 10, 10 adalah...",["8","7","10"],0,"Nilai tengah (data ke-3) adalah 8."],["Rata-rata 4 anak adalah 75. Jika 1 anak baru bernilai 100 bergabung, rata-rata baru menjadi...",["80","85","78"],0,"(300 + 100) ÷ 5 = 400 ÷ 5 = 80!"],["Jangkauan dari data 45, 60, 55, 85, 70 adalah...",["40","35","45"],0,"85 - 45 = 40."]]}]}]}};
</script>


<script>
/* =========================================================================
   MATHVERSE STATE OBJECT (DATABASE SIMULASI IN-MEMORY)
   ========================================================================= */
const state = {
    currentView: 'landing',
    currentMaterialId: 2, // 1: Pecahan, 2: KPK & FPB, 3: Bangun Ruang

    // 1. Data Siswa Aktif
    student: {
        name: 'Alya Putri',
        username: 'alya_math',
        grade: 'Kelas 5 SD',
        world: 'Dunia 2 · Zona Petualang',
        gender: 'Perempuan',
        parentEmail: 'sinta.dewi@gmail.com',
        plan: 'free', // 'free' atau 'premium'
        streak: 5,
        xp: 1500,
        coins: 140,
        avatar: '🦉',
        ownedAvatars: ['🦉']
    },

    // 2. Data Materi Pembelajaran (Masing-masing memiliki Cerita/Materi, Video, Latihan, dan Kuis)
    materials: {
        1: {
            id: 1,
            grade: 'Kelas 4 SD',
            name: 'Materi 1 · Pecahan Senilai & Desimal',
            world: 'Dunia 1 · Zona Penjelajah',
            desc: 'Belajar pecahan dengan potongan kue & pizza. 15 menit.',
            videoTitle: 'Video Pembahasan: Konsep Dasar Pecahan Senilai',
            host: 'Kak Mourin Aulia Renata',
            illustration: '🍕 🍰 🥧',
            heading: 'Petualangan Potongan Pizza: Konsep Pecahan Senilai',
            story: 'Bunda memotong pizza menjadi 4 bagian sama besar. Alya memakan 2 potong (2/4). Apakah porsi pizza yang dimakan Alya sama nilainya dengan 1/2 bagian pizza?',
            conceptNotes: [
                'Pecahan senilai memiliki nilai yang sama meski angka pembilang dan penyebut berbeda.',
                '1/2 = 2/4 = 3/6 = 4/8.',
                'Kalikan atau bagikan pembilang dan penyebut dengan angka yang sama.'
            ],
            exerciseQuestion: 'Pecahan berapakah yang senilai dengan 2/3 jika pembilang dan penyebut sama-sama dikalikan 3?',
            exerciseAnswer: '6/9',
            exerciseHint: 'Kalikan pembilang (2x3) dan penyebut (3x3).',
            quizQuestion: 'Manakah pecahan berikut yang senilai dengan 2/3?',
            quizOptions: ['4/9', '6/9', '5/6', '8/15'],
            quizCorrect: 1
        },
        2: {
            id: 2,
            grade: 'Kelas 5 SD',
            name: 'Materi 2 · KPK & FPB Soal Cerita',
            world: 'Dunia 2 · Zona Petualang',
            desc: 'Belajar KPK lewat lampu mercusuar & jadwal piket. 15 menit.',
            videoTitle: 'Video Pembahasan: Trik Cepat Soal Cerita KPK & FPB',
            host: 'Kak Farhana Wahidiyah',
            illustration: '💡 🏮 ⏱️',
            heading: 'Petualangan Lampu Mercusuar: Konsep KPK',
            story: 'Di sebuah pulau karang, Lampu Merah menyala tiap 6 detik sekali, sedangkan Lampu Biru menyala tiap 8 detik sekali. Pada detik keberapakah kedua lampu akan menyala bersamaan?',
            conceptNotes: [
                'Kelipatan 6: 6, 12, 18, 24, 30, 36, ...',
                'Kelipatan 8: 8, 16, 24, 32, 40, ...',
                'KPK(6, 8) = 24. Kedua lampu menyala bersamaan pada detik ke-24!'
            ],
            exerciseQuestion: 'Bima berlatih renang tiap 4 hari, Doni tiap 6 hari. Jika mereka berenang bersama hari ini, berapa hari lagi mereka berenang bersama kembali?',
            exerciseAnswer: '12',
            exerciseHint: 'Cari KPK dari 4 dan 6 (kelipatan terkecil yang sama).',
            quizQuestion: 'Lampu merah menyala tiap 6 detik, lampu biru tiap 8 detik. Pada detik keberapakah kedua lampu akan menyala bersamaan untuk pertama kali?',
            quizOptions: ['Detik ke-14', 'Detik ke-24', 'Detik ke-48', 'Detik ke-12'],
            quizCorrect: 1
        },
        3: {
            id: 3,
            grade: 'Kelas 6 SD',
            name: 'Materi 3 · Bangun Ruang Kubus & Balok',
            world: 'Dunia 3 · Zona Master',
            desc: 'Visualisasi 3D kubus, balok, dan jaring-jaring. 15 menit.',
            videoTitle: 'Video Pembahasan: Menghitung Volume & Jaring-jaring Kubus',
            host: 'Kak Rifalsya Dwi Putra S',
            illustration: '🎲 📦 📐',
            heading: 'Petualangan Kotak Misteri: Volume Kubus & Balok',
            story: 'Sebuah kotak harta karun berbentuk kubus memiliki panjang rusuk 5 cm. Berapakah volume ruang di dalam kotak harta tersebut?',
            conceptNotes: [
                'Rumus Volume Kubus = rusuk x rusuk x rusuk (s³).',
                'Volume = 5 x 5 x 5 = 125 cm³.',
                'Kubus memiliki 6 sisi persegi yang kongruen dan 12 rusuk sama panjang.'
            ],
            exerciseQuestion: 'Jika sebuah kubus memiliki panjang rusuk 4 cm, berapakah volumenya (dalam cm³)?',
            exerciseAnswer: '64',
            exerciseHint: 'Gunakan rumus Volume = s x s x s = 4 x 4 x 4.',
            quizQuestion: 'Berapakah jumlah sisi datar pada sebuah kubus?',
            quizOptions: ['4 sisi', '6 sisi', '8 sisi', '12 sisi'],
            quizCorrect: 1
        }
    },

    // 3. Toko Kostum / Avatar
    costumes: [
        { id: 'owl', icon: '🦉', name: 'Burung Hantu Juara', price: 0, desc: 'Avatar resmi petualang' },
        { id: 'astro', icon: '🚀', name: 'Astronot Cilik', price: 50, desc: 'Penjelajah galaksi angka' },
        { id: 'wizard', icon: '🧙‍♂️', name: 'Penyihir Angka', price: 100, desc: 'Master trik matematika' },
        { id: 'crown', icon: '👑', name: 'Mahkota Emas', price: 120, desc: 'Raja/Ratu ranking 1' },
        { id: 'cat', icon: '🐱', name: 'Kucing Pintar', price: 75, desc: 'Cerdik dan gesit berhitung' }
    ],

    // 4. Tiga Fasilitator Resmi (Pendiri Pengajar)
    facilitators: {
        mourin: {
            id: 'mourin',
            name: 'Kak Mourin Aulia Renata',
            nim: '20240803028',
            grade: 'Kelas 4 SD',
            email: 'mourin@mathverse.id',
            roleName: 'Fasilitator Kelas 4 SD'
        },
        farhana: {
            id: 'farhana',
            name: 'Kak Farhana Wahidiyah',
            nim: '20240803091',
            grade: 'Kelas 5 SD',
            email: 'farhana@mathverse.id',
            roleName: 'Fasilitator Kelas 5 SD'
        },
        rifalsya: {
            id: 'rifalsya',
            name: 'Kak Rifalsya Dwi Putra S',
            nim: '20240803101',
            grade: 'Kelas 6 SD',
            email: 'rifalsya@mathverse.id',
            roleName: 'Fasilitator Kelas 6 SD'
        }
    },
    currentFacilitatorKey: 'mourin',

    // 5. Jadwal Live Class Mingguan (2x Seminggu per Kelas — Dibuat & Diatur Link Zoom oleh Admin)
    // Link Zoom bersifat Read-Only bagi Fasilitator; Fasilitator hanya mengisi Link Video YouTube.
    liveSessions: [
        {
            id: 1,
            grade: 'Kelas 4 SD',
            sessionSlot: 'Sesi 1 / Minggu',
            day: 'Setiap Rabu',
            time: '15:30 - 16:45 WIB',
            topic: 'Kupas Tuntas Operasi Hitung & Kelipatan Bilangan',
            host: 'Kak Mourin Aulia Renata',
            zoomLink: 'https://zoom.us/j/88392019484',
            youtubeLink: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+operasi+hitung+bilangan'
        },
        {
            id: 2,
            grade: 'Kelas 4 SD',
            sessionSlot: 'Sesi 2 / Minggu',
            day: 'Setiap Sabtu',
            time: '09:00 - 10:15 WIB',
            topic: 'Trik Cepat Pengukuran, Pecahan & Bilangan Romawi',
            host: 'Kak Mourin Aulia Renata',
            zoomLink: 'https://zoom.us/j/88392019485',
            youtubeLink: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+pecahan+senilai'
        },
        {
            id: 3,
            grade: 'Kelas 5 SD',
            sessionSlot: 'Sesi 1 / Minggu',
            day: 'Setiap Kamis',
            time: '16:00 - 17:15 WIB',
            topic: 'Kupas Tuntas Soal Cerita KPK & FPB',
            host: 'Kak Farhana Wahidiyah',
            zoomLink: 'https://zoom.us/j/88392019501',
            youtubeLink: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+kpk+dan+fpb'
        },
        {
            id: 4,
            grade: 'Kelas 5 SD',
            sessionSlot: 'Sesi 2 / Minggu',
            day: 'Setiap Sabtu',
            time: '10:30 - 11:45 WIB',
            topic: 'Bedah Keliling, Luas Bangun Datar & Pengolahan Data',
            host: 'Kak Farhana Wahidiyah',
            zoomLink: 'https://zoom.us/j/88392019502',
            youtubeLink: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+keliling+bangun+datar'
        },
        {
            id: 5,
            grade: 'Kelas 6 SD',
            sessionSlot: 'Sesi 1 / Minggu',
            day: 'Setiap Jumat',
            time: '16:00 - 17:15 WIB',
            topic: 'Tuntas Bilangan Bulat, Akar Pangkat Tiga & Debit',
            host: 'Kak Rifalsya Dwi Putra S',
            zoomLink: 'https://zoom.us/j/88392019601',
            youtubeLink: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+bilangan+bulat'
        },
        {
            id: 6,
            grade: 'Kelas 6 SD',
            sessionSlot: 'Sesi 2 / Minggu',
            day: 'Setiap Minggu',
            time: '13:30 - 14:45 WIB',
            topic: 'Visualisasi Bangun Ruang, Sistem Koordinat & Rata-Rata',
            host: 'Kak Rifalsya Dwi Putra S',
            zoomLink: 'https://zoom.us/j/88392019602',
            youtubeLink: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+bangun+ruang'
        }
    ],

    // 5B. SIMULASI DATABASE LINK YOUTUBE MATERI (ARRAY OF OBJECTS)
    // Diinput & diperbarui oleh Fasilitator di Panel Fasilitator -> langsung dibaca oleh
    // tombol "🎬 Video" di Dashboard Siswa untuk redirect langsung (window.open) ke YouTube!
    materiVideos: [
        // --- KELAS 4 SD (Kak Mourin Aulia Renata) ---
        { chapterId: 'k4_b1', grade: 'Kelas 4 SD', bab: 'Bab 1', title: 'Operasi Hitung Bilangan', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+operasi+hitung+bilangan' },
        { chapterId: 'k4_b2', grade: 'Kelas 4 SD', bab: 'Bab 2', title: 'Kelipatan dan Faktor Bilangan', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+kelipatan+dan+faktor+bilangan' },
        { chapterId: 'k4_b3', grade: 'Kelas 4 SD', bab: 'Bab 3', title: 'Pengukuran', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+pengukuran+sudut+waktu+panjang+berat' },
        { chapterId: 'k4_b4', grade: 'Kelas 4 SD', bab: 'Bab 4', title: 'Segitiga dan Jajargenjang', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+segitiga+dan+jajargenjang' },
        { chapterId: 'k4_b5', grade: 'Kelas 4 SD', bab: 'Bab 5', title: 'Bilangan Bulat', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+bilangan+bulat' },
        { chapterId: 'k4_b6', grade: 'Kelas 4 SD', bab: 'Bab 6', title: 'Bilangan Pecahan', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+bilangan+pecahan' },
        { chapterId: 'k4_b7', grade: 'Kelas 4 SD', bab: 'Bab 7', title: 'Bilangan Romawi', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+bilangan+romawi' },
        { chapterId: 'k4_b8', grade: 'Kelas 4 SD', bab: 'Bab 8', title: 'Bangun Ruang dan Bangun Datar', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+bangun+ruang+dan+bangun+datar' },

        // --- KELAS 5 SD (Kak Farhana Wahidiyah) ---
        { chapterId: 'k5_b1', grade: 'Kelas 5 SD', bab: 'Bab 1', title: 'Bilangan Cacah Sampai 100.000', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+bilangan+cacah+sampai+100000' },
        { chapterId: 'k5_b2', grade: 'Kelas 5 SD', bab: 'Bab 2', title: 'KPK dan FPB', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+kpk+dan+fpb' },
        { chapterId: 'k5_b3', grade: 'Kelas 5 SD', bab: 'Bab 3', title: 'Bilangan Pecahan', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+penjumlahan+pengurangan+pecahan' },
        { chapterId: 'k5_b4', grade: 'Kelas 5 SD', bab: 'Bab 4', title: 'Keliling Bangun Datar', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+keliling+bangun+datar' },
        { chapterId: 'k5_b5', grade: 'Kelas 5 SD', bab: 'Bab 5', title: 'Luas Daerah Bangun Datar', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+luas+daerah+bangun+datar' },
        { chapterId: 'k5_b6', grade: 'Kelas 5 SD', bab: 'Bab 6', title: 'Sudut', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+sudut' },
        { chapterId: 'k5_b7', grade: 'Kelas 5 SD', bab: 'Bab 7', title: 'Membandingkan Ciri-Ciri Bangun Datar', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+ciri+ciri+bangun+datar' },
        { chapterId: 'k5_b8', grade: 'Kelas 5 SD', bab: 'Bab 8', title: 'Data', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+penyajian+data+diagram' },
        { chapterId: 'k5_b9', grade: 'Kelas 5 SD', bab: 'Bab 9', title: 'Bilangan Cacah Sampai 1.000.000', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+bilangan+cacah+sampai+1000000' },

        // --- KELAS 6 SD (Kak Rifalsya Dwi Putra S) ---
        { chapterId: 'k6_b1', grade: 'Kelas 6 SD', bab: 'Bab 1', title: 'Bilangan Bulat', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+bilangan+bulat' },
        { chapterId: 'k6_b2', grade: 'Kelas 6 SD', bab: 'Bab 2', title: 'Satuan Volume dan Debit', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+satuan+volume+dan+debit' },
        { chapterId: 'k6_b3', grade: 'Kelas 6 SD', bab: 'Bab 3', title: 'Bangun Datar dan Bangun Ruang', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+bangun+datar+dan+bangun+ruang' },
        { chapterId: 'k6_b4', grade: 'Kelas 6 SD', bab: 'Bab 4', title: 'Pengumpulan dan Penyajian Data', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+pengumpulan+dan+penyajian+data' },
        { chapterId: 'k6_b5', grade: 'Kelas 6 SD', bab: 'Bab 5', title: 'Pecahan', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+pecahan' },
        { chapterId: 'k6_b6', grade: 'Kelas 6 SD', bab: 'Bab 6', title: 'Sistem Koordinat', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+sistem+koordinat+kartesius' },
        { chapterId: 'k6_b7', grade: 'Kelas 6 SD', bab: 'Bab 7', title: 'Pengolahan Data', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+pengolahan+data+mean+median+modus' }
    ],

    // 6. Tabel Video YouTube (Untuk Review & ACC di Panel Admin)
    videoList: [
        {
            id: 1,
            title: 'Kelas 5 SD · Bab 2: KPK dan FPB',
            grade: 'Kelas 5 SD',
            host: 'Kak Farhana Wahidiyah',
            url: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+kpk+dan+fpb',
            verified: true
        },
        {
            id: 2,
            title: 'Kelas 6 SD · Bab 3: Bangun Datar dan Bangun Ruang',
            grade: 'Kelas 6 SD',
            host: 'Kak Rifalsya Dwi Putra S',
            url: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+bangun+datar+dan+bangun+ruang',
            verified: true
        },
        {
            id: 3,
            title: 'Kelas 4 SD · Bab 1: Operasi Hitung Bilangan',
            grade: 'Kelas 4 SD',
            host: 'Kak Mourin Aulia Renata',
            url: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+operasi+hitung+bilangan',
            verified: true
        }
    ],

    // 7. Tabel User Pengguna
    users: [
        {
            name: 'Alya Putri',
            username: 'alya_math',
            grade: 'Kelas 5 SD',
            parentEmail: 'sinta.dewi@gmail.com',
            plan: 'free',
            xp: 1500,
            streak: 5
        },
        {
            name: 'Bima Satria',
            username: 'bima_sd4',
            grade: 'Kelas 4 SD',
            parentEmail: 'hendra.satria@yahoo.com',
            plan: 'premium',
            xp: 2200,
            streak: 8
        },
        {
            name: 'Citra Kirana',
            username: 'citra_k6',
            grade: 'Kelas 6 SD',
            parentEmail: 'rina.kirana@gmail.com',
            plan: 'free',
            xp: 980,
            streak: 3
        }
    ],

    // 8. Data Progress Siswa Per Kelas (Tampil di Tab "Progress Siswa" Panel Fasilitator)
    // Mencakup skor kuis (untuk progress bar) & status kehadiran Live Class (Hadir / Tidak Hadir)
    studentProgress: [
        {
            name: 'Bima Satria',
            grade: 'Kelas 4 SD',
            username: 'bima_sd4',
            plan: 'premium',
            completedQuizzes: 12,
            totalQuizzes: 15,
            avg: 92,
            attendanceStatus: 'Hadir',
            liveAttendance: 'Hadir 4/4 Sesi'
        },
        {
            name: 'Nadia Azzahra',
            grade: 'Kelas 4 SD',
            username: 'nadia_sd4',
            plan: 'premium',
            completedQuizzes: 10,
            totalQuizzes: 15,
            avg: 84,
            attendanceStatus: 'Hadir',
            liveAttendance: 'Hadir 3/4 Sesi'
        },
        {
            name: 'Dewi Lestari',
            grade: 'Kelas 4 SD',
            username: 'dewi_sd4',
            plan: 'free',
            completedQuizzes: 6,
            totalQuizzes: 15,
            avg: 72,
            attendanceStatus: 'Tidak Hadir',
            liveAttendance: 'Belum Ikut (Free)'
        },
        {
            name: 'Doni Pratama',
            grade: 'Kelas 5 SD',
            username: 'doni_sd5',
            plan: 'premium',
            completedQuizzes: 14,
            totalQuizzes: 15,
            avg: 95,
            attendanceStatus: 'Hadir',
            liveAttendance: 'Hadir 4/4 Sesi'
        },
        {
            name: 'Alya Putri',
            grade: 'Kelas 5 SD',
            username: 'alya_math',
            plan: 'premium',
            completedQuizzes: 11,
            totalQuizzes: 15,
            avg: 86,
            attendanceStatus: 'Hadir',
            liveAttendance: 'Hadir 3/4 Sesi'
        },
        {
            name: 'Raka Mahendra',
            grade: 'Kelas 5 SD',
            username: 'raka_sd5',
            plan: 'free',
            completedQuizzes: 5,
            totalQuizzes: 15,
            avg: 65,
            attendanceStatus: 'Tidak Hadir',
            liveAttendance: 'Absen Sesi Terakhir'
        },
        {
            name: 'Fajar Ramadhan',
            grade: 'Kelas 6 SD',
            username: 'fajar_k6',
            plan: 'premium',
            completedQuizzes: 13,
            totalQuizzes: 15,
            avg: 90,
            attendanceStatus: 'Hadir',
            liveAttendance: 'Hadir 4/4 Sesi'
        },
        {
            name: 'Citra Kirana',
            grade: 'Kelas 6 SD',
            username: 'citra_k6',
            plan: 'free',
            completedQuizzes: 8,
            totalQuizzes: 15,
            avg: 78,
            attendanceStatus: 'Tidak Hadir',
            liveAttendance: 'Belum Ikut (Free)'
        },
        {
            name: 'Bagas Permana',
            grade: 'Kelas 6 SD',
            username: 'bagas_k6',
            plan: 'premium',
            completedQuizzes: 11,
            totalQuizzes: 15,
            avg: 85,
            attendanceStatus: 'Hadir',
            liveAttendance: 'Hadir 3/4 Sesi'
        }
    ],

    // 9. Riwayat Transaksi Xendit (Live dari Supabase & Webhook Xendit)
    transactions: [],
    myTransactions: [],

    // Kuis Aktif
    currentQuiz: {
        materialId: 2,
        selectedIndex: null,
        correctIndex: 1
    }
};


/* =========================================================================
   ROUTING & SWITCH VIEW (MANIPULASI DOM DENGAN CLASS .HIDDEN / DISPLAY)
   ========================================================================= */
const allViews = [
    'landing',
    'register',
    'login',
    'onboard-1',
    'onboard-2',
    'student',
    'quiz-game',
    'profile',
    'guru-login',
    'guru',
    'admin-login',
    'admin-dashboard'
];

// Helper animasi halus Fade-In + Slide-Up (CSS murni .mv-animate-in, 0.3s)
function triggerFadeSlideUp(el) {
    if (!el) return;
    el.classList.remove('mv-animate-in');
    void el.offsetWidth; // Force reflow agar animasi selalu berulang dengan mulus
    el.classList.add('mv-animate-in');
}

function switchView(viewName, skipHashUpdate) {
    state.currentView = viewName;

    allViews.forEach(v => {
        const el = document.getElementById('view-' + v);
        if (el) {
            if (v === viewName) {
                el.classList.remove('hidden');
                el.style.display = 'block';
                triggerFadeSlideUp(el);
            } else {
                el.classList.add('hidden');
                el.style.display = 'none';
                el.classList.remove('mv-animate-in');
            }
        }
    });

    try {
        const rawHash = window.location.hash || '';
        const isOAuthHash = rawHash.includes('access_token=') || rawHash.includes('refresh_token=') || rawHash.includes('error_description=');
        if (!skipHashUpdate && !isOAuthHash) {
            window.location.hash = '#/' + viewName;
        }
    } catch(e) {}

    window.scrollTo({ top: 0, behavior: 'smooth' });
    refreshAllUI();
    if (viewName === 'profile' && typeof fetchMyTransactions === 'function') {
        fetchMyTransactions(false);
    }
}

function setLandingNavActive(navKey) {
    const keys = ['beranda', 'kurikulum', 'tentang', 'paket'];
    keys.forEach(k => {
        const btn = document.getElementById('landing-nav-' + k);
        if (btn) {
            if (k === navKey) btn.classList.add('active');
            else btn.classList.remove('active');
        }
    });
}

let landingScrollLockUntil = 0;
function scrollToElement(elemId, navKey) {
    if (navKey) {
        setLandingNavActive(navKey);
        landingScrollLockUntil = Date.now() + 800;
    }
    const el = document.getElementById(elemId);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Otomatis ubah warna menu navbar (Beranda / Kurikulum & Sumber / Tentang Kami / Paket Belajar) saat user scroll
window.addEventListener('scroll', () => {
    if (state.currentView !== 'landing' || Date.now() < landingScrollLockUntil) return;
    const secKurikulum = document.getElementById('sec-kurikulum');
    const secTentang = document.getElementById('sec-tentang');
    const secPaket = document.getElementById('sec-paket');
    if (!secTentang || !secPaket) return;

    const scrollPos = window.scrollY + 180;
    if (scrollPos >= secPaket.offsetTop) {
        setLandingNavActive('paket');
    } else if (scrollPos >= secTentang.offsetTop) {
        setLandingNavActive('tentang');
    } else if (secKurikulum && scrollPos >= secKurikulum.offsetTop) {
        setLandingNavActive('kurikulum');
    } else {
        setLandingNavActive('beranda');
    }
});


/* =========================================================================
   REFRESH ALL UI (SYNCHRONIZE STATE KE SELURUH ELEMEN DOM)
   ========================================================================= */
function refreshAllUI() {
    // 1. Topbar & Header Gamifikasi Siswa
    const stdHeaderGrade = document.getElementById('student-header-grade');
    if (stdHeaderGrade) stdHeaderGrade.textContent = state.student.grade;

    const stdStreak = document.getElementById('student-header-streak');
    if (stdStreak) stdStreak.textContent = state.student.streak;

    const stdXp = document.getElementById('student-header-xp');
    if (stdXp) stdXp.textContent = state.student.xp + ' XP';

    const stdCoins = document.getElementById('student-header-coins');
    if (stdCoins) stdCoins.textContent = state.student.coins;

    const topAvatar = document.getElementById('student-topbar-avatar');
    if (topAvatar) topAvatar.textContent = state.student.avatar;

    const sidebarAvatar = document.getElementById('student-sidebar-avatar');
    if (sidebarAvatar) sidebarAvatar.textContent = state.student.avatar;

    const sidebarName = document.getElementById('student-sidebar-name');
    if (sidebarName) sidebarName.textContent = state.student.name;

    const sidebarGrade = document.getElementById('student-sidebar-grade');
    if (sidebarGrade) sidebarGrade.textContent = state.student.grade;

    const stdWelcomeName = document.getElementById('student-welcome-name');
    if (stdWelcomeName) stdWelcomeName.textContent = state.student.name;

    const planTag = document.getElementById('student-plan-badge-tag');
    if (planTag) {
        if (state.student.plan === 'premium') {
            planTag.className = 'badge-pill badge-purple-soft';
            planTag.textContent = 'Paket: Premium ⭐ (Aktif)';
        } else {
            planTag.className = 'badge-pill badge-yellow';
            planTag.textContent = 'Paket: Free (Gratis)';
        }
    }

    const btnSidebarUpgrade = document.getElementById('btn-sidebar-upgrade');
    if (btnSidebarUpgrade) {
        if (state.student.plan === 'premium') {
            btnSidebarUpgrade.className = 'btn btn-outline lms-sidebar-btn';
            btnSidebarUpgrade.style.color = '#059669';
            btnSidebarUpgrade.style.borderColor = '#A7F3D0';
            btnSidebarUpgrade.style.background = '#ECFDF5';
            btnSidebarUpgrade.textContent = '✓ Premium Aktif ⭐ (Kwitansi)';
        } else {
            btnSidebarUpgrade.className = 'btn btn-yellow lms-sidebar-btn';
            btnSidebarUpgrade.style.color = '';
            btnSidebarUpgrade.style.borderColor = '';
            btnSidebarUpgrade.style.background = '';
            btnSidebarUpgrade.textContent = '⭐ Langganan Premium';
        }
    }

    const duniaSubWorld = document.getElementById('dunia-sub-world');
    if (duniaSubWorld) duniaSubWorld.textContent = state.student.world;

    // 2. Refresh Materi Aktif, Grid Kurikulum & Jalur Bulat Duolingo di Dashboard Siswa
    selectActiveMaterial(state.currentMaterialId, false);
    if (typeof renderMateriGrid === 'function') renderMateriGrid();
    if (typeof renderDuolingoPath === 'function') renderDuolingoPath();

    // 3. Halaman Profil
    const profAvatar = document.getElementById('profile-avatar-display');
    if (profAvatar) profAvatar.textContent = state.student.avatar;

    const profName = document.getElementById('profile-display-name');
    if (profName) profName.textContent = state.student.name;

    const profUsername = document.getElementById('profile-display-username');
    if (profUsername) profUsername.textContent = '@' + (state.student.username || 'petualang');

    const profEmail = document.getElementById('profile-display-email');
    if (profEmail) profEmail.textContent = state.student.parentEmail || '-';

    const profBtnCoins = document.getElementById('profile-btn-coins');
    if (profBtnCoins) profBtnCoins.textContent = state.student.coins;

    const profGrade = document.getElementById('profile-display-grade');
    if (profGrade) profGrade.textContent = state.student.grade;

    const profPlan = document.getElementById('profile-display-plan');
    if (profPlan) {
        if (state.student.plan === 'premium') {
            profPlan.className = 'badge-pill badge-purple-soft';
            profPlan.textContent = 'Paket Premium ⭐';
        } else {
            profPlan.className = 'badge-pill badge-yellow';
            profPlan.textContent = 'Paket Free';
        }
    }

    const profStreak = document.getElementById('profile-stat-streak');
    if (profStreak) profStreak.textContent = state.student.streak + ' Hari';

    const profXp = document.getElementById('profile-stat-xp');
    if (profXp) profXp.textContent = state.student.xp + ' XP';

    const profCoins = document.getElementById('profile-stat-coins');
    if (profCoins) profCoins.textContent = state.student.coins + ' Koin';

    // 4. Toko Kostum Modal
    const modalCoins = document.getElementById('modal-costume-coins');
    if (modalCoins) modalCoins.textContent = state.student.coins;
    renderCostumes();

    // 5. Portal Fasilitator
    renderFacilitatorPortal();

    // 6. Portal Admin
    renderAdminPortal();
}


/* =========================================================================
   ONBOARDING LOGIC (03 PILIH KELAS & 04 SIAP BELAJAR)
   ========================================================================= */
function selectOnboardGrade(grade) {
    state.student.grade = grade;
    if (typeof syncCurriculumWithStudentGrade === 'function') syncCurriculumWithStudentGrade(true);
    if (grade === 'Kelas 4 SD') {
        state.student.world = 'Dunia 1 · Zona Penjelajah';
        state.currentMaterialId = 1;
        document.getElementById('gcard-4').classList.add('selected');
        document.getElementById('gcard-5').classList.remove('selected');
        document.getElementById('gcard-6').classList.remove('selected');
        document.getElementById('radio-dot-4').textContent = '✓';
        document.getElementById('radio-dot-5').textContent = '';
        document.getElementById('radio-dot-6').textContent = '';
    } else if (grade === 'Kelas 5 SD') {
        state.student.world = 'Dunia 2 · Zona Petualang';
        state.currentMaterialId = 2;
        document.getElementById('gcard-4').classList.remove('selected');
        document.getElementById('gcard-5').classList.add('selected');
        document.getElementById('gcard-6').classList.remove('selected');
        document.getElementById('radio-dot-4').textContent = '';
        document.getElementById('radio-dot-5').textContent = '✓';
        document.getElementById('radio-dot-6').textContent = '';
    } else {
        state.student.world = 'Dunia 3 · Zona Master';
        state.currentMaterialId = 3;
        document.getElementById('gcard-4').classList.remove('selected');
        document.getElementById('gcard-5').classList.remove('selected');
        document.getElementById('gcard-6').classList.add('selected');
        document.getElementById('radio-dot-4').textContent = '';
        document.getElementById('radio-dot-5').textContent = '';
        document.getElementById('radio-dot-6').textContent = '✓';
    }
}

function goOnboardStep2() {
    const ob2Grade = document.getElementById('ob2-grade-title');
    const ob2World = document.getElementById('ob2-world-title');
    const ob2Icon = document.getElementById('ob2-icon');

    if (ob2Grade) ob2Grade.textContent = state.student.grade;
    if (ob2World) ob2World.textContent = state.student.world;
    if (ob2Icon) {
        if (state.student.grade === 'Kelas 4 SD') ob2Icon.textContent = '🧭';
        else if (state.student.grade === 'Kelas 5 SD') ob2Icon.textContent = '🚩';
        else ob2Icon.textContent = '👑';
    }

    switchView('onboard-2');
}

async function finishOnboardingAndGoStudent() {
    state.student.onboarded = true;
    saveToStorage();
    await syncProfileToSupabase();
    switchView('student');
    showToast('🎉 Selamat datang di ' + state.student.world + '! Ayo mulai misi pertamamu!');

    if (sessionStorage.getItem('mv_pending_upgrade') === '1') {
        sessionStorage.removeItem('mv_pending_upgrade');
        setTimeout(() => openPaymentGatewayModal(), 500);
    }
}


/* =========================================================================
   REAL BACKEND: SUPABASE AUTH (EMAIL + GOOGLE OAUTH) & DATABASE SYNC
   ========================================================================= */
let supabaseClient = null;
let currentSession = null;
let currentAuthUser = null;
let appConfig = {
    supabaseUrl: '',
    supabaseAnonKey: '',
    supabaseConfigured: false,
    xenditConfigured: false,
    xenditMode: 'unconfigured'
};

function showAuthBoxMessage(elId, message, type) {
    const el = document.getElementById(elId);
    if (!el) return;
    if (!message) {
        el.style.display = 'none';
        el.textContent = '';
        return;
    }
    el.style.display = 'block';
    el.textContent = message;
    if (type === 'success') {
        el.style.background = '#ECFDF5';
        el.style.color = '#065F46';
        el.style.border = '1px solid #A7F3D0';
    } else if (type === 'info') {
        el.style.background = '#EFF6FF';
        el.style.color = '#1E40AF';
        el.style.border = '1px solid #BFDBFE';
    } else {
        el.style.background = '#FEF2F2';
        el.style.color = '#991B1B';
        el.style.border = '1px solid #FECACA';
    }
}

function translateAuthError(err) {
    const msg = (err && err.message ? err.message : String(err || '')).toLowerCase();
    if (msg.includes('invalid login credentials')) return 'Email atau kata sandi salah. Periksa kembali lalu coba lagi.';
    if (msg.includes('email not confirmed')) return 'Email kamu belum diverifikasi. Silakan cek kotak masuk (atau folder Spam) email kamu dan klik link konfirmasi.';
    if (msg.includes('user already registered') || msg.includes('already been registered')) return 'Email ini sudah terdaftar. Silakan masuk di halaman Login.';
    if (msg.includes('password should be at least')) return 'Kata sandi minimal harus 8 karakter.';
    if (msg.includes('unable to validate email')) return 'Format email tidak valid. Pastikan email ditulis dengan benar.';
    if (msg.includes('rate limit')) return 'Terlalu banyak percobaan dalam waktu singkat. Tunggu 1 menit lalu coba lagi.';
    return (err && err.message) ? err.message : 'Terjadi kesalahan autentikasi. Silakan coba lagi.';
}

function mapGradeToMaterialId(grade) {
    if (grade === 'Kelas 4 SD') return 1;
    if (grade === 'Kelas 6 SD') return 3;
    return 2;
}

async function initBackend() {
    try {
        const resp = await fetch('/api/config', { cache: 'no-store' });
        if (resp.ok) {
            appConfig = await resp.json();
            if (typeof renderAdminReportsTab === 'function') renderAdminReportsTab();
        }
    } catch (e) {
        console.warn('Config endpoint unavailable (offline/local file mode).');
    }

    if (appConfig.supabaseConfigured && window.supabase && typeof window.supabase.createClient === 'function') {
        supabaseClient = window.supabase.createClient(appConfig.supabaseUrl, appConfig.supabaseAnonKey, {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: true
            }
        });

let paymentReturnHandled = false;

        supabaseClient.auth.onAuthStateChange(async (event, session) => {
            currentSession = session || null;
            currentAuthUser = session ? session.user : null;

            if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION') && session && session.user) {
                await loadUserProfileFromSupabase(session.user);

                // Bersihkan token OAuth dari URL hash agar rapi
                if ((window.location.hash || '').includes('access_token=') || (window.location.search || '').includes('code=')) {
                    try {
                        window.history.replaceState({}, document.title, window.location.pathname);
                    } catch (e) {}
                }

                const params = new URLSearchParams(window.location.search);
                const payStatus = params.get('payment');
                const extId = params.get('external_id') || sessionStorage.getItem('mv_last_external_id');

                if (payStatus && !paymentReturnHandled) {
                    paymentReturnHandled = true;
                    handlePaymentReturnUrl(payStatus, extId);
                } else if (!payStatus && (state.currentView === 'login' || state.currentView === 'register' || state.currentView === 'landing')) {
                    if (!state.student.onboarded) {
                        switchView('onboard-1');
                    } else {
                        switchView('student');
                        if (sessionStorage.getItem('mv_pending_upgrade') === '1') {
                            sessionStorage.removeItem('mv_pending_upgrade');
                            setTimeout(() => openPaymentGatewayModal(), 400);
                        }
                    }
                }
            } else if (event === 'SIGNED_OUT') {
                currentSession = null;
                currentAuthUser = null;
            }
        });

        const { data } = await supabaseClient.auth.getSession();
        if (data && data.session && data.session.user) {
            currentSession = data.session;
            currentAuthUser = data.session.user;
            await loadUserProfileFromSupabase(data.session.user);

            const params = new URLSearchParams(window.location.search);
            const payStatus = params.get('payment');
            const extId = params.get('external_id') || sessionStorage.getItem('mv_last_external_id');
            if (payStatus && !paymentReturnHandled) {
                paymentReturnHandled = true;
                handlePaymentReturnUrl(payStatus, extId);
            } else if (!payStatus && (state.currentView === 'landing' || state.currentView === 'login' || state.currentView === 'register')) {
                if (!state.student.onboarded) {
                    switchView('onboard-1');
                } else {
                    switchView('student');
                }
            }
        }
    }
}

async function loadUserProfileFromSupabase(user) {
    if (!supabaseClient || !user) return;
    try {
        const { data: profile, error } = await supabaseClient
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .maybeSingle();

        const metaName = (user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name)) || (user.email ? user.email.split('@')[0] : 'Petualang');

        if (!profile && !error) {
            const cleanUsername = metaName.toLowerCase().replace(/[^a-z0-9]+/g, '_');
            const newProfile = {
                id: user.id,
                email: user.email,
                name: metaName,
                username: cleanUsername,
                grade: 'Kelas 5 SD',
                world: 'Dunia 2 · Zona Petualang',
                plan: 'free',
                xp: 100,
                coins: 50,
                streak: 1,
                avatar: '🦉',
                owned_avatars: ['🦉', '🦊'],
                onboarded: false
            };
            await supabaseClient.from('profiles').upsert(newProfile);
            applyProfileToState(newProfile);
        } else if (profile) {
            applyProfileToState(profile);
        }
        saveToStorage();
        refreshAllUI();
    } catch (e) {
        console.error('Error loading profile from Supabase:', e);
    }
}

function applyProfileToState(profile) {
    state.student.id = profile.id;
    state.student.name = profile.name || 'Petualang Mathverse';
    state.student.username = profile.username || state.student.name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    state.student.parentEmail = profile.email || '';
    state.student.grade = profile.grade || 'Kelas 5 SD';
    state.student.world = profile.world || 'Dunia 2 · Zona Petualang';
    state.student.plan = profile.plan || 'free';
    state.student.xp = typeof profile.xp === 'number' ? profile.xp : 100;
    state.student.coins = typeof profile.coins === 'number' ? profile.coins : 50;
    state.student.streak = typeof profile.streak === 'number' ? profile.streak : 1;
    state.student.avatar = profile.avatar || '🦉';
    state.student.ownedAvatars = Array.isArray(profile.owned_avatars) && profile.owned_avatars.length > 0 ? profile.owned_avatars : ['🦉', '🦊'];
    state.student.onboarded = Boolean(profile.onboarded);
    state.currentMaterialId = mapGradeToMaterialId(state.student.grade);
    if (typeof syncCurriculumWithStudentGrade === 'function') syncCurriculumWithStudentGrade(true);
}

async function syncProfileToSupabase() {
    if (!supabaseClient || !currentAuthUser) return;
    try {
        await supabaseClient
            .from('profiles')
            .update({
                name: state.student.name,
                username: state.student.username,
                grade: state.student.grade,
                world: state.student.world,
                xp: state.student.xp,
                coins: state.student.coins,
                streak: state.student.streak,
                avatar: state.student.avatar,
                owned_avatars: state.student.ownedAvatars,
                onboarded: Boolean(state.student.onboarded)
            })
            .eq('id', currentAuthUser.id);
    } catch (e) {
        console.warn('Sync profile warning:', e);
    }
}

function loadFromStorage() {
    try {
        const savedStudent = localStorage.getItem('mv_student');
        if (savedStudent) {
            const parsed = JSON.parse(savedStudent);
            Object.assign(state.student, parsed);
        }
        const savedUsers = localStorage.getItem('mv_users');
        if (savedUsers) {
            state.users = JSON.parse(savedUsers);
        }
        // Muat database Link YouTube Materi yang sudah diinput Fasilitator (Array of Objects)
        const savedVideos = localStorage.getItem('mv_materi_videos_v1');
        if (savedVideos) {
            const parsedVideos = JSON.parse(savedVideos);
            if (Array.isArray(parsedVideos) && parsedVideos.length > 0) {
                parsedVideos.forEach(sv => {
                    const target = state.materiVideos.find(v => v.chapterId === sv.chapterId);
                    if (target && sv.youtubeUrl) {
                        target.youtubeUrl = sv.youtubeUrl;
                    }
                });
            }
        }
        // Muat jadwal Live Class Zoom mingguan (2x seminggu) yang diatur oleh Admin
        const savedSessions = localStorage.getItem('mv_live_sessions_v1');
        if (savedSessions) {
            const parsedSessions = JSON.parse(savedSessions);
            if (Array.isArray(parsedSessions) && parsedSessions.length > 0) {
                state.liveSessions = parsedSessions.map(s => ({
                    ...s,
                    topic: typeof s.topic === 'string' ? s.topic.replace(/&amp;/g, '&') : s.topic
                }));
            }
        }
        // Muat tabel daftar verifikasi video YouTube di Panel Admin
        const savedVideoList = localStorage.getItem('mv_video_list_v1');
        if (savedVideoList) {
            const parsedList = JSON.parse(savedVideoList);
            if (Array.isArray(parsedList) && parsedList.length > 0) {
                state.videoList = parsedList;
            }
        }
    } catch(e) {}
}

function saveToStorage() {
    try {
        localStorage.setItem('mv_student', JSON.stringify(state.student));
        localStorage.setItem('mv_users', JSON.stringify(state.users));
        localStorage.setItem('mv_materi_videos_v1', JSON.stringify(state.materiVideos));
        localStorage.setItem('mv_live_sessions_v1', JSON.stringify(state.liveSessions));
        localStorage.setItem('mv_video_list_v1', JSON.stringify(state.videoList));
    } catch(e) {}
}

function selectPlanAndRegister(plan) {
    if (plan === 'premium') {
        if (currentSession && currentAuthUser) {
            openPaymentGatewayModal();
        } else {
            sessionStorage.setItem('mv_pending_upgrade', '1');
            switchView('register');
            showToast('Silakan buat akun dulu (Email atau Google), lalu lanjut pembayaran Premium via Xendit!');
        }
    } else {
        sessionStorage.removeItem('mv_pending_upgrade');
        if (currentSession && currentAuthUser) {
            switchView('student');
        } else {
            switchView('register');
            showToast('Paket Free dipilih! Silakan daftar akun.');
        }
    }
}

async function handleGoogleOAuth() {
    if (!supabaseClient) {
        showAuthBoxMessage('login-auth-msg', '⚠️ Koneksi Supabase belum aktif. Pastikan SUPABASE_URL dan SUPABASE_ANON_KEY sudah diisi di Vercel Environment Variables.', 'error');
        showAuthBoxMessage('reg-auth-msg', '⚠️ Koneksi Supabase belum aktif. Pastikan SUPABASE_URL dan SUPABASE_ANON_KEY sudah diisi di Vercel Environment Variables.', 'error');
        showToast('⚠️ Konfigurasi Supabase belum diisi di Vercel.');
        return;
    }

    showToast('🔄 Mengarahkan ke halaman login Google...');
    const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: 'google',
        options: {
            redirectTo: window.location.origin,
            queryParams: {
                access_type: 'offline',
                prompt: 'select_account'
            }
        }
    });

    if (error) {
        const msg = translateAuthError(error);
        showAuthBoxMessage('login-auth-msg', '❌ ' + msg, 'error');
        showAuthBoxMessage('reg-auth-msg', '❌ ' + msg, 'error');
        showToast('❌ Gagal login Google: ' + msg);
    }
}

// Alias agar tombol lama tetap kompatibel
function handleGoogleRegisterMock() {
    return handleGoogleOAuth();
}

async function handleRegisterSubmit(event) {
    if (event) event.preventDefault();
    showAuthBoxMessage('reg-auth-msg', '', '');

    const name = document.getElementById('reg-child-name').value.trim();
    const email = document.getElementById('reg-parent-email').value.trim().toLowerCase();
    const password = document.getElementById('reg-password').value;
    const passwordConfirm = document.getElementById('reg-password-confirm').value;

    if (!name || !email || !password) {
        showAuthBoxMessage('reg-auth-msg', '⚠️ Mohon lengkapi nama lengkap, email, dan kata sandi.', 'error');
        return;
    }
    if (password.length < 8) {
        showAuthBoxMessage('reg-auth-msg', '⚠️ Kata sandi minimal harus 8 karakter.', 'error');
        return;
    }
    if (password !== passwordConfirm) {
        showAuthBoxMessage('reg-auth-msg', '⚠️ Konfirmasi kata sandi tidak cocok.', 'error');
        return;
    }

    if (!supabaseClient) {
        showAuthBoxMessage('reg-auth-msg', '⚠️ Database Supabase belum terhubung. Tambahkan SUPABASE_URL dan SUPABASE_ANON_KEY di Vercel Settings → Environment Variables.', 'error');
        return;
    }

    const btn = document.getElementById('btn-reg-submit');
    const origText = btn ? btn.innerHTML : '';
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '⏳ Mendaftarkan akun...';
    }

    try {
        const { data, error } = await supabaseClient.auth.signUp({
            email: email,
            password: password,
            options: {
                data: { full_name: name },
                emailRedirectTo: window.location.origin
            }
        });

        if (error) {
            showAuthBoxMessage('reg-auth-msg', '❌ ' + translateAuthError(error), 'error');
            return;
        }

        if (data && data.session && data.user) {
            currentSession = data.session;
            currentAuthUser = data.user;
            await loadUserProfileFromSupabase(data.user);
            state.student.name = name;
            state.student.parentEmail = email;
            state.student.username = name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
            await syncProfileToSupabase();
            showToast('🎉 Akun berhasil dibuat! Lanjutkan pilih kelasmu.');
            switchView('onboard-1');
        } else {
            showAuthBoxMessage('reg-auth-msg', '✉️ Pendaftaran berhasil! Kami telah mengirim link verifikasi ke email ' + email + '. Silakan cek kotak masuk (atau folder Spam), klik link tersebut, lalu login.', 'success');
            showToast('✉️ Cek email kamu untuk verifikasi akun!');
        }
    } catch (err) {
        showAuthBoxMessage('reg-auth-msg', '❌ ' + translateAuthError(err), 'error');
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = origText;
        }
    }
}

async function handleLoginSubmit(event) {
    if (event) event.preventDefault();
    showAuthBoxMessage('login-auth-msg', '', '');

    const email = document.getElementById('login-identifier').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
        showAuthBoxMessage('login-auth-msg', '⚠️ Masukkan email dan kata sandi kamu.', 'error');
        return;
    }

    if (!supabaseClient) {
        showAuthBoxMessage('login-auth-msg', '⚠️ Database Supabase belum terhubung. Tambahkan SUPABASE_URL dan SUPABASE_ANON_KEY di Vercel Settings → Environment Variables.', 'error');
        return;
    }

    const btn = document.getElementById('btn-login-submit');
    const origText = btn ? btn.innerHTML : '';
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '⏳ Memverifikasi akun...';
    }

    try {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            showAuthBoxMessage('login-auth-msg', '❌ ' + translateAuthError(error), 'error');
            return;
        }

        if (data && data.session && data.user) {
            currentSession = data.session;
            currentAuthUser = data.user;
            await loadUserProfileFromSupabase(data.user);
            showToast('👋 Selamat datang kembali, ' + state.student.name + '!');
            if (!state.student.onboarded) {
                switchView('onboard-1');
            } else {
                switchView('student');
                if (sessionStorage.getItem('mv_pending_upgrade') === '1') {
                    sessionStorage.removeItem('mv_pending_upgrade');
                    setTimeout(() => openPaymentGatewayModal(), 400);
                }
            }
        }
    } catch (err) {
        showAuthBoxMessage('login-auth-msg', '❌ ' + translateAuthError(err), 'error');
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = origText;
        }
    }
}

async function handleLogout() {
    try {
        if (supabaseClient) {
            await supabaseClient.auth.signOut();
        }
    } catch (e) {}
    currentSession = null;
    currentAuthUser = null;
    try {
        localStorage.removeItem('mv_student');
    } catch (e) {}
    showToast('Anda telah keluar dari akun. Sampai jumpa lagi!');
    switchView('landing');
}

function togglePassVisibility(inputId, btnId) {
    const input = document.getElementById(inputId);
    const btn = document.getElementById(btnId);
    if (input && btn) {
        if (input.type === 'password') {
            input.type = 'text';
            btn.textContent = 'Sembunyikan';
        } else {
            input.type = 'password';
            btn.textContent = 'Tampilkan';
        }
    }
}


/* =========================================================================
   ALUR DUOLINGO PER-MATERI: MATERI, VIDEO, LATIHAN, KUIS
   ========================================================================= */
function selectActiveMaterial(id, doToast) {
    state.currentMaterialId = id;
    const mat = state.materials[id] || state.materials[2];

    const activeMateriName = document.getElementById('active-materi-name');
    if (activeMateriName) activeMateriName.textContent = mat.name;

    const cardMateriDesc = document.getElementById('card-materi-desc');
    if (cardMateriDesc) cardMateriDesc.textContent = mat.desc;

    const materiVideoTitle = document.getElementById('materi-video-card-title');
    if (materiVideoTitle) materiVideoTitle.textContent = mat.videoTitle;

    const materiVideoHost = document.getElementById('materi-video-host-name');
    if (materiVideoHost) materiVideoHost.textContent = mat.host;

    const timelineTitle = document.getElementById('timeline-materi-title');
    if (timelineTitle) timelineTitle.textContent = mat.name;

    // Update Tab Buttons
    for (let i = 1; i <= 3; i++) {
        const btn = document.getElementById('mat-tab-btn-' + i);
        if (btn) {
            if (i === id) btn.classList.add('active');
            else btn.classList.remove('active');
        }
    }

    if (doToast) {
        showToast('Beralih ke ' + mat.name);
    }
}

function openReadingModal() {
    const mat = state.materials[state.currentMaterialId];
    if (!mat) return;

    document.getElementById('modal-reading-tag-title').textContent = mat.name;
    document.getElementById('modal-reading-illustration').innerHTML = '<div style="font-size:54px;">' + mat.illustration + '</div>';
    document.getElementById('modal-reading-heading').textContent = mat.heading;
    document.getElementById('modal-reading-story').innerHTML = mat.story;

    const modal = document.getElementById('modal-reading');
    if (modal) modal.style.display = 'flex';
}

function openExerciseModal() {
    const mat = state.materials[state.currentMaterialId];
    if (!mat) return;

    document.getElementById('exercise-question-title').textContent = mat.exerciseQuestion;
    document.getElementById('inp-exercise-answer').value = '';
    const fb = document.getElementById('exercise-feedback-box');
    fb.style.display = 'none';

    const modal = document.getElementById('modal-exercise');
    if (modal) modal.style.display = 'flex';
}

function checkExerciseAnswer() {
    const mat = state.materials[state.currentMaterialId];
    const val = document.getElementById('inp-exercise-answer').value.trim();
    const fb = document.getElementById('exercise-feedback-box');

    if (!val) {
        fb.style.display = 'block';
        fb.style.background = '#FEF2F2';
        fb.style.color = '#991B1B';
        fb.innerHTML = 'Ketik jawabanmu terlebih dahulu!';
        return;
    }

    if (val === mat.exerciseAnswer || (mat.id === 1 && (val === '6/9' || val === '2/3'))) {
        fb.style.display = 'block';
        fb.style.background = '#ECFDF5';
        fb.style.color = '#065F46';
        fb.innerHTML = '🎉 Benar sekali! Langkah penyelesaianmu tepat. Kamu siap untuk Kuis Harian!';
        showToast('Jawaban benar! +10 XP');
        state.student.xp += 10;
        refreshAllUI();
    } else {
        fb.style.display = 'block';
        fb.style.background = '#FEF2F2';
        fb.style.color = '#991B1B';
        fb.innerHTML = 'Jawaban belum tepat. ' + mat.exerciseHint;
    }
}


/* =========================================================================
   KUIS EVALUASI INTERAKTIF (+50 XP, +20 KOIN)
   ========================================================================= */
function openQuizModal(materialId) {
    if (materialId) state.currentMaterialId = materialId;
    const mat = state.materials[state.currentMaterialId];

    state.currentQuiz.materialId = state.currentMaterialId;
    state.currentQuiz.selectedIndex = null;
    state.currentQuiz.correctIndex = mat.quizCorrect;

    const modal = document.getElementById('modal-quiz');
    if (modal) modal.style.display = 'flex';

    document.getElementById('quiz-step-reading').style.display = 'block';
    document.getElementById('quiz-step-questions').style.display = 'none';
    document.getElementById('quiz-step-result').style.display = 'none';

    document.getElementById('quiz-modal-level-title').textContent = mat.name;
    document.getElementById('quiz-material-title').textContent = mat.heading;
    document.getElementById('quiz-material-desc').innerHTML = mat.story;
}

function startQuizQuestions() {
    const mat = state.materials[state.currentMaterialId];

    document.getElementById('quiz-step-reading').style.display = 'none';
    document.getElementById('quiz-step-questions').style.display = 'block';

    const questionText = document.getElementById('quiz-question-text');
    const optionsContainer = document.getElementById('quiz-options-container');
    const feedbackBox = document.getElementById('quiz-feedback-box');
    feedbackBox.style.display = 'none';

    questionText.textContent = mat.quizQuestion;
    state.currentQuiz.correctIndex = mat.quizCorrect;

    optionsContainer.innerHTML = mat.quizOptions.map((opt, idx) => `
        <button type="button" onclick="selectQuizAnswer(${idx})" id="quiz-opt-btn-${idx}" class="btn btn-outline" style="text-align:left; padding:12px 18px; font-size:13.5px; font-weight:700; border-radius:12px; display:flex; align-items:center; justify-content:space-between;">
            <span>${String.fromCharCode(65 + idx)}. ${opt}</span>
        </button>
    `).join('');
}

function selectQuizAnswer(idx) {
    state.currentQuiz.selectedIndex = idx;
    const isCorrect = idx === state.currentQuiz.correctIndex;
    const feedbackBox = document.getElementById('quiz-feedback-box');

    for (let i = 0; i < 4; i++) {
        const btn = document.getElementById('quiz-opt-btn-' + i);
        if (btn) {
            btn.style.borderColor = 'var(--border-light)';
            btn.style.background = '#FFFFFF';
        }
    }

    const clickedBtn = document.getElementById('quiz-opt-btn-' + idx);
    if (isCorrect) {
        if (clickedBtn) {
            clickedBtn.style.borderColor = '#10B981';
            clickedBtn.style.background = '#ECFDF5';
        }
        feedbackBox.style.display = 'block';
        feedbackBox.style.background = '#ECFDF5';
        feedbackBox.style.color = '#065F46';
        feedbackBox.style.border = '1px solid #A7F3D0';
        feedbackBox.innerHTML = '🎉 Jawaban Benar! Pemahaman konsepmu sangat baik.';

        setTimeout(() => {
            document.getElementById('quiz-step-questions').style.display = 'none';
            document.getElementById('quiz-step-result').style.display = 'block';
        }, 900);
    } else {
        if (clickedBtn) {
            clickedBtn.style.borderColor = '#EF4444';
            clickedBtn.style.background = '#FEF2F2';
        }
        feedbackBox.style.display = 'block';
        feedbackBox.style.background = '#FEF2F2';
        feedbackBox.style.color = '#991B1B';
        feedbackBox.style.border = '1px solid #FECACA';
        feedbackBox.innerHTML = 'Jawaban kurang tepat. Periksa kembali kelipatan atau perhitungannya!';
    }
}

async function claimQuizRewardAndClose() {
    state.student.xp += 50;
    state.student.coins += 20;
    saveToStorage();
    await syncProfileToSupabase();
    closeModal('modal-quiz');
    refreshAllUI();
    showToast('✨ Hadiah +50 XP & +20 Koin berhasil ditambahkan & disimpan!');
}


/* =========================================================================
   ALUR 1: NAVIGASI SIDEBAR DASHBOARD SISWA (GAYA CEREBRUM / LMS)
   Berfungsi untuk berpindah antar tab di kanan (Beranda, Materi, Quiz, Live Class)
   menggunakan toggle class .hidden + animasi Fade-In & Slide-Up (0.3s)
   ========================================================================= */
function switchStudentLmsTab(tabName) {
    const normalizedTab = tabName === 'latsol' ? 'quiz' : tabName;
    const tabs = ['beranda', 'materi', 'quiz', 'live'];

    tabs.forEach(t => {
        const panel = document.getElementById('student-lms-' + t);
        const navBtn = document.getElementById('lms-nav-' + t);

        if (t === normalizedTab) {
            // Tampilkan konten tab yang dipilih + jalankan animasi Fade-In & Slide-Up
            if (panel) {
                panel.classList.remove('hidden');
                panel.style.display = 'block';
                triggerFadeSlideUp(panel);
            }
            // Highlight tombol menu aktif di Sidebar kiri menjadi ungu (.btn-primary)
            if (navBtn) {
                navBtn.classList.remove('btn-outline');
                navBtn.classList.add('btn-primary');
                navBtn.style.fontWeight = '800';
            }
        } else {
            // Sembunyikan tab lainnya (tambah class .hidden)
            if (panel) {
                panel.classList.add('hidden');
                panel.style.display = 'none';
                panel.classList.remove('mv-animate-in');
            }
            // Kembalikan tombol menu lain menjadi .btn-outline
            if (navBtn) {
                navBtn.classList.remove('btn-primary');
                navBtn.classList.add('btn-outline');
                navBtn.style.fontWeight = '700';
            }
        }
    });

    if (normalizedTab === 'materi' && typeof renderMateriGrid === 'function') {
        renderMateriGrid();
    }
    if (normalizedTab === 'quiz' && typeof renderDuolingoPath === 'function') {
        renderDuolingoPath();
    }
    if (normalizedTab === 'live' && typeof renderLiveClassesByGrade === 'function') {
        renderLiveClassesByGrade();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Shortcut membuka Modal Baca Materi dari Dashboard + update progres Misi Harian
function openMaterialById(materialId) {
    selectActiveMaterial(materialId, false);
    openReadingModal();

    const readBar = document.getElementById('mission-read-bar');
    const readStatus = document.getElementById('mission-read-status');
    const readBadge = document.getElementById('mission-read-badge');
    if (readBar) readBar.style.width = '100%';
    if (readStatus) readStatus.textContent = '✓ Misi tercapai! Kamu sudah membaca rangkuman materi hari ini.';
    if (readBadge) {
        readBadge.className = 'badge-pill badge-success';
        readBadge.textContent = '✓ Selesai';
    }
}

// Shortcut membuka Video Pembahasan (terhubung dengan cek Premium & Xendit)
function openVideoById(materialId) {
    selectActiveMaterial(materialId, false);
    handleStudentVideoClick();
}


// (Engine Kurikulum Kelas 4-6 SD & Quiz Duolingo dimuat dari generator/duolingo_engine.js)


/* =========================================================================
   PAYMENT GATEWAY: XENDIT RESMI (SANDBOX / LIVE) + SIMULASI LOKAL INSTAN
   - Mendukung pembayaran asli via Xendit (auto-polling verifikasi lunas + auto-aktif Premium)
   - Mendukung Simulasi Bayar Lunas Instan untuk presentasi / demo tanpa redirect
   - Kwitansi pembayaran lengkap + bisa dicetak / dilihat kembali kapan saja
   ========================================================================= */
let selectedPaymentMethodLabel = 'QRIS · All E-Wallet & M-Banking';
let lastSavedReceipt = null;

function formatReceiptDateWIB(isoStr) {
    try {
        const d = isoStr ? new Date(isoStr) : new Date();
        return d.toLocaleString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }) + ' WIB';
    } catch (e) {
        return new Date().toLocaleDateString('id-ID');
    }
}

function selectPaymentMethod(label, key) {
    selectedPaymentMethodLabel = label;
    const keys = ['qris', 'ewallet', 'va'];
    const defaultBorders = { qris: '#E9D5FF', ewallet: '#BBF7D0', va: '#BFDBFE' };
    keys.forEach(k => {
        const el = document.getElementById('pg-method-' + k);
        if (!el) return;
        if (k === key) {
            el.style.border = '2px solid #6344E8';
            el.style.boxShadow = '0 4px 12px rgba(99,68,232,0.16)';
        } else {
            el.style.border = '1.5px solid ' + defaultBorders[k];
            el.style.boxShadow = 'none';
        }
    });
}

function handleSidebarPremiumClick() {
    if (state.student.plan === 'premium') {
        let saved = lastSavedReceipt;
        if (!saved) {
            try {
                const raw = localStorage.getItem('mv_last_receipt_v1');
                if (raw) saved = JSON.parse(raw);
            } catch (e) {}
        }
        if (!saved) {
            saved = {
                external_id: 'MV-PREM-' + (state.student.username || 'USER').toUpperCase(),
                student_name: state.student.name || 'Siswa Mathverse',
                email: (currentAuthUser && currentAuthUser.email) || state.student.parentEmail || '-',
                method: 'Mathverse Premium Aktif',
                paid_at: new Date().toISOString(),
                mode: 'premium'
            };
        }
        const modal = document.getElementById('modal-payment-gateway');
        if (modal) {
            modal.style.display = 'flex';
            renderPaymentSuccessReceipt(saved);
        }
        return;
    }
    openUpgradeModal();
}

function openUpgradeModal() {
    const modal = document.getElementById('modal-upgrade');
    if (modal) modal.style.display = 'flex';
}

function showPaymentError(msg) {
    const errEl = document.getElementById('pg-error-box');
    if (!errEl) return;
    if (!msg) {
        errEl.style.display = 'none';
        errEl.innerHTML = '';
        return;
    }
    errEl.style.display = 'block';
    errEl.innerHTML = msg;
}

function openPaymentGatewayModal() {
    if (!currentSession || !currentAuthUser) {
        sessionStorage.setItem('mv_pending_upgrade', '1');
        closeModal('modal-upgrade');
        showToast('🔐 Silakan daftar atau masuk akun terlebih dahulu untuk melanjutkan pembayaran via Xendit!');
        switchView('register');
        return;
    }

    const modal = document.getElementById('modal-payment-gateway');
    if (!modal) return;

    modal.style.display = 'flex';
    document.getElementById('pg-checkout-view').style.display = 'block';
    document.getElementById('pg-loading-view').style.display = 'none';
    document.getElementById('pg-success-view').style.display = 'none';
    showPaymentError('');

    const buyerName = document.getElementById('pg-buyer-name');
    const buyerEmail = document.getElementById('pg-buyer-email');
    const modeBadge = document.getElementById('pg-mode-badge');

    if (buyerName) buyerName.textContent = state.student.name || 'Siswa Mathverse';
    if (buyerEmail) buyerEmail.textContent = currentAuthUser.email || state.student.parentEmail || '-';
    if (modeBadge) {
        if (appConfig.xenditMode === 'production') {
            modeBadge.textContent = 'Xendit Live · Pembayaran Asli';
        } else if (appConfig.xenditMode === 'sandbox') {
            modeBadge.textContent = 'Xendit Official Checkout (Sandbox)';
        } else {
            modeBadge.textContent = 'Xendit Official Checkout';
        }
    }
}

function renderPaymentSuccessReceipt(receipt) {
    lastSavedReceipt = receipt;
    try {
        localStorage.setItem('mv_last_receipt_v1', JSON.stringify(receipt));
    } catch (e) {}

    document.getElementById('pg-checkout-view').style.display = 'none';
    document.getElementById('pg-loading-view').style.display = 'none';
    document.getElementById('pg-success-view').style.display = 'block';

    const badgeEl = document.getElementById('pg-receipt-badge');
    const trxEl = document.getElementById('pg-receipt-trx');
    const nameEl = document.getElementById('pg-receipt-name');
    const emailEl = document.getElementById('pg-receipt-email');
    const methodEl = document.getElementById('pg-receipt-method');
    const dateEl = document.getElementById('pg-receipt-date');

    if (badgeEl) {
        badgeEl.textContent = receipt.mode === 'simulation'
            ? 'Simulasi Pembayaran Berhasil · LUNAS'
            : 'Transaksi Xendit Berhasil · LUNAS';
    }
    if (trxEl) trxEl.textContent = receipt.external_id || '-';
    if (nameEl) nameEl.textContent = receipt.student_name || state.student.name || '-';
    if (emailEl) emailEl.textContent = receipt.email || state.student.parentEmail || '-';
    if (methodEl) methodEl.textContent = receipt.method || 'QRIS / Xendit';
    if (dateEl) dateEl.textContent = formatReceiptDateWIB(receipt.paid_at);
}

function printPaymentReceipt() {
    const r = lastSavedReceipt || {
        external_id: document.getElementById('pg-receipt-trx') ? document.getElementById('pg-receipt-trx').textContent : '-',
        student_name: document.getElementById('pg-receipt-name') ? document.getElementById('pg-receipt-name').textContent : state.student.name,
        email: document.getElementById('pg-receipt-email') ? document.getElementById('pg-receipt-email').textContent : state.student.parentEmail,
        method: document.getElementById('pg-receipt-method') ? document.getElementById('pg-receipt-method').textContent : selectedPaymentMethodLabel,
        paid_at: new Date().toISOString()
    };

    const win = window.open('', '_blank', 'width=520,height=640');
    if (!win) {
        window.print();
        return;
    }
    win.document.write(
        '<!DOCTYPE html><html><head><title>Kwitansi Pembayaran Mathverse - ' + r.external_id + '</title>'
        + '<style>body{font-family:Arial,sans-serif;padding:28px;color:#18181B;} .box{max-width:440px;margin:0 auto;border:2px dashed #CBD5E1;border-radius:14px;padding:22px;} h2{color:#6344E8;margin:0 0 6px 0;} .row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #F1F5F9;font-size:13px;} .lunas{display:inline-block;background:#ECFDF5;color:#059669;padding:4px 12px;border-radius:99px;font-weight:800;font-size:12px;margin:10px 0;}</style>'
        + '</head><body><div class="box">'
        + '<h2>Mathverse EdTech</h2><div style="font-size:12px;color:#64748B;">Kwitansi Resmi Langganan Paket Premium</div>'
        + '<div class="lunas">✓ LUNAS · PREMIUM AKTIF (30 HARI)</div>'
        + '<div class="row"><span>No. Invoice</span><strong>' + r.external_id + '</strong></div>'
        + '<div class="row"><span>Nama Siswa</span><strong>' + (r.student_name || '-') + '</strong></div>'
        + '<div class="row"><span>Email Akun</span><strong>' + (r.email || '-') + '</strong></div>'
        + '<div class="row"><span>Paket</span><strong>Mathverse Premium (30 Hari)</strong></div>'
        + '<div class="row"><span>Metode Bayar</span><strong>' + (r.method || 'Xendit') + '</strong></div>'
        + '<div class="row"><span>Waktu Lunas</span><strong>' + formatReceiptDateWIB(r.paid_at) + '</strong></div>'
        + '<div class="row" style="border:none;font-size:15px;"><span>Total Bayar</span><strong style="color:#6344E8;">Rp 50.000</strong></div>'
        + '<p style="font-size:11px;color:#94A3B8;margin-top:16px;text-align:center;">Terima kasih telah belajar bersama Mathverse!</p>'
        + '</div><' + 'script>window.onload=function(){window.print();};<' + '/script></body></html>'
    );
    win.document.close();
}

// =========================================================================
// OPSI 1: CHECKOUT RESMI XENDIT (SANDBOX / LIVE)
// =========================================================================
async function startXenditCheckout() {
    showPaymentError('');

    if (!currentSession || !currentAuthUser) {
        sessionStorage.setItem('mv_pending_upgrade', '1');
        closeModal('modal-payment-gateway');
        closeModal('modal-upgrade');
        showToast('🔐 Untuk checkout resmi Xendit, silakan daftar/masuk akun dulu (atau pakai tombol Simulasi Instan).');
        switchView('register');
        return;
    }

    if (!supabaseClient) {
        showPaymentError('⚠️ Supabase belum terhubung. Gunakan tombol <strong>Simulasi Bayar Lunas Instan</strong> di bawah untuk demo lokal.');
        return;
    }

    const { data: sessionData } = await supabaseClient.auth.getSession();
    const session = sessionData && sessionData.session;
    if (!session || !session.access_token) {
        showPaymentError('⚠️ Sesi login kamu sudah habis. Silakan login kembali terlebih dahulu.');
        return;
    }

    document.getElementById('pg-checkout-view').style.display = 'none';
    document.getElementById('pg-loading-view').style.display = 'block';
    const titleEl = document.getElementById('pg-loading-title');
    const descEl = document.getElementById('pg-loading-desc');
    if (titleEl) titleEl.textContent = 'Membuat Tagihan Resmi Xendit...';
    if (descEl) descEl.textContent = 'Menghubungkan ke server Xendit untuk membuka QRIS, E-Wallet & Transfer Bank VA.';

    try {
        const resp = await fetch('/api/create-xendit-invoice', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + session.access_token
            },
            body: JSON.stringify({
                studentName: state.student.name
            })
        });

        const result = await resp.json();
        if (!resp.ok || !result.invoice_url) {
            document.getElementById('pg-loading-view').style.display = 'none';
            document.getElementById('pg-checkout-view').style.display = 'block';
            const errMsg = result && result.error === 'XENDIT_NOT_CONFIGURED'
                ? '⚠️ <strong>XENDIT_SECRET_KEY</strong> belum ditambahkan di Vercel. Kamu tetap bisa menggunakan tombol <strong>Simulasi Bayar Lunas Instan</strong> di bawah!'
                : '❌ ' + (result.message || result.error || 'Gagal membuat tagihan Xendit.');
            showPaymentError(errMsg);
            return;
        }

        // Simpan external_id sebelum redirect agar verifikasi pasca-bayar selalu akurat
        if (result.external_id) {
            try { sessionStorage.setItem('mv_last_external_id', result.external_id); } catch (e) {}
        }

        if (titleEl) titleEl.textContent = 'Mengarahkan ke Xendit Checkout...';
        if (descEl) descEl.textContent = 'Silakan selesaikan pembayaran via QRIS, E-Wallet, atau Transfer Bank di halaman Xendit.';

        window.location.href = result.invoice_url;
    } catch (err) {
        document.getElementById('pg-loading-view').style.display = 'none';
        document.getElementById('pg-checkout-view').style.display = 'block';
        showPaymentError('❌ Gagal menghubungi server pembayaran: ' + (err.message || err));
    }
}

// =========================================================================
// OPSI 2: SIMULASI BAYAR LUNAS INSTAN (LOKAL / PRESENTASI TANPA REDIRECT)
// =========================================================================
async function startSimulatedInstantPayment() {
    showPaymentError('');
    document.getElementById('pg-checkout-view').style.display = 'none';
    document.getElementById('pg-loading-view').style.display = 'block';
    document.getElementById('pg-success-view').style.display = 'none';

    const titleEl = document.getElementById('pg-loading-title');
    const descEl = document.getElementById('pg-loading-desc');
    if (titleEl) titleEl.textContent = 'Memverifikasi Pembayaran (' + selectedPaymentMethodLabel.split('·')[0].trim() + ')...';
    if (descEl) descEl.textContent = 'Mengonfirmasi status lunas dan mengaktifkan paket Mathverse Premium ⭐ secara otomatis.';

    // Simulasi proses verifikasi gateway 1.2 detik agar realistis saat presentasi
    await new Promise(resolve => setTimeout(resolve, 1200));

    // 1. Aktifkan status Premium di state aplikasi & localStorage
    state.student.plan = 'premium';
    const matchedUser = state.users.find(u => u.username === state.student.username || (state.student.id && u.id === state.student.id));
    if (matchedUser) matchedUser.plan = 'premium';
    saveToStorage();

    // 2. Sinkronkan juga ke database Supabase (jika user sedang login akun Supabase)
    if (currentAuthUser && currentAuthUser.id) {
        try {
            await fetch('/api/admin-users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: currentAuthUser.id, plan: 'premium' })
            });
        } catch (e) {
            console.warn('Simulasi lokal: skip sync Supabase offline', e);
        }
    }

    // 3. Perbarui seluruh UI (sidebar, profil, tombol Video & Zoom langsung terbuka!)
    refreshAllUI();

    // 4. Tampilkan Kwitansi Pembayaran Lunas
    const simInvoiceId = 'MV-SIM-' + Date.now().toString().slice(-8);
    renderPaymentSuccessReceipt({
        external_id: simInvoiceId,
        student_name: state.student.name || 'Siswa Mathverse',
        email: (currentAuthUser && currentAuthUser.email) || state.student.parentEmail || 'siswa@mathverse.id',
        method: selectedPaymentMethodLabel + ' (Simulasi)',
        paid_at: new Date().toISOString(),
        mode: 'simulation'
    });
    showToast('🎉 Pembayaran berhasil! Akun kamu otomatis menjadi Premium ⭐!');
}

async function handlePaymentReturnUrl(payStatus, externalId) {
    // Bersihkan query parameter di address bar agar tidak berulang saat refresh
    try {
        window.history.replaceState({}, document.title, window.location.pathname);
    } catch (e) {}

    if (payStatus === 'failed') {
        try { sessionStorage.removeItem('mv_last_external_id'); } catch (e) {}
        switchView('student');
        showToast('⚠️ Pembayaran belum selesai atau dibatalkan. Kamu bisa mencoba lagi kapan saja.');
        return;
    }

    if (payStatus === 'success' && externalId) {
        switchView('student');
        await verifyXenditPayment(externalId);
    }
}

// Verifikasi pasca-bayar Xendit dengan Auto-Retry Polling (maks 4x tiap 2 detik)
// agar status PAID/SETTLED yang baru diproses Xendit langsung mengaktifkan Premium otomatis!
async function verifyXenditPayment(externalId) {
    const modal = document.getElementById('modal-payment-gateway');
    if (modal) modal.style.display = 'flex';
    document.getElementById('pg-checkout-view').style.display = 'none';
    document.getElementById('pg-loading-view').style.display = 'block';
    document.getElementById('pg-success-view').style.display = 'none';

    const titleEl = document.getElementById('pg-loading-title');
    const descEl = document.getElementById('pg-loading-desc');

    try {
        const { data: sessionData } = await supabaseClient.auth.getSession();
        const session = sessionData && sessionData.session;
        if (!session || !session.access_token) {
            closeModal('modal-payment-gateway');
            showToast('Silakan masuk kembali untuk melihat status Premium kamu.');
            return;
        }

        const maxAttempts = 4;
        let lastData = null;

        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            if (titleEl) {
                titleEl.textContent = attempt === 1
                    ? 'Memverifikasi Pembayaran Xendit...'
                    : 'Menunggu Konfirmasi Lunas Xendit (' + attempt + '/' + maxAttempts + ')...';
            }
            if (descEl) {
                descEl.textContent = 'Mengecek status lunas resmi dari server Xendit & mengaktifkan paket Premium kamu secara otomatis.';
            }

            const resp = await fetch('/api/check-payment?external_id=' + encodeURIComponent(externalId), {
                method: 'GET',
                cache: 'no-store',
                headers: {
                    'Authorization': 'Bearer ' + session.access_token
                }
            });

            const data = await resp.json();
            lastData = data;

            if (resp.ok && (data.status === 'PAID' || data.status === 'SETTLED')) {
                try { sessionStorage.removeItem('mv_last_external_id'); } catch (e) {}

                // Pastikan status Premium langsung aktif di state, localStorage, & UI
                await loadUserProfileFromSupabase(session.user);
                state.student.plan = 'premium';
                const matchedUser = state.users.find(u => u.username === state.student.username || (state.student.id && u.id === state.student.id));
                if (matchedUser) matchedUser.plan = 'premium';
                saveToStorage();
                refreshAllUI();

                const methodLabel = [data.payment_method, data.payment_channel].filter(Boolean).join(' · ') || 'Xendit Official Payment';
                renderPaymentSuccessReceipt({
                    external_id: data.external_id || externalId,
                    student_name: state.student.name || 'Siswa Mathverse',
                    email: session.user.email || state.student.parentEmail || '-',
                    method: methodLabel,
                    paid_at: data.paid_at || new Date().toISOString(),
                    mode: 'xendit'
                });
                if (typeof fetchMyTransactions === 'function') fetchMyTransactions(false);
                showToast('🎉 Pembayaran Xendit PAID (LUNAS)! Akun kamu otomatis aktif menjadi Premium ⭐!');
                return;
            }

            // Jika Xendit masih memproses status PENDING, tunggu 2 detik lalu cek ulang otomatis
            if (attempt < maxAttempts) {
                await new Promise(resolve => setTimeout(resolve, 2000));
            }
        }

        // Jika setelah 4x pengecekan masih PENDING, tampilkan tombol Cek Ulang 1-klik
        document.getElementById('pg-loading-view').style.display = 'none';
        document.getElementById('pg-checkout-view').style.display = 'block';
        const statusText = (lastData && lastData.status) ? lastData.status : 'PENDING';
        showPaymentError(
            'ℹ️ Status pembayaran <strong>' + externalId + '</strong> saat ini masih <strong>' + statusText + '</strong>. '
            + 'Jika kamu sudah menyelesaikan pembayaran, klik tombol di bawah untuk cek ulang status:<br>'
            + '<button type="button" onclick="verifyXenditPayment(\'' + externalId + '\')" class="btn btn-primary" style="margin-top:8px; padding:7px 14px; font-size:12px;">🔄 Cek Status Pembayaran Lagi</button>'
        );
    } catch (err) {
        document.getElementById('pg-loading-view').style.display = 'none';
        document.getElementById('pg-checkout-view').style.display = 'block';
        showPaymentError('❌ Gagal memverifikasi pembayaran: ' + (err.message || err));
    }
}

function finishPaymentAndEnjoy() {
    closeModal('modal-payment-gateway');
    refreshAllUI();
    showToast('🎉 Selamat! Paket Premium Aktif! Akses Zoom dan Video YouTube sudah terbuka!');
    if (state.currentView !== 'student') {
        switchView('student');
    }
}

function handleConfirmUpgrade() {
    openPaymentGatewayModal();
}

// =========================================================================
// RIWAYAT TRANSAKSI XENDIT MILIK SISWA (REAL-TIME PENDING -> PAID)
// Mengambil langsung dari Supabase /api/my-transactions untuk ditampilkan di Profil Siswa
// =========================================================================
async function fetchMyTransactions(showMsg) {
    if (!supabaseClient) return;
    try {
        const { data: sessionData } = await supabaseClient.auth.getSession();
        const session = sessionData && sessionData.session;
        if (!session || !session.access_token) return;

        const resp = await fetch('/api/my-transactions', {
            method: 'GET',
            cache: 'no-store',
            headers: {
                'Authorization': 'Bearer ' + session.access_token
            }
        });
        if (!resp.ok) return;
        const data = await resp.json();
        if (data && Array.isArray(data.transactions)) {
            state.myTransactions = data.transactions;
            renderMyTransactions();
            if (showMsg) {
                showToast('🔄 Status transaksi terbaru berhasil dimuat dari server!');
            }
        }
    } catch (e) {
        console.warn('Could not fetch student transactions:', e);
    }
}

function renderMyTransactions() {
    const tbody = document.getElementById('profile-transactions-tbody');
    if (!tbody) return;

    if (!Array.isArray(state.myTransactions) || state.myTransactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-muted); padding:16px;">Belum ada transaksi Xendit. Klik "Tingkatkan ke Premium" untuk memulai pembayaran.</td></tr>';
        return;
    }

    tbody.innerHTML = state.myTransactions.map(tx => {
        const statusUpper = (tx.status || 'PENDING').toUpperCase();
        const isPaid = statusUpper === 'PAID' || statusUpper === 'SETTLED';
        const badgeStyle = isPaid
            ? 'background:#ECFDF5; color:#059669; border:1px solid #A7F3D0;'
            : (statusUpper === 'EXPIRED'
                ? 'background:#FEF2F2; color:#DC2626; border:1px solid #FECACA;'
                : 'background:#FFFBEB; color:#B45309; border:1px solid #FDE68A;');
        const statusLabel = isPaid ? '✓ PAID (LUNAS)' : (statusUpper === 'EXPIRED' ? '✕ EXPIRED' : '⏳ PENDING');
        const methodText = [tx.payment_method, tx.payment_channel].filter(Boolean).join(' · ') || 'Menunggu Pilihan';
        const amountText = 'Rp ' + Number(tx.amount || 50000).toLocaleString('id-ID');

        let actionHtml = '';
        if (isPaid) {
            actionHtml = '<span style="font-size:11.5px; color:#059669; font-weight:700;">✓ Terverifikasi</span>';
        } else {
            actionHtml = '<div style="display:flex; gap:6px; flex-wrap:wrap;">'
                + (tx.invoice_url ? '<a href="' + tx.invoice_url + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding:4px 10px; font-size:11px; text-decoration:none;">Bayar ↗</a>' : '')
                + '<button type="button" onclick="verifyXenditPayment(\'' + tx.external_id + '\')" class="btn btn-outline" style="padding:4px 10px; font-size:11px;">Cek Status 🔄</button>'
                + '</div>';
        }

        return `
            <tr>
                <td>
                    <code style="font-size:11.5px; font-weight:700; color:#18181B;">${tx.external_id}</code>
                    <div style="font-size:10.5px; color:var(--text-muted);">${formatReceiptDateWIB(tx.paid_at || tx.created_at)}</div>
                </td>
                <td><strong style="color:var(--primary);">${amountText}</strong></td>
                <td style="font-size:12px;">${methodText}</td>
                <td><span class="badge-pill" style="font-size:10.5px; font-weight:800; ${badgeStyle}">${statusLabel}</span></td>
                <td>${actionHtml}</td>
            </tr>
        `;
    }).join('');
}

// =========================================================================
// HELPER PEMBACA LINK YOUTUBE DARI SIMULASI DATABASE (ARRAY OF OBJECTS)
// Mencari URL YouTube berdasarkan ID Bab materi yang diinput Fasilitator
// =========================================================================
function getYoutubeLinkForChapter(chapterId) {
    if (!Array.isArray(state.materiVideos)) return '';
    const item = state.materiVideos.find(v => v.chapterId === chapterId);
    if (item && item.youtubeUrl) {
        return item.youtubeUrl.trim();
    }
    return '';
}

// =========================================================================
// REDIRECT LANGSUNG KE LINK ZOOM DARI ADMIN (TANPA POP-UP SIMULASI!)
// Cara kerja:
// 1. Saat siswa mengklik "Gabung Live Zoom ↗", sistem mengecek paket Premium.
// 2. Sistem mencari objek sesi yang cocok di state.liveSessions (yang dikelola Admin).
// 3. Browser langsung membuka URL Zoom tersebut di tab baru via window.open(linkZoom, '_blank').
// =========================================================================
function handleStudentZoomClick(sessionId) {
    if (state.student.plan !== 'premium') {
        showToast('⚠️ Sesi Live Class Zoom hanya untuk paket Premium. Silakan upgrade!');
        openUpgradeModal();
        return;
    }

    // Ambil jadwal Live Class sesuai ID yang diklik atau jadwal pertama di kelas siswa
    const gradeSessions = state.liveSessions.filter(s => s.grade === state.student.grade);
    const session = (sessionId ? state.liveSessions.find(s => s.id === sessionId) : null) || gradeSessions[0] || state.liveSessions[0];

    let linkZoom = (session && session.zoomLink) ? session.zoomLink.trim() : '';
    if (!linkZoom) {
        showToast('⚠️ Link Zoom untuk sesi ini belum diatur oleh Admin.');
        return;
    }
    // Pastikan format URL memiliki protokol https:// agar terbuka dengan benar
    if (!/^https?:\/\//i.test(linkZoom)) {
        linkZoom = 'https://' + linkZoom;
    }

    // Langsung redirect ke Link Zoom yang dikelola Admin di tab baru!
    window.open(linkZoom, '_blank', 'noopener,noreferrer');
    showToast('📹 Mengarahkan langsung ke Zoom: "' + (session ? session.topic : 'Live Class') + '"!');
}

// Handler tombol Video (tanpa pop-up TV — langsung redirect ke YouTube via window.open)
function handleStudentVideoClick() {
    // Jika siswa berada di materi kurikulum, gunakan ID bab aktif untuk membaca link YouTube dari Fasilitator
    const activeChapterId = (typeof duolingoQuizState !== 'undefined' && duolingoQuizState.activeChapterId)
        ? duolingoQuizState.activeChapterId
        : (state.student.grade === 'Kelas 4 SD' ? 'k4_b1' : (state.student.grade === 'Kelas 6 SD' ? 'k6_b1' : 'k5_b2'));

    if (typeof openChapterVideo === 'function') {
        openChapterVideo(activeChapterId);
        return;
    }

    if (state.student.plan === 'premium') {
        let linkYoutube = getYoutubeLinkForChapter(activeChapterId);
        if (!linkYoutube) {
            linkYoutube = 'https://www.youtube.com/results?search_query=' + encodeURIComponent('Matematika ' + state.student.grade);
        }
        // Redirect langsung ke URL YouTube di tab baru
        window.open(linkYoutube, '_blank', 'noopener,noreferrer');
        showToast('▶️ Membuka Video YouTube pembahasan di tab baru!');
    } else {
        showToast('⚠️ Video pembahasan eksklusif hanya untuk paket Premium. Silakan upgrade!');
        openUpgradeModal();
    }
}


/* =========================================================================
   TOKO KOSTUM / AVATAR
   ========================================================================= */
function openCostumeModal() {
    const modal = document.getElementById('modal-costume');
    if (modal) {
        modal.style.display = 'flex';
        renderCostumes();
    }
}

function renderCostumes() {
    const container = document.getElementById('costume-items-container');
    if (!container) return;

    container.innerHTML = state.costumes.map(item => {
        const isEquipped = state.student.avatar === item.icon;
        const isOwned = state.student.ownedAvatars.includes(item.icon) || item.price === 0;

        let actionButton = '';
        if (isEquipped) {
            actionButton = '<span class="badge-pill badge-purple-soft" style="font-size:11px;">✓ Terpasang</span>';
        } else if (isOwned) {
            actionButton = '<button type="button" onclick="equipCostume(\'' + item.icon + '\')" class="btn btn-primary" style="padding: 6px 14px; font-size:11.5px;">Pakai</button>';
        } else {
            actionButton = '<button type="button" onclick="buyCostume(\'' + item.id + '\')" class="btn btn-yellow" style="padding: 6px 14px; font-size:11.5px;">Beli (' + item.price + ' 🪙)</button>';
        }

        return `
            <div class="mv-card" style="padding: 14px; display:flex; align-items:center; gap: 12px; border: 1.5px solid var(--border-light);">
                <div style="font-size: 36px; width: 50px; height: 50px; display:flex; align-items:center; justify-content:center; background:#FAF5FF; border-radius:50%; border:2px solid var(--primary-border);">
                    ${item.icon}
                </div>
                <div style="flex:1;">
                    <strong style="font-size: 13px; display:block; color:var(--text-dark);">${item.name}</strong>
                    <span style="font-size: 11px; color:var(--text-muted); display:block; margin-bottom:4px;">${item.desc}</span>
                    <div>${actionButton}</div>
                </div>
            </div>
        `;
    }).join('');
}

async function equipCostume(icon) {
    state.student.avatar = icon;
    saveToStorage();
    await syncProfileToSupabase();
    refreshAllUI();
    showToast('Avatar berhasil diganti menjadi ' + icon + '!');
}

async function buyCostume(id) {
    const item = state.costumes.find(c => c.id === id);
    if (!item) return;

    if (state.student.coins < item.price) {
        showToast('Koin tidak cukup! Selesaikan kuis untuk mengumpulkan koin.');
        return;
    }

    state.student.coins -= item.price;
    state.student.ownedAvatars.push(item.icon);
    state.student.avatar = item.icon;
    saveToStorage();
    await syncProfileToSupabase();
    refreshAllUI();
    showToast('🎉 Berhasil membeli ' + item.name + ' seharga ' + item.price + ' Koin!');
}


/* =========================================================================
   PORTAL FASILITATOR (PENDIRI SEBAGAI PENGAJAR)
   ========================================================================= */
function handleGuruSelectChange() {
    const sel = document.getElementById('guru-login-select');
    const emailInput = document.getElementById('guru-login-email');
    if (sel && emailInput) {
        const key = sel.value;
        const fac = state.facilitators[key];
        if (fac) {
            emailInput.value = fac.email;
        }
    }
}

function handleGuruLoginSubmit(event) {
    if (event) event.preventDefault();
    const sel = document.getElementById('guru-login-select');
    const key = sel ? sel.value : 'mourin';
    state.currentFacilitatorKey = key;
    switchView('guru');
    showToast('Selamat datang, ' + state.facilitators[key].name + '!');
}

function switchGuruSubTab(tab) {
    const tabJadwal = document.getElementById('guru-subpage-jadwal');
    const tabProgress = document.getElementById('guru-subpage-progress');
    const btnJadwal = document.getElementById('guru-tab-btn-jadwal');
    const btnProgress = document.getElementById('guru-tab-btn-progress');

    if (tab === 'jadwal') {
        if (tabJadwal) tabJadwal.style.display = 'block';
        if (tabProgress) tabProgress.style.display = 'none';
        if (btnJadwal) btnJadwal.classList.add('active');
        if (btnProgress) btnProgress.classList.remove('active');
    } else {
        if (tabJadwal) tabJadwal.style.display = 'none';
        if (tabProgress) tabProgress.style.display = 'block';
        if (btnJadwal) btnJadwal.classList.remove('active');
        if (btnProgress) btnProgress.classList.add('active');
    }
}

function renderFacilitatorPortal() {
    const fac = state.facilitators[state.currentFacilitatorKey] || state.facilitators.mourin;

    const nameDisplay = document.getElementById('guru-name-display');
    if (nameDisplay) nameDisplay.textContent = fac.name;

    const gradeDisplay = document.getElementById('guru-grade-display');
    if (gradeDisplay) gradeDisplay.textContent = 'Pengajar ' + fac.grade;

    const greeting = document.getElementById('guru-banner-greeting');
    if (greeting) greeting.innerHTML = 'Halo, ' + fac.name.split(' ')[0] + ' ' + fac.name.split(' ')[1] + '! Anda mengampu ' + fac.grade;

    const materiClassTag = document.getElementById('guru-materi-class-tag');
    if (materiClassTag) materiClassTag.textContent = fac.grade;

    const progressTag = document.getElementById('guru-progress-class-tag');
    if (progressTag) progressTag.textContent = fac.grade;

    // 1. RENDER DAFTAR INPUT LINK YOUTUBE PER BAB MATERI (SESUAI KELAS AMPUAN FASILITATOR)
    // Link YouTube yang disimpan di sini masuk ke Array of Objects state.materiVideos
    // dan langsung dibaca saat siswa mengklik tombol "🎬 Video" di kartu materi!
    const materiYtContainer = document.getElementById('guru-materi-youtube-container');
    if (materiYtContainer) {
        const myMateriVideos = state.materiVideos.filter(v => v.grade === fac.grade);
        materiYtContainer.innerHTML = myMateriVideos.map(v => `
            <div class="mv-card" style="padding: 14px 16px; border: 1.5px solid #E4E4E7; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                <div style="min-width: 210px; flex: 1;">
                    <span class="badge-pill badge-purple-soft" style="font-size:10px; margin-bottom:4px;">${v.bab} · ${v.grade}</span>
                    <div style="font-size:14px; font-weight:800; color:#18181B;">${v.title}</div>
                </div>
                <div style="display:flex; align-items:center; gap:8px; flex: 2; min-width: 260px; flex-wrap:wrap;">
                    <input type="url" id="guru-materi-yt-${v.chapterId}" class="form-input" value="${v.youtubeUrl}" placeholder="https://www.youtube.com/watch?v=..." style="flex:1; min-width: 200px; font-size:12.5px;">
                    <button type="button" onclick="handleSaveMateriYoutube('${v.chapterId}')" class="btn btn-primary" style="padding: 8px 14px; font-size:12px; font-weight:800; white-space:nowrap;">
                        💾 Simpan Link
                    </button>
                </div>
            </div>
        `).join('');
    }

    // 2. RENDER JADWAL LIVE CLASS DARI ADMIN (LINK ZOOM BERSIFAT READ-ONLY, FASILITATOR FOKUS LINK YOUTUBE)
    const schedContainer = document.getElementById('guru-schedules-cards-container');
    if (schedContainer) {
        const mySessions = state.liveSessions.filter(s => s.grade === fac.grade || s.host.includes(fac.name.split(' ')[1]));
        if (mySessions.length === 0) {
            schedContainer.innerHTML = '<div style="padding:20px; text-align:center; color:var(--text-muted);">Belum ada jadwal live dari Admin untuk kelas Anda.</div>';
        } else {
            schedContainer.innerHTML = mySessions.map(s => `
                <div class="mv-card" style="padding: 20px; border: 1.5px solid #E4E4E7;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px; flex-wrap:wrap; gap:8px;">
                        <div>
                            <span class="badge-pill badge-yellow" style="font-size:10.5px;">${s.grade}${s.sessionSlot ? ' · ' + s.sessionSlot : ''}</span>
                            <h3 style="font-size:16px; font-weight:800; margin: 4px 0 2px 0; color:#18181B;">${s.topic}</h3>
                            <span style="font-size:12px; color:var(--text-muted);">🗓️ ${s.day} · ⏰ ${s.time}</span>
                        </div>
                        <span class="badge-pill badge-purple-soft" style="font-size:11px;">🔒 Link Zoom Diatur Admin</span>
                    </div>

                    <div class="grid-2" style="gap:12px; margin-bottom:14px;">
                        <div>
                            <label class="form-label" style="font-size:11.5px;">Tautan Zoom Meeting <span style="color:#6344E8; font-weight:700;">(Read-Only · Diatur Admin)</span></label>
                            <input type="url" id="guru-sched-zoom-${s.id}" class="form-input" value="${s.zoomLink}" readonly disabled style="background:#F1F5F9; color:#64748B; cursor:not-allowed;">
                        </div>
                        <div>
                            <label class="form-label" style="font-size:11.5px;">Link Video YouTube Pembahasan Sesi</label>
                            <input type="url" id="guru-sched-yt-${s.id}" class="form-input" value="${s.youtubeLink || ''}" placeholder="https://www.youtube.com/watch?v=...">
                        </div>
                    </div>

                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                        <a href="${s.zoomLink}" target="_blank" rel="noopener noreferrer" style="font-size:12px; font-weight:700; color:#6344E8; text-decoration:none;">
                            🔗 Buka Ruang Zoom (Admin) ↗
                        </a>
                        <button type="button" onclick="handleSaveGuruSchedule(${s.id})" class="btn btn-primary" style="padding: 8px 18px; font-size:12px; font-weight:800;">
                            💾 Simpan Link YouTube
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }

    // 3. RENDER TAB "PROGRESS SISWA" (FILTER SESUAI KELAS AMPUAN + PROGRESS BAR NILAI KUIS + STATUS HADIR/TIDAK HADIR)
    const tbody = document.getElementById('guru-students-tbody');
    if (tbody) {
        const classStudents = state.studentProgress.filter(st => st.grade === fac.grade).slice();

        // Sertakan juga akun siswa yang sedang login jika kelasnya sama dengan kelas Fasilitator
        if (state.student && state.student.grade === fac.grade && state.student.name) {
            const alreadyListed = classStudents.some(st => st.username === state.student.username || st.name === state.student.name);
            if (!alreadyListed) {
                const completedCount = (typeof duolingoQuizState !== 'undefined' && duolingoQuizState.completedNodes)
                    ? Object.keys(duolingoQuizState.completedNodes).filter(k => k.startsWith(fac.grade === 'Kelas 4 SD' ? 'k4_' : (fac.grade === 'Kelas 6 SD' ? 'k6_' : 'k5_'))).length
                    : 1;
                const estScore = Math.min(100, Math.max(60, 70 + (completedCount * 5)));
                classStudents.unshift({
                    name: state.student.name + ' (Siswa Aktif)',
                    grade: state.student.grade,
                    username: state.student.username || 'siswa',
                    plan: state.student.plan || 'free',
                    completedQuizzes: completedCount,
                    totalQuizzes: 15,
                    avg: estScore,
                    attendanceStatus: state.student.plan === 'premium' ? 'Hadir' : 'Tidak Hadir',
                    liveAttendance: state.student.plan === 'premium' ? 'Hadir Sesi Terbaru' : 'Belum Ikut (Free)'
                });
            }
        }

        tbody.innerHTML = classStudents.map(st => {
            const scorePct = Math.max(0, Math.min(100, Math.round(st.avg)));
            const barColor = scorePct >= 85 ? '#10B981' : (scorePct >= 70 ? '#6344E8' : '#F59E0B');
            const isHadir = st.attendanceStatus === 'Hadir';
            const attendBadgeStyle = isHadir
                ? 'background:#ECFDF5; color:#059669; border:1px solid #A7F3D0;'
                : 'background:#FEF2F2; color:#DC2626; border:1px solid #FECACA;';
            const attendText = isHadir ? '✓ Hadir' : '✕ Tidak Hadir';

            return `
                <tr>
                    <td>
                        <strong style="color:#18181B; display:block;">${st.name}</strong>
                        <code style="font-size:11px; color:var(--text-muted);">@${st.username}</code>
                    </td>
                    <td>
                        <span class="badge-pill ${st.plan === 'premium' ? 'badge-purple-soft' : 'badge-yellow'}" style="font-size:10px;">
                            ${st.plan.toUpperCase()}
                        </span>
                    </td>
                    <td>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <div style="flex:1; height:10px; background:#F1F5F9; border-radius:999px; overflow:hidden; min-width:120px;">
                                <div style="width:${scorePct}%; height:100%; background:${barColor}; border-radius:999px; transition: width 0.3s ease;"></div>
                            </div>
                            <span style="font-size:12px; font-weight:800; color:#18181B; min-width:36px;">${scorePct}%</span>
                        </div>
                        <div style="font-size:11px; color:var(--text-muted); margin-top:4px;">
                            ${st.completedQuizzes || 0} / ${st.totalQuizzes || 15} modul kuis selesai
                        </div>
                    </td>
                    <td><strong style="font-size:14px; color:${barColor};">${scorePct}</strong></td>
                    <td>
                        <span class="badge-pill" style="font-size:11px; font-weight:800; ${attendBadgeStyle}">
                            ${attendText}
                        </span>
                        <div style="font-size:11px; color:var(--text-muted); margin-top:4px;">${st.liveAttendance || ''}</div>
                    </td>
                </tr>
            `;
        }).join('');
    }
}

// Simpan Link YouTube untuk Bab Materi tertentu (dari Panel Fasilitator -> langsung aktif di Dashboard Siswa!)
function handleSaveMateriYoutube(chapterId) {
    const inp = document.getElementById('guru-materi-yt-' + chapterId);
    const target = state.materiVideos.find(v => v.chapterId === chapterId);
    if (!inp || !target) return;

    let url = inp.value.trim();
    if (!url) {
        showToast('⚠️ Mohon masukkan URL YouTube yang valid terlebih dahulu.');
        return;
    }
    if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
        inp.value = url;
    }

    // Simpan ke variabel JS (Array of Objects state.materiVideos) & localStorage
    target.youtubeUrl = url;

    // Sinkronkan juga ke tabel verifikasi video di Panel Admin
    const labelTitle = target.grade + ' · ' + target.bab + ': ' + target.title;
    const existingVid = state.videoList.find(v => v.title === labelTitle);
    if (existingVid) {
        existingVid.url = url;
    } else {
        const nextId = state.videoList.length > 0 ? Math.max(...state.videoList.map(v => v.id)) + 1 : 1;
        state.videoList.unshift({
            id: nextId,
            title: labelTitle,
            grade: target.grade,
            host: target.host,
            url: url,
            verified: false
        });
    }

    saveToStorage();
    renderAdminPortal();
    showToast('✓ Link YouTube "' + target.title + '" disimpan! Tombol Video siswa kini langsung menuju link ini.');
}

// Simpan Link YouTube sesi Live Class (Link Zoom TIDAK diubah karena Read-Only / milik Admin)
function handleSaveGuruSchedule(schedId) {
    const ytInp = document.getElementById('guru-sched-yt-' + schedId);
    const s = state.liveSessions.find(x => x.id === schedId);
    if (s && ytInp) {
        let url = ytInp.value.trim();
        if (url && !/^https?:\/\//i.test(url)) {
            url = 'https://' + url;
            ytInp.value = url;
        }
        s.youtubeLink = url;
        saveToStorage();
        showToast('✓ Link Video YouTube untuk sesi #' + schedId + ' berhasil disimpan! (Link Zoom tetap diatur Admin)');
    }
}


/* =========================================================================
   PORTAL ADMIN (SUPER ADMINISTRATOR: 3 TABEL KENDALI)
   ========================================================================= */
function handleAdminLoginSubmit(event) {
    if (event) event.preventDefault();
    const email = document.getElementById('inp-admin-login-email').value.trim();
    if (email) {
        switchView('admin-dashboard');
        fetchAdminUsersFromSupabase();
        showToast('Selamat datang di Super Admin Mathverse!');
    }
}

function switchAdminSubTab(tab) {
    const pages = ['jadwal', 'video', 'users', 'laporan', 'banksoal'];
    pages.forEach(p => {
        const pageEl = document.getElementById('adm-subpage-' + p);
        const btnEl = document.getElementById('adm-tab-btn-' + p);
        if (p === tab) {
            if (pageEl) pageEl.style.display = 'block';
            if (btnEl) btnEl.classList.add('active');
        } else {
            if (pageEl) pageEl.style.display = 'none';
            if (btnEl) btnEl.classList.remove('active');
        }
    });
    if (tab === 'users' || tab === 'laporan') {
        fetchAdminUsersFromSupabase();
    }
    if (tab === 'laporan' && typeof renderAdminReportsTab === 'function') {
        renderAdminReportsTab();
    }
    if (tab === 'banksoal' && typeof handleAdminBankSoalGradeChange === 'function') {
        handleAdminBankSoalGradeChange();
    }
}

function handleAdminGradeSelectChange() {
    const gradeSel = document.getElementById('adm-input-grade');
    const hostSel = document.getElementById('adm-input-host');
    if (gradeSel && hostSel) {
        if (gradeSel.value === 'Kelas 4 SD') hostSel.value = 'Kak Mourin Aulia Renata';
        else if (gradeSel.value === 'Kelas 5 SD') hostSel.value = 'Kak Farhana Wahidiyah';
        else if (gradeSel.value === 'Kelas 6 SD') hostSel.value = 'Kak Rifalsya Dwi Putra S';
    }
}

function handleAdminCreateSchedule(event) {
    if (event) event.preventDefault();

    const grade = document.getElementById('adm-input-grade').value;
    const host = document.getElementById('adm-input-host').value;
    const sessionSlotEl = document.getElementById('adm-input-session-slot');
    const sessionSlot = sessionSlotEl ? sessionSlotEl.value : 'Sesi 1 / Minggu';
    const day = document.getElementById('adm-input-day').value.trim();
    const time = document.getElementById('adm-input-time').value.trim();
    const topic = document.getElementById('adm-input-topic').value.trim();
    const zoomEl = document.getElementById('adm-input-zoom');
    let zoomLink = zoomEl ? zoomEl.value.trim() : '';

    if (zoomLink && !/^https?:\/\//i.test(zoomLink)) {
        zoomLink = 'https://' + zoomLink;
    }
    if (!zoomLink) {
        zoomLink = 'https://zoom.us/j/mathverse-' + Date.now().toString().slice(-6);
    }

    const newId = state.liveSessions.length > 0 ? Math.max(...state.liveSessions.map(s => s.id)) + 1 : 1;
    state.liveSessions.push({
        id: newId,
        grade: grade,
        sessionSlot: sessionSlot,
        host: host,
        day: day,
        time: time,
        topic: topic,
        zoomLink: zoomLink,
        youtubeLink: ''
    });

    saveToStorage();
    renderAdminPortal();
    renderFacilitatorPortal();
    if (typeof renderLiveClassesByGrade === 'function') renderLiveClassesByGrade();
    showToast('✓ Jadwal Live Class (' + sessionSlot + ') & Link Zoom berhasil diterbitkan untuk ' + host + '!');
}

function handleAdminUpdateZoomLink(id) {
    const inp = document.getElementById('adm-edit-zoom-' + id);
    const s = state.liveSessions.find(x => x.id === id);
    if (!inp || !s) return;
    let url = inp.value.trim();
    if (!url) {
        showToast('⚠️ Link Zoom tidak boleh kosong.');
        return;
    }
    if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
        inp.value = url;
    }
    s.zoomLink = url;
    saveToStorage();
    renderAdminPortal();
    renderFacilitatorPortal();
    if (typeof renderLiveClassesByGrade === 'function') renderLiveClassesByGrade();
    showToast('✓ Link Zoom sesi "' + s.topic + '" berhasil diperbarui! Siswa kini langsung diarahkan ke link baru ini.');
}

function handleAdminDeleteSchedule(id) {
    if (confirm('Apakah Anda yakin ingin menghapus jadwal live ini?')) {
        state.liveSessions = state.liveSessions.filter(s => s.id !== id);
        saveToStorage();
        renderAdminPortal();
        renderFacilitatorPortal();
        if (typeof renderLiveClassesByGrade === 'function') renderLiveClassesByGrade();
        showToast('Jadwal berhasil dihapus!');
    }
}

function handleAdminVerifyVideo(id) {
    const v = state.videoList.find(x => x.id === id);
    if (v) {
        v.verified = !v.verified;
        saveToStorage();
        renderAdminPortal();
        showToast(v.verified ? '✓ Video ' + v.title + ' telah disetujui (ACC)!' : 'Status verifikasi video dibatalkan.');
    }
}

async function fetchAdminUsersFromSupabase() {
    try {
        const resp = await fetch('/api/admin-users', { cache: 'no-store' });
        if (!resp.ok) return;
        const data = await resp.json();
        if (data && data.configured && Array.isArray(data.users)) {
            state.users = data.users.map(p => ({
                id: p.id,
                name: p.name || 'Siswa',
                username: p.username || 'siswa',
                grade: p.grade || 'Kelas 5 SD',
                parentEmail: p.email || '-',
                plan: p.plan || 'free',
                xp: typeof p.xp === 'number' ? p.xp : 0,
                streak: typeof p.streak === 'number' ? p.streak : 1
            }));
            if (Array.isArray(data.transactions)) {
                state.transactions = data.transactions;
            }
            renderAdminPortal();
        }
    } catch (e) {
        console.warn('Could not load admin users from Supabase:', e);
    }
}

async function handleAdminToggleUserPremium(username) {
    const u = state.users.find(x => x.username === username);
    if (!u) return;

    const nextPlan = u.plan === 'premium' ? 'free' : 'premium';
    if (u.id) {
        try {
            const resp = await fetch('/api/admin-users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: u.id, plan: nextPlan })
            });
            if (!resp.ok) {
                showToast('❌ Gagal mengubah status paket di database Supabase.');
                return;
            }
        } catch (e) {
            showToast('❌ Error koneksi ke server Admin.');
            return;
        }
    }

    u.plan = nextPlan;
    if (username === state.student.username || (u.id && u.id === state.student.id)) {
        state.student.plan = u.plan;
    }
    renderAdminPortal();
    refreshAllUI();
    showToast('Status paket user ' + u.name + ' diubah menjadi ' + u.plan.toUpperCase() + '!');
}

/* =========================================================================
   LAPORAN PROGRES BULANAN KE EMAIL PESERTA (TAB 4 PORTAL ADMIN)
   - Mengirim laporan bulanan (XP, Streak, Paket, Catatan Fasilitator) ke email peserta
   - Mendukung kirim otomatis via /api/send-monthly-report (Brevo / Resend) + fallback Gmail
   ========================================================================= */
let adminReportLogs = [];
let currentPreviewStudentIdx = 0;

try {
    const savedLogs = localStorage.getItem('mv_report_logs_v1');
    if (savedLogs) {
        const parsed = JSON.parse(savedLogs);
        if (Array.isArray(parsed)) adminReportLogs = parsed;
    }
} catch (e) {}

function saveAdminReportLogs() {
    try {
        localStorage.setItem('mv_report_logs_v1', JSON.stringify(adminReportLogs.slice(0, 50)));
    } catch (e) {}
}

function getFacilitatorNameForGrade(grade) {
    if (grade === 'Kelas 4 SD') return 'Kak Mourin Aulia Renata (Fasilitator Kelas 4 SD)';
    if (grade === 'Kelas 6 SD') return 'Kak Rifalsya Dwi Putra S (Fasilitator Kelas 6 SD)';
    return 'Kak Farhana Wahidiyah (Fasilitator Kelas 5 SD)';
}

function getReportPeriodValue() {
    const el = document.getElementById('adm-report-period');
    return el ? el.value : 'Desember 2026';
}

function getReportCustomNote() {
    const el = document.getElementById('adm-report-note');
    return el ? el.value.trim() : '';
}

function buildReportNoteText(student, period) {
    const custom = getReportCustomNote();
    if (custom) return custom;
    return 'Ananda ' + (student.name || 'Siswa') + ' menunjukkan perkembangan belajar yang sangat baik pada periode ' + period + ' dengan capaian ' + (student.xp || 0) + ' XP dan streak ' + (student.streak || 1) + ' hari. Terus semangat berlatih kuis di Mathverse!';
}

function buildMailtoReportLink(student, period) {
    const email = student.parentEmail || student.email || '';
    const subject = 'Laporan Progres Belajar Mathverse - ' + (student.name || 'Siswa') + ' (' + period + ')';
    const note = buildReportNoteText(student, period);
    const fac = getFacilitatorNameForGrade(student.grade);
    const bodyText =
        'Yth. Orang Tua / Wali dari ' + (student.name || 'Siswa') + ',\n\n'
        + 'Berikut laporan progres belajar bulanan Mathverse periode ' + period + ':\n'
        + '- Nama Peserta: ' + (student.name || '-') + '\n'
        + '- Tingkat Kelas: ' + (student.grade || '-') + '\n'
        + '- Paket Langganan: ' + ((student.plan || 'free').toUpperCase()) + '\n'
        + '- Total XP Belajar: ' + (student.xp || 0) + ' XP\n'
        + '- Streak Belajar: ' + (student.streak || 1) + ' Hari\n\n'
        + 'Catatan Fasilitator (' + fac + '):\n'
        + note + '\n\n'
        + 'Salam hangat,\nTim Super Admin Mathverse (https://mathverse-src.vercel.app)';
    // Langsung buka halaman Compose Gmail Web di Chrome (bukan Outlook!)
    return 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(email)
        + '&su=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(bodyText);
}

function buildBulkGmailReportLink(studentList, period) {
    const emails = studentList.map(u => u.parentEmail || u.email).filter(e => e && e.includes('@'));
    const subject = 'Laporan Progres Belajar Bulanan Mathverse (' + period + ')';
    const customNote = getReportCustomNote() || 'Terima kasih atas semangat belajar ananda bulan ini. Terus lanjutkan latihan soal dan Live Class di Mathverse agar makin mahir matematika!';
    const bodyText =
        'Yth. Bapak/Ibu Orang Tua & Peserta Mathverse,\n\n'
        + 'Berikut pemberitahuan laporan progres belajar bulanan Mathverse untuk periode ' + period + '.\n\n'
        + 'Catatan Tim Fasilitator Mathverse:\n'
        + customNote + '\n\n'
        + 'Silakan pantau statistik XP, Streak, dan progres Quiz ananda secara langsung di dashboard:\n'
        + 'https://mathverse-src.vercel.app\n\n'
        + 'Salam hangat,\nTim Super Admin Mathverse';
    return 'https://mail.google.com/mail/?view=cm&fs=1&bcc=' + encodeURIComponent(emails.join(','))
        + '&su=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(bodyText);
}

function getFilteredReportStudents() {
    const filterEl = document.getElementById('adm-report-filter');
    const filterVal = filterEl ? filterEl.value : 'all';
    return state.users
        .map((u, idx) => ({ ...u, _idx: idx }))
        .filter(u => {
            if (!u.parentEmail || !u.parentEmail.includes('@')) return false;
            if (filterVal === 'premium') return u.plan === 'premium';
            if (filterVal === 'Kelas 4 SD' || filterVal === 'Kelas 5 SD' || filterVal === 'Kelas 6 SD') {
                return u.grade === filterVal;
            }
            return true;
        });
}

function hasSentReportFor(email, period) {
    return adminReportLogs.some(l => l.email === email && l.period === period && l.ok);
}

function showAdminReportBanner(htmlMsg, type) {
    const el = document.getElementById('adm-report-status-banner');
    if (!el) return;
    if (!htmlMsg) {
        el.style.display = 'none';
        el.innerHTML = '';
        return;
    }
    el.style.display = 'block';
    el.innerHTML = htmlMsg;
    if (type === 'success') {
        el.style.background = '#ECFDF5';
        el.style.color = '#065F46';
        el.style.border = '1px solid #A7F3D0';
    } else if (type === 'error') {
        el.style.background = '#FEF2F2';
        el.style.color = '#991B1B';
        el.style.border = '1px solid #FECACA';
    } else {
        el.style.background = '#FFFBEB';
        el.style.color = '#92400E';
        el.style.border = '1px solid #FDE68A';
    }
}

function renderAdminReportsTab() {
    const period = getReportPeriodValue();
    const periodBadge = document.getElementById('adm-report-period-badge');
    if (periodBadge) periodBadge.textContent = 'Periode: ' + period;

    const providerBadge = document.getElementById('adm-email-provider-badge');
    if (providerBadge) {
        if (appConfig.emailConfigured) {
            providerBadge.className = 'badge-pill badge-success';
            providerBadge.textContent = '✓ Email Server Aktif (' + (appConfig.emailProvider || 'API').toUpperCase() + ')';
        } else {
            providerBadge.className = 'badge-pill badge-purple-soft';
            providerBadge.textContent = '📧 Kirim Langsung via Gmail Web';
        }
    }

    const targets = getFilteredReportStudents();
    const countEl = document.getElementById('adm-report-target-count');
    if (countEl) countEl.textContent = targets.length + ' peserta dengan email valid siap dikirimi laporan (' + period + ')';

    const tbody = document.getElementById('table-admin-reports');
    if (tbody) {
        if (targets.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-muted); padding:16px;">Tidak ada peserta yang cocok dengan filter ini.</td></tr>';
        } else {
            tbody.innerHTML = targets.map(u => {
                const alreadySent = hasSentReportFor(u.parentEmail, period);
                const statusBadge = alreadySent
                    ? '<span class="badge-pill" style="background:#ECFDF5; color:#059669; border:1px solid #A7F3D0; font-size:10.5px; font-weight:800;">✓ Terkirim</span>'
                    : '<span class="badge-pill badge-yellow" style="font-size:10.5px;">Belum Dikirim</span>';

                return `
                    <tr>
                        <td>
                            <strong style="color:#18181B; display:block;">${u.name}</strong>
                            <span style="font-size:11px; color:var(--primary); font-weight:700;">${u.grade}</span>
                        </td>
                        <td><code style="font-size:11.5px;">${u.parentEmail}</code></td>
                        <td>
                            <div style="font-size:12px; font-weight:700; color:#18181B;">⚡ ${u.xp} XP · 🔥 ${u.streak} Hari</div>
                            <span class="badge-pill ${u.plan === 'premium' ? 'badge-purple-soft' : 'badge-yellow'}" style="font-size:9.5px; margin-top:2px;">${(u.plan || 'free').toUpperCase()}</span>
                        </td>
                        <td>${statusBadge}</td>
                        <td>
                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                <button type="button" onclick="openStudentReportPreview(${u._idx})" class="btn btn-outline" style="padding:5px 10px; font-size:11px; font-weight:700;">
                                    👁️ Preview
                                </button>
                                <button type="button" onclick="sendSingleMonthlyReport(${u._idx})" class="btn btn-primary" style="padding:5px 10px; font-size:11px; font-weight:800;">
                                    ✉️ Kirim
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');
        }
    }

    const histEl = document.getElementById('admin-report-history');
    const histCount = document.getElementById('adm-report-log-count');
    if (histCount) histCount.textContent = adminReportLogs.length + ' pengiriman tercatat';
    if (histEl) {
        if (adminReportLogs.length === 0) {
            histEl.innerHTML = 'Belum ada laporan bulanan yang dikirim. Klik "Preview" atau "Kirim" pada salah satu peserta di atas.';
        } else {
            histEl.innerHTML = adminReportLogs.slice(0, 10).map(l => `
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding:10px 14px; background:#F8FAFC; border:1px solid #E4E4E7; border-radius:10px;">
                    <div>
                        <strong style="color:#18181B;">${l.name}</strong> (<code style="font-size:11px;">${l.email}</code>)
                        <span style="color:var(--text-muted);"> · Periode ${l.period}</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:8px;">
                        <span class="badge-pill" style="font-size:10px; font-weight:800; ${l.ok ? 'background:#ECFDF5; color:#059669; border:1px solid #A7F3D0;' : 'background:#FEF2F2; color:#DC2626; border:1px solid #FECACA;'}">
                            ${l.ok ? '✓ Terkirim (' + l.channel + ')' : '✕ Gagal'}
                        </span>
                        <span style="font-size:11px; color:var(--text-muted);">${l.time}</span>
                    </div>
                </div>
            `).join('');
        }
    }
}

function openStudentReportPreview(userIdx) {
    const u = state.users[userIdx] || state.users[0];
    if (!u) return;
    currentPreviewStudentIdx = userIdx;

    const period = getReportPeriodValue();
    const note = buildReportNoteText(u, period);
    const fac = getFacilitatorNameForGrade(u.grade);

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('email-preview-target', u.parentEmail || '-');
    setTxt('email-preview-subject-name', u.name || 'Peserta');
    setTxt('email-preview-period', period);
    setTxt('email-preview-period-2', period);
    setTxt('email-preview-student-name', u.name || 'Siswa');
    setTxt('email-preview-student-name-2', u.name || 'Siswa');
    setTxt('email-preview-grade', u.grade || 'Kelas 5 SD');
    setTxt('email-preview-xp-val', (u.xp || 0) + ' XP');
    setTxt('email-preview-streak-val', (u.streak || 1) + ' Hari 🔥');
    setTxt('email-preview-facilitator', fac);
    setTxt('email-preview-note', note);

    const planEl = document.getElementById('email-preview-plan-val');
    if (planEl) {
        planEl.className = 'badge-pill ' + (u.plan === 'premium' ? 'badge-purple-soft' : 'badge-yellow');
        planEl.textContent = u.plan === 'premium' ? 'PREMIUM ⭐' : 'FREE';
    }

    const gmailBtn = document.getElementById('email-preview-gmail-btn');
    if (gmailBtn) gmailBtn.href = buildMailtoReportLink(u, period);

    const modal = document.getElementById('modal-email-report');
    if (modal) modal.style.display = 'flex';
}

async function sendPreviewedMonthlyReport() {
    closeModal('modal-email-report');
    await sendSingleMonthlyReport(currentPreviewStudentIdx);
}

async function sendSingleMonthlyReport(userIdx) {
    const u = state.users[userIdx];
    if (!u || !u.parentEmail || !u.parentEmail.includes('@')) {
        showToast('⚠️ Alamat email peserta tidak valid.');
        return;
    }
    await executeSendMonthlyReports([u], false);
}

async function handleAdminSendBulkReports() {
    const targets = getFilteredReportStudents();
    if (targets.length === 0) {
        showToast('⚠️ Tidak ada peserta target untuk dikirimi laporan.');
        return;
    }
    await executeSendMonthlyReports(targets, true);
}

async function executeSendMonthlyReports(studentList, isBulk) {
    const period = getReportPeriodValue();
    const customNote = getReportCustomNote();
    const nowStr = formatReceiptDateWIB(new Date().toISOString());

    // Jika server email otomatis (Brevo/Resend) belum dipasang di Vercel,
    // langsung buka Gmail Web Compose di tab baru Chrome dengan tujuan, subjek & isi laporan sudah terisi otomatis!
    if (!appConfig.emailConfigured) {
        const gmailUrl = isBulk
            ? buildBulkGmailReportLink(studentList, period)
            : buildMailtoReportLink(studentList[0], period);

        window.open(gmailUrl, '_blank', 'noopener,noreferrer');

        studentList.forEach(u => {
            adminReportLogs.unshift({
                name: u.name,
                email: u.parentEmail,
                period: period,
                ok: true,
                channel: 'Gmail Web',
                time: nowStr
            });
        });
        saveAdminReportLogs();
        renderAdminReportsTab();
        showAdminReportBanner(
            '✓ <strong>Gmail Web dibuka di tab baru!</strong> '
            + (isBulk
                ? 'Semua ' + studentList.length + ' email peserta sudah terisi otomatis di kolom BCC — tinggal klik <strong>Kirim (Send)</strong> di Gmail!'
                : 'Email laporan untuk <strong>' + studentList[0].name + '</strong> (' + studentList[0].parentEmail + ') sudah terisi otomatis — tinggal klik <strong>Kirim (Send)</strong> di Gmail!'),
            'success'
        );
        showToast('📧 Membuka Gmail Web di tab baru — tinggal klik Send!');
        return;
    }

    const bulkBtn = document.getElementById('btn-adm-send-bulk');
    const origText = bulkBtn ? bulkBtn.innerHTML : '';
    if (bulkBtn) {
        bulkBtn.disabled = true;
        bulkBtn.innerHTML = '⏳ Mengirim Laporan Bulanan...';
    }

    try {
        const resp = await fetch('/api/send-monthly-report', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                period: period,
                customNote: customNote,
                students: studentList.map(u => ({
                    name: u.name,
                    email: u.parentEmail,
                    grade: u.grade,
                    plan: u.plan,
                    xp: u.xp,
                    streak: u.streak
                }))
            })
        });

        const data = await resp.json();

        if (resp.ok && data.configured) {
            (data.results || []).forEach(r => {
                adminReportLogs.unshift({
                    name: r.name,
                    email: r.email,
                    period: period,
                    ok: Boolean(r.ok),
                    channel: (data.provider || 'EMAIL').toUpperCase(),
                    time: nowStr
                });
            });
            saveAdminReportLogs();
            renderAdminReportsTab();
            showAdminReportBanner(
                '✓ <strong>' + data.sentCount + ' dari ' + data.totalCount + ' email laporan bulanan (' + period + ')</strong> berhasil dikirim langsung ke kotak masuk peserta via <strong>' + (data.provider || 'Email').toUpperCase() + '</strong>!',
                data.sentCount > 0 ? 'success' : 'error'
            );
            showToast('✉️ ' + data.sentCount + ' email laporan progres bulanan berhasil terkirim!');
        } else {
            const gmailUrl = isBulk
                ? buildBulkGmailReportLink(studentList, period)
                : buildMailtoReportLink(studentList[0], period);
            window.open(gmailUrl, '_blank', 'noopener,noreferrer');
            showToast('📧 Membuka Gmail Web di tab baru!');
        }
    } catch (err) {
        const gmailUrl = isBulk
            ? buildBulkGmailReportLink(studentList, period)
            : buildMailtoReportLink(studentList[0], period);
        window.open(gmailUrl, '_blank', 'noopener,noreferrer');
        showToast('📧 Membuka Gmail Web di tab baru!');
    } finally {
        if (bulkBtn) {
            bulkBtn.disabled = false;
            bulkBtn.innerHTML = origText;
        }
    }
}

function handleAdminSendAllMonthlyEmails() {
    switchAdminSubTab('laporan');
}

/* =========================================================================
   TAB 5 PORTAL ADMIN: BANK SOAL & SUMBER KURIKULUM MERDEKA (465 SOAL RESMI)
   Menampilkan seluruh bank soal dari window.MATHVERSE_CURRICULUM beserta link PDF resmi .go.id
   ========================================================================= */
function handleAdminBankSoalGradeChange() {
    const gradeEl = document.getElementById('adm-banksoal-grade');
    const chSel = document.getElementById('adm-banksoal-chapter');
    if (!gradeEl || !chSel) return;

    const grade = gradeEl.value;
    const all = window.MATHVERSE_CURRICULUM || {};
    const gradeData = all[grade];

    let opts = '<option value="all">Semua Bab (' + (gradeData ? gradeData.chapters.length : 0) + ' Bab)</option>';
    if (gradeData && Array.isArray(gradeData.chapters)) {
        gradeData.chapters.forEach(ch => {
            const qCount = ch.subChapters.reduce((sum, sc) => sum + sc.questions.length, 0);
            opts += '<option value="' + ch.id + '">' + ch.bab + ': ' + ch.title + ' (' + qCount + ' Soal)</option>';
        });
    }
    chSel.innerHTML = opts;
    renderAdminBankSoalTab();
}

function renderAdminBankSoalTab() {
    const gradeEl = document.getElementById('adm-banksoal-grade');
    const chSel = document.getElementById('adm-banksoal-chapter');
    const tbody = document.getElementById('table-admin-banksoal');
    if (!gradeEl || !tbody) return;

    const grade = gradeEl.value;
    const selectedCh = chSel ? chSel.value : 'all';
    const all = window.MATHVERSE_CURRICULUM || {};
    const gradeData = all[grade];

    // Update kartu sumber PDF resmi Kementerian Pendidikan sesuai kelas yang dipilih
    const srcMap = window.OFFICIAL_CURRICULUM_SOURCES || {};
    const srcInfo = srcMap[grade];
    if (srcInfo) {
        const titleEl = document.getElementById('adm-banksoal-source-title');
        const domEl = document.getElementById('adm-banksoal-source-domain');
        const linkEl = document.getElementById('adm-banksoal-source-link');
        if (titleEl) titleEl.textContent = srcInfo.bookTitle;
        if (domEl) domEl.textContent = srcInfo.publisher + ' · ' + srcInfo.domain;
        if (linkEl) linkEl.href = srcInfo.url;
    }

    if (!gradeData || !Array.isArray(gradeData.chapters)) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-muted); padding:16px;">Data bank soal tidak ditemukan.</td></tr>';
        return;
    }

    const chapters = selectedCh === 'all'
        ? gradeData.chapters
        : gradeData.chapters.filter(c => c.id === selectedCh);

    const rows = [];
    const letters = ['A', 'B', 'C', 'D'];
    let num = 1;

    chapters.forEach(ch => {
        ch.subChapters.forEach(sub => {
            sub.questions.forEach(raw => {
                const qText = Array.isArray(raw) ? raw[0] : raw.question;
                const opts = Array.isArray(raw) ? raw[1] : raw.options;
                const ansIdx = Array.isArray(raw) ? raw[2] : raw.correctIndex;
                const expText = Array.isArray(raw) ? raw[3] : raw.explanation;
                const optSummary = opts.map((o, i) => '<span style="display:inline-block; margin-right:8px; font-size:11.5px; color:' + (i === ansIdx ? '#059669; font-weight:800;' : '#52525B;') + '">' + letters[i] + '. ' + o + '</span>').join('');

                rows.push(
                    '<tr>'
                    + '<td style="font-weight:800; color:var(--text-muted);">' + (num++) + '</td>'
                    + '<td><span class="badge-pill badge-yellow" style="font-size:10px; margin-bottom:3px;">' + ch.bab + '</span><div style="font-size:12px; font-weight:800; color:#18181B;">' + ch.title + '</div><div style="font-size:11px; color:var(--primary); font-weight:700;">' + sub.code + '. ' + sub.title + '</div></td>'
                    + '<td><div style="font-size:12.5px; font-weight:700; color:#18181B; margin-bottom:4px;">' + qText + '</div><div>' + optSummary + '</div></td>'
                    + '<td><span class="badge-pill" style="background:#ECFDF5; color:#059669; border:1px solid #A7F3D0; font-size:11px; font-weight:800;">✓ ' + letters[ansIdx] + '. ' + opts[ansIdx] + '</span></td>'
                    + '<td style="font-size:11.5px; color:#52525B; line-height:1.45;">' + expText + '</td>'
                    + '</tr>'
                );
            });
        });
    });

    const showingEl = document.getElementById('adm-banksoal-showing-badge');
    if (showingEl) showingEl.textContent = 'Menampilkan ' + rows.length + ' soal (' + grade + ')';

    tbody.innerHTML = rows.join('');
}

function renderAdminPortal() {
    const countTag = document.getElementById('adm-count-schedules');
    if (countTag) countTag.textContent = state.liveSessions.length + ' Jadwal Aktif';

    const tbodySched = document.getElementById('table-admin-schedules');
    if (tbodySched) {
        tbodySched.innerHTML = state.liveSessions.map(s => `
            <tr>
                <td><span class="badge-pill badge-yellow" style="font-size:10px;">${s.grade}</span></td>
                <td>
                    <strong>${s.day}</strong>
                    ${s.sessionSlot ? '<div style="font-size:11px; color:var(--primary); font-weight:700;">' + s.sessionSlot + '</div>' : ''}
                </td>
                <td><code>${s.time}</code></td>
                <td>${s.topic}</td>
                <td><strong>${s.host}</strong></td>
                <td>
                    <div style="display:flex; align-items:center; gap:6px; min-width:210px;">
                        <input type="url" id="adm-edit-zoom-${s.id}" class="form-input" value="${s.zoomLink}" style="padding:5px 8px; font-size:11.5px; min-width:150px;">
                        <button type="button" onclick="handleAdminUpdateZoomLink(${s.id})" class="btn btn-primary" style="padding:5px 10px; font-size:11px; white-space:nowrap;">Simpan</button>
                    </div>
                </td>
                <td>
                    <button type="button" onclick="handleAdminDeleteSchedule(${s.id})" class="btn btn-outline" style="padding:4px 10px; font-size:11px; color:#DC2626; border-color:#FECACA;">
                        Hapus
                    </button>
                </td>
            </tr>
        `).join('');
    }

    const tbodyVideo = document.getElementById('table-admin-videos');
    if (tbodyVideo) {
        tbodyVideo.innerHTML = state.videoList.map(v => `
            <tr>
                <td><strong>${v.title}</strong></td>
                <td><span class="badge-pill badge-yellow" style="font-size:10px;">${v.grade}</span></td>
                <td>${v.host}</td>
                <td><a href="${v.url}" target="_blank" style="color:var(--primary); font-size:11.5px; text-decoration:none;">Buka YouTube ↗</a></td>
                <td>
                    <span class="badge-pill ${v.verified ? 'badge-success' : 'badge-yellow'}" style="font-size:10.5px;">
                        ${v.verified ? '✓ Terverifikasi (ACC)' : 'Menunggu Review'}
                    </span>
                </td>
                <td>
                    <button type="button" onclick="handleAdminVerifyVideo(${v.id})" class="btn ${v.verified ? 'btn-outline' : 'btn-primary'}" style="padding:5px 12px; font-size:11px;">
                        ${v.verified ? 'Batalkan ACC' : 'ACC Video ✓'}
                    </button>
                </td>
            </tr>
        `).join('');
    }

    const tbodyUsers = document.getElementById('table-admin-users');
    if (tbodyUsers) {
        tbodyUsers.innerHTML = state.users.map(u => `
            <tr>
                <td><strong>${u.name}</strong></td>
                <td><code>@${u.username}</code></td>
                <td>${u.grade}</td>
                <td>${u.parentEmail}</td>
                <td>
                    <span class="badge-pill ${u.plan === 'premium' ? 'badge-purple-soft' : 'badge-yellow'}" style="font-size:10.5px;">
                        ${u.plan === 'premium' ? 'PREMIUM ⭐' : 'FREE'}
                    </span>
                </td>
                <td><strong>${u.xp} XP</strong></td>
                <td>
                    <button type="button" onclick="handleAdminToggleUserPremium('${u.username}')" class="btn ${u.plan === 'premium' ? 'btn-outline' : 'btn-yellow'}" style="padding:5px 12px; font-size:11px; font-weight:800;">
                        ${u.plan === 'premium' ? 'Turunkan ke Free' : 'ACC Jadi Premium ⭐'}
                    </button>
                </td>
            </tr>
        `).join('');
    }

    // Render Tabel Riwayat Transaksi Payment Gateway Xendit (PENDING -> PAID via Webhook)
    const tbodyTx = document.getElementById('table-admin-transactions');
    if (tbodyTx) {
        if (!Array.isArray(state.transactions) || state.transactions.length === 0) {
            tbodyTx.innerHTML = '<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:16px;">Belum ada transaksi Xendit tercatat.</td></tr>';
        } else {
            tbodyTx.innerHTML = state.transactions.map(tx => {
                const st = (tx.status || 'PENDING').toUpperCase();
                const isPaid = st === 'PAID' || st === 'SETTLED';
                const badgeStyle = isPaid
                    ? 'background:#ECFDF5; color:#059669; border:1px solid #A7F3D0;'
                    : (st === 'EXPIRED'
                        ? 'background:#FEF2F2; color:#DC2626; border:1px solid #FECACA;'
                        : 'background:#FFFBEB; color:#B45309; border:1px solid #FDE68A;');
                const statusText = isPaid ? '✓ PAID' : (st === 'EXPIRED' ? '✕ EXPIRED' : '⏳ PENDING');
                const methodLabel = [tx.payment_method, tx.payment_channel].filter(Boolean).join(' · ') || '-';
                const nominal = 'Rp ' + Number(tx.amount || 50000).toLocaleString('id-ID');
                return `
                    <tr>
                        <td><code style="font-size:11px; font-weight:700;">${tx.external_id}</code></td>
                        <td>
                            <strong>${tx.student_name || 'Siswa'}</strong>
                            <div style="font-size:11px; color:var(--text-muted);">${tx.email || '-'}</div>
                        </td>
                        <td><strong style="color:var(--primary);">${nominal}</strong></td>
                        <td style="font-size:12px;">${methodLabel}</td>
                        <td><span class="badge-pill" style="font-size:10.5px; font-weight:800; ${badgeStyle}">${statusText}</span></td>
                        <td style="font-size:11.5px; color:var(--text-muted);">${formatReceiptDateWIB(tx.paid_at || tx.created_at)}</td>
                    </tr>
                `;
            }).join('');
        }
    }

    if (typeof renderAdminReportsTab === 'function') {
        renderAdminReportsTab();
    }
}


/* =========================================================================
   MODAL UTILITIES & TOAST BANNER
   ========================================================================= */
function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.style.display = 'none';
}

function openForgotModal() {
    const el = document.getElementById('modal-forgot');
    if (el) el.style.display = 'flex';
}

async function handleForgotSubmit() {
    const ident = document.getElementById('inp-forgot-ident');
    const email = ident ? ident.value.trim().toLowerCase() : '';
    if (!email) return;

    if (!supabaseClient) {
        showToast('⚠️ Supabase belum dikonfigurasi di Vercel.');
        return;
    }

    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin
    });
    closeModal('modal-forgot');
    if (error) {
        showToast('❌ Gagal mengirim email reset: ' + translateAuthError(error));
    } else {
        showToast('✉️ Link reset kata sandi sungguhan telah dikirim ke ' + email + '. Cek Inbox / Spam!');
    }
}

let toastTimer = null;
function showToast(msg, icon) {
    const banner = document.getElementById('toast-banner');
    const msgEl = document.getElementById('toast-message');
    const iconEl = document.getElementById('toast-icon');
    if (!banner || !msgEl) return;

    if (icon && iconEl) iconEl.textContent = icon;
    msgEl.innerHTML = msg;
    banner.style.display = 'flex';

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        banner.style.display = 'none';
    }, 4500);
}


/* =========================================================================
   INITIALIZATION UPON DOM LOAD
   ========================================================================= */
document.addEventListener('DOMContentLoaded', async () => {
    loadFromStorage();
    let initialView = 'landing';
    const rawHash = window.location.hash || '';
    const isOAuthCallback = rawHash.includes('access_token=') || rawHash.includes('refresh_token=') || (window.location.search || '').includes('code=');
    const hash = isOAuthCallback ? '' : rawHash.replace('#/', '').replace('#', '');
    const pathname = window.location.pathname.toLowerCase();

    if (pathname.includes('admin') || hash === 'admin' || hash === 'admin-dashboard') {
        initialView = 'admin-login';
    } else if (hash && allViews.includes(hash)) {
        initialView = hash;
    }

    // Jangan ubah URL hash sebelum Supabase selesai membaca token Google OAuth!
    switchView(initialView, true);
    refreshAllUI();

    if (isOAuthCallback) {
        showToast('🔄 Menyelesaikan masuk dengan akun Google...');
    }

    await initBackend();
    if (pathname.includes('admin') || hash === 'admin' || hash === 'admin-dashboard') {
        fetchAdminUsersFromSupabase();
    }
});
</script>


<script>
// generator/duolingo_engine.js
// =========================================================================
// ENGINE KURIKULUM DINAMIS (KELAS 4, 5, 6 SD) + MATERI + JALUR BULAT DUOLINGO
// - Mendukung seluruh 24 Bab & 93 Bulatan Sub-Bab × 5 Soal (= 465 Soal Asli!)
// - Otomatis menyesuaikan Kelas Siswa, plus bisa ganti Kelas 4/5/6 dengan 1 klik!
// =========================================================================

const duolingoQuizState = {
    activeGrade: 'Kelas 5 SD',
    activeChapterId: 'k5_b2',
    topicKey: 'k5_b2',
    levelIndex: 0,
    currentIndex: 0,
    sessionXp: 0,
    correctCount: 0,
    answered: false,
    rewardSaved: false,
    completedNodes: {},   // contoh: { 'k5_b2_0': true }
    claimedChests: {},    // contoh: { 'k5_b2': true }
    dailyQuizzesDone: 0,
    dailyQuizXp: 0,
    gradeInitialized: false
};

// Muat progres bulatan selesai dari localStorage
try {
    const savedDuo = localStorage.getItem('mv_duo_progress_v2');
    if (savedDuo) {
        const parsedDuo = JSON.parse(savedDuo);
        if (parsedDuo.completedNodes) duolingoQuizState.completedNodes = parsedDuo.completedNodes;
        if (parsedDuo.claimedChests) duolingoQuizState.claimedChests = parsedDuo.claimedChests;
        if (typeof parsedDuo.dailyQuizzesDone === 'number') duolingoQuizState.dailyQuizzesDone = parsedDuo.dailyQuizzesDone;
        if (typeof parsedDuo.dailyQuizXp === 'number') duolingoQuizState.dailyQuizXp = parsedDuo.dailyQuizXp;
    }
} catch (e) {}

function saveDuoProgress() {
    try {
        localStorage.setItem('mv_duo_progress_v2', JSON.stringify({
            completedNodes: duolingoQuizState.completedNodes,
            claimedChests: duolingoQuizState.claimedChests,
            dailyQuizzesDone: duolingoQuizState.dailyQuizzesDone,
            dailyQuizXp: duolingoQuizState.dailyQuizXp
        }));
    } catch (e) {}
}

// =========================================================================
// SUMBER MATERI & BANK SOAL RESMI KEMENTERIAN PENDIDIKAN (KURIKULUM MERDEKA)
// Referensi resmi .go.id untuk Kelas 4, 5, dan 6 SD
// =========================================================================
window.OFFICIAL_CURRICULUM_SOURCES = {
    'Kelas 4 SD': {
        grade: 'Kelas 4 SD',
        bookTitle: 'Buku Panduan Guru Matematika SD/MI Kelas IV (Kurikulum Merdeka)',
        publisher: 'Repositori Kemendikdasmen RI',
        domain: 'repositori.kemendikdasmen.go.id',
        url: 'https://repositori.kemendikdasmen.go.id/35851/1/Matematika-BG-KLS-IV.pdf'
    },
    'Kelas 5 SD': {
        grade: 'Kelas 5 SD',
        bookTitle: 'Buku Panduan Guru Matematika SD/MI Kelas V (Kurikulum Merdeka)',
        publisher: 'LMS SPADA Kemdiktisaintek RI',
        domain: 'lmsspada.kemdiktisaintek.go.id',
        url: 'https://lmsspada.kemdiktisaintek.go.id/pluginfile.php/777067/mod_resource/content/5/Matematika_BG%20Kelas%205.pdf'
    },
    'Kelas 6 SD': {
        grade: 'Kelas 6 SD',
        bookTitle: 'Buku Panduan Guru Matematika SD/MI Kelas VI (Kurikulum Merdeka)',
        publisher: 'LMS SPADA Kemdiktisaintek RI',
        domain: 'lmsspada.kemdiktisaintek.go.id',
        url: 'https://lmsspada.kemdiktisaintek.go.id/pluginfile.php/763096/mod_resource/content/1/Matematika_BG%20Kelas%206.pdf'
    }
};

function getCurriculumData(grade) {
    const all = window.MATHVERSE_CURRICULUM || {};
    return all[grade] || all['Kelas 5 SD'] || all['Kelas 4 SD'];
}

function getDefaultChapterForGrade(grade) {
    if (grade === 'Kelas 4 SD') return 'k4_b1';
    if (grade === 'Kelas 6 SD') return 'k6_b1';
    return 'k5_b2'; // Default Kelas 5 SD: Bab 2 KPK dan FPB
}

function findChapterById(chapterId) {
    const aliases = {
        kpk_fpb: 'k5_b2',
        pecahan: 'k4_b6',
        bangun_ruang: 'k6_b3'
    };
    const targetId = aliases[chapterId] || chapterId;
    const all = window.MATHVERSE_CURRICULUM || {};
    const grades = Object.keys(all);
    for (let g = 0; g < grades.length; g++) {
        const gradeObj = all[grades[g]];
        if (gradeObj && Array.isArray(gradeObj.chapters)) {
            const found = gradeObj.chapters.find(c => c.id === targetId);
            if (found) return { grade: grades[g], chapter: found };
        }
    }
    const fallbackGrade = getCurriculumData(duolingoQuizState.activeGrade);
    return { grade: fallbackGrade.grade, chapter: fallbackGrade.chapters[0] };
}

// =========================================================================
// JADWAL LIVE CLASS SISWA (LANGSUNG MEMBACA DARI state.liveSessions MILIK ADMIN)
// - Admin membuat jadwal mingguan (2x seminggu) lengkap dengan Link Zoom.
// - Siswa hanya melihat jadwal Live Class sesuai kelas yang ia pilih saat registrasi.
// =========================================================================
function getLiveSessionsForStudentGrade(grade) {
    if (typeof state !== 'undefined' && Array.isArray(state.liveSessions)) {
        const matched = state.liveSessions.filter(s => s.grade === grade);
        if (matched.length > 0) return matched;
    }
    return [];
}

function syncCurriculumWithStudentGrade(force) {
    const studentGrade = (typeof state !== 'undefined' && state.student && state.student.grade) ? state.student.grade : 'Kelas 5 SD';
    const gradeChanged = duolingoQuizState.activeGrade !== studentGrade;
    if (force || !duolingoQuizState.gradeInitialized || gradeChanged) {
        duolingoQuizState.gradeInitialized = true;
        duolingoQuizState.activeGrade = studentGrade;
        const gradeData = getCurriculumData(studentGrade);
        const chapterBelongsToGrade = gradeData && gradeData.chapters.some(c => c.id === duolingoQuizState.activeChapterId);
        if (!chapterBelongsToGrade || force || gradeChanged) {
            duolingoQuizState.activeChapterId = getDefaultChapterForGrade(studentGrade);
        }
    }
}

function updateLockedGradeBadges() {
    const gradeData = getCurriculumData(duolingoQuizState.activeGrade);
    if (!gradeData) return;

    const materiHead = document.getElementById('materi-grade-heading');
    const materiBadge = document.getElementById('materi-locked-grade-badge');
    const quizBadge = document.getElementById('quiz-locked-grade-badge');
    const liveBadge = document.getElementById('live-locked-grade-badge');
    const liveSub = document.getElementById('live-grade-subtitle');

    if (materiHead) materiHead.textContent = '📚 Materi Belajar ' + gradeData.grade;
    if (materiBadge) materiBadge.textContent = gradeData.icon + ' Khusus ' + gradeData.grade + ' (' + gradeData.chapters.length + ' Bab)';
    if (quizBadge) quizBadge.textContent = gradeData.icon + ' Jalur Quiz ' + gradeData.grade + ' (' + gradeData.chapters.length + ' Bab)';
    if (liveBadge) liveBadge.textContent = '📹 Khusus ' + gradeData.grade + ' · 2x Seminggu';
    if (liveSub) liveSub.textContent = 'Jadwal bimbingan tatap muka Zoom mingguan (2x seminggu) yang diatur Admin khusus untuk siswa ' + gradeData.grade + '.';
}

// Render Jadwal Live Class khusus kelas siswa (di Beranda & Tab Live Class)
// Otomatis tersinkronisasi dengan jadwal & link Zoom yang dibuat Admin di Panel Admin!
function renderLiveClassesByGrade() {
    syncCurriculumWithStudentGrade(false);
    updateLockedGradeBadges();

    const grade = duolingoQuizState.activeGrade;
    const sessions = getLiveSessionsForStudentGrade(grade);

    // 1. Update banner Live Class di halaman Beranda (sesi pertama khusus kelas siswa)
    if (sessions && sessions.length > 0) {
        const first = sessions[0];
        const berandaTime = document.getElementById('beranda-live-time');
        const berandaTitle = document.getElementById('beranda-live-title');
        if (berandaTime) berandaTime.textContent = first.day + ' · ' + first.time + ' · ' + grade;
        if (berandaTitle) berandaTitle.textContent = first.topic + ' bersama ' + first.host;
    }

    // 2. Render daftar sesi khusus kelas siswa di tab Live Class (dari state.liveSessions)
    const listEl = document.getElementById('student-live-class-list');
    if (listEl) {
        if (sessions.length === 0) {
            listEl.innerHTML = '<div class="mv-card" style="padding:24px; text-align:center; color:var(--text-muted);">Belum ada jadwal Live Class dari Admin untuk ' + grade + '.</div>';
            return;
        }
        const accents = ['#6344E8', '#FFCE47', '#10B981'];
        listEl.innerHTML = sessions.map((s, idx) => {
            const accent = accents[idx % accents.length];
            const slotLabel = s.sessionSlot ? (s.sessionSlot + ' · ') : '';
            return '<div class="mv-card quiz-card-interactive" style="padding: 22px; border-left: 5px solid ' + accent + '; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 14px;">'
                + '<div>'
                + '<span class="badge-pill ' + (idx === 0 ? 'badge-yellow' : 'badge-purple-soft') + '" style="font-size: 10.5px; margin-bottom: 4px;">' + slotLabel + s.day + ' · ' + s.time + '</span>'
                + '<h3 style="font-size: 17px; font-weight: 800; color: #18181B; margin: 0 0 4px 0;">' + s.topic + '</h3>'
                + '<div style="font-size: 12.5px; color: var(--text-muted);">Fasilitator: <strong>' + s.host + '</strong> · ' + grade + '</div>'
                + '<div style="font-size: 11.5px; color: #6344E8; margin-top: 4px; font-weight: 700;">🔗 Link Zoom: ' + (s.zoomLink || 'Disiapkan Admin') + '</div>'
                + '</div>'
                + '<button type="button" onclick="handleStudentZoomClick(' + s.id + ')" class="btn ' + (idx === 0 ? 'btn-primary' : 'btn-outline') + ' quiz-action-btn" style="padding: 10px 20px; font-size: 13px; font-weight: 800; border-radius: 999px;">Gabung Live Zoom ↗</button>'
                + '</div>';
        }).join('');
    }
}

// Update Banner "Lanjutkan Belajar" & Misi Harian di Halaman Beranda sesuai Kelas Siswa
function updateBerandaContinueBanner() {
    syncCurriculumWithStudentGrade(false);
    const found = findChapterById(duolingoQuizState.activeChapterId);
    if (!found || !found.chapter) return;
    const ch = found.chapter;

    const titleEl = document.getElementById('beranda-continue-title');
    const descEl = document.getElementById('beranda-continue-desc');
    const btnEl = document.getElementById('beranda-continue-quiz-btn');
    const missionQuizTitle = document.getElementById('mission-quiz-title');

    if (titleEl) titleEl.textContent = ch.bab + ': ' + ch.title + ' (' + found.grade + ')';
    if (descEl) descEl.innerHTML = ch.desc + ' Selesaikan <strong>' + ch.subChapters.length + ' bulatan Quiz</strong> (5 soal/bulatan) untuk meraih bonus XP &amp; Koin!';
    if (btnEl) btnEl.textContent = 'Mulai Quiz ' + ch.title + ' 🚀';
    if (missionQuizTitle) missionQuizTitle.textContent = 'Selesaikan 1 Quiz ' + ch.title + ' (5 Soal)';
}

function startActiveChapterQuiz() {
    syncCurriculumWithStudentGrade(false);
    startDuolingoQuiz(duolingoQuizState.activeChapterId, 0);
}

// =========================================================================
// RENDER MENU MATERI (HANYA BAB & SUB-BAB SESUAI KELAS YANG DIPILIH SISWA)
// =========================================================================
function renderMateriGrid() {
    syncCurriculumWithStudentGrade(false);
    updateLockedGradeBadges();
    renderLiveClassesByGrade();

    const grid = document.getElementById('materi-chapters-grid');
    if (!grid) return;

    const gradeData = getCurriculumData(duolingoQuizState.activeGrade);
    if (!gradeData) return;

    const subTitle = document.getElementById('materi-grade-subtitle');
    if (subTitle) {
        const totalSub = gradeData.chapters.reduce((acc, c) => acc + c.subChapters.length, 0);
        subTitle.textContent = 'Khusus ' + gradeData.grade + ' · ' + gradeData.chapters.length + ' Bab Lengkap (' + totalSub + ' Sub-Bab · ' + (totalSub * 5) + ' Soal Quiz).';
    }

    // Update kotak sitasi sumber resmi Kementerian Pendidikan sesuai kelas siswa
    const srcInfo = (window.OFFICIAL_CURRICULUM_SOURCES && window.OFFICIAL_CURRICULUM_SOURCES[gradeData.grade]) || window.OFFICIAL_CURRICULUM_SOURCES['Kelas 4 SD'];
    const srcTextEl = document.getElementById('materi-official-source-text');
    const srcLinkEl = document.getElementById('materi-official-source-link');
    if (srcInfo) {
        if (srcTextEl) srcTextEl.textContent = srcInfo.bookTitle + ' · ' + srcInfo.publisher + ' (' + srcInfo.domain + ')';
        if (srcLinkEl) {
            srcLinkEl.href = srcInfo.url;
            srcLinkEl.textContent = '📄 Buka PDF Resmi (' + srcInfo.grade + ') ↗';
        }
    }

    grid.innerHTML = gradeData.chapters.map((ch, idx) => {
        const isCurrent = (ch.id === duolingoQuizState.activeChapterId);
        const subListHtml = ch.subChapters.map(sub => {
            return '<li style="font-size:12px; color:#52525B; line-height:1.45; display:flex; align-items:flex-start; gap:6px;">'
                + '<span style="color:#6344E8; font-weight:800; flex-shrink:0;">' + sub.code + '.</span>'
                + '<span>' + sub.title + '</span>'
                + '</li>';
        }).join('');

        return '<div class="mv-card quiz-card-interactive" style="padding: 20px; display:flex; flex-direction:column; justify-content:space-between; gap: 14px; border: ' + (isCurrent ? '2px solid #6344E8' : '1.5px solid #E4E4E7') + '; background: ' + (isCurrent ? 'linear-gradient(180deg, #FAF5FF 0%, #FFFFFF 100%)' : '#FFFFFF') + ';">'
            + '<div>'
            + '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 10px;">'
            + '<div style="width: 48px; height: 48px; border-radius: 14px; background: #F5F3FF; border: 1.5px solid #DDD6FE; display:flex; align-items:center; justify-content:center; font-size: 24px;">' + ch.icon + '</div>'
            + '<span class="badge-pill ' + (isCurrent ? 'badge-purple-soft' : 'badge-yellow') + '" style="font-size: 10.5px; font-weight: 800;">' + ch.bab + ' · ' + ch.subChapters.length + ' Sub-Bab</span>'
            + '</div>'
            + '<h3 style="font-size: 17px; font-weight: 800; color: #18181B; margin: 0 0 8px 0;">' + ch.title + '</h3>'
            + '<ul style="list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:4px;">' + subListHtml + '</ul>'
            + '</div>'
            + '<div style="display:flex; gap: 8px; flex-wrap:wrap; padding-top: 8px; border-top: 1px solid #F4F4F5;">'
            + '<button type="button" onclick="openChapterGuide(\'' + ch.id + '\')" class="btn btn-primary quiz-action-btn" style="flex:1; padding: 9px 10px; font-size: 12px; font-weight: 800; border-radius: 12px;">📖 Baca Materi</button>'
            + '<button type="button" onclick="openChapterVideo(\'' + ch.id + '\')" class="btn btn-outline quiz-action-btn" style="padding: 9px 10px; font-size: 12px; font-weight: 700; border-radius: 12px;">🎬 Video</button>'
            + '<button type="button" onclick="openChapterQuizPath(\'' + ch.id + '\')" class="btn btn-yellow quiz-action-btn" style="padding: 9px 12px; font-size: 12px; font-weight: 800; border-radius: 12px;">🎯 Quiz</button>'
            + '</div>'
            + '</div>';
    }).join('');
}

// Buka Modal Bacaan (Buku Panduan) untuk Bab tertentu
function openChapterGuide(chapterId) {
    const found = findChapterById(chapterId);
    if (!found || !found.chapter) return;
    const ch = found.chapter;

    duolingoQuizState.activeGrade = found.grade;
    duolingoQuizState.activeChapterId = ch.id;

    const tagTitle = document.getElementById('modal-reading-tag-title');
    const illu = document.getElementById('modal-reading-illustration');
    const heading = document.getElementById('modal-reading-heading');
    const story = document.getElementById('modal-reading-story');

    const srcInfo = (window.OFFICIAL_CURRICULUM_SOURCES && window.OFFICIAL_CURRICULUM_SOURCES[found.grade]) || null;
    const citationHtml = srcInfo
        ? '<div style="margin-top:16px; padding:12px 14px; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; font-size:12px; color:#475569;">'
          + '<strong>🏛️ Referensi Resmi (Kurikulum Merdeka):</strong> ' + srcInfo.bookTitle + ' — <em>' + srcInfo.publisher + '</em>. '
          + '<a href="' + srcInfo.url + '" target="_blank" rel="noopener noreferrer" style="color:#6344E8; font-weight:800; text-decoration:none;">Buka PDF Resmi ↗</a>'
          + '</div>'
        : '';

    if (tagTitle) tagTitle.textContent = found.grade + ' · ' + ch.bab + ' — ' + ch.title;
    if (illu) illu.innerHTML = '<div style="font-size:52px;">' + ch.icon + '</div>';
    if (heading) heading.textContent = ch.bab + ': ' + ch.title;
    if (story) story.innerHTML = ch.guide + citationHtml;

    const modal = document.getElementById('modal-reading');
    if (modal) modal.style.display = 'flex';

    // Update progres Misi Harian Membaca Materi
    const readBar = document.getElementById('mission-read-bar');
    const readStatus = document.getElementById('mission-read-status');
    const readBadge = document.getElementById('mission-read-badge');
    if (readBar) readBar.style.width = '100%';
    if (readStatus) readStatus.textContent = '✓ Misi tercapai! Kamu sudah membaca rangkuman ' + ch.title + '.';
    if (readBadge) {
        readBadge.className = 'badge-pill badge-success';
        readBadge.textContent = '✓ Selesai';
    }
}

function openCurrentUnitGuide() {
    syncCurriculumWithStudentGrade(false);
    openChapterGuide(duolingoQuizState.activeChapterId);
}

// =========================================================================
// REDIRECT LANGSUNG KE LINK YOUTUBE DARI FASILITATOR (TANPA POP-UP TV!)
// Cara kerja redirect:
// 1. Saat siswa mengklik tombol "🎬 Video" pada kartu materi (Bab tertentu),
//    fungsi ini mengecek status paket siswa (Premium / Free).
// 2. Jika Premium, sistem mencari URL YouTube milik Bab tersebut di dalam
//    Array of Objects `state.materiVideos` (yang diinput & disimpan oleh Fasilitator).
// 3. Sistem memastikan format URL lengkap (https://...) lalu membuka YouTube
//    langsung di tab baru menggunakan `window.open(linkYoutube, '_blank')`.
// =========================================================================
function openChapterVideo(chapterId) {
    const found = findChapterById(chapterId);
    const ch = found && found.chapter ? found.chapter : null;

    // Cek akses paket Premium (jika masih Free, arahkan ke modal Upgrade Xendit)
    if (typeof state !== 'undefined' && state.student && state.student.plan !== 'premium') {
        showToast('⚠️ Video pembahasan YouTube eksklusif untuk paket Premium. Silakan berlangganan via Xendit!');
        openUpgradeModal();
        return;
    }

    // Langkah 1: Baca link YouTube yang diinput oleh Fasilitator dari Array of Objects `state.materiVideos`
    let linkYoutube = '';
    if (typeof getYoutubeLinkForChapter === 'function') {
        linkYoutube = getYoutubeLinkForChapter(chapterId);
    }

    // Fallback aman jika Fasilitator mengosongkan URL: arahkan ke pencarian YouTube resmi untuk Bab tersebut
    if (!linkYoutube) {
        const query = encodeURIComponent('Matematika ' + (found ? found.grade : 'SD') + ' ' + (ch ? ch.title : 'Pembahasan'));
        linkYoutube = 'https://www.youtube.com/results?search_query=' + query;
    } else if (!/^https?:\/\//i.test(linkYoutube)) {
        // Tambahkan https:// otomatis jika Fasilitator mengetik "youtu.be/..." tanpa protokol
        linkYoutube = 'https://' + linkYoutube;
    }

    // Langkah 2: Redirect langsung ke tab baru menggunakan window.open(linkYoutube, '_blank')
    window.open(linkYoutube, '_blank', 'noopener,noreferrer');
    showToast('▶️ Membuka Video YouTube "' + (ch ? ch.title : 'Materi') + '" di tab baru!');
}

// Dari tab Materi -> Langsung buka Jalur Bulat Duolingo untuk Bab yang diklik
function openChapterQuizPath(chapterId) {
    const found = findChapterById(chapterId);
    if (found && found.chapter) {
        duolingoQuizState.gradeInitialized = true;
        duolingoQuizState.activeGrade = found.grade;
        duolingoQuizState.activeChapterId = found.chapter.id;
    }
    switchStudentLmsTab('quiz');
    renderDuolingoPath();
}

function selectDuolingoChapter(chapterId) {
    const found = findChapterById(chapterId);
    if (found && found.chapter) {
        duolingoQuizState.activeGrade = found.grade;
        duolingoQuizState.activeChapterId = found.chapter.id;
    }
    renderDuolingoPath();
    updateBerandaContinueBanner();
}

// Klaim Peti Harta Karun di tengah jalur bulat Duolingo
async function claimDuolingoChest(chapterId) {
    if (duolingoQuizState.claimedChests[chapterId]) {
        showToast('🎁 Peti hadiah Bab ini sudah kamu klaim!');
        return;
    }
    duolingoQuizState.claimedChests[chapterId] = true;
    state.student.coins += 30;
    saveDuoProgress();
    saveToStorage();
    refreshAllUI();
    renderDuolingoPath();
    await syncProfileToSupabase();
    showToast('🎉 Peti Harta Karun terbuka! Kamu mendapat +30 Koin 🪙!');
}

// =========================================================================
// RENDER MENU QUIZ: JALUR BULAT BERKELOK GAYA DUOLINGO (SETIAP BULATAN = 5 SOAL)
// =========================================================================
function renderDuolingoPath() {
    syncCurriculumWithStudentGrade(false);
    updateLockedGradeBadges();
    updateBerandaContinueBanner();

    const container = document.getElementById('duo-path-container');
    const babPillsEl = document.getElementById('duo-bab-pills');
    if (!container) return;

    const gradeData = getCurriculumData(duolingoQuizState.activeGrade);
    if (!gradeData) return;

    // Pastikan activeChapterId milik activeGrade
    let ch = gradeData.chapters.find(c => c.id === duolingoQuizState.activeChapterId);
    if (!ch) {
        ch = gradeData.chapters[0];
        duolingoQuizState.activeChapterId = ch.id;
    }

    // 1. Render Pill Pilihan Bab (Bab 1, Bab 2, ..., Bab 8/9/7)
    if (babPillsEl) {
        babPillsEl.innerHTML = gradeData.chapters.map(item => {
            const isAct = (item.id === ch.id);
            return '<button type="button" onclick="selectDuolingoChapter(\'' + item.id + '\')" class="btn ' + (isAct ? 'btn-yellow' : 'btn-outline') + ' quiz-action-btn" style="padding: 7px 14px; font-size: 12px; font-weight: 800; border-radius: 999px; ' + (isAct ? 'color:#18181B;' : '') + '">'
                + item.icon + ' ' + item.bab + ': ' + item.title
                + '</button>';
        }).join('');
    }

    // 2. Update Banner Unit Ungu di atas Jalur Bulat
    const subEl = document.getElementById('duo-unit-sub');
    const titleEl = document.getElementById('duo-unit-title');
    const summaryPill = document.getElementById('duo-bab-summary-pill');
    const totalQuestions = ch.subChapters.length * 5;
    if (subEl) subEl.textContent = '← ' + gradeData.grade.toUpperCase() + ' · ' + ch.bab.toUpperCase() + ' · ' + ch.subChapters.length + ' BULATAN (' + totalQuestions + ' SOAL)';
    if (titleEl) titleEl.textContent = ch.title;
    if (summaryPill) summaryPill.textContent = '⭐ ' + ch.subChapters.length + ' Bulatan · 5 Soal/Bulatan';

    // 3. Tentukan bulatan aktif (bulatan pertama yang belum selesai)
    let activeIdx = 0;
    for (let i = 0; i < ch.subChapters.length; i++) {
        if (!duolingoQuizState.completedNodes[ch.id + '_' + i]) {
            activeIdx = i;
            break;
        }
        activeIdx = ch.subChapters.length - 1;
    }

    // 4. Offset S-Curve berkelok gaya Duolingo (mendukung 2 hingga 9 bulatan per bab!)
    const offsets = [0, 62, 92, 46, -42, -84, -46, 36, 76];
    const chestAfterIdx = Math.min(2, Math.max(0, Math.floor(ch.subChapters.length / 2) - 1));
    const mascotIdx = Math.min(1, ch.subChapters.length - 1);

    let html = '<div style="display:flex; flex-direction:column; align-items:center; gap: 22px; position:relative;">';

    ch.subChapters.forEach((sub, idx) => {
        const nodeId = ch.id + '_' + idx;
        const isDone = Boolean(duolingoQuizState.completedNodes[nodeId]);
        const isActive = (idx === activeIdx && !isDone);
        const shiftX = offsets[idx % offsets.length];

        let bg = '#E5E7EB';
        let shadow = '#CBD5E1';
        let textColor = '#52525B';
        let ringStyle = '';
        let startBubbleHtml = '';

        if (isDone) {
            bg = '#FFCE47';
            shadow = '#D9A404';
            textColor = '#18181B';
        } else if (isActive) {
            bg = '#6344E8';
            shadow = '#4326B0';
            textColor = '#FFFFFF';
            ringStyle = 'box-shadow: 0 0 0 8px rgba(99,68,232,0.16), 0 8px 0 ' + shadow + ';';
            startBubbleHtml = '<div class="duo-start-bubble" style="position:relative; background:#FFFFFF; color:#6344E8; font-weight:800; font-size:13px; letter-spacing:0.6px; padding:7px 16px; border-radius:12px; border:2px solid #DDD6FE; box-shadow: 0 4px 12px rgba(99,68,232,0.16); margin-bottom:10px;">MULAI</div>';
        }

        const boxShadowStyle = ringStyle || ('box-shadow: 0 8px 0 ' + shadow + ';');

        const mascotHtml = idx === mascotIdx
            ? '<div style="position:absolute; left: 6px; top: 50%; transform: translateY(-50%); text-align:center; pointer-events:none;">'
              + '<div style="font-size: 54px; line-height:1; filter: drop-shadow(0 8px 12px rgba(99,68,232,0.22));">🦉</div>'
              + '<div style="background:#FFFBEB; color:#92400E; border:1.5px solid #FDE68A; font-size:10.5px; font-weight:800; padding:3px 10px; border-radius:999px; margin-top:4px;">Ayo semangat!</div>'
              + '</div>'
            : '';

        html += '<div style="width:100%; display:flex; justify-content:center; position:relative;">'
            + mascotHtml
            + '<div style="transform: translateX(' + shiftX + 'px); display:flex; flex-direction:column; align-items:center; max-width: 240px;">'
            + startBubbleHtml
            + '<button type="button" onclick="startDuolingoQuiz(\'' + ch.id + '\', ' + idx + ')" class="duo-node-btn" title="Mulai ' + sub.code + '. ' + sub.title + ' (5 Soal)" style="width: 82px; height: 82px; border-radius: 50%; border: 4px solid #FFFFFF; background: ' + bg + '; color: ' + textColor + '; font-size: 32px; display:flex; align-items:center; justify-content:center; ' + boxShadowStyle + '">'
            + (isDone ? '✓' : (sub.icon || '⭐'))
            + '</button>'
            + '<div style="margin-top: 12px; text-align:center;">'
            + '<div style="font-size: 13px; font-weight: 800; color: #18181B; line-height:1.3;">' + sub.code + '. ' + sub.title + '</div>'
            + '<div style="font-size: 11px; font-weight: 700; color: ' + (isDone ? '#059669' : '#6344E8') + '; margin-top:2px;">' + (isDone ? '✓ Selesai · Main lagi (5 Soal)' : '5 Soal · +50 XP') + '</div>'
            + '</div>'
            + '</div>'
            + '</div>';

        // Sisipkan Peti Bonus Koin di tengah jalur (gaya Duolingo!)
        if (idx === chestAfterIdx && ch.subChapters.length >= 2) {
            const chestDone = Boolean(duolingoQuizState.claimedChests[ch.id]);
            html += '<div style="width:100%; display:flex; justify-content:center; margin: 4px 0;">'
                + '<div style="transform: translateX(30px); display:flex; flex-direction:column; align-items:center;">'
                + '<button type="button" onclick="claimDuolingoChest(\'' + ch.id + '\')" class="duo-node-btn" style="width: 74px; height: 64px; border-radius: 18px; border: 3px solid ' + (chestDone ? '#D1FAE5' : '#FDE68A') + '; background: ' + (chestDone ? '#ECFDF5' : '#FFFBEB') + '; font-size: 34px; display:flex; align-items:center; justify-content:center; box-shadow: 0 6px 0 ' + (chestDone ? '#6EE7B7' : '#F59E0B') + ';">'
                + (chestDone ? '✨' : '🎁')
                + '</button>'
                + '<div style="font-size: 11.5px; font-weight: 800; color: ' + (chestDone ? '#059669' : '#B45309') + '; margin-top: 10px;">' + (chestDone ? 'Peti Terbuka (+30 🪙)' : 'Peti Bonus (+30 Koin)') + '</div>'
                + '</div>'
                + '</div>';
        }
    });

    html += '</div>';
    container.innerHTML = html;

    // Sinkronkan progres Misi Harian di kolom kanan halaman Quiz
    const mBar = document.getElementById('duo-side-mission-bar');
    const mText = document.getElementById('duo-side-mission-text');
    const xBar = document.getElementById('duo-side-xp-bar');
    const xText = document.getElementById('duo-side-xp-text');
    const doneCount = Math.min(duolingoQuizState.dailyQuizzesDone, 1);
    const xpCount = Math.min(duolingoQuizState.dailyQuizXp, 50);
    if (mBar) mBar.style.width = (doneCount * 100) + '%';
    if (mText) mText.textContent = doneCount + ' / 1';
    if (xBar) xBar.style.width = Math.round((xpCount / 50) * 100) + '%';
    if (xText) xText.textContent = xpCount + ' / 50';
}

// Helper mengambil objek Sub-Bab aktif & mengubah format tuple soal menjadi objek bersih
function getActiveDuolingoSubChapter() {
    const found = findChapterById(duolingoQuizState.topicKey);
    const ch = found.chapter;
    const sub = ch.subChapters[duolingoQuizState.levelIndex] || ch.subChapters[0];
    return { grade: found.grade, chapter: ch, subChapter: sub };
}

function getFormattedQuestion(rawTuple) {
    if (Array.isArray(rawTuple)) {
        return {
            question: rawTuple[0],
            options: rawTuple[1],
            correctIndex: rawTuple[2],
            explanation: rawTuple[3]
        };
    }
    return rawTuple;
}

// =========================================================================
// ALUR 2: MODE GAME FULLSCREEN QUIZ DUOLINGO (5 SOAL PER BULATAN)
// =========================================================================
function startDuolingoQuiz(chapterId, subIdx) {
    const found = findChapterById(chapterId || duolingoQuizState.activeChapterId);
    const ch = found.chapter;
    const safeSubIdx = (typeof subIdx === 'number' && ch.subChapters[subIdx]) ? subIdx : 0;
    const sub = ch.subChapters[safeSubIdx];

    duolingoQuizState.activeGrade = found.grade;
    duolingoQuizState.activeChapterId = ch.id;
    duolingoQuizState.topicKey = ch.id;
    duolingoQuizState.levelIndex = safeSubIdx;
    duolingoQuizState.currentIndex = 0;
    duolingoQuizState.sessionXp = 0;
    duolingoQuizState.correctCount = 0;
    duolingoQuizState.answered = false;
    duolingoQuizState.rewardSaved = false;

    const topicLabel = document.getElementById('dq-topic-label');
    const levelBadge = document.getElementById('dq-level-badge');
    const sessionXpEl = document.getElementById('dq-session-xp');
    if (topicLabel) topicLabel.textContent = ch.bab + ' · ' + sub.code + '. ' + sub.title;
    if (levelBadge) levelBadge.textContent = 'Level ' + (safeSubIdx + 1);
    if (sessionXpEl) sessionXpEl.textContent = '+0 XP';

    const qStage = document.getElementById('dq-question-stage');
    const fStage = document.getElementById('dq-finish-stage');
    if (qStage) {
        qStage.classList.remove('hidden');
        qStage.style.display = 'block';
    }
    if (fStage) {
        fStage.classList.add('hidden');
        fStage.style.display = 'none';
    }

    // Sembunyikan Sidebar & Dashboard (.hidden), tampilkan layar Mode Game penuh!
    switchView('quiz-game');
    renderDuolingoQuestion();
}

function renderDuolingoQuestion() {
    const ctx = getActiveDuolingoSubChapter();
    const total = ctx.subChapter.questions.length;
    const idx = duolingoQuizState.currentIndex;
    const q = getFormattedQuestion(ctx.subChapter.questions[idx]);

    duolingoQuizState.answered = false;

    const percent = Math.round(((idx + 1) / total) * 100);
    const fillEl = document.getElementById('dq-progress-fill');
    const progressTextEl = document.getElementById('dq-progress-text');
    const qChipEl = document.getElementById('dq-q-chip');
    const qTextEl = document.getElementById('dq-question-text');
    const xpPopupEl = document.getElementById('dq-xp-popup');
    const feedbackEl = document.getElementById('dq-feedback-box');
    const nextBtnEl = document.getElementById('dq-next-btn');

    if (fillEl) fillEl.style.width = percent + '%';
    if (progressTextEl) progressTextEl.textContent = 'Soal ' + (idx + 1) + ' dari ' + total;
    if (qChipEl) qChipEl.textContent = ctx.grade + ' · Pertanyaan ' + (idx + 1) + ' dari ' + total;
    if (qTextEl) {
        qTextEl.textContent = q.question;
        qTextEl.style.color = '#18181B';
    }
    if (xpPopupEl) xpPopupEl.textContent = '';

    if (feedbackEl) {
        feedbackEl.classList.add('hidden');
        feedbackEl.style.display = 'none';
    }
    if (nextBtnEl) {
        nextBtnEl.classList.add('hidden');
        nextBtnEl.style.display = 'none';
        nextBtnEl.textContent = (idx + 1 < total) ? 'Lanjut ➔' : 'Lihat Hasil Kuis 🏆';
    }

    const optionsContainer = document.getElementById('dq-options-container');
    if (optionsContainer) {
        const letters = ['A', 'B', 'C'];
        optionsContainer.innerHTML = q.options.map((optText, optIdx) => {
            return '<button type="button" id="dq-opt-' + optIdx + '" onclick="selectDuolingoAnswer(' + optIdx + ')" class="btn btn-outline dq-choice-btn" style="width:100%; justify-content:flex-start; padding: 16px 20px; font-size: 17px; font-weight: 800; border-radius: 16px; border: 2px solid #E4E4E7; background: #FFFFFF; color: #18181B; gap: 14px; text-align:left;">'
                + '<span id="dq-opt-badge-' + optIdx + '" style="width: 38px; height: 38px; border-radius: 50%; background: #F5F3FF; color: #6344E8; border: 1.5px solid #DDD6FE; display:inline-flex; align-items:center; justify-content:center; font-size: 15px; font-weight: 800; flex-shrink:0;">' + letters[optIdx] + '</span>'
                + '<span id="dq-opt-text-' + optIdx + '" style="color: #18181B; font-size: 17px; font-weight: 800;">' + optText + '</span>'
                + '</button>';
        }).join('');
    }

    const qCardEl = document.getElementById('dq-question-card');
    triggerFadeSlideUp(qCardEl);
}

function selectDuolingoAnswer(choiceIdx) {
    if (duolingoQuizState.answered) return;
    duolingoQuizState.answered = true;

    const ctx = getActiveDuolingoSubChapter();
    const q = getFormattedQuestion(ctx.subChapter.questions[duolingoQuizState.currentIndex]);
    const isCorrect = (choiceIdx === q.correctIndex);

    for (let i = 0; i < q.options.length; i++) {
        const btn = document.getElementById('dq-opt-' + i);
        if (btn) {
            btn.disabled = true;
            btn.style.cursor = 'default';
        }
    }

    const clickedBtn = document.getElementById('dq-opt-' + choiceIdx);
    const clickedText = document.getElementById('dq-opt-text-' + choiceIdx);
    const correctBtn = document.getElementById('dq-opt-' + q.correctIndex);
    const xpPopupEl = document.getElementById('dq-xp-popup');
    const sessionXpEl = document.getElementById('dq-session-xp');
    const feedbackEl = document.getElementById('dq-feedback-box');
    const nextBtnEl = document.getElementById('dq-next-btn');

    if (isCorrect) {
        duolingoQuizState.sessionXp += 10;
        duolingoQuizState.correctCount += 1;

        if (clickedBtn) {
            clickedBtn.style.background = '#10B981';
            clickedBtn.style.borderColor = '#059669';
            clickedBtn.style.color = '#FFFFFF';
        }
        if (clickedText) clickedText.style.color = '#FFFFFF';
        if (xpPopupEl) xpPopupEl.textContent = '✨ +10 XP!';
        if (sessionXpEl) sessionXpEl.textContent = '+' + duolingoQuizState.sessionXp + ' XP';

        if (feedbackEl) {
            feedbackEl.classList.remove('hidden');
            feedbackEl.style.display = 'block';
            feedbackEl.style.background = '#ECFDF5';
            feedbackEl.style.color = '#065F46';
            feedbackEl.style.border = '1.5px solid #A7F3D0';
            feedbackEl.innerHTML = '🎉 Hebat! Jawaban Benar · <strong>+10 XP</strong><div style="font-size:12.5px; font-weight:600; margin-top:4px; color:#047857;">' + q.explanation + '</div>';
        }
    } else {
        if (clickedBtn) {
            clickedBtn.style.background = '#EF4444';
            clickedBtn.style.borderColor = '#DC2626';
            clickedBtn.style.color = '#FFFFFF';
        }
        if (clickedText) clickedText.style.color = '#FFFFFF';
        if (correctBtn) {
            correctBtn.style.borderColor = '#10B981';
            correctBtn.style.background = '#ECFDF5';
        }
        if (xpPopupEl) xpPopupEl.textContent = 'Tetap semangat! 💪';

        if (feedbackEl) {
            feedbackEl.classList.remove('hidden');
            feedbackEl.style.display = 'block';
            feedbackEl.style.background = '#FEF2F2';
            feedbackEl.style.color = '#991B1B';
            feedbackEl.style.border = '1.5px solid #FECACA';
            feedbackEl.innerHTML = '❌ Kurang tepat! Jawaban benarnya adalah <strong>' + q.options[q.correctIndex] + '</strong>.<div style="font-size:12.5px; font-weight:600; margin-top:4px; color:#991B1B;">' + q.explanation + '</div>';
        }
    }

    if (nextBtnEl) {
        nextBtnEl.classList.remove('hidden');
        nextBtnEl.style.display = 'inline-flex';
    }
}

function nextDuolingoQuestion() {
    const ctx = getActiveDuolingoSubChapter();
    if (duolingoQuizState.currentIndex + 1 < ctx.subChapter.questions.length) {
        duolingoQuizState.currentIndex += 1;
        renderDuolingoQuestion();
    } else {
        showDuolingoFinishScreen();
    }
}

async function showDuolingoFinishScreen() {
    const ctx = getActiveDuolingoSubChapter();
    const total = ctx.subChapter.questions.length;
    const score = Math.round((duolingoQuizState.correctCount / total) * 100);
    const earnedXp = duolingoQuizState.sessionXp;
    const earnedCoins = duolingoQuizState.correctCount >= 3 ? 20 : 10;

    const qStage = document.getElementById('dq-question-stage');
    const fStage = document.getElementById('dq-finish-stage');
    if (qStage) {
        qStage.classList.add('hidden');
        qStage.style.display = 'none';
    }
    if (fStage) {
        fStage.classList.remove('hidden');
        fStage.style.display = 'block';
        triggerFadeSlideUp(fStage);
    }

    // Tandai bulatan selesai (✓) dan simpan progres
    const nodeKey = ctx.chapter.id + '_' + duolingoQuizState.levelIndex;
    duolingoQuizState.completedNodes[nodeKey] = true;
    duolingoQuizState.dailyQuizzesDone += 1;
    duolingoQuizState.dailyQuizXp += earnedXp;
    saveDuoProgress();

    // Update progres Misi Harian di Beranda
    const missionBar = document.getElementById('mission-quiz-bar');
    const missionStatus = document.getElementById('mission-quiz-status');
    const missionBadge = document.getElementById('mission-quiz-badge');
    const continueBar = document.getElementById('beranda-continue-bar');
    if (missionBar) missionBar.style.width = '100%';
    if (missionStatus) missionStatus.textContent = '✓ Misi Harian tercapai! ' + duolingoQuizState.dailyQuizzesDone + ' Quiz selesai hari ini.';
    if (missionBadge) {
        missionBadge.className = 'badge-pill badge-success';
        missionBadge.textContent = '✓ Selesai';
    }
    if (continueBar) continueBar.style.width = '100%';

    const badgeEl = document.getElementById('dq-finish-badge');
    const scoreEl = document.getElementById('dq-final-score');
    const correctEl = document.getElementById('dq-final-correct');
    const xpEl = document.getElementById('dq-final-xp');
    const coinsEl = document.getElementById('dq-final-coins');
    const subtitleEl = document.getElementById('dq-finish-subtitle');

    if (badgeEl) badgeEl.textContent = '🎉 ' + ctx.chapter.bab + ' · ' + ctx.subChapter.code + '. ' + ctx.subChapter.title + ' Selesai!';
    if (scoreEl) scoreEl.textContent = score + ' / 100';
    if (correctEl) correctEl.textContent = duolingoQuizState.correctCount + ' dari ' + total + ' Benar';
    if (xpEl) xpEl.textContent = '+' + earnedXp + ' XP';
    if (coinsEl) coinsEl.textContent = '+' + earnedCoins + ' 🪙';
    if (subtitleEl) {
        subtitleEl.textContent = score >= 80
            ? 'Luar biasa! Kamu menguasai ' + ctx.subChapter.title + ' dengan sangat baik!'
            : 'Bagus sekali! Terus berlatih agar skormu mencapai 100!';
    }

    if (!duolingoQuizState.rewardSaved) {
        duolingoQuizState.rewardSaved = true;
        state.student.xp += earnedXp;
        state.student.coins += earnedCoins;
        saveToStorage();
        refreshAllUI();
        await syncProfileToSupabase();
    }
}

function exitDuolingoQuiz() {
    switchView('student');
    switchStudentLmsTab('quiz');
    showToast('Kembali ke Jalur Quiz.');
}

function finishDuolingoQuizToDashboard() {
    switchView('student');
    switchStudentLmsTab('quiz');
    refreshAllUI();
    showToast('🏆 Kuis selesai! +' + duolingoQuizState.sessionXp + ' XP telah ditambahkan ke profilmu!');
}

function replayCurrentDuolingoQuiz() {
    startDuolingoQuiz(duolingoQuizState.topicKey, duolingoQuizState.levelIndex);
}

</script>

</body>
</html>
