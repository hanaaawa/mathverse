// generator/build.js
const fs = require('fs');
const path = require('path');

const cssContent = require('./css.js');
const viewsLanding = require('./views_landing.js');
const viewsAuth = require('./views_auth.js');
const viewStudent = require('./view_student.js');
const viewProfile = require('./view_profile.js');
const viewGuru = require('./view_guru.js');
const viewAdmin = require('./view_admin.js');
const modals = require('./modals.js');
const curriculumK4 = require('./curriculum_k4.js');
const curriculumK5 = require('./curriculum_k5.js');
const curriculumK6 = require('./curriculum_k6.js');
const duolingoEngineJs = fs.readFileSync(path.join(__dirname, 'duolingo_engine.js'), 'utf8');
const stateAndScript = require('./state_and_script.js');

const curriculumDataBundle = {
    'Kelas 4 SD': curriculumK4,
    'Kelas 5 SD': curriculumK5,
    'Kelas 6 SD': curriculumK6
};
const curriculumScriptTag = `<script>\nwindow.MATHVERSE_CURRICULUM = ${JSON.stringify(curriculumDataBundle)};\n</script>`;
const duolingoEngineTag = `<script>\n${duolingoEngineJs}\n</script>`;

// DOKUMEN HTML TUNGGAL LENGKAP (SINGLE FILE STANDALONE)
const fullSingleFileHtml = `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mathverse — Petualangan Belajar Matematika SD</title>
    ${cssContent}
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

${viewsLanding}

${viewsAuth}

${viewStudent}

${viewProfile}

${viewGuru}

${viewAdmin}

${modals}

${curriculumScriptTag}

${stateAndScript}

${duolingoEngineTag}

</body>
</html>
`;

// Tulis ke target workspace
const targetIndex = path.join(__dirname, '..', 'index.html');
const targetAdmin = path.join(__dirname, '..', 'admin.html');
const targetBlade = path.join(__dirname, '..', 'src', 'resources', 'views', 'welcome.blade.php');
const targetAdminBlade = path.join(__dirname, '..', 'src', 'resources', 'views', 'admin.blade.php');
const targetPrototype = path.join(__dirname, '..', 'src', 'public', 'prototype.html');

fs.writeFileSync(targetIndex, fullSingleFileHtml, 'utf8');
console.log('✓ Success write index.html (' + fullSingleFileHtml.length + ' bytes)');

// admin.html juga ditulis untuk kemudahan akses langsung /admin
fs.writeFileSync(targetAdmin, fullSingleFileHtml, 'utf8');
console.log('✓ Success write admin.html');

if (fs.existsSync(path.dirname(targetBlade))) {
    fs.writeFileSync(targetBlade, fullSingleFileHtml, 'utf8');
    fs.writeFileSync(targetAdminBlade, fullSingleFileHtml, 'utf8');
    console.log('✓ Success write Blade views (welcome.blade.php & admin.blade.php)');
}

if (fs.existsSync(path.dirname(targetPrototype))) {
    fs.writeFileSync(targetPrototype, fullSingleFileHtml, 'utf8');
    console.log('✓ Success write src/public/prototype.html');
}
