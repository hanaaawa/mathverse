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
}

function setLandingNavActive(navKey) {
    const keys = ['beranda', 'tentang', 'paket'];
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

// Otomatis ubah warna menu navbar (Beranda / Tentang Kami / Paket Belajar) saat user scroll
window.addEventListener('scroll', () => {
    if (state.currentView !== 'landing' || Date.now() < landingScrollLockUntil) return;
    const secTentang = document.getElementById('sec-tentang');
    const secPaket = document.getElementById('sec-paket');
    if (!secTentang || !secPaket) return;

    const scrollPos = window.scrollY + 180;
    if (scrollPos >= secPaket.offsetTop) {
        setLandingNavActive('paket');
    } else if (scrollPos >= secTentang.offsetTop) {
        setLandingNavActive('tentang');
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

    const duniaSubWorld = document.getElementById('dunia-sub-world');
    if (duniaSubWorld) duniaSubWorld.textContent = state.student.world;

    // 2. Refresh Materi Aktif & Jalur Bulat Duolingo di Dashboard Siswa
    selectActiveMaterial(state.currentMaterialId, false);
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
                const extId = params.get('external_id');

                if (payStatus === 'success' && extId) {
                    handlePaymentReturnUrl(payStatus, extId);
                } else if (state.currentView === 'login' || state.currentView === 'register' || state.currentView === 'landing') {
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
            const extId = params.get('external_id');
            if (payStatus) {
                handlePaymentReturnUrl(payStatus, extId);
            } else if (state.currentView === 'landing' || state.currentView === 'login' || state.currentView === 'register') {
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
    } catch(e) {}
}

function saveToStorage() {
    try {
        localStorage.setItem('mv_student', JSON.stringify(state.student));
        localStorage.setItem('mv_users', JSON.stringify(state.users));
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

    if (normalizedTab === 'quiz' && typeof renderDuolingoPath === 'function') {
        renderDuolingoPath();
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


/* =========================================================================
   ALUR 2: JALUR BULAT BERKELOK GAYA DUOLINGO (5 BULATAN × 5 SOAL) & MODE GAME
   Alur Perpindahan Layar (disertai animasi Fade-In & Slide-Up 0.3s):
   Menu Quiz (#student-lms-quiz — Jalur Bulat-Bulat Berkelok)
     --> [Klik Bulatan Level 1..5]
     --> Sembunyikan Sidebar & Dashboard (.hidden), tampilkan #view-quiz-game
     --> Jawab 5 Soal (+10 XP jika benar warna HIJAU, salah warna MERAH)
     --> [Klik Lanjut] sampai soal ke-5
     --> Tampilkan layar "Kuis Selesai!" (#dq-finish-stage), tandai bulatan ✓
     --> [Klik Kembali ke Jalur Quiz] --> bulatan berikutnya otomatis berlabel MULAI!
   ========================================================================= */

// Bank Soal Lengkap: 3 Unit × 5 Bulatan Level × 5 Soal Unik per Bulatan!
const duolingoUnits = {
    kpk_fpb: {
        unitSub: '← BAGIAN 1, UNIT 2 · 5 BULATAN (25 SOAL)',
        unitTitle: 'KPK & FPB — Petualangan Kelipatan',
        materialId: 2,
        levels: [
            {
                label: 'Level 1',
                title: 'Dasar KPK & FPB',
                icon: '⭐',
                questions: [
                    { question: 'Berapakah KPK dari 4 dan 6?', options: ['12', '24', '10'], correctIndex: 0, explanation: 'Kelipatan 4 = 4, 8, 12... dan kelipatan 6 = 6, 12... Jadi KPK-nya adalah 12!' },
                    { question: 'Berapakah FPB dari 12 dan 18?', options: ['3', '6', '9'], correctIndex: 1, explanation: 'Faktor persekutuan terbesar dari 12 dan 18 adalah 6.' },
                    { question: 'Berapakah KPK dari 3 dan 5?', options: ['8', '15', '30'], correctIndex: 1, explanation: 'Karena 3 dan 5 bilangan prima, KPK-nya adalah 3 × 5 = 15.' },
                    { question: 'Berapakah FPB dari 20 dan 30?', options: ['10', '5', '15'], correctIndex: 0, explanation: 'Bilangan terbesar yang membagi habis 20 dan 30 adalah 10.' },
                    { question: 'Berapakah KPK dari 6 dan 8?', options: ['14', '48', '24'], correctIndex: 2, explanation: 'Kelipatan 6 = 6, 12, 18, 24 dan kelipatan 8 = 8, 16, 24. Jadi KPK-nya 24!' }
                ]
            },
            {
                label: 'Level 2',
                title: 'Faktor & Kelipatan',
                icon: '📖',
                questions: [
                    { question: 'Manakah yang merupakan kelipatan dari 7?', options: ['21', '25', '32'], correctIndex: 0, explanation: '7 × 3 = 21, jadi 21 adalah kelipatan dari 7.' },
                    { question: 'Berapakah KPK dari 5 dan 10?', options: ['5', '10', '15'], correctIndex: 1, explanation: 'Karena 10 habis dibagi 5, KPK dari 5 dan 10 adalah 10.' },
                    { question: 'Berapakah FPB dari 16 dan 24?', options: ['4', '6', '8'], correctIndex: 2, explanation: 'Faktor terbesar yang membagi habis 16 dan 24 adalah 8.' },
                    { question: 'Faktorisasi prima dari 12 adalah...', options: ['2² × 3', '2 × 6', '3² × 2'], correctIndex: 0, explanation: '12 = 4 × 3 = 2 × 2 × 3 = 2² × 3.' },
                    { question: 'Berapakah KPK dari 8 dan 12?', options: ['16', '24', '36'], correctIndex: 1, explanation: 'Kelipatan 8 = 8, 16, 24 dan kelipatan 12 = 12, 24. Jadi KPK-nya 24.' }
                ]
            },
            {
                label: 'Level 3',
                title: 'Soal Cerita Seru',
                icon: '⚡',
                questions: [
                    { question: 'Lampu A menyala tiap 4 detik & Lampu B tiap 6 detik. Kapan keduanya menyala bersama lagi?', options: ['10 detik', '12 detik', '18 detik'], correctIndex: 1, explanation: 'KPK dari 4 dan 6 adalah 12 detik.' },
                    { question: 'Ibu punya 12 apel dan 18 jeruk untuk dibagikan sama rata. Maksimal berapa kantong yang bisa dibuat?', options: ['6 kantong', '4 kantong', '9 kantong'], correctIndex: 0, explanation: 'FPB dari 12 dan 18 adalah 6 kantong.' },
                    { question: 'Alya les tiap 3 hari & Bima tiap 4 hari. Jika hari ini bersama, berapa hari lagi mereka bertemu?', options: ['7 hari', '12 hari', '16 hari'], correctIndex: 1, explanation: 'KPK dari 3 dan 4 adalah 12 hari.' },
                    { question: 'Ada 24 permen dan 36 cokelat dibagikan sama banyak. Maksimal berapa anak yang menerima?', options: ['6 anak', '8 anak', '12 anak'], correctIndex: 2, explanation: 'FPB dari 24 dan 36 adalah 12 anak.' },
                    { question: 'Bus A berangkat tiap 10 menit & Bus B tiap 15 menit. Setiap berapa menit keduanya berangkat bersama?', options: ['25 menit', '30 menit', '45 menit'], correctIndex: 1, explanation: 'KPK dari 10 dan 15 adalah 30 menit.' }
                ]
            },
            {
                label: 'Level 4',
                title: 'Tantangan Cepat',
                icon: '🔥',
                questions: [
                    { question: 'Berapakah FPB dari 15 dan 25?', options: ['5', '10', '15'], correctIndex: 0, explanation: '15 = 3 × 5 dan 25 = 5 × 5, jadi FPB-nya 5.' },
                    { question: 'Berapakah KPK dari 9 dan 12?', options: ['24', '36', '48'], correctIndex: 1, explanation: 'Kelipatan 9 = 9, 18, 27, 36 dan kelipatan 12 = 12, 24, 36.' },
                    { question: 'Berapakah FPB dari 18 dan 27?', options: ['3', '6', '9'], correctIndex: 2, explanation: 'Faktor terbesar yang membagi habis 18 dan 27 adalah 9.' },
                    { question: 'Berapakah KPK dari 4, 6, dan 8?', options: ['24', '16', '32'], correctIndex: 0, explanation: '24 habis dibagi 4, 6, dan 8 sekaligus!' },
                    { question: 'Berapakah FPB dari 14 dan 21?', options: ['3', '7', '14'], correctIndex: 1, explanation: '14 = 2 × 7 dan 21 = 3 × 7, maka FPB-nya adalah 7.' }
                ]
            },
            {
                label: 'Level 5',
                title: 'Boss Akhir Unit',
                icon: '🏆',
                questions: [
                    { question: 'Berapakah KPK dari 12 dan 15?', options: ['30', '45', '60'], correctIndex: 2, explanation: '12 × 5 = 60 dan 15 × 4 = 60. Jadi KPK-nya adalah 60!' },
                    { question: 'Berapakah FPB dari 32 dan 48?', options: ['16', '8', '12'], correctIndex: 0, explanation: '32 = 16 × 2 dan 48 = 16 × 3, maka FPB-nya adalah 16.' },
                    { question: 'Tiga lonceng berbunyi tiap 2, 3, dan 4 menit. Kapan ketiganya berbunyi bersamaan?', options: ['6 menit', '12 menit', '24 menit'], correctIndex: 1, explanation: 'KPK dari 2, 3, dan 4 adalah 12 menit.' },
                    { question: 'Pak Budi punya 30 buku dan 45 pensil. Jumlah paket terbanyak yang sama rata adalah...', options: ['10 paket', '15 paket', '20 paket'], correctIndex: 1, explanation: 'FPB dari 30 dan 45 adalah 15 paket.' },
                    { question: 'Jika KPK(6, 10) = A dan FPB(6, 10) = B, berapakah A + B?', options: ['32', '28', '36'], correctIndex: 0, explanation: 'KPK(6,10) = 30 dan FPB(6,10) = 2, sehingga 30 + 2 = 32!' }
                ]
            }
        ]
    },
    pecahan: {
        unitSub: '← BAGIAN 1, UNIT 1 · 5 BULATAN (25 SOAL)',
        unitTitle: 'Pecahan — Petualangan Pizza & Angka',
        materialId: 1,
        levels: [
            {
                label: 'Level 1',
                title: 'Pecahan Senilai',
                icon: '⭐',
                questions: [
                    { question: 'Pecahan manakah yang senilai dengan 1/2?', options: ['2/4', '2/3', '1/4'], correctIndex: 0, explanation: '1/2 × 2/2 = 2/4.' },
                    { question: 'Berapakah hasil dari 1/4 + 2/4?', options: ['3/8', '3/4', '2/4'], correctIndex: 1, explanation: 'Penyebut sama (4), jumlahkan pembilang: 1 + 2 = 3 -> 3/4.' },
                    { question: 'Bentuk paling sederhana dari 4/8 adalah...', options: ['1/4', '2/3', '1/2'], correctIndex: 2, explanation: 'Bagi pembilang dan penyebut dengan 4: 4÷4=1, 8÷4=2 -> 1/2.' },
                    { question: 'Berapakah hasil dari 5/6 - 2/6?', options: ['3/6', '3/0', '7/6'], correctIndex: 0, explanation: '5 - 2 = 3 dengan penyebut tetap 6 -> 3/6.' },
                    { question: 'Manakah pecahan yang nilainya PALING BESAR?', options: ['1/5', '1/2', '1/4'], correctIndex: 1, explanation: 'Semakin kecil penyebut saat pembilang sama, nilainya makin besar (1/2).' }
                ]
            },
            {
                label: 'Level 2',
                title: 'Menyederhanakan',
                icon: '📖',
                questions: [
                    { question: 'Bentuk sederhana dari 6/9 adalah...', options: ['2/3', '1/3', '3/4'], correctIndex: 0, explanation: 'Bagi pembilang dan penyebut dengan 3 -> 2/3.' },
                    { question: 'Pecahan senilai dengan 2/5 adalah...', options: ['3/10', '4/10', '6/10'], correctIndex: 1, explanation: '2/5 × 2/2 = 4/10.' },
                    { question: 'Bentuk sederhana dari 10/15 adalah...', options: ['1/3', '3/5', '2/3'], correctIndex: 2, explanation: 'Bagi 5: 10÷5=2 dan 15÷5=3 -> 2/3.' },
                    { question: '3/6 sama nilainya dengan...', options: ['1/2', '1/3', '2/3'], correctIndex: 0, explanation: '3 adalah setengah dari 6, jadi 3/6 = 1/2.' },
                    { question: 'Pecahan senilai dengan 3/4 adalah...', options: ['6/12', '9/12', '8/12'], correctIndex: 1, explanation: '3/4 × 3/3 = 9/12.' }
                ]
            },
            {
                label: 'Level 3',
                title: 'Tambah & Kurang',
                icon: '⚡',
                questions: [
                    { question: 'Berapakah hasil 1/2 + 1/4?', options: ['2/6', '3/4', '2/4'], correctIndex: 1, explanation: '1/2 = 2/4, lalu 2/4 + 1/4 = 3/4.' },
                    { question: 'Berapakah hasil 3/5 + 1/5?', options: ['4/5', '4/10', '2/5'], correctIndex: 0, explanation: '3 + 1 = 4 dengan penyebut tetap 5 -> 4/5.' },
                    { question: 'Berapakah hasil 7/8 - 3/8?', options: ['4/0', '5/8', '4/8'], correctIndex: 2, explanation: '7 - 3 = 4, penyebut tetap 8 -> 4/8 (atau 1/2).' },
                    { question: 'Berapakah hasil 1 - 1/4?', options: ['3/4', '1/4', '2/4'], correctIndex: 0, explanation: '1 = 4/4, maka 4/4 - 1/4 = 3/4.' },
                    { question: 'Berapakah hasil 1/3 + 1/6?', options: ['2/9', '3/6', '2/6'], correctIndex: 1, explanation: '1/3 = 2/6, lalu 2/6 + 1/6 = 3/6 (atau 1/2).' }
                ]
            },
            {
                label: 'Level 4',
                title: 'Desimal & Persen',
                icon: '🔥',
                questions: [
                    { question: 'Bentuk desimal dari 1/2 adalah...', options: ['0,5', '0,2', '0,25'], correctIndex: 0, explanation: '1 ÷ 2 = 0,5.' },
                    { question: 'Bentuk persen dari 1/4 adalah...', options: ['20%', '25%', '40%'], correctIndex: 1, explanation: '1/4 × 100% = 25%.' },
                    { question: 'Bentuk desimal dari 3/4 adalah...', options: ['0,34', '0,5', '0,75'], correctIndex: 2, explanation: '3 ÷ 4 = 0,75.' },
                    { question: '50% jika diubah ke pecahan biasa adalah...', options: ['1/2', '1/5', '2/5'], correctIndex: 0, explanation: '50/100 disederhanakan menjadi 1/2.' },
                    { question: 'Bentuk desimal dari 1/5 adalah...', options: ['0,5', '0,2', '0,15'], correctIndex: 1, explanation: '1 ÷ 5 = 0,2.' }
                ]
            },
            {
                label: 'Level 5',
                title: 'Boss Akhir Pecahan',
                icon: '🏆',
                questions: [
                    { question: 'Bentuk pecahan biasa dari 1 1/2 adalah...', options: ['2/2', '3/2', '4/2'], correctIndex: 1, explanation: '(1 × 2 + 1) / 2 = 3/2.' },
                    { question: 'Rina makan 2/8 pizza dan Budi 3/8 pizza. Total yang dimakan adalah...', options: ['5/8', '5/16', '6/8'], correctIndex: 0, explanation: '2/8 + 3/8 = 5/8 bagian pizza.' },
                    { question: 'Berapakah hasil dari 2/3 × 3/4?', options: ['5/7', '6/7', '6/12'], correctIndex: 2, explanation: '(2×3)/(3×4) = 6/12 (atau 1/2).' },
                    { question: 'Sisa kue jika 3/5 bagian sudah dimakan adalah...', options: ['2/5', '3/5', '1/5'], correctIndex: 0, explanation: '5/5 - 3/5 = 2/5 bagian.' },
                    { question: 'Manakah yang sama dengan 75%?', options: ['2/4', '3/4', '4/5'], correctIndex: 1, explanation: '75/100 disederhanakan menjadi 3/4.' }
                ]
            }
        ]
    },
    bangun_ruang: {
        unitSub: '← BAGIAN 1, UNIT 3 · 5 BULATAN (25 SOAL)',
        unitTitle: 'Bangun Ruang — Petualangan 3D',
        materialId: 3,
        levels: [
            {
                label: 'Level 1',
                title: 'Mengenal Kubus',
                icon: '⭐',
                questions: [
                    { question: 'Kubus dengan rusuk 5 cm memiliki volume sebesar...', options: ['25 cm³', '125 cm³', '100 cm³'], correctIndex: 1, explanation: 'Volume kubus = 5 × 5 × 5 = 125 cm³.' },
                    { question: 'Berapakah jumlah sisi pada bangun kubus?', options: ['6 sisi', '4 sisi', '8 sisi'], correctIndex: 0, explanation: 'Kubus memiliki 6 sisi persegi yang sama besar.' },
                    { question: 'Berapakah jumlah rusuk pada bangun kubus?', options: ['8 rusuk', '10 rusuk', '12 rusuk'], correctIndex: 2, explanation: 'Kubus memiliki 12 rusuk sama panjang.' },
                    { question: 'Kubus dengan rusuk 3 cm memiliki volume...', options: ['27 cm³', '9 cm³', '18 cm³'], correctIndex: 0, explanation: '3 × 3 × 3 = 27 cm³.' },
                    { question: 'Jumlah titik sudut pada kubus adalah...', options: ['6 titik', '8 titik', '12 titik'], correctIndex: 1, explanation: 'Kubus memiliki 8 titik sudut (4 atas, 4 bawah).' }
                ]
            },
            {
                label: 'Level 2',
                title: 'Volume Balok',
                icon: '📖',
                questions: [
                    { question: 'Balok panjang 6 cm, lebar 3 cm, tinggi 2 cm. Volumenya adalah...', options: ['11 cm³', '24 cm³', '36 cm³'], correctIndex: 2, explanation: 'V = p × l × t = 6 × 3 × 2 = 36 cm³.' },
                    { question: 'Balok panjang 10 cm, lebar 4 cm, tinggi 5 cm. Volumenya adalah...', options: ['200 cm³', '100 cm³', '150 cm³'], correctIndex: 0, explanation: '10 × 4 × 5 = 200 cm³.' },
                    { question: 'Rumus volume balok yang benar adalah...', options: ['p + l + t', 'p × l × t', '2 × (p + l)'], correctIndex: 1, explanation: 'Volume balok = panjang × lebar × tinggi.' },
                    { question: 'Balok ukuran 5 cm × 4 cm × 3 cm memiliki volume...', options: ['60 cm³', '40 cm³', '50 cm³'], correctIndex: 0, explanation: '5 × 4 × 3 = 60 cm³.' },
                    { question: 'Berapakah jumlah sisi pada sebuah balok?', options: ['4 sisi', '6 sisi', '8 sisi'], correctIndex: 1, explanation: 'Balok memiliki 6 sisi berbentuk persegi panjang.' }
                ]
            },
            {
                label: 'Level 3',
                title: 'Tabung & Kerucut',
                icon: '⚡',
                questions: [
                    { question: 'Bangun ruang dengan alas & tutup lingkaran adalah...', options: ['Tabung', 'Kubus', 'Limas'], correctIndex: 0, explanation: 'Tabung memiliki alas dan tutup berbentuk lingkaran.' },
                    { question: 'Bangun ruang yang berbentuk seperti topi ulang tahun adalah...', options: ['Prisma', 'Kerucut', 'Balok'], correctIndex: 1, explanation: 'Topi ulang tahun berbentuk kerucut.' },
                    { question: 'Bola sepak memiliki berapa titik sudut?', options: ['1 titik', '2 titik', '0 titik'], correctIndex: 2, explanation: 'Bola adalah bangun lengkung tanpa titik sudut.' },
                    { question: 'Nilai pendekatan π (pi) untuk jari-jari kelipatan 7 adalah...', options: ['22/7', '7/22', '3,5'], correctIndex: 0, explanation: 'π = 22/7 memudahkan perhitungan kelipatan 7.' },
                    { question: 'Tabung memiliki berapa sisi total?', options: ['2 sisi', '3 sisi', '4 sisi'], correctIndex: 1, explanation: 'Tabung punya 3 sisi: alas, tutup, dan selimut.' }
                ]
            },
            {
                label: 'Level 4',
                title: 'Luas Permukaan',
                icon: '🔥',
                questions: [
                    { question: 'Luas 1 sisi kubus dengan rusuk 4 cm adalah...', options: ['16 cm²', '8 cm²', '64 cm²'], correctIndex: 0, explanation: 'Luas persegi = s × s = 4 × 4 = 16 cm².' },
                    { question: 'Luas permukaan kubus (6 × s²) dengan rusuk 2 cm adalah...', options: ['12 cm²', '24 cm²', '8 cm²'], correctIndex: 1, explanation: '6 × 2 × 2 = 24 cm².' },
                    { question: 'Kubus dengan volume 64 cm³ memiliki panjang rusuk...', options: ['3 cm', '6 cm', '4 cm'], correctIndex: 2, explanation: '4 × 4 × 4 = 64, jadi rusuknya 4 cm.' },
                    { question: 'Jika volume balok 100 cm³, p=10 cm, l=5 cm, maka tingginya...', options: ['2 cm', '4 cm', '5 cm'], correctIndex: 0, explanation: 't = 100 ÷ (10 × 5) = 100 ÷ 50 = 2 cm.' },
                    { question: 'Luas permukaan kubus rusuk 5 cm adalah...', options: ['125 cm²', '150 cm²', '100 cm²'], correctIndex: 1, explanation: '6 × 5 × 5 = 150 cm².' }
                ]
            },
            {
                label: 'Level 5',
                title: 'Boss Akhir 3D',
                icon: '🏆',
                questions: [
                    { question: 'Akuarium balok 10 cm × 5 cm × 8 cm dapat menampung air sebanyak...', options: ['200 cm³', '400 cm³', '300 cm³'], correctIndex: 1, explanation: '10 × 5 × 8 = 400 cm³.' },
                    { question: 'Kardus kubus rusuk 10 cm memiliki volume...', options: ['1.000 cm³', '100 cm³', '600 cm³'], correctIndex: 0, explanation: '10 × 10 × 10 = 1.000 cm³ (1 liter!).' },
                    { question: 'Dua kubus identik rusuk 3 cm ditumpuk. Total volumenya adalah...', options: ['27 cm³', '36 cm³', '54 cm³'], correctIndex: 2, explanation: '1 kubus = 27 cm³, maka 2 kubus = 54 cm³.' },
                    { question: 'Bangun prisma segitiga memiliki berapa sisi total?', options: ['5 sisi', '6 sisi', '4 sisi'], correctIndex: 0, explanation: '2 sisi segitiga (alas & tutup) + 3 sisi tegak = 5 sisi.' },
                    { question: 'Volume balok 8 cm × 5 cm × 4 cm adalah...', options: ['120 cm³', '160 cm³', '200 cm³'], correctIndex: 1, explanation: '8 × 5 × 4 = 160 cm³.' }
                ]
            }
        ]
    }
};

// State Jalur Duolingo & Sesi Quiz Aktif
const duolingoQuizState = {
    activeUnitKey: 'kpk_fpb',
    topicKey: 'kpk_fpb',
    levelIndex: 0,
    currentIndex: 0,
    sessionXp: 0,
    correctCount: 0,
    answered: false,
    rewardSaved: false,
    completedNodes: {},   // contoh: { 'kpk_fpb_0': true }
    claimedChests: {},    // contoh: { 'kpk_fpb': true }
    dailyQuizzesDone: 0,
    dailyQuizXp: 0
};

// Muat progres bulatan selesai dari localStorage
try {
    const savedDuo = localStorage.getItem('mv_duo_progress');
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
        localStorage.setItem('mv_duo_progress', JSON.stringify({
            completedNodes: duolingoQuizState.completedNodes,
            claimedChests: duolingoQuizState.claimedChests,
            dailyQuizzesDone: duolingoQuizState.dailyQuizzesDone,
            dailyQuizXp: duolingoQuizState.dailyQuizXp
        }));
    } catch (e) {}
}

// Ganti Unit di Menu Quiz (Unit 1 Pecahan / Unit 2 KPK & FPB / Unit 3 Bangun Ruang)
function selectDuolingoUnit(unitKey) {
    duolingoQuizState.activeUnitKey = duolingoUnits[unitKey] ? unitKey : 'kpk_fpb';
    ['pecahan', 'kpk_fpb', 'bangun_ruang'].forEach(k => {
        const btn = document.getElementById('duo-unit-tab-' + k);
        if (btn) {
            if (k === duolingoQuizState.activeUnitKey) {
                btn.classList.remove('btn-outline');
                btn.classList.add('btn-primary');
            } else {
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-outline');
            }
        }
    });
    renderDuolingoPath();
}

function openCurrentUnitGuide() {
    const unit = duolingoUnits[duolingoQuizState.activeUnitKey] || duolingoUnits.kpk_fpb;
    openMaterialById(unit.materialId);
}

// Klaim Peti Harta Karun di tengah jalur bulat Duolingo
async function claimDuolingoChest(unitKey) {
    if (duolingoQuizState.claimedChests[unitKey]) {
        showToast('🎁 Peti hadiah Unit ini sudah kamu klaim!');
        return;
    }
    duolingoQuizState.claimedChests[unitKey] = true;
    state.student.coins += 30;
    saveDuoProgress();
    saveToStorage();
    refreshAllUI();
    renderDuolingoPath();
    await syncProfileToSupabase();
    showToast('🎉 Peti Harta Karun terbuka! Kamu mendapat +30 Koin 🪙!');
}

// Render Jalur Bulat-Bulat Berkelok Gaya Duolingo (5 Bulatan × 5 Soal + Peti + Maskot)
function renderDuolingoPath() {
    const container = document.getElementById('duo-path-container');
    if (!container) return;

    const unitKey = duolingoQuizState.activeUnitKey || 'kpk_fpb';
    const unit = duolingoUnits[unitKey] || duolingoUnits.kpk_fpb;

    const subEl = document.getElementById('duo-unit-sub');
    const titleEl = document.getElementById('duo-unit-title');
    if (subEl) subEl.textContent = unit.unitSub;
    if (titleEl) titleEl.textContent = unit.unitTitle;

    // Tentukan bulatan pertama yang belum selesai sebagai bulatan "MULAI" (aktif)
    let activeIdx = 0;
    for (let i = 0; i < unit.levels.length; i++) {
        if (!duolingoQuizState.completedNodes[unitKey + '_' + i]) {
            activeIdx = i;
            break;
        }
        activeIdx = unit.levels.length - 1;
    }

    // Offset zig-zag S-curve persis seperti jalur Duolingo
    const offsets = [0, 64, 96, -54, -84];
    let html = '<div style="display:flex; flex-direction:column; align-items:center; gap: 22px; position:relative;">';

    unit.levels.forEach((lvl, idx) => {
        const nodeId = unitKey + '_' + idx;
        const isDone = Boolean(duolingoQuizState.completedNodes[nodeId]);
        const isActive = (idx === activeIdx && !isDone);
        const shiftX = offsets[idx] || 0;

        // Warna 3D lingkaran gaya Duolingo (Ungu Aktif, Emas Selesai, Abu-abu Berikutnya tapi tetap bisa diklik!)
        let bg = '#E5E7EB';
        let shadow = '#CBD5E1';
        let textColor = '#71717A';
        let ringHtml = '';
        let startBubbleHtml = '';

        if (isDone) {
            bg = '#FFCE47';
            shadow = '#D9A404';
            textColor = '#18181B';
        } else if (isActive) {
            bg = '#6344E8';
            shadow = '#4326B0';
            textColor = '#FFFFFF';
            ringHtml = 'box-shadow: 0 0 0 8px rgba(99,68,232,0.16), 0 8px 0 ' + shadow + ';';
            startBubbleHtml = '<div class="duo-start-bubble" style="position:relative; background:#FFFFFF; color:#6344E8; font-weight:800; font-size:13px; letter-spacing:0.6px; padding:7px 16px; border-radius:12px; border:2px solid #DDD6FE; box-shadow: 0 4px 12px rgba(99,68,232,0.16); margin-bottom:10px;">MULAI</div>';
        }

        const boxShadowStyle = ringHtml || ('box-shadow: 0 8px 0 ' + shadow + ';');

        // Di sebelah Bulatan ke-3 (idx === 2), tampilkan Maskot Planet Mathverse di kiri persis seperti Duo!
        const mascotHtml = idx === 2
            ? '<div style="position:absolute; left: 8px; top: 50%; transform: translateY(-50%); text-align:center; pointer-events:none;">'
              + '<div style="font-size: 56px; line-height:1; filter: drop-shadow(0 8px 12px rgba(99,68,232,0.22));">🦉</div>'
              + '<div style="background:#FFFBEB; color:#92400E; border:1.5px solid #FDE68A; font-size:10.5px; font-weight:800; padding:3px 10px; border-radius:999px; margin-top:4px;">Ayo semangat!</div>'
              + '</div>'
            : '';

        html += '<div style="width:100%; display:flex; justify-content:center; position:relative;">'
            + mascotHtml
            + '<div style="transform: translateX(' + shiftX + 'px); display:flex; flex-direction:column; align-items:center;">'
            + startBubbleHtml
            + '<button type="button" onclick="startDuolingoQuiz(\\'' + unitKey + '\\', ' + idx + ')" class="duo-node-btn" title="Klik untuk mulai ' + lvl.label + ': ' + lvl.title + ' (5 Soal)" style="width: 82px; height: 82px; border-radius: 50%; border: 4px solid #FFFFFF; background: ' + bg + '; color: ' + textColor + '; font-size: 32px; display:flex; align-items:center; justify-content:center; ' + boxShadowStyle + '">'
            + (isDone ? '✓' : lvl.icon)
            + '</button>'
            + '<div style="margin-top: 12px; text-align:center;">'
            + '<div style="font-size: 13px; font-weight: 800; color: #18181B;">' + lvl.label + ' · ' + lvl.title + '</div>'
            + '<div style="font-size: 11px; font-weight: 700; color: ' + (isDone ? '#059669' : '#6344E8') + ';">' + (isDone ? '✓ Selesai · Main lagi (5 Soal)' : '5 Soal · +50 XP') + '</div>'
            + '</div>'
            + '</div>'
            + '</div>';

        // Sisipkan Peti Harta Karun di antara Bulatan 3 dan Bulatan 4 (persis seperti Duolingo!)
        if (idx === 2) {
            const chestDone = Boolean(duolingoQuizState.claimedChests[unitKey]);
            html += '<div style="width:100%; display:flex; justify-content:center; margin: 4px 0;">'
                + '<div style="transform: translateX(36px); display:flex; flex-direction:column; align-items:center;">'
                + '<button type="button" onclick="claimDuolingoChest(\\'' + unitKey + '\\')" class="duo-node-btn" style="width: 74px; height: 64px; border-radius: 18px; border: 3px solid ' + (chestDone ? '#D1FAE5' : '#FDE68A') + '; background: ' + (chestDone ? '#ECFDF5' : '#FFFBEB') + '; font-size: 34px; display:flex; align-items:center; justify-content:center; box-shadow: 0 6px 0 ' + (chestDone ? '#6EE7B7' : '#F59E0B') + ';">'
                + (chestDone ? '✨' : '🎁')
                + '</button>'
                + '<div style="font-size: 11.5px; font-weight: 800; color: ' + (chestDone ? '#059669' : '#B45309') + '; margin-top: 10px;">' + (chestDone ? 'Peti Terbuka (+30 🪙)' : 'Peti Bonus (+30 Koin)') + '</div>'
                + '</div>'
                + '</div>';
        }
    });

    html += '</div>';
    container.innerHTML = html;

    // Sinkronkan juga progres Misi Harian di kolom kanan halaman Quiz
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

// Helper mengambil objek level aktif (berisi 5 pertanyaan)
function getActiveDuolingoLevel() {
    const unit = duolingoUnits[duolingoQuizState.topicKey] || duolingoUnits.kpk_fpb;
    return unit.levels[duolingoQuizState.levelIndex] || unit.levels[0];
}

// LANGKAH 1 PERPINDAHAN LAYAR: Jalur Quiz / Dashboard --> Layar Mode Game Fullscreen (#view-quiz-game)
function startDuolingoQuiz(topicKey, levelIdx) {
    const validKey = (topicKey && duolingoUnits[topicKey]) ? topicKey : 'kpk_fpb';
    const unit = duolingoUnits[validKey];
    const safeLevelIdx = (typeof levelIdx === 'number' && unit.levels[levelIdx]) ? levelIdx : 0;
    const selectedLevel = unit.levels[safeLevelIdx];

    // Reset state kuis ke soal ke-1 dari 5 soal pada bulatan ini
    duolingoQuizState.activeUnitKey = validKey;
    duolingoQuizState.topicKey = validKey;
    duolingoQuizState.levelIndex = safeLevelIdx;
    duolingoQuizState.currentIndex = 0;
    duolingoQuizState.sessionXp = 0;
    duolingoQuizState.correctCount = 0;
    duolingoQuizState.answered = false;
    duolingoQuizState.rewardSaved = false;

    const topicLabel = document.getElementById('dq-topic-label');
    const levelBadge = document.getElementById('dq-level-badge');
    const sessionXpEl = document.getElementById('dq-session-xp');
    if (topicLabel) topicLabel.textContent = selectedLevel.label + ' · ' + selectedLevel.title;
    if (levelBadge) levelBadge.textContent = selectedLevel.label;
    if (sessionXpEl) sessionXpEl.textContent = '+0 XP';

    // Tampilkan Stage Pertanyaan, sembunyikan Stage Selesai (.hidden)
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

    // SEMBUNYIKAN Sidebar & Dashboard Siswa (.hidden), TAMPILKAN Layar Mode Game!
    switchView('quiz-game');

    // Render soal ke-1 dari 5
    renderDuolingoQuestion();
}

// LANGKAH 2: Render Soal Aktif, Progress Bar (Soal ke-X dari 5), dan 3 Pilihan Ganda Besar (Warna Teks Gelap Jelas!)
function renderDuolingoQuestion() {
    const lvl = getActiveDuolingoLevel();
    const total = lvl.questions.length;
    const idx = duolingoQuizState.currentIndex;
    const q = lvl.questions[idx];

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
    if (qChipEl) qChipEl.textContent = 'Pertanyaan ' + (idx + 1) + ' dari ' + total;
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

    // Render 3 tombol pilihan ganda besar (A, B, C) dengan warna teks #18181B & border #E4E4E7 yang tegas & jelas!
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

    // Animasi Fade-In & Slide-Up halus pada kartu soal setiap pindah pertanyaan
    const qCardEl = document.getElementById('dq-question-card');
    triggerFadeSlideUp(qCardEl);
}

// LANGKAH 3: Cek Jawaban Siswa (Benar -> HIJAU + "+10 XP", Salah -> MERAH, lalu muncul tombol "Lanjut")
function selectDuolingoAnswer(choiceIdx) {
    if (duolingoQuizState.answered) return;
    duolingoQuizState.answered = true;

    const lvl = getActiveDuolingoLevel();
    const q = lvl.questions[duolingoQuizState.currentIndex];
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

// LANGKAH 4: Tombol "Lanjut" -> Pindah ke soal berikutnya atau Layar "Kuis Selesai!"
function nextDuolingoQuestion() {
    const lvl = getActiveDuolingoLevel();
    if (duolingoQuizState.currentIndex + 1 < lvl.questions.length) {
        duolingoQuizState.currentIndex += 1;
        renderDuolingoQuestion();
    } else {
        showDuolingoFinishScreen();
    }
}

// LANGKAH 5 PERPINDAHAN LAYAR: Soal ke-5 Selesai --> Layar "Kuis Selesai!" (#dq-finish-stage)
async function showDuolingoFinishScreen() {
    const lvl = getActiveDuolingoLevel();
    const total = lvl.questions.length;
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

    // Tandai bulatan level ini selesai (✓) dan simpan progres
    const nodeKey = duolingoQuizState.topicKey + '_' + duolingoQuizState.levelIndex;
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

    if (badgeEl) badgeEl.textContent = '🎉 ' + lvl.label + ' (' + lvl.title + ') Selesai!';
    if (scoreEl) scoreEl.textContent = score + ' / 100';
    if (correctEl) correctEl.textContent = duolingoQuizState.correctCount + ' dari ' + total + ' Benar';
    if (xpEl) xpEl.textContent = '+' + earnedXp + ' XP';
    if (coinsEl) coinsEl.textContent = '+' + earnedCoins + ' 🪙';
    if (subtitleEl) {
        subtitleEl.textContent = score >= 80
            ? 'Luar biasa! Bulatan ' + lvl.label + ' berhasil kamu taklukkan!'
            : 'Bagus sekali! Terus berlatih agar skormu mencapai 100!';
    }

    // Tambahkan XP & Koin ke profil siswa + simpan permanen ke localStorage & Supabase
    if (!duolingoQuizState.rewardSaved) {
        duolingoQuizState.rewardSaved = true;
        state.student.xp += earnedXp;
        state.student.coins += earnedCoins;
        saveToStorage();
        refreshAllUI();
        await syncProfileToSupabase();
    }
}

// LANGKAH 6A: Tombol "X" -> Keluar kembali ke Jalur Quiz
function exitDuolingoQuiz() {
    switchView('student');
    switchStudentLmsTab('quiz');
    showToast('Kembali ke Jalur Quiz.');
}

// LANGKAH 6B: Tombol "Kembali ke Jalur Quiz" di layar "Kuis Selesai!"
function finishDuolingoQuizToDashboard() {
    switchView('student');
    switchStudentLmsTab('quiz');
    refreshAllUI();
    showToast('🏆 Kuis selesai! +' + duolingoQuizState.sessionXp + ' XP telah ditambahkan ke profilmu!');
}

// Bonus: Tombol "Main Lagi" di layar Kuis Selesai
function replayCurrentDuolingoQuiz() {
    startDuolingoQuiz(duolingoQuizState.topicKey, duolingoQuizState.levelIndex);
}


/* =========================================================================
   REAL PAYMENT GATEWAY: XENDIT INVOICE (QRIS, E-WALLET, TRANSFER BANK VA)
   ========================================================================= */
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
        showToast('🔐 Silakan daftar atau masuk akun terlebih dahulu untuk berlangganan Premium!');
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
            modeBadge.textContent = 'Xendit Test Mode (Sandbox)';
        } else {
            modeBadge.textContent = 'Xendit Official Checkout';
        }
    }
}

async function startXenditCheckout() {
    showPaymentError('');

    if (!supabaseClient) {
        showPaymentError('⚠️ Supabase belum dikonfigurasi di Vercel Environment Variables.');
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
                ? '⚠️ <strong>XENDIT_SECRET_KEY</strong> belum ditambahkan di Vercel Environment Variables. Masukkan API Key Xendit di Vercel terlebih dahulu lalu Redeploy.'
                : '❌ ' + (result.message || result.error || 'Gagal membuat tagihan Xendit.');
            showPaymentError(errMsg);
            return;
        }

        if (titleEl) titleEl.textContent = 'Mengarahkan ke Xendit Checkout...';
        if (descEl) descEl.textContent = 'Silakan selesaikan pembayaran via QRIS, E-Wallet, atau Transfer Bank di halaman Xendit.';

        // Redirect ke halaman pembayaran resmi Xendit
        window.location.href = result.invoice_url;
    } catch (err) {
        document.getElementById('pg-loading-view').style.display = 'none';
        document.getElementById('pg-checkout-view').style.display = 'block';
        showPaymentError('❌ Gagal menghubungi server pembayaran: ' + (err.message || err));
    }
}

async function handlePaymentReturnUrl(payStatus, externalId) {
    // Bersihkan query parameter di address bar agar tidak berulang saat refresh
    try {
        window.history.replaceState({}, document.title, window.location.pathname);
    } catch (e) {}

    if (payStatus === 'failed') {
        switchView('student');
        showToast('⚠️ Pembayaran belum selesai atau dibatalkan. Kamu bisa mencoba lagi kapan saja.');
        return;
    }

    if (payStatus === 'success' && externalId) {
        switchView('student');
        await verifyXenditPayment(externalId);
    }
}

async function verifyXenditPayment(externalId) {
    const modal = document.getElementById('modal-payment-gateway');
    if (modal) modal.style.display = 'flex';
    document.getElementById('pg-checkout-view').style.display = 'none';
    document.getElementById('pg-loading-view').style.display = 'block';
    document.getElementById('pg-success-view').style.display = 'none';

    const titleEl = document.getElementById('pg-loading-title');
    const descEl = document.getElementById('pg-loading-desc');
    if (titleEl) titleEl.textContent = 'Memverifikasi Pembayaran Xendit...';
    if (descEl) descEl.textContent = 'Mengecek status lunas resmi dari server Xendit & mengaktifkan paket Premium kamu.';

    try {
        const { data: sessionData } = await supabaseClient.auth.getSession();
        const session = sessionData && sessionData.session;
        if (!session || !session.access_token) {
            closeModal('modal-payment-gateway');
            showToast('Silakan masuk kembali untuk melihat status Premium kamu.');
            return;
        }

        const resp = await fetch('/api/check-payment?external_id=' + encodeURIComponent(externalId), {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer ' + session.access_token
            }
        });

        const data = await resp.json();
        if (resp.ok && (data.status === 'PAID' || data.status === 'SETTLED')) {
            await loadUserProfileFromSupabase(session.user);
            state.student.plan = 'premium';
            saveToStorage();
            refreshAllUI();

            document.getElementById('pg-loading-view').style.display = 'none';
            document.getElementById('pg-success-view').style.display = 'block';

            const receiptTrx = document.getElementById('pg-receipt-trx');
            const receiptMethod = document.getElementById('pg-receipt-method');
            const receiptEmail = document.getElementById('pg-receipt-email');

            if (receiptTrx) receiptTrx.textContent = data.external_id || externalId;
            if (receiptMethod) {
                const methodLabel = [data.payment_method, data.payment_channel].filter(Boolean).join(' · ') || 'Xendit Payment';
                receiptMethod.textContent = methodLabel;
            }
            if (receiptEmail) receiptEmail.textContent = session.user.email || state.student.parentEmail || '-';
        } else {
            document.getElementById('pg-loading-view').style.display = 'none';
            document.getElementById('pg-checkout-view').style.display = 'block';
            const statusText = (data && data.status) ? data.status : 'PENDING';
            showPaymentError('ℹ️ Status pembayaran untuk <strong>' + externalId + '</strong> saat ini masih <strong>' + statusText + '</strong>. Jika kamu sudah membayar via Transfer Bank/QRIS, tunggu beberapa detik lalu muat ulang halaman.');
        }
    } catch (err) {
        document.getElementById('pg-loading-view').style.display = 'none';
        document.getElementById('pg-checkout-view').style.display = 'block';
        showPaymentError('❌ Gagal memverifikasi pembayaran: ' + (err.message || err));
    }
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
        fetchAdminUsersFromSupabase();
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
    if (tab === 'users') {
        fetchAdminUsersFromSupabase();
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
`;
