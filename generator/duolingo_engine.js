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
