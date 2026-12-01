// generator/view_student.js
// =========================================================================
// ALUR 1: DASHBOARD SISWA (GAYA CEREBRUM / LMS — SIDEBAR KIRI + KONTEN KANAN)
// - Sidebar Kiri: Beranda, Materi, Quiz, Live Class, Profil (efek :hover & :active)
// - Beranda (Home): Sambutan (Halo Nama), Banner "Lanjutkan Belajar", & Misi Harian
// - Materi: Daftar lengkap materi (Pecahan, KPK & FPB, Bangun Ruang)
// - Quiz: Arena Quiz Interaktif Mode Game Duolingo
// ALUR 2: QUIZ INTERAKTIF (GAYA DUOLINGO — FULLSCREEN MODE GAME + ANIMASI FADE/SLIDE)
// =========================================================================
module.exports = `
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
                    <button type="button" onclick="openUpgradeModal()" class="btn btn-yellow lms-sidebar-btn" style="width:100%; padding: 10px 14px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">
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
                            <h2 style="font-size: 24px; font-weight: 800; color: #FFFFFF; margin: 0 0 8px 0; line-height: 1.25;">
                                KPK &amp; FPB — Level 1 Petualang
                            </h2>
                            <p style="font-size: 13.5px; color: #E0E7FF; margin: 0 0 16px 0; line-height: 1.5; max-width: 520px;">
                                Kamu hampir menuntaskan bab ini! Yuk lanjutkan Quiz KPK &amp; FPB untuk meraih <strong>+50 XP</strong> dan membuka hadiah koin baru.
                            </p>

                            <!-- Progress Bar Lanjutkan Belajar -->
                            <div style="width: 100%; max-width: 420px; height: 10px; background: rgba(255,255,255,0.22); border-radius: 999px; overflow: hidden; margin-bottom: 20px;">
                                <div id="beranda-continue-bar" style="width: 60%; height: 100%; background: #FFCE47; border-radius: 999px; transition: width 0.4s ease;"></div>
                            </div>

                            <div style="display:flex; gap: 10px; flex-wrap:wrap;">
                                <button type="button" onclick="startDuolingoQuiz('kpk_fpb')" class="btn btn-yellow quiz-action-btn" style="padding: 12px 24px; font-size: 14px; font-weight: 800; border-radius: 14px; box-shadow: 0 6px 18px rgba(255,206,71,0.35);">
                                    Mulai Kuis KPK &amp; FPB 🚀
                                </button>
                                <button type="button" onclick="openMaterialById(2)" class="btn btn-outline quiz-action-btn" style="padding: 12px 20px; font-size: 13.5px; font-weight: 700; border-radius: 14px; background: rgba(255,255,255,0.14); color: #FFFFFF; border-color: rgba(255,255,255,0.4);">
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
                                            <strong style="font-size: 15px; color: var(--text-dark);">Selesaikan 1 Quiz KPK &amp; FPB (5 Soal)</strong>
                                            <span id="mission-quiz-badge" class="badge-pill badge-purple-soft" style="font-size: 11px;">+50 XP</span>
                                        </div>
                                        <div style="width: 100%; height: 8px; background: #F3F4F6; border-radius: 999px; overflow: hidden;">
                                            <div id="mission-quiz-bar" style="width: 20%; height: 100%; background: var(--primary); border-radius: 999px; transition: width 0.35s ease;"></div>
                                        </div>
                                        <div id="mission-quiz-status" style="font-size: 11.5px; color: var(--text-muted); margin-top: 4px;">Target: 0 / 1 Quiz selesai hari ini</div>
                                    </div>
                                </div>
                                <button type="button" onclick="startDuolingoQuiz('kpk_fpb')" class="btn btn-primary quiz-action-btn" style="padding: 10px 18px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">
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
                                        <div id="mission-read-status" style="font-size: 11.5px; color: var(--text-muted); margin-top: 4px;">Buka menu Materi untuk membaca modul Pecahan, KPK &amp; FPB, atau Bangun Ruang</div>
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
                                    <span style="font-size: 11.5px; color: #FEF08A;">Sabtu · Pkl 09:00 - 10:15 WIB</span>
                                </div>
                                <h3 style="font-size: 15.5px; font-weight: 800; margin: 0; color: #FFFFFF;">
                                    Kupas Tuntas Soal Cerita KPK &amp; FPB bersama Kak Farhana
                                </h3>
                            </div>
                        </div>

                        <button type="button" onclick="handleStudentZoomClick()" class="btn btn-yellow quiz-action-btn" style="padding: 10px 20px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                            Gabung Live Zoom ↗
                        </button>
                    </div>
                </div>


                <!-- ===============================================================
                     TAB 2: MATERI (DAFTAR LENGKAP MATERI BELAJAR)
                     =============================================================== -->
                <div id="student-lms-materi" class="hidden" style="display:none;">
                    <div style="margin-bottom: 20px;">
                        <h2 style="font-size: 22px; font-weight: 800; color: var(--text-dark); margin: 0 0 4px 0;">
                            📚 Pustaka Materi Matematika SD
                        </h2>
                        <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
                            Pilih topik materi di bawah ini untuk membaca rangkuman, menonton video pembahasan, atau langsung mengerjakan Quiz.
                        </p>
                    </div>

                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 18px;">
                        <!-- Materi 1: Pecahan -->
                        <div class="mv-card quiz-card-interactive" style="padding: 22px; display:flex; flex-direction:column; justify-content:space-between; gap: 16px; border: 1.5px solid var(--border-light);">
                            <div>
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                                    <div style="width: 52px; height: 52px; border-radius: 14px; background: #FFFBEB; border: 1.5px solid #FDE68A; display:flex; align-items:center; justify-content:center; font-size: 26px;">🍕</div>
                                    <span class="badge-pill badge-yellow" style="font-size: 10.5px;">Modul 1 · Kelas 4 SD</span>
                                </div>
                                <h3 style="font-size: 18px; font-weight: 800; margin: 0 0 6px 0;">Pecahan</h3>
                                <p style="font-size: 12.5px; color: var(--text-muted); margin: 0; line-height: 1.5;">
                                    Pecahan senilai, perbandingan pecahan, dan operasi penjumlahan berpenyebut berbeda.
                                </p>
                            </div>
                            <div style="display:flex; gap: 8px; flex-wrap:wrap;">
                                <button type="button" onclick="openMaterialById(1)" class="btn btn-primary quiz-action-btn" style="flex:1; padding: 10px 12px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">📖 Baca Materi</button>
                                <button type="button" onclick="openVideoById(1)" class="btn btn-outline quiz-action-btn" style="padding: 10px 12px; font-size: 12.5px; font-weight: 700; border-radius: 12px;">🎬 Video</button>
                                <button type="button" onclick="startDuolingoQuiz('pecahan')" class="btn btn-yellow quiz-action-btn" style="padding: 10px 12px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">🎯 Quiz</button>
                            </div>
                        </div>

                        <!-- Materi 2: KPK & FPB -->
                        <div class="mv-card quiz-card-interactive" style="padding: 22px; display:flex; flex-direction:column; justify-content:space-between; gap: 16px; border: 2px solid var(--primary); background: linear-gradient(180deg, #FAF5FF 0%, #FFFFFF 100%);">
                            <div>
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                                    <div style="width: 52px; height: 52px; border-radius: 14px; background: #EDE9FE; border: 1.5px solid #C4B5FD; display:flex; align-items:center; justify-content:center; font-size: 26px;">🔢</div>
                                    <span class="badge-pill badge-purple-soft" style="font-size: 10.5px;">⭐ Modul 2 · Kelas 5 SD</span>
                                </div>
                                <h3 style="font-size: 18px; font-weight: 800; margin: 0 0 6px 0;">KPK &amp; FPB</h3>
                                <p style="font-size: 12.5px; color: var(--text-muted); margin: 0; line-height: 1.5;">
                                    Faktorisasi prima, pohon faktor, serta trik cepat memecahkan soal cerita KPK &amp; FPB.
                                </p>
                            </div>
                            <div style="display:flex; gap: 8px; flex-wrap:wrap;">
                                <button type="button" onclick="openMaterialById(2)" class="btn btn-primary quiz-action-btn" style="flex:1; padding: 10px 12px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">📖 Baca Materi</button>
                                <button type="button" onclick="openVideoById(2)" class="btn btn-outline quiz-action-btn" style="padding: 10px 12px; font-size: 12.5px; font-weight: 700; border-radius: 12px;">🎬 Video</button>
                                <button type="button" onclick="startDuolingoQuiz('kpk_fpb')" class="btn btn-yellow quiz-action-btn" style="padding: 10px 12px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">🎯 Quiz</button>
                            </div>
                        </div>

                        <!-- Materi 3: Bangun Ruang -->
                        <div class="mv-card quiz-card-interactive" style="padding: 22px; display:flex; flex-direction:column; justify-content:space-between; gap: 16px; border: 1.5px solid var(--border-light);">
                            <div>
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                                    <div style="width: 52px; height: 52px; border-radius: 14px; background: #EFF6FF; border: 1.5px solid #BFDBFE; display:flex; align-items:center; justify-content:center; font-size: 26px;">📦</div>
                                    <span class="badge-pill badge-yellow" style="font-size: 10.5px;">Modul 3 · Kelas 6 SD</span>
                                </div>
                                <h3 style="font-size: 18px; font-weight: 800; margin: 0 0 6px 0;">Bangun Ruang</h3>
                                <p style="font-size: 12.5px; color: var(--text-muted); margin: 0; line-height: 1.5;">
                                    Rumus praktis volume kubus, balok, tabung, dan pengenalan sifat bangun ruang 3D.
                                </p>
                            </div>
                            <div style="display:flex; gap: 8px; flex-wrap:wrap;">
                                <button type="button" onclick="openMaterialById(3)" class="btn btn-primary quiz-action-btn" style="flex:1; padding: 10px 12px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">📖 Baca Materi</button>
                                <button type="button" onclick="openVideoById(3)" class="btn btn-outline quiz-action-btn" style="padding: 10px 12px; font-size: 12.5px; font-weight: 700; border-radius: 12px;">🎬 Video</button>
                                <button type="button" onclick="startDuolingoQuiz('bangun_ruang')" class="btn btn-yellow quiz-action-btn" style="padding: 10px 12px; font-size: 12.5px; font-weight: 800; border-radius: 12px;">🎯 Quiz</button>
                            </div>
                        </div>
                    </div>
                </div>


                <!-- ===============================================================
                     TAB 3: QUIZ — JALUR BULAT BERKELOK GAYA DUOLINGO
                     Setiap bulatan = 1 Level berisi 5 Soal Interaktif!
                     =============================================================== -->
                <div id="student-lms-quiz" class="hidden" style="display:none;">

                    <!-- Selector Unit / Bab Materi (Unit 1 Pecahan, Unit 2 KPK & FPB, Unit 3 Bangun Ruang) -->
                    <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap: 12px; margin-bottom: 18px;">
                        <div style="display:flex; gap: 8px; flex-wrap:wrap;">
                            <button type="button" id="duo-unit-tab-pecahan" onclick="selectDuolingoUnit('pecahan')" class="btn btn-outline quiz-action-btn" style="padding: 9px 16px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                                🍕 Unit 1 · Pecahan
                            </button>
                            <button type="button" id="duo-unit-tab-kpk_fpb" onclick="selectDuolingoUnit('kpk_fpb')" class="btn btn-primary quiz-action-btn" style="padding: 9px 16px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                                🔢 Unit 2 · KPK &amp; FPB
                            </button>
                            <button type="button" id="duo-unit-tab-bangun_ruang" onclick="selectDuolingoUnit('bangun_ruang')" class="btn btn-outline quiz-action-btn" style="padding: 9px 16px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                                📦 Unit 3 · Bangun Ruang
                            </button>
                        </div>
                        <span class="badge-pill badge-yellow" style="font-size: 11.5px; font-weight: 800;">⭐ 5 Bulatan · 5 Soal per Bulatan</span>
                    </div>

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
                        <div class="mv-card quiz-card-interactive" style="padding: 22px; border-left: 5px solid var(--primary); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 14px;">
                            <div>
                                <span class="badge-pill badge-yellow" style="font-size: 10.5px; margin-bottom: 4px;">Sabtu · 09:00 - 10:15 WIB</span>
                                <h3 style="font-size: 17px; font-weight: 800; margin: 0 0 4px 0;">Kupas Tuntas Soal Cerita KPK &amp; FPB</h3>
                                <div style="font-size: 12.5px; color: var(--text-muted);">Fasilitator: <strong>Kak Farhana Wahidiyah</strong> · Kelas 5 SD</div>
                            </div>
                            <button type="button" onclick="handleStudentZoomClick()" class="btn btn-primary quiz-action-btn" style="padding: 10px 20px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                                Gabung Live Zoom ↗
                            </button>
                        </div>

                        <div class="mv-card quiz-card-interactive" style="padding: 22px; border-left: 5px solid #FFCE47; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 14px;">
                            <div>
                                <span class="badge-pill badge-purple-soft" style="font-size: 10.5px; margin-bottom: 4px;">Minggu · 10:00 - 11:15 WIB</span>
                                <h3 style="font-size: 17px; font-weight: 800; margin: 0 0 4px 0;">Trik Cepat Pecahan Senilai &amp; Campuran</h3>
                                <div style="font-size: 12.5px; color: var(--text-muted);">Fasilitator: <strong>Kak Mourin Aulia</strong> · Kelas 4 SD</div>
                            </div>
                            <button type="button" onclick="handleStudentZoomClick()" class="btn btn-outline quiz-action-btn" style="padding: 10px 20px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                                Gabung Live Zoom ↗
                            </button>
                        </div>

                        <div class="mv-card quiz-card-interactive" style="padding: 22px; border-left: 5px solid #10B981; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap: 14px;">
                            <div>
                                <span class="badge-pill badge-purple-soft" style="font-size: 10.5px; margin-bottom: 4px;">Minggu · 13:30 - 14:45 WIB</span>
                                <h3 style="font-size: 17px; font-weight: 800; margin: 0 0 4px 0;">Visualisasi Volume Kubus, Balok &amp; Tabung</h3>
                                <div style="font-size: 12.5px; color: var(--text-muted);">Fasilitator: <strong>Kak Firda Nabila</strong> · Kelas 6 SD</div>
                            </div>
                            <button type="button" onclick="handleStudentZoomClick()" class="btn btn-outline quiz-action-btn" style="padding: 10px 20px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                                Gabung Live Zoom ↗
                            </button>
                        </div>
                    </div>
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
`;
