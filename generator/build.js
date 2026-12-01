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
const stateAndScript = require('./state_and_script.js');

// DOKUMEN HTML TUNGGAL LENGKAP (SINGLE FILE STANDALONE)
const fullSingleFileHtml = `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mathverse — Petualangan Belajar Matematika SD</title>
    ${cssContent}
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

${stateAndScript}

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
