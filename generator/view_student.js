// generator/view_student.js
// =========================================================================
// ALUR 1: DASHBOARD SISWA (GAYA CEREBRUM / LMS — SIDEBAR KIRI + KONTEN KANAN)
// ALUR 2: KUIS INTERAKTIF (GAYA DUOLINGO — LAYAR GAME PENUH UNGU/KUNING)
// Catatan: 100% menggunakan class CSS bawaan (.mv-card, .btn-primary, .btn-outline,
// .badge-pill, .hidden) + Flexbox/Grid inline-style tanpa mengubah <style> asli.
// =========================================================================
module.exports = `
    <!-- =========================================================================
         VIEW 3: ALUR 1 — DASHBOARD SISWA (GAYA CEREBRUM / LMS)
         ========================================================================= -->
    <section id="view-student" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <div style="display:flex; min-height: 100vh; flex-wrap: wrap;">

            <!-- ===============================================================
                 SIDEBAR KIRI (GAYA CEREBRUM / LMS)
                 Menu: Beranda, Materi, LatSol, Live Class, Profil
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
                            <div onclick="switchView('profile')" id="student-sidebar-avatar" style="width: 42px; height: 42px; border-radius: 50%; background: var(--primary); color: #FFFFFF; display:flex; align-items:center; justify-content:center; font-size: 20px; border: 2px solid #FFCE47; cursor:pointer; flex-shrink:0;">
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
                        <button type="button" id="lms-nav-beranda" onclick="switchStudentLmsTab('beranda')" class="btn btn-primary" style="width:100%; justify-content:flex-start; padding: 11px 16px; font-size: 13.5px; font-weight: 800; border-radius: 14px; gap: 10px;">
                            <span>🏠</span> <span>Beranda</span>
                        </button>
                        <button type="button" id="lms-nav-materi" onclick="switchStudentLmsTab('materi')" class="btn btn-outline" style="width:100%; justify-content:flex-start; padding: 11px 16px; font-size: 13.5px; font-weight: 700; border-radius: 14px; gap: 10px;">
                            <span>📚</span> <span>Materi</span>
                        </button>
                        <button type="button" id="lms-nav-latsol" onclick="switchStudentLmsTab('latsol')" class="btn btn-outline" style="width:100%; justify-content:flex-start; padding: 11px 16px; font-size: 13.5px; font-weight: 700; border-radius: 14px; gap: 10px;">
                            <span>🎯</span> <span>LatSol</span>
                        </button>
                        <button type="button" id="lms-nav-live" onclick="switchStudentLmsTab('live')" class="btn btn-outline" style="width:100%; justify-content:flex-start; padding: 11px 16px; font-size: 13.5px; font-weight: 700; border-radius: 14px; gap: 10px;">
                            <span>📹</span> <span>Live Class</span>
                        </button>
                        <button type="button" id="lms-nav-profil" onclick="switchView('profile')" class="btn btn-outline" style="width:100%; justify-content:flex-start; padding: 11px 16px; font-size: 13.5px; font-weight: 700; border-radius: 14px; gap: 10px;">
                            <span>👤</span> <span>Profil</span>
                        </button>
                    </nav>
                </div>

                <!-- Tombol Aksi Bawah Sidebar: Upgrade Premium (Xendit) & Keluar -->
                <div style="display:flex; flex-direction:column; gap: 8px; border-top: 1px solid var(--border-light); padding-top: 16px;">
                    <button type="button" onclick="openUpgradeModal()" class="btn btn-yellow" style="width:100%; padding: 10px 14px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">
                        ⭐ Langganan Premium
                    </button>
                    <button type="button" onclick="handleLogout()" class="btn btn-outline" style="width:100%; padding: 9px 14px; font-size: 12.5px; font-weight: 700; border-radius: 12px; color: #DC2626; border-color: #FECACA;">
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
                            Siap menaklukkan materi dan latihan soal matematika hari ini?
                        </p>
                    </div>

                    <!-- Statistik Kecil: Total XP, Streak/Api, Koin & Avatar Profil -->
                    <div style="display:flex; align-items:center; gap: 10px; flex-wrap:wrap;">
                        <!-- Total XP -->
                        <div class="badge-pill" style="background:#F5F3FF; border:1.5px solid #DDD6FE; color:var(--primary); font-weight:800; font-size:13px; padding: 8px 14px; display:flex; align-items:center; gap:6px;" title="Total XP Pengalaman">
                            <span style="font-size:15px;">⚡</span>
                            <span id="student-header-xp">100 XP</span>
                        </div>

                        <!-- Streak / Api -->
                        <div class="badge-pill" style="background:#FFFBEB; border:1.5px solid #FDE68A; color:#B45309; font-weight:800; font-size:13px; padding: 8px 14px; display:flex; align-items:center; gap:6px;" title="Streak Belajar Harian">
                            <span style="font-size:15px;">🔥</span>
                            <span id="student-header-streak">1</span>
                            <span style="font-size:11px; font-weight:700;">Hari</span>
                        </div>

                        <!-- Koin -->
                        <div class="badge-pill" style="background:#FEFCE8; border:1.5px solid #FEF08A; color:#A16207; font-weight:800; font-size:13px; padding: 8px 14px; display:flex; align-items:center; gap:6px;" title="Koin Hadiah Kuis">
                            <span style="font-size:15px;">🪙</span>
                            <span id="student-header-coins">50</span>
                        </div>

                        <!-- Avatar Klik ke Profil -->
                        <div onclick="switchView('profile')" id="student-topbar-avatar" style="width: 42px; height: 42px; border-radius: 50%; background: var(--primary); color: #FFFFFF; display:flex; align-items:center; justify-content:center; font-size: 20px; cursor:pointer; border: 2.5px solid #FFCE47; box-shadow: 0 3px 10px rgba(99,68,232,0.22);" title="Buka Profil Saya">
                            🦉
                        </div>
                    </div>
                </header>


                <!-- ===============================================================
                     TAB 1: BERANDA (DEFAULT AREA KONTEN UTAMA)
                     Berisi: Banner Live Class + Materi Belajar + LatSol (Latihan Soal)
                     =============================================================== -->
                <div id="student-lms-beranda">

                    <!-- Peringatan Live Class Zoom Mingguan -->
                    <div id="student-live-alert-banner" style="background: linear-gradient(135deg, #6344E8 0%, #4C2FD6 100%); color: #FFFFFF; border-radius: 20px; padding: 18px 24px; margin-bottom: 26px; box-shadow: 0 10px 26px rgba(99,68,232,0.24); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; border-left: 6px solid #FFCE47;">
                        <div style="display:flex; align-items:center; gap: 14px;">
                            <div style="width: 46px; height: 46px; border-radius: 50%; background: #FFCE47; color: #18181B; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink:0;">
                                📹
                            </div>
                            <div>
                                <div style="display:flex; align-items:center; gap: 8px; margin-bottom: 3px; flex-wrap:wrap;">
                                    <span class="badge-pill badge-yellow" style="font-size: 10px; font-weight:800;">🔔 Live Class Zoom Minggu Ini</span>
                                    <span style="font-size: 11.5px; color: #FEF08A;">Sabtu · Pkl 09:00 - 10:15 WIB</span>
                                </div>
                                <h2 style="font-size: 16px; font-weight: 800; margin: 0 0 2px 0; color: #FFFFFF;">
                                    Kupas Tuntas Soal Cerita KPK &amp; FPB bersama Kak Farhana
                                </h2>
                                <div style="font-size: 12px; color: #E0E7FF;">
                                    Bimbingan tatap muka interaktif eksklusif untuk pelanggan Paket Premium.
                                </div>
                            </div>
                        </div>

                        <button type="button" onclick="handleStudentZoomClick()" class="btn btn-yellow" style="padding: 10px 22px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                            Gabung Live Zoom ↗
                        </button>
                    </div>

                    <!-- =========================================================
                         BAGIAN 1: MATERI BELAJAR (PECAHAN, KPK & FPB, BANGUN RUANG)
                         ========================================================= -->
                    <div style="margin-bottom: 30px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 14px; flex-wrap:wrap; gap: 8px;">
                            <div>
                                <h2 style="font-size: 20px; font-weight: 800; color: var(--text-dark); margin: 0 0 2px 0;">
                                    📚 Materi Belajar
                                </h2>
                                <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
                                    Pilih topik materi matematika SD untuk membaca rangkuman atau menonton video pembahasan.
                                </p>
                            </div>
                            <button type="button" onclick="switchStudentLmsTab('materi')" class="btn btn-outline" style="padding: 7px 14px; font-size: 12px; font-weight: 700; border-radius: 999px;">
                                Lihat Semua Materi →
                            </button>
                        </div>

                        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 18px;">
                            <!-- Kotak Materi 1: Pecahan -->
                            <div class="mv-card" style="padding: 20px; display:flex; flex-direction:column; justify-content:space-between; gap: 14px; border: 1.5px solid var(--border-light);">
                                <div>
                                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                                        <div style="width: 48px; height: 48px; border-radius: 14px; background: #FFFBEB; border: 1.5px solid #FDE68A; display:flex; align-items:center; justify-content:center; font-size: 24px;">
                                            🍕
                                        </div>
                                        <span class="badge-pill badge-yellow" style="font-size: 10.5px;">Kelas 4 SD</span>
                                    </div>
                                    <h3 style="font-size: 17px; font-weight: 800; color: var(--text-dark); margin: 0 0 6px 0;">
                                        Pecahan
                                    </h3>
                                    <p style="font-size: 12.5px; color: var(--text-muted); margin: 0; line-height: 1.5;">
                                        Memahami pecahan senilai, membandingkan pecahan, serta penjumlahan &amp; pengurangan pecahan.
                                    </p>
                                </div>
                                <div style="display:flex; gap: 8px;">
                                    <button type="button" onclick="openMaterialById(1)" class="btn btn-primary" style="flex:1; padding: 9px 12px; font-size: 12px; font-weight: 800; border-radius: 12px;">
                                        📖 Baca Materi
                                    </button>
                                    <button type="button" onclick="openVideoById(1)" class="btn btn-outline" style="padding: 9px 12px; font-size: 12px; font-weight: 700; border-radius: 12px;" title="Tonton Video Pembahasan">
                                        🎬 Video
                                    </button>
                                </div>
                            </div>

                            <!-- Kotak Materi 2: KPK & FPB -->
                            <div class="mv-card" style="padding: 20px; display:flex; flex-direction:column; justify-content:space-between; gap: 14px; border: 2px solid var(--primary); background: linear-gradient(180deg, #FAF5FF 0%, #FFFFFF 100%);">
                                <div>
                                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                                        <div style="width: 48px; height: 48px; border-radius: 14px; background: #EDE9FE; border: 1.5px solid #C4B5FD; display:flex; align-items:center; justify-content:center; font-size: 24px;">
                                            🔢
                                        </div>
                                        <span class="badge-pill badge-purple-soft" style="font-size: 10.5px;">⭐ Populer · Kelas 5</span>
                                    </div>
                                    <h3 style="font-size: 17px; font-weight: 800; color: var(--text-dark); margin: 0 0 6px 0;">
                                        KPK &amp; FPB
                                    </h3>
                                    <p style="font-size: 12.5px; color: var(--text-muted); margin: 0; line-height: 1.5;">
                                        Menentukan kelipatan persekutuan terkecil, faktor persekutuan terbesar, dan soal cerita lampu/jadwal.
                                    </p>
                                </div>
                                <div style="display:flex; gap: 8px;">
                                    <button type="button" onclick="openMaterialById(2)" class="btn btn-primary" style="flex:1; padding: 9px 12px; font-size: 12px; font-weight: 800; border-radius: 12px;">
                                        📖 Baca Materi
                                    </button>
                                    <button type="button" onclick="openVideoById(2)" class="btn btn-outline" style="padding: 9px 12px; font-size: 12px; font-weight: 700; border-radius: 12px;" title="Tonton Video Pembahasan">
                                        🎬 Video
                                    </button>
                                </div>
                            </div>

                            <!-- Kotak Materi 3: Bangun Ruang -->
                            <div class="mv-card" style="padding: 20px; display:flex; flex-direction:column; justify-content:space-between; gap: 14px; border: 1.5px solid var(--border-light);">
                                <div>
                                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                                        <div style="width: 48px; height: 48px; border-radius: 14px; background: #EFF6FF; border: 1.5px solid #BFDBFE; display:flex; align-items:center; justify-content:center; font-size: 24px;">
                                            📦
                                        </div>
                                        <span class="badge-pill badge-yellow" style="font-size: 10.5px;">Kelas 6 SD</span>
                                    </div>
                                    <h3 style="font-size: 17px; font-weight: 800; color: var(--text-dark); margin: 0 0 6px 0;">
                                        Bangun Ruang
                                    </h3>
                                    <p style="font-size: 12.5px; color: var(--text-muted); margin: 0; line-height: 1.5;">
                                        Menghitung volume &amp; luas permukaan kubus, balok, prisma, serta tabung secara visual.
                                    </p>
                                </div>
                                <div style="display:flex; gap: 8px;">
                                    <button type="button" onclick="openMaterialById(3)" class="btn btn-primary" style="flex:1; padding: 9px 12px; font-size: 12px; font-weight: 800; border-radius: 12px;">
                                        📖 Baca Materi
                                    </button>
                                    <button type="button" onclick="openVideoById(3)" class="btn btn-outline" style="padding: 9px 12px; font-size: 12px; font-weight: 700; border-radius: 12px;" title="Tonton Video Pembahasan">
                                        🎬 Video
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- =========================================================
                         BAGIAN 2: LATSOL (LATIHAN SOAL — KLIK MASUK MODE GAME DUOLINGO)
                         ========================================================= -->
                    <div>
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 14px; flex-wrap:wrap; gap: 8px;">
                            <div>
                                <h2 style="font-size: 20px; font-weight: 800; color: var(--text-dark); margin: 0 0 2px 0;">
                                    🎯 LatSol (Latihan Soal Interaktif)
                                </h2>
                                <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
                                    Klik kuis di bawah ini untuk masuk ke <strong>Mode Game Duolingo</strong> dan kumpulkan +10 XP tiap jawaban benar!
                                </p>
                            </div>
                        </div>

                        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 18px;">
                            <!-- Kuis Utama: KPK & FPB (Gaya Duolingo — 5 Soal) -->
                            <div class="mv-card" onclick="startDuolingoQuiz('kpk_fpb')" style="padding: 22px; cursor:pointer; border: 2px solid #FFCE47; background: linear-gradient(135deg, #6344E8 0%, #4C2FD6 100%); color: #FFFFFF; box-shadow: 0 12px 28px rgba(99,68,232,0.28); display:flex; flex-direction:column; justify-content:space-between; gap: 16px;">
                                <div>
                                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                                        <span class="badge-pill badge-yellow" style="font-size: 11px; font-weight: 800;">🎮 Mode Game · Level 1</span>
                                        <span style="font-size: 12px; font-weight: 800; color: #FFCE47;">⚡ +50 XP Max</span>
                                    </div>
                                    <h3 style="font-size: 19px; font-weight: 800; color: #FFFFFF; margin: 0 0 6px 0;">
                                        Kuis KPK &amp; FPB
                                    </h3>
                                    <p style="font-size: 12.5px; color: #E0E7FF; margin: 0; line-height: 1.5;">
                                        5 pertanyaan seru tentang KPK &amp; FPB. Jawab benar untuk dapat +10 XP per soal!
                                    </p>
                                </div>
                                <button type="button" onclick="event.stopPropagation(); startDuolingoQuiz('kpk_fpb')" class="btn btn-yellow" style="width:100%; padding: 11px 16px; font-size: 13.5px; font-weight: 800; border-radius: 14px;">
                                    Mulai Kuis KPK &amp; FPB 🚀
                                </button>
                            </div>

                            <!-- Kuis 2: Pecahan (5 Soal) -->
                            <div class="mv-card" onclick="startDuolingoQuiz('pecahan')" style="padding: 22px; cursor:pointer; border: 1.5px solid var(--border-light); display:flex; flex-direction:column; justify-content:space-between; gap: 16px;">
                                <div>
                                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                                        <span class="badge-pill badge-purple-soft" style="font-size: 11px; font-weight: 800;">🎯 LatSol · 5 Soal</span>
                                        <span style="font-size: 12px; font-weight: 800; color: var(--primary);">⚡ +50 XP Max</span>
                                    </div>
                                    <h3 style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin: 0 0 6px 0;">
                                        Kuis Pecahan
                                    </h3>
                                    <p style="font-size: 12.5px; color: var(--text-muted); margin: 0; line-height: 1.5;">
                                        Uji kecepatanmu menghitung pecahan senilai, penjumlahan, dan penyederhanaan pecahan.
                                    </p>
                                </div>
                                <button type="button" onclick="event.stopPropagation(); startDuolingoQuiz('pecahan')" class="btn btn-outline" style="width:100%; padding: 11px 16px; font-size: 13px; font-weight: 800; border-radius: 14px;">
                                    Mulai Kuis Pecahan 🎮
                                </button>
                            </div>

                            <!-- Kuis 3: Bangun Ruang (5 Soal) -->
                            <div class="mv-card" onclick="startDuolingoQuiz('bangun_ruang')" style="padding: 22px; cursor:pointer; border: 1.5px solid var(--border-light); display:flex; flex-direction:column; justify-content:space-between; gap: 16px;">
                                <div>
                                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                                        <span class="badge-pill badge-purple-soft" style="font-size: 11px; font-weight: 800;">🎯 LatSol · 5 Soal</span>
                                        <span style="font-size: 12px; font-weight: 800; color: var(--primary);">⚡ +50 XP Max</span>
                                    </div>
                                    <h3 style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin: 0 0 6px 0;">
                                        Kuis Bangun Ruang
                                    </h3>
                                    <p style="font-size: 12.5px; color: var(--text-muted); margin: 0; line-height: 1.5;">
                                        Tantangan menghitung volume kubus, balok, dan mengenal sifat bangun ruang 3D.
                                    </p>
                                </div>
                                <button type="button" onclick="event.stopPropagation(); startDuolingoQuiz('bangun_ruang')" class="btn btn-outline" style="width:100%; padding: 11px 16px; font-size: 13px; font-weight: 800; border-radius: 14px;">
                                    Mulai Kuis Bangun Ruang 🎮
                                </button>
                            </div>
                        </div>
                    </div>
                </div>


                <!-- ===============================================================
                     TAB 2: MATERI (HALAMAN DAFTAR MATERI LENGKAP)
                     =============================================================== -->
                <div id="student-lms-materi" class="hidden" style="display:none;">
                    <div style="margin-bottom: 20px;">
                        <h2 style="font-size: 22px; font-weight: 800; color: var(--text-dark); margin: 0 0 4px 0;">
                            📚 Pustaka Materi Matematika SD
                        </h2>
                        <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
                            Pelajari konsep inti lewat bacaan bergambar dan video pembahasan eksklusif.
                        </p>
                    </div>

                    <div style="display:flex; flex-direction:column; gap: 16px;">
                        <div class="mv-card" style="padding: 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 16px;">
                            <div style="display:flex; align-items:center; gap: 16px; flex:1; min-width: 220px;">
                                <div style="width: 56px; height: 56px; border-radius: 16px; background: #FFFBEB; border: 1.5px solid #FDE68A; display:flex; align-items:center; justify-content:center; font-size: 28px; flex-shrink:0;">🍕</div>
                                <div>
                                    <span class="badge-pill badge-yellow" style="font-size: 10.5px; margin-bottom: 4px;">Modul 1 · Kelas 4 SD</span>
                                    <h3 style="font-size: 17px; font-weight: 800; margin: 0 0 4px 0;">Pecahan &amp; Operasi Hitung</h3>
                                    <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">Pecahan senilai, perbandingan, dan operasi penjumlahan berpenyebut berbeda.</p>
                                </div>
                            </div>
                            <div style="display:flex; gap: 8px; flex-wrap:wrap;">
                                <button type="button" onclick="openMaterialById(1)" class="btn btn-primary" style="padding: 10px 16px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">📖 Baca Materi</button>
                                <button type="button" onclick="openVideoById(1)" class="btn btn-outline" style="padding: 10px 16px; font-size: 12.5px; font-weight: 700; border-radius: 12px;">🎬 Video</button>
                                <button type="button" onclick="startDuolingoQuiz('pecahan')" class="btn btn-yellow" style="padding: 10px 16px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">🎯 LatSol</button>
                            </div>
                        </div>

                        <div class="mv-card" style="padding: 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 16px; border: 2px solid var(--primary);">
                            <div style="display:flex; align-items:center; gap: 16px; flex:1; min-width: 220px;">
                                <div style="width: 56px; height: 56px; border-radius: 16px; background: #EDE9FE; border: 1.5px solid #C4B5FD; display:flex; align-items:center; justify-content:center; font-size: 28px; flex-shrink:0;">🔢</div>
                                <div>
                                    <span class="badge-pill badge-purple-soft" style="font-size: 10.5px; margin-bottom: 4px;">Modul 2 · Kelas 5 SD</span>
                                    <h3 style="font-size: 17px; font-weight: 800; margin: 0 0 4px 0;">KPK &amp; FPB Soal Cerita</h3>
                                    <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">Faktorisasi prima, pohon faktor, serta trik cepat memecahkan soal cerita KPK &amp; FPB.</p>
                                </div>
                            </div>
                            <div style="display:flex; gap: 8px; flex-wrap:wrap;">
                                <button type="button" onclick="openMaterialById(2)" class="btn btn-primary" style="padding: 10px 16px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">📖 Baca Materi</button>
                                <button type="button" onclick="openVideoById(2)" class="btn btn-outline" style="padding: 10px 16px; font-size: 12.5px; font-weight: 700; border-radius: 12px;">🎬 Video</button>
                                <button type="button" onclick="startDuolingoQuiz('kpk_fpb')" class="btn btn-yellow" style="padding: 10px 16px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">🎯 LatSol</button>
                            </div>
                        </div>

                        <div class="mv-card" style="padding: 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 16px;">
                            <div style="display:flex; align-items:center; gap: 16px; flex:1; min-width: 220px;">
                                <div style="width: 56px; height: 56px; border-radius: 16px; background: #EFF6FF; border: 1.5px solid #BFDBFE; display:flex; align-items:center; justify-content:center; font-size: 28px; flex-shrink:0;">📦</div>
                                <div>
                                    <span class="badge-pill badge-yellow" style="font-size: 10.5px; margin-bottom: 4px;">Modul 3 · Kelas 6 SD</span>
                                    <h3 style="font-size: 17px; font-weight: 800; margin: 0 0 4px 0;">Bangun Ruang (Kubus, Balok &amp; Tabung)</h3>
                                    <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">Rumus praktis volume, luas permukaan, dan latihan bangun ruang gabungan.</p>
                                </div>
                            </div>
                            <div style="display:flex; gap: 8px; flex-wrap:wrap;">
                                <button type="button" onclick="openMaterialById(3)" class="btn btn-primary" style="padding: 10px 16px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">📖 Baca Materi</button>
                                <button type="button" onclick="openVideoById(3)" class="btn btn-outline" style="padding: 10px 16px; font-size: 12.5px; font-weight: 700; border-radius: 12px;">🎬 Video</button>
                                <button type="button" onclick="startDuolingoQuiz('bangun_ruang')" class="btn btn-yellow" style="padding: 10px 16px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">🎯 LatSol</button>
                            </div>
                        </div>
                    </div>
                </div>


                <!-- ===============================================================
                     TAB 3: LATSOL (BANK KUIS INTERAKTIF MODE GAME DUOLINGO)
                     =============================================================== -->
                <div id="student-lms-latsol" class="hidden" style="display:none;">
                    <div style="margin-bottom: 20px;">
                        <h2 style="font-size: 22px; font-weight: 800; color: var(--text-dark); margin: 0 0 4px 0;">
                            🎯 LatSol — Arena Kuis Interaktif
                        </h2>
                        <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
                            Pilih paket kuis untuk bermain dalam <strong>Mode Game Layar Penuh</strong> (5 soal · +10 XP tiap soal benar).
                        </p>
                    </div>

                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px;">
                        <div class="mv-card" style="padding: 24px; border: 2px solid var(--primary); background: linear-gradient(180deg, #FAF5FF 0%, #FFFFFF 100%);">
                            <span class="badge-pill badge-yellow" style="font-size: 11px; margin-bottom: 10px;">⭐ Rekomendasi · Level 1</span>
                            <h3 style="font-size: 20px; font-weight: 800; margin: 0 0 8px 0;">Kuis KPK &amp; FPB</h3>
                            <p style="font-size: 13px; color: var(--text-muted); margin: 0 0 18px 0; line-height: 1.5;">
                                5 soal pilihan ganda interaktif seputar KPK, FPB, dan soal cerita kehidupan sehari-hari.
                            </p>
                            <button type="button" onclick="startDuolingoQuiz('kpk_fpb')" class="btn btn-primary" style="width:100%; padding: 12px; font-size: 13.5px; font-weight: 800; border-radius: 14px;">
                                Mainkan Kuis KPK &amp; FPB 🚀
                            </button>
                        </div>

                        <div class="mv-card" style="padding: 24px;">
                            <span class="badge-pill badge-purple-soft" style="font-size: 11px; margin-bottom: 10px;">Level 1 · Kelas 4 SD</span>
                            <h3 style="font-size: 20px; font-weight: 800; margin: 0 0 8px 0;">Kuis Pecahan</h3>
                            <p style="font-size: 13px; color: var(--text-muted); margin: 0 0 18px 0; line-height: 1.5;">
                                5 soal pecahan senilai, menyederhanakan pecahan, dan penjumlahan pecahan.
                            </p>
                            <button type="button" onclick="startDuolingoQuiz('pecahan')" class="btn btn-primary" style="width:100%; padding: 12px; font-size: 13.5px; font-weight: 800; border-radius: 14px;">
                                Mainkan Kuis Pecahan 🎮
                            </button>
                        </div>

                        <div class="mv-card" style="padding: 24px;">
                            <span class="badge-pill badge-purple-soft" style="font-size: 11px; margin-bottom: 10px;">Level 1 · Kelas 6 SD</span>
                            <h3 style="font-size: 20px; font-weight: 800; margin: 0 0 8px 0;">Kuis Bangun Ruang</h3>
                            <p style="font-size: 13px; color: var(--text-muted); margin: 0 0 18px 0; line-height: 1.5;">
                                5 soal menghitung volume kubus, balok, serta mengenal sisi dan rusuk bangun ruang.
                            </p>
                            <button type="button" onclick="startDuolingoQuiz('bangun_ruang')" class="btn btn-primary" style="width:100%; padding: 12px; font-size: 13.5px; font-weight: 800; border-radius: 14px;">
                                Mainkan Kuis Bangun Ruang 🎮
                            </button>
                        </div>
                    </div>
                </div>


                <!-- ===============================================================
                     TAB 4: LIVE CLASS (JADWAL ZOOM & AKSES PREMIUM XENDIT)
                     =============================================================== -->
                <div id="student-lms-live" class="hidden" style="display:none;">
                    <div style="margin-bottom: 20px;">
                        <h2 style="font-size: 22px; font-weight: 800; color: var(--text-dark); margin: 0 0 4px 0;">
                            📹 Jadwal Live Class Zoom Mingguan
                        </h2>
                        <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
                            Belajar langsung bersama tutor Mathverse melalui sesi Zoom interaktif setiap pekan.
                        </p>
                    </div>

                    <div style="display:flex; flex-direction:column; gap: 16px;">
                        <div class="mv-card" style="padding: 22px; border-left: 5px solid var(--primary); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 14px;">
                            <div>
                                <span class="badge-pill badge-yellow" style="font-size: 10.5px; margin-bottom: 4px;">Sabtu · 09:00 - 10:15 WIB</span>
                                <h3 style="font-size: 17px; font-weight: 800; margin: 0 0 4px 0;">Kupas Tuntas Soal Cerita KPK &amp; FPB</h3>
                                <div style="font-size: 12.5px; color: var(--text-muted);">Fasilitator: <strong>Kak Farhana Wahidiyah</strong> · Kelas 5 SD</div>
                            </div>
                            <button type="button" onclick="handleStudentZoomClick()" class="btn btn-primary" style="padding: 10px 20px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                                Gabung Live Zoom ↗
                            </button>
                        </div>

                        <div class="mv-card" style="padding: 22px; border-left: 5px solid #FFCE47; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 14px;">
                            <div>
                                <span class="badge-pill badge-purple-soft" style="font-size: 10.5px; margin-bottom: 4px;">Minggu · 10:00 - 11:15 WIB</span>
                                <h3 style="font-size: 17px; font-weight: 800; margin: 0 0 4px 0;">Trik Cepat Pecahan Senilai &amp; Campuran</h3>
                                <div style="font-size: 12.5px; color: var(--text-muted);">Fasilitator: <strong>Kak Mourin Aulia</strong> · Kelas 4 SD</div>
                            </div>
                            <button type="button" onclick="handleStudentZoomClick()" class="btn btn-outline" style="padding: 10px 20px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                                Gabung Live Zoom ↗
                            </button>
                        </div>

                        <div class="mv-card" style="padding: 22px; border-left: 5px solid #10B981; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 14px;">
                            <div>
                                <span class="badge-pill badge-purple-soft" style="font-size: 10.5px; margin-bottom: 4px;">Minggu · 13:30 - 14:45 WIB</span>
                                <h3 style="font-size: 17px; font-weight: 800; margin: 0 0 4px 0;">Visualisasi Volume Kubus, Balok &amp; Tabung</h3>
                                <div style="font-size: 12.5px; color: var(--text-muted);">Fasilitator: <strong>Kak Firda Nabila</strong> · Kelas 6 SD</div>
                            </div>
                            <button type="button" onclick="handleStudentZoomClick()" class="btn btn-outline" style="padding: 10px 20px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                                Gabung Live Zoom ↗
                            </button>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    </section>


    <!-- =========================================================================
         VIEW 3B: ALUR 2 — KUIS INTERAKTIF GAYA DUOLINGO (FULLSCREEN MODE GAME)
         Sidebar & Dashboard disembunyikan total (.hidden) saat layar ini aktif!
         ========================================================================= -->
    <section id="view-quiz-game" class="hidden" style="display:none; min-height: 100vh; background: linear-gradient(155deg, #6344E8 0%, #4C2FD6 58%, #FFCE47 195%); padding: 24px 16px 64px; color: #FFFFFF;">
        <div style="max-width: 720px; margin: 0 auto;">

            <!-- TOP BAR KUIS: Tombol "X" Keluar + Progress Bar (Soal X dari 5) + XP Sesi -->
            <div style="display:flex; align-items:center; gap: 14px; margin-bottom: 28px;">
                <!-- Tombol X di pojok kiri atas untuk keluar ke Dashboard -->
                <button type="button" onclick="exitDuolingoQuiz()" aria-label="Keluar dari Kuis" title="Keluar ke Dashboard" style="width: 44px; height: 44px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.45); background: rgba(255,255,255,0.16); color: #FFFFFF; font-size: 20px; font-weight: 800; cursor: pointer; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                    ✕
                </button>

                <!-- Progress Bar di Atas (Menunjukkan soal ke berapa dari 5 soal) -->
                <div style="flex:1;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px; font-size: 12.5px; font-weight: 800;">
                        <span id="dq-topic-label" style="color: #FEF08A;">Kuis KPK &amp; FPB</span>
                        <span id="dq-progress-text" style="color: #FFFFFF;">Soal 1 dari 5</span>
                    </div>
                    <div style="width: 100%; height: 14px; background: rgba(255,255,255,0.22); border-radius: 999px; overflow: hidden; border: 1px solid rgba(255,255,255,0.25);">
                        <div id="dq-progress-fill" style="width: 20%; height: 100%; background: linear-gradient(90deg, #FFCE47 0%, #FFE58F 100%); border-radius: 999px; transition: width 0.35s ease;"></div>
                    </div>
                </div>

                <!-- XP yang terkumpul selama kuis -->
                <div class="badge-pill" style="background: #FFCE47; color: #18181B; font-weight: 800; font-size: 13px; padding: 8px 14px; flex-shrink:0; box-shadow: 0 4px 12px rgba(0,0,0,0.18);">
                    ⚡ <span id="dq-session-xp">+0 XP</span>
                </div>
            </div>


            <!-- ===============================================================
                 STAGE 1: LAYAR PERTANYAAN KUIS (GAYA DUOLINGO)
                 =============================================================== -->
            <div id="dq-question-stage">
                <!-- Lingkaran Besar di Tengah (Ikon Duolingo Menandakan "Level 1") -->
                <div style="text-align:center; margin-bottom: 24px;">
                    <div style="width: 124px; height: 124px; border-radius: 50%; background: #FFCE47; color: #18181B; margin: 0 auto 12px; display:flex; flex-direction:column; align-items:center; justify-content:center; border: 5px solid #FFFFFF; box-shadow: 0 10px 0 #D9A404, 0 18px 36px rgba(0,0,0,0.28);">
                        <div style="font-size: 38px; line-height: 1;">⭐</div>
                        <div id="dq-level-badge" style="font-size: 16px; font-weight: 800; margin-top: 4px; color: #1E1B4B;">Level 1</div>
                    </div>
                    <div id="dq-xp-popup" style="min-height: 30px; font-size: 20px; font-weight: 800; color: #FFCE47; text-shadow: 0 2px 8px rgba(0,0,0,0.28);"></div>
                </div>

                <!-- Kartu Pertanyaan & 3 Pilihan Ganda Besar -->
                <div class="mv-card" style="padding: 30px 26px; border-radius: 26px; background: #FFFFFF; color: var(--text-dark); box-shadow: 0 20px 50px rgba(24,24,27,0.26); border: 2px solid rgba(255,255,255,0.7);">
                    <div style="text-align:center; margin-bottom: 22px;">
                        <span id="dq-q-chip" class="badge-pill badge-purple-soft" style="font-size: 11.5px; margin-bottom: 10px; display:inline-block;">
                            Pertanyaan 1 dari 5
                        </span>
                        <h2 id="dq-question-text" style="font-size: 24px; font-weight: 800; color: var(--text-dark); line-height: 1.35; margin: 0;">
                            Berapakah KPK dari 4 dan 6?
                        </h2>
                    </div>

                    <!-- 3 Tombol Pilihan Ganda Besar (A, B, C) dirender oleh JavaScript -->
                    <div id="dq-options-container" style="display:flex; flex-direction:column; gap: 14px; margin-bottom: 20px;"></div>

                    <!-- Banner Feedback Benar (+10 XP) / Salah -->
                    <div id="dq-feedback-box" class="hidden" style="display:none; padding: 14px 18px; border-radius: 16px; font-size: 14px; font-weight: 800; margin-bottom: 18px; text-align:center;"></div>

                    <!-- Tombol "Lanjut" (Muncul setelah siswa memilih jawaban) -->
                    <button type="button" id="dq-next-btn" onclick="nextDuolingoQuestion()" class="btn btn-primary hidden" style="display:none; width: 100%; padding: 15px; font-size: 15.5px; font-weight: 800; border-radius: 16px; box-shadow: 0 6px 18px rgba(99,68,232,0.35);">
                        Lanjut ➔
                    </button>
                </div>
            </div>


            <!-- ===============================================================
                 STAGE 2: LAYAR "KUIS SELESAI!" (SETELAH 5 SOAL SELESAI)
                 =============================================================== -->
            <div id="dq-finish-stage" class="hidden" style="display:none;">
                <div class="mv-card" style="padding: 40px 28px; border-radius: 28px; text-align:center; background: #FFFFFF; color: var(--text-dark); box-shadow: 0 24px 56px rgba(24,24,27,0.3);">
                    <div style="width: 110px; height: 110px; border-radius: 50%; background: #FFFBEB; border: 4px solid #FFCE47; font-size: 56px; display:flex; align-items:center; justify-content:center; margin: 0 auto 18px; box-shadow: 0 10px 26px rgba(255,206,71,0.35);">
                        🏆
                    </div>

                    <span class="badge-pill badge-yellow" style="font-size: 12px; font-weight: 800; margin-bottom: 10px; display:inline-block;">
                        🎉 Level 1 Selesai!
                    </span>
                    <h1 style="font-size: 32px; font-weight: 800; color: var(--text-dark); margin: 0 0 8px 0;">
                        Kuis Selesai!
                    </h1>
                    <p id="dq-finish-subtitle" style="font-size: 14px; color: var(--text-muted); margin: 0 0 26px 0;">
                        Keren sekali! Semua 5 soal berhasil kamu selesaikan.
                    </p>

                    <!-- Ringkasan Total Skor, XP Didapat, & Bonus Koin -->
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 14px; margin-bottom: 28px;">
                        <div class="mv-card" style="padding: 18px 14px; background: #F5F3FF; border: 1.5px solid #DDD6FE;">
                            <div style="font-size: 12px; font-weight: 700; color: var(--text-muted); margin-bottom: 4px;">Total Skor</div>
                            <div id="dq-final-score" style="font-size: 28px; font-weight: 800; color: var(--primary);">100</div>
                            <div id="dq-final-correct" style="font-size: 12px; font-weight: 700; color: #4C1D95;">5 dari 5 Benar</div>
                        </div>

                        <div class="mv-card" style="padding: 18px 14px; background: #ECFDF5; border: 1.5px solid #A7F3D0;">
                            <div style="font-size: 12px; font-weight: 700; color: var(--text-muted); margin-bottom: 4px;">XP Didapat</div>
                            <div id="dq-final-xp" style="font-size: 28px; font-weight: 800; color: #059669;">+50 XP</div>
                            <div style="font-size: 12px; font-weight: 700; color: #065F46;">Tersimpan ke Profil</div>
                        </div>

                        <div class="mv-card" style="padding: 18px 14px; background: #FFFBEB; border: 1.5px solid #FDE68A;">
                            <div style="font-size: 12px; font-weight: 700; color: var(--text-muted); margin-bottom: 4px;">Bonus Koin</div>
                            <div id="dq-final-coins" style="font-size: 28px; font-weight: 800; color: #B45309;">+20 🪙</div>
                            <div style="font-size: 12px; font-weight: 700; color: #92400E;">Hadiah Penyelesaian</div>
                        </div>
                    </div>

                    <div style="display:flex; gap: 12px; flex-wrap:wrap;">
                        <button type="button" onclick="replayCurrentDuolingoQuiz()" class="btn btn-outline" style="flex:1; min-width: 160px; padding: 14px; font-size: 14px; font-weight: 800; border-radius: 14px;">
                            🔄 Main Lagi
                        </button>
                        <button type="button" onclick="finishDuolingoQuizToDashboard()" class="btn btn-primary" style="flex:2; min-width: 200px; padding: 14px; font-size: 15px; font-weight: 800; border-radius: 14px; box-shadow: 0 8px 20px rgba(99,68,232,0.35);">
                            Kembali ke Dashboard 🏠
                        </button>
                    </div>
                </div>
            </div>

        </div>
    </section>
`;
