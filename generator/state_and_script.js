// generator/state_and_script.js
// STATE OBJECT & LOGIKA JAVASCRIPT VANILLA LENGKAP UNTUK MATHVERSE
module.exports = `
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

    // 5. Jadwal Live Class (Dibuat Admin, Dilengkapi Fasilitator)
    liveSessions: [
        {
            id: 1,
            grade: 'Kelas 4 SD',
            day: 'Jumat, 5 Desember 2026',
            time: '15:30 - 16:45 WIB',
            topic: 'Pecahan Senilai &amp; Operasi Hitung',
            host: 'Kak Mourin Aulia Renata',
            zoomLink: 'https://zoom.us/j/88392019484',
            pptLink: 'https://drive.google.com/mathverse-pecahan.pptx',
            youtubeLink: 'https://youtu.be/mathverse-pecahan-4'
        },
        {
            id: 2,
            grade: 'Kelas 5 SD',
            day: 'Sabtu, 6 Desember 2026',
            time: '09:00 - 10:15 WIB',
            topic: 'Kupas Tuntas Soal Cerita KPK &amp; FPB',
            host: 'Kak Farhana Wahidiyah',
            zoomLink: 'https://zoom.us/j/88392019485',
            pptLink: 'https://drive.google.com/mathverse-kpk-fpb.pptx',
            youtubeLink: 'https://youtu.be/mathverse-kpk-5'
        },
        {
            id: 3,
            grade: 'Kelas 6 SD',
            day: 'Minggu, 7 Desember 2026',
            time: '10:00 - 11:15 WIB',
            topic: 'Volume &amp; Luas Permukaan Bangun Ruang',
            host: 'Kak Rifalsya Dwi Putra S',
            zoomLink: 'https://zoom.us/j/88392019486',
            pptLink: 'https://drive.google.com/mathverse-bangun.pptx',
            youtubeLink: 'https://youtu.be/mathverse-bangun-6'
        }
    ],

    // 6. Tabel Video YouTube
    videoList: [
        {
            id: 1,
            title: 'Trik Cepat Soal Cerita KPK &amp; FPB',
            grade: 'Kelas 5 SD',
            host: 'Kak Farhana Wahidiyah',
            url: 'https://youtu.be/kpk-fpb-trik',
            verified: true
        },
        {
            id: 2,
            title: 'Visualisasi Bangun Ruang 3 Dimensi',
            grade: 'Kelas 6 SD',
            host: 'Kak Rifalsya Dwi Putra S',
            url: 'https://youtu.be/bangun-ruang-3d',
            verified: true
        },
        {
            id: 3,
            title: 'Konsep Dasar &amp; Pembuktian Pecahan Senilai',
            grade: 'Kelas 4 SD',
            host: 'Kak Mourin Aulia Renata',
            url: 'https://youtu.be/pecahan-senilai-dasar',
            verified: false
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

    // 8. Data Progress Siswa Per Kelas (Read-Only Fasilitator)
    studentProgress: [
        {
            name: 'Bima Satria',
            grade: 'Kelas 4 SD',
            username: 'bima_sd4',
            plan: 'premium',
            pecahan: 95,
            kpk: 90,
            bangun: 85,
            avg: 90.0,
            liveAttendance: 'Hadir 4/4 Sesi'
        },
        {
            name: 'Dewi Lestari',
            grade: 'Kelas 4 SD',
            username: 'dewi_sd4',
            plan: 'free',
            pecahan: 85,
            kpk: 80,
            bangun: 80,
            avg: 81.6,
            liveAttendance: 'Free (Belum Ikut)'
        },
        {
            name: 'Alya Putri',
            grade: 'Kelas 5 SD',
            username: 'alya_math',
            plan: 'free',
            pecahan: 90,
            kpk: 85,
            bangun: 80,
            avg: 85.0,
            liveAttendance: 'Free (Belum Ikut)'
        },
        {
            name: 'Doni Pratama',
            grade: 'Kelas 5 SD',
            username: 'doni_sd5',
            plan: 'premium',
            pecahan: 100,
            kpk: 95,
            bangun: 90,
            avg: 95.0,
            liveAttendance: 'Hadir 5/5 Sesi'
        },
        {
            name: 'Citra Kirana',
            grade: 'Kelas 6 SD',
            username: 'citra_k6',
            plan: 'free',
            pecahan: 80,
            kpk: 75,
            bangun: 85,
            avg: 80.0,
            liveAttendance: 'Free (Belum Ikut)'
        }
    ],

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
    'profile',
    'guru-login',
    'guru',
    'admin-login',
    'admin-dashboard'
];

function switchView(viewName) {
    state.currentView = viewName;

    allViews.forEach(v => {
        const el = document.getElementById('view-' + v);
        if (el) {
            if (v === viewName) {
                el.classList.remove('hidden');
                el.style.display = 'block';
            } else {
                el.classList.add('hidden');
                el.style.display = 'none';
            }
        }
    });

    try {
        window.location.hash = '#/' + viewName;
    } catch(e) {}

    window.scrollTo({ top: 0, behavior: 'smooth' });
    refreshAllUI();
}

function scrollToElement(elemId) {
    const el = document.getElementById(elemId);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
}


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

    const duniaSubWorld = document.getElementById('dunia-sub-world');
    if (duniaSubWorld) duniaSubWorld.textContent = state.student.world;

    // 2. Refresh Materi Aktif di Dashboard Siswa
    selectActiveMaterial(state.currentMaterialId, false);

    // 3. Halaman Profil
    const profAvatar = document.getElementById('profile-avatar-display');
    if (profAvatar) profAvatar.textContent = state.student.avatar;

    const profName = document.getElementById('profile-display-name');
    if (profName) profName.textContent = state.student.name;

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

function finishOnboardingAndGoStudent() {
    saveToStorage();
    switchView('student');
    showToast('🎉 Selamat datang di ' + state.student.world + '! Ayo mulai misi pertamamu!');
}


/* =========================================================================
   AUTH HANDLERS (REGISTRASI ORANG TUA & LOGIN)
   ========================================================================= */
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
    } catch(e) {}
}

function saveToStorage() {
    try {
        localStorage.setItem('mv_student', JSON.stringify(state.student));
        localStorage.setItem('mv_users', JSON.stringify(state.users));
    } catch(e) {}
}

function selectPlanAndRegister(plan) {
    state.student.plan = plan;
    if (plan === 'premium') {
        openPaymentGatewayModal();
    } else {
        switchView('register');
        showToast('Paket Free dipilih!');
    }
}

function handleGoogleRegisterMock() {
    state.student.name = 'Alya Putri';
    state.student.parentEmail = 'bunda.sinta@gmail.com';
    saveToStorage();
    showToast('Berhasil terhubung dengan Google! Silakan pilih kelas.');
    switchView('onboard-1');
}

function handleRegisterSubmit(event) {
    if (event) event.preventDefault();

    const name = document.getElementById('reg-child-name').value.trim() || 'Alya Putri';
    const parentEmail = document.getElementById('reg-parent-email').value.trim() || 'sinta.dewi@gmail.com';
    const username = name.toLowerCase().replace(/\s+/g, '_');

    state.student.name = name;
    state.student.username = username;
    state.student.parentEmail = parentEmail;

    // Tambah ke data users
    const existing = state.users.find(u => u.username === username || u.parentEmail === parentEmail);
    if (!existing) {
        state.users.unshift({
            name: name,
            username: username,
            grade: state.student.grade,
            parentEmail: parentEmail,
            plan: state.student.plan,
            xp: 1500,
            streak: 5
        });
    }

    saveToStorage();
    showToast('Akun berhasil dibuat! Lanjutkan ke pemilihan kelas.');
    switchView('onboard-1');
}

function handleLoginSubmit(event) {
    if (event) event.preventDefault();
    const ident = document.getElementById('login-identifier').value.trim();
    if (ident) {
        const found = state.users.find(u => u.username === ident || u.parentEmail === ident || u.name.toLowerCase() === ident.toLowerCase());
        if (found) {
            state.student.name = found.name;
            state.student.username = found.username;
            state.student.parentEmail = found.parentEmail;
            state.student.grade = found.grade;
            state.student.plan = found.plan;
            state.student.xp = found.xp;
            state.student.streak = found.streak;
        } else {
            state.student.name = ident.includes('@') ? ident.split('@')[0] : ident;
            state.student.parentEmail = ident.includes('@') ? ident : ident + '@gmail.com';
        }
        saveToStorage();
        showToast('👋 Selamat datang kembali, ' + state.student.name + '!');
        switchView('student');
    }
}

function handleLogout() {
    showToast('Anda telah keluar. Sampai jumpa lagi!');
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

    optionsContainer.innerHTML = mat.quizOptions.map((opt, idx) => \`
        <button type="button" onclick="selectQuizAnswer(\${idx})" id="quiz-opt-btn-\${idx}" class="btn btn-outline" style="text-align:left; padding:12px 18px; font-size:13.5px; font-weight:700; border-radius:12px; display:flex; align-items:center; justify-content:space-between;">
            <span>\${String.fromCharCode(65 + idx)}. \${opt}</span>
        </button>
    \`).join('');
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

function claimQuizRewardAndClose() {
    state.student.xp += 50;
    state.student.coins += 20;
    saveToStorage();
    closeModal('modal-quiz');
    refreshAllUI();
    showToast('✨ Hadiah +50 XP & +20 Koin berhasil ditambahkan!');
}


/* =========================================================================
   PREMIUM UPGRADE & PAYMENT GATEWAY (MIDTRANS / XENDIT STYLE)
   ========================================================================= */
function openUpgradeModal() {
    const modal = document.getElementById('modal-upgrade');
    if (modal) modal.style.display = 'flex';
}

let pgTimer = null;
function openPaymentGatewayModal() {
    const modal = document.getElementById('modal-payment-gateway');
    if (!modal) return;

    modal.style.display = 'flex';
    document.getElementById('pg-checkout-view').style.display = 'block';
    document.getElementById('pg-loading-view').style.display = 'none';
    document.getElementById('pg-success-view').style.display = 'none';

    switchPaymentMethod('qris');

    let secondsLeft = 15 * 60;
    const timerEl = document.getElementById('pg-countdown-timer');
    if (pgTimer) clearInterval(pgTimer);
    pgTimer = setInterval(() => {
        secondsLeft--;
        if (secondsLeft <= 0) {
            clearInterval(pgTimer);
            if (timerEl) timerEl.textContent = '00:00 (Kedaluwarsa)';
            return;
        }
        const m = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
        const s = (secondsLeft % 60).toString().padStart(2, '0');
        if (timerEl) timerEl.textContent = m + ':' + s;
    }, 1000);
}

function switchPaymentMethod(method) {
    const btnQris = document.getElementById('btn-pm-qris');
    const btnVa = document.getElementById('btn-pm-va');
    const btnCard = document.getElementById('btn-pm-card');
    const boxQris = document.getElementById('pg-method-qris');
    const boxVa = document.getElementById('pg-method-va');
    const boxCard = document.getElementById('pg-method-card');

    [btnQris, btnVa, btnCard].forEach(b => {
        if (b) {
            b.style.borderColor = 'var(--border-light)';
            b.style.background = '#FFFFFF';
            b.style.color = 'var(--text-dark)';
        }
    });

    if (boxQris) boxQris.style.display = 'none';
    if (boxVa) boxVa.style.display = 'none';
    if (boxCard) boxCard.style.display = 'none';

    if (method === 'qris') {
        if (btnQris) {
            btnQris.style.borderColor = 'var(--primary)';
            btnQris.style.background = '#FAF5FF';
            btnQris.style.color = 'var(--primary)';
        }
        if (boxQris) boxQris.style.display = 'block';
    } else if (method === 'va') {
        if (btnVa) {
            btnVa.style.borderColor = 'var(--primary)';
            btnVa.style.background = '#FAF5FF';
            btnVa.style.color = 'var(--primary)';
        }
        if (boxVa) boxVa.style.display = 'block';
    } else if (method === 'card') {
        if (btnCard) {
            btnCard.style.borderColor = 'var(--primary)';
            btnCard.style.background = '#FAF5FF';
            btnCard.style.color = 'var(--primary)';
        }
        if (boxCard) boxCard.style.display = 'block';
    }
}

function processPaymentSimulation(methodName) {
    document.getElementById('pg-checkout-view').style.display = 'none';
    document.getElementById('pg-loading-view').style.display = 'block';

    setTimeout(() => {
        document.getElementById('pg-loading-view').style.display = 'none';
        document.getElementById('pg-success-view').style.display = 'block';

        state.student.plan = 'premium';
        const u = state.users.find(x => x.username === state.student.username || x.parentEmail === state.student.parentEmail);
        if (u) u.plan = 'premium';

        saveToStorage();

        const trxCode = 'TRX-' + new Date().toISOString().slice(0,10).replace(/-/g, '') + '-' + Math.floor(10000 + Math.random() * 90000);
        const receiptTrx = document.getElementById('pg-receipt-trx');
        const receiptMethod = document.getElementById('pg-receipt-method');
        const receiptEmail = document.getElementById('pg-receipt-email');

        if (receiptTrx) receiptTrx.textContent = trxCode;
        if (receiptMethod) receiptMethod.textContent = methodName;
        if (receiptEmail) receiptEmail.textContent = state.student.parentEmail || 'sinta.dewi@gmail.com';

        refreshAllUI();
    }, 1200);
}

function finishPaymentAndEnjoy() {
    closeModal('modal-payment-gateway');
    refreshAllUI();
    showToast('🎉 Selamat! Paket Premium Aktif! Akses Zoom dan Video Terbuka!');
    if (state.currentView !== 'student') {
        switchView('student');
    }
}

function handleConfirmUpgrade() {
    openPaymentGatewayModal();
}

function handleStudentZoomClick() {
    if (state.student.plan === 'premium') {
        const modal = document.getElementById('modal-zoom');
        if (modal) modal.style.display = 'flex';
    } else {
        showToast('⚠️ Sesi Live Class Zoom hanya untuk paket Premium. Silakan upgrade!');
        openUpgradeModal();
    }
}

function handleStudentVideoClick() {
    if (state.student.plan === 'premium') {
        const mat = state.materials[state.currentMaterialId];
        if (mat) {
            document.getElementById('modal-video-title').textContent = mat.videoTitle;
            document.getElementById('modal-video-host').textContent = mat.host;
        }
        const modal = document.getElementById('modal-video');
        if (modal) modal.style.display = 'flex';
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
            actionButton = '<button type="button" onclick="equipCostume(\\'' + item.icon + '\\')" class="btn btn-primary" style="padding: 6px 14px; font-size:11.5px;">Pakai</button>';
        } else {
            actionButton = '<button type="button" onclick="buyCostume(\\'' + item.id + '\\')" class="btn btn-yellow" style="padding: 6px 14px; font-size:11.5px;">Beli (' + item.price + ' 🪙)</button>';
        }

        return \`
            <div class="mv-card" style="padding: 14px; display:flex; align-items:center; gap: 12px; border: 1.5px solid var(--border-light);">
                <div style="font-size: 36px; width: 50px; height: 50px; display:flex; align-items:center; justify-content:center; background:#FAF5FF; border-radius:50%; border:2px solid var(--primary-border);">
                    \${item.icon}
                </div>
                <div style="flex:1;">
                    <strong style="font-size: 13px; display:block; color:var(--text-dark);">\${item.name}</strong>
                    <span style="font-size: 11px; color:var(--text-muted); display:block; margin-bottom:4px;">\${item.desc}</span>
                    <div>\${actionButton}</div>
                </div>
            </div>
        \`;
    }).join('');
}

function equipCostume(icon) {
    state.student.avatar = icon;
    saveToStorage();
    refreshAllUI();
    showToast('Avatar berhasil diganti menjadi ' + icon + '!');
}

function buyCostume(id) {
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

    const progressTag = document.getElementById('guru-progress-class-tag');
    if (progressTag) progressTag.textContent = fac.grade;

    const schedContainer = document.getElementById('guru-schedules-cards-container');
    if (schedContainer) {
        const mySessions = state.liveSessions.filter(s => s.grade === fac.grade || s.host.includes(fac.name.split(' ')[1]));
        if (mySessions.length === 0) {
            schedContainer.innerHTML = '<div style="padding:20px; text-align:center; color:var(--text-muted);">Belum ada jadwal live dari Admin untuk kelas Anda.</div>';
        } else {
            schedContainer.innerHTML = mySessions.map(s => \`
                <div class="mv-card" style="padding: 20px; border: 1.5px solid var(--border-light);">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px; flex-wrap:wrap; gap:8px;">
                        <div>
                            <span class="badge-pill badge-yellow" style="font-size:10.5px;">\${s.grade}</span>
                            <h3 style="font-size:16px; font-weight:800; margin: 4px 0 2px 0;">\${s.topic}</h3>
                            <span style="font-size:12px; color:var(--text-muted);">🗓️ \${s.day} · ⏰ \${s.time}</span>
                        </div>
                        <span class="badge-pill badge-purple-soft" style="font-size:11px;">Ditugaskan Admin</span>
                    </div>

                    <div class="grid-2" style="gap:12px; margin-bottom:14px;">
                        <div>
                            <label class="form-label" style="font-size:11.5px;">Tautan Zoom Meeting</label>
                            <input type="url" id="guru-sched-zoom-\${s.id}" class="form-input" value="\${s.zoomLink}" placeholder="https://zoom.us/j/...">
                        </div>
                        <div>
                            <label class="form-label" style="font-size:11.5px;">Tautan Materi PPT / Video YouTube</label>
                            <input type="url" id="guru-sched-ppt-\${s.id}" class="form-input" value="\${s.pptLink}" placeholder="https://drive.google.com/...">
                        </div>
                    </div>

                    <div style="text-align:right;">
                        <button type="button" onclick="handleSaveGuruSchedule(\${s.id})" class="btn btn-primary" style="padding: 8px 18px; font-size:12px; font-weight:800;">
                            💾 Simpan Perubahan Jadwal
                        </button>
                    </div>
                </div>
            \`).join('');
        }
    }

    const tbody = document.getElementById('guru-students-tbody');
    if (tbody) {
        const classStudents = state.studentProgress.filter(st => st.grade === fac.grade);
        tbody.innerHTML = classStudents.map(st => \`
            <tr>
                <td><strong>\${st.name}</strong></td>
                <td><code>@\${st.username}</code></td>
                <td>
                    <span class="badge-pill \${st.plan === 'premium' ? 'badge-purple-soft' : 'badge-yellow'}" style="font-size:10px;">
                        \${st.plan.toUpperCase()}
                    </span>
                </td>
                <td><strong style="color: #10B981;">\${st.pecahan}</strong></td>
                <td><strong style="color: #10B981;">\${st.kpk}</strong></td>
                <td><strong style="color: #6366F1;">\${st.bangun}</strong></td>
                <td><strong>\${st.avg.toFixed(1)}</strong></td>
                <td><span style="font-size:11.5px; color:var(--text-muted);">\${st.liveAttendance}</span></td>
            </tr>
        \`).join('');
    }
}

function handleSaveGuruSchedule(schedId) {
    const zoomInp = document.getElementById('guru-sched-zoom-' + schedId);
    const pptInp = document.getElementById('guru-sched-ppt-' + schedId);
    const s = state.liveSessions.find(x => x.id === schedId);
    if (s && zoomInp && pptInp) {
        s.zoomLink = zoomInp.value;
        s.pptLink = pptInp.value;
        showToast('✓ Tautan Zoom & Materi untuk sesi #' + schedId + ' berhasil disimpan!');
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
        showToast('Selamat datang di Super Admin Mathverse!');
    }
}

function switchAdminSubTab(tab) {
    const pages = ['jadwal', 'video', 'users'];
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
    const day = document.getElementById('adm-input-day').value.trim();
    const time = document.getElementById('adm-input-time').value.trim();
    const topic = document.getElementById('adm-input-topic').value.trim();

    const newId = state.liveSessions.length > 0 ? Math.max(...state.liveSessions.map(s => s.id)) + 1 : 1;
    state.liveSessions.push({
        id: newId,
        grade: grade,
        host: host,
        day: day,
        time: time,
        topic: topic,
        zoomLink: 'https://zoom.us/j/mathverse-' + newId,
        pptLink: 'https://drive.google.com/mathverse-sesi-' + newId,
        youtubeLink: ''
    });

    renderAdminPortal();
    showToast('✓ Jadwal Live Class baru berhasil diterbitkan untuk ' + host + '!');
}

function handleAdminDeleteSchedule(id) {
    if (confirm('Apakah Anda yakin ingin menghapus jadwal live ini?')) {
        state.liveSessions = state.liveSessions.filter(s => s.id !== id);
        renderAdminPortal();
        showToast('Jadwal berhasil dihapus!');
    }
}

function handleAdminVerifyVideo(id) {
    const v = state.videoList.find(x => x.id === id);
    if (v) {
        v.verified = !v.verified;
        renderAdminPortal();
        showToast(v.verified ? '✓ Video ' + v.title + ' telah disetujui (ACC)!' : 'Status verifikasi video dibatalkan.');
    }
}

function handleAdminToggleUserPremium(username) {
    const u = state.users.find(x => x.username === username);
    if (u) {
        u.plan = u.plan === 'premium' ? 'free' : 'premium';
        if (username === state.student.username) {
            state.student.plan = u.plan;
        }
        renderAdminPortal();
        refreshAllUI();
        showToast('Status paket user ' + u.name + ' diubah menjadi ' + u.plan.toUpperCase() + '!');
    }
}

function handleAdminSendAllMonthlyEmails() {
    const modal = document.getElementById('modal-email-report');
    if (modal) {
        modal.style.display = 'flex';
        showToast('Preview laporan bulanan ke orang tua dibuka.');
    }
}

function renderAdminPortal() {
    const countTag = document.getElementById('adm-count-schedules');
    if (countTag) countTag.textContent = state.liveSessions.length + ' Jadwal Aktif';

    const tbodySched = document.getElementById('table-admin-schedules');
    if (tbodySched) {
        tbodySched.innerHTML = state.liveSessions.map(s => \`
            <tr>
                <td><span class="badge-pill badge-yellow" style="font-size:10px;">\${s.grade}</span></td>
                <td><strong>\${s.day}</strong></td>
                <td><code>\${s.time}</code></td>
                <td>\${s.topic}</td>
                <td><strong>\${s.host}</strong></td>
                <td><a href="\${s.zoomLink}" target="_blank" style="color:var(--primary); font-size:11.5px; text-decoration:none;">Buka Link ↗</a></td>
                <td>
                    <button type="button" onclick="handleAdminDeleteSchedule(\${s.id})" class="btn btn-outline" style="padding:4px 10px; font-size:11px; color:#DC2626; border-color:#FECACA;">
                        Hapus
                    </button>
                </td>
            </tr>
        \`).join('');
    }

    const tbodyVideo = document.getElementById('table-admin-videos');
    if (tbodyVideo) {
        tbodyVideo.innerHTML = state.videoList.map(v => \`
            <tr>
                <td><strong>\${v.title}</strong></td>
                <td><span class="badge-pill badge-yellow" style="font-size:10px;">\${v.grade}</span></td>
                <td>\${v.host}</td>
                <td><a href="\${v.url}" target="_blank" style="color:var(--primary); font-size:11.5px; text-decoration:none;">Buka YouTube ↗</a></td>
                <td>
                    <span class="badge-pill \${v.verified ? 'badge-success' : 'badge-yellow'}" style="font-size:10.5px;">
                        \${v.verified ? '✓ Terverifikasi (ACC)' : 'Menunggu Review'}
                    </span>
                </td>
                <td>
                    <button type="button" onclick="handleAdminVerifyVideo(\${v.id})" class="btn \${v.verified ? 'btn-outline' : 'btn-primary'}" style="padding:5px 12px; font-size:11px;">
                        \${v.verified ? 'Batalkan ACC' : 'ACC Video ✓'}
                    </button>
                </td>
            </tr>
        \`).join('');
    }

    const tbodyUsers = document.getElementById('table-admin-users');
    if (tbodyUsers) {
        tbodyUsers.innerHTML = state.users.map(u => \`
            <tr>
                <td><strong>\${u.name}</strong></td>
                <td><code>@\${u.username}</code></td>
                <td>\${u.grade}</td>
                <td>\${u.parentEmail}</td>
                <td>
                    <span class="badge-pill \${u.plan === 'premium' ? 'badge-purple-soft' : 'badge-yellow'}" style="font-size:10.5px;">
                        \${u.plan === 'premium' ? 'PREMIUM ⭐' : 'FREE'}
                    </span>
                </td>
                <td><strong>\${u.xp} XP</strong></td>
                <td>
                    <button type="button" onclick="handleAdminToggleUserPremium('\${u.username}')" class="btn \${u.plan === 'premium' ? 'btn-outline' : 'btn-yellow'}" style="padding:5px 12px; font-size:11px; font-weight:800;">
                        \${u.plan === 'premium' ? 'Turunkan ke Free' : 'ACC Jadi Premium ⭐'}
                    </button>
                </td>
            </tr>
        \`).join('');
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

function handleForgotSubmit() {
    const ident = document.getElementById('inp-forgot-ident');
    if (ident && ident.value.trim()) {
        closeModal('modal-forgot');
        showToast('Tautan pemulihan kata sandi telah dikirimkan ke email terdaftar.');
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
    }, 4000);
}


/* =========================================================================
   INITIALIZATION UPON DOM LOAD
   ========================================================================= */
document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    let initialView = 'landing';
    const hash = window.location.hash.replace('#/', '').replace('#', '');
    const pathname = window.location.pathname.toLowerCase();

    if (pathname.includes('admin') || hash === 'admin' || hash === 'admin-dashboard') {
        initialView = 'admin-login';
    } else if (hash && allViews.includes(hash)) {
        initialView = hash;
    }

    switchView(initialView);
    refreshAllUI();
});
</script>
`;
