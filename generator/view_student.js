// generator/view_student.js
// 3. DASHBOARD SISWA (05 · DUNIA BELAJAR): PERINGATAN LIVE CLASS DI DEPAN, HERO LAVENDER, JALUR BELAJAR PER MATERI (MATERI, VIDEO, LATIHAN, KUIS)
module.exports = `
    <!-- =========================================================================
         VIEW 3: DASHBOARD SISWA (05 · DUNIA BELAJAR — PERSIS SCREENSHOT 5)
         ========================================================================= -->
    <section id="view-student" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <!-- Topbar Siswa: Brand, Menu Tengah & Gamifikasi Kanan Atas -->
        <header class="topbar" style="position: sticky; top: 0; z-index: 100;">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('student')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                </div>

                <!-- Menu Tengah Siswa -->
                <nav class="nav-pills" style="margin: 0; gap: 8px;">
                    <button type="button" onclick="switchView('student')" class="nav-pill">
                        Beranda
                    </button>
                    <button type="button" onclick="switchView('student')" class="nav-pill active">
                        Duniaku
                    </button>
                    <button type="button" onclick="switchView('profile')" class="nav-pill">
                        Pencapaian
                    </button>
                </nav>

                <!-- Header Gamifikasi Kanan Atas (Duolingo Style: Kelas, Api, XP, Koin, Profil) -->
                <div style="display:flex; align-items:center; gap: 10px; flex-wrap:wrap;">
                    <!-- Bendera Kelas -->
                    <div class="badge-pill" style="background:#EEF2FF; border:1px solid #C7D2FE; color:#3730A3; font-weight:800; font-size:12px; display:flex; align-items:center; gap:6px;">
                        <span id="student-header-grade">Kelas 5 SD</span>
                    </div>

                    <!-- Api Streak -->
                    <div class="badge-pill" style="background:#FFFBEB; border:1px solid #FDE68A; color:#B45309; font-weight:800; font-size:12.5px; display:flex; align-items:center; gap:5px;" title="Streak Belajar Beruntun">
                        <span style="font-size:14px;">🔥</span>
                        <span id="student-header-streak">5</span>
                    </div>

                    <!-- XP -->
                    <div class="badge-pill" style="background:#F5F3FF; border:1px solid #DDD6FE; color:var(--primary); font-weight:800; font-size:12.5px; display:flex; align-items:center; gap:5px;" title="Total XP Pengalaman">
                        <span style="font-size:14px;">⚡</span>
                        <span id="student-header-xp">1500 XP</span>
                    </div>

                    <!-- Koin -->
                    <div class="badge-pill" style="background:#FEFCE8; border:1px solid #FEF08A; color:#A16207; font-weight:800; font-size:12.5px; display:flex; align-items:center; gap:5px;" title="Koin Hadiah Kuis">
                        <span style="font-size:14px;">🪙</span>
                        <span id="student-header-coins">140</span>
                    </div>

                    <!-- Avatar Profil (Klik untuk membuka Halaman Profil) -->
                    <div onclick="switchView('profile')" id="student-topbar-avatar" style="width: 38px; height: 38px; border-radius: 50%; background: var(--primary); color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 18px; cursor: pointer; border: 2px solid #FFCE47; box-shadow: 0 2px 8px rgba(0,0,0,0.15);" title="Buka Profil Saya">
                        🦉
                    </div>
                </div>
            </div>
        </header>

        <main class="container" style="padding-top: 24px; padding-bottom: 80px;">

            <!-- =========================================================================
                 BAGIAN DEPAN: PERINGATAN SESI LIVE CLASS ZOOM (SEPERTI PERINGATAN)
                 ========================================================================= -->
            <div id="student-live-alert-banner" style="background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%); color: #FFFFFF; border-radius: 20px; padding: 18px 24px; margin-bottom: 24px; box-shadow: 0 10px 25px rgba(30,27,75,0.22); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; border-left: 6px solid #FFCE47;">
                <div style="display:flex; align-items:center; gap: 16px;">
                    <div style="width: 48px; height: 48px; border-radius: 50%; background: #EF4444; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 24px; box-shadow: 0 4px 14px rgba(239,68,68,0.45);">
                        📹
                    </div>
                    <div>
                        <div style="display:flex; align-items:center; gap: 8px; margin-bottom: 3px; flex-wrap:wrap;">
                            <span class="badge-pill badge-yellow" style="font-size: 10px; font-weight:800;">🔔 Peringatan Sesi Live Class</span>
                            <span style="font-size: 11.5px; color: #FDE68A;">Sabtu, 6 Desember 2026 · Pkl 09:00 - 10:15 WIB</span>
                            <span id="student-plan-badge-tag" class="badge-pill badge-purple-soft" style="font-size: 10px;">Paket Free</span>
                        </div>
                        <h2 style="font-size: 16.5px; font-weight: 800; margin: 0 0 2px 0; color: #FFFFFF;">
                            Live Class Zoom: Kupas Tuntas Soal Cerita KPK &amp; FPB
                        </h2>
                        <div style="font-size: 12px; color: #C7D2FE;">
                            Bersama Fasilitator <strong style="color: #FFCE47;">Kak Farhana Wahidiyah</strong> · Bimbingan langsung tatap muka secara interaktif.
                        </div>
                    </div>
                </div>

                <div style="display:flex; gap: 10px; align-items:center;">
                    <button type="button" onclick="handleStudentZoomClick()" class="btn btn-yellow" style="padding: 10px 24px; font-size: 13px; font-weight: 800; border-radius: 999px; box-shadow: 0 4px 14px rgba(255,206,71,0.35);">
                        Gabung Sesi Live Zoom ↗
                    </button>
                </div>
            </div>


            <!-- =========================================================================
                 HERO GRID DUNIA BELAJAR (SCREENSHOT 5)
                 ========================================================================= -->
            <div class="dunia-hero-grid" style="margin-bottom: 28px;">
                <!-- Kotak Kiri: Lavender Hero Banner -->
                <div class="dunia-lavender-hero">
                    <div>
                        <h1 style="font-size: 28px; font-weight: 800; margin-bottom: 6px; color: var(--text-dark);">
                            Siap menjelajah hari ini, <span id="student-welcome-name">Alya</span>?
                        </h1>
                        <div id="dunia-sub-world" style="font-size: 13.5px; font-weight: 800; color: var(--primary); margin-bottom: 12px;">
                            Dunia 2 · Zona Petualang
                        </div>
                        <p style="font-size: 13px; color: #4B5563; margin: 0;">
                            Mulai dari satu misi kecil. Kamu pasti bisa!
                        </p>
                    </div>

                    <!-- Maskot Planet Tersenyum (SVG Asli) -->
                    <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
                        <circle cx="55" cy="55" r="44" fill="#9D85F6"/>
                        <circle cx="55" cy="55" r="30" fill="#FFCE47"/>
                        <path d="M18 62C16 74 36 80 62 72C88 64 98 50 94 40" stroke="#EDE9FE" stroke-width="4.5" stroke-linecap="round"/>
                        <circle cx="48" cy="51" r="2.5" fill="#18181B"/>
                        <circle cx="62" cy="51" r="2.5" fill="#18181B"/>
                        <path d="M51 59C53 63 57 63 59 59" stroke="#18181B" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </div>

                <!-- Kotak Kanan: Yellow Box Langkah Pertamamu -->
                <div class="dunia-yellow-box">
                    <div style="font-size: 13px; font-weight: 700; margin-bottom: 6px;">Langkah pertamamu</div>
                    <div style="font-size: 34px; font-weight: 800; line-height: 1.1; margin-bottom: 8px;">15 menit</div>
                    <p style="font-size: 12px; color: #374151; margin: 0;">Cukup satu misi kecil hari ini.</p>
                </div>
            </div>


            <!-- =========================================================================
                 MAIN LAYOUT: JALUR BELAJARMU (PER MATERI) & SIDEBAR KANAN
                 ========================================================================= -->
            <div class="dash-main-grid">

                <!-- KOLOM KIRI: JALUR BELAJARMU BERDASARKAN MATERI (DUOLINGO PER-MATERI PATH) -->
                <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px; flex-wrap:wrap; gap:10px;">
                        <div>
                            <h2 style="font-size: 22px; font-weight: 800; margin-bottom: 4px; color: var(--text-dark);">
                                Jalur belajarmu 🗺️
                            </h2>
                            <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
                                Materi saat ini: <strong style="color:var(--primary);" id="active-materi-name">Materi 2 · KPK &amp; FPB Soal Cerita</strong>
                            </p>
                        </div>

                        <!-- Selector Pilihan Materi / Level Duolingo -->
                        <div class="nav-pills" style="margin: 0; gap: 6px;">
                            <button type="button" onclick="selectActiveMaterial(1)" id="mat-tab-btn-1" class="nav-pill">
                                1. Pecahan ✓
                            </button>
                            <button type="button" onclick="selectActiveMaterial(2)" id="mat-tab-btn-2" class="nav-pill active">
                                2. KPK &amp; FPB ⭐
                            </button>
                            <button type="button" onclick="selectActiveMaterial(3)" id="mat-tab-btn-3" class="nav-pill">
                                3. Bangun Ruang 🔒
                            </button>
                        </div>
                    </div>


                    <!-- =========================================================================
                         KONTEN JALUR DUOLINGO PER-MATERI:
                         Di dalam setiap Materi ada 4 Bagian Lengkap:
                         1. 📖 Materi Konsep & Cerita
                         2. ▶️ Video Pembelajaran Eksklusif Fasilitator
                         3. 💡 Latihan Tantangan
                         4. 🎮 Kuis Harian Evaluasi
                         ========================================================================= -->

                    <!-- 3 KARTU UTAMA MATERI (PERSIS SCREENSHOT 5) -->
                    <div class="path-3-cards" style="margin-bottom: 24px;">

                        <!-- KARTU 1: MISI PERTAMAMU (BACA CERITA & KONSEP MATERI) -->
                        <div class="journey-tall-card" style="background: #DFD3FF;">
                            <div>
                                <div style="width:42px; height:42px; border-radius:50%; background:rgba(255,255,255,0.75); display:flex; align-items:center; justify-content:center; font-size:18px; margin-bottom: 44px;">
                                    📖
                                </div>
                                <h3 style="font-size: 21px; font-weight: 800; line-height: 1.2;">
                                    Misi<br><span class="serif-accent">Pertamamu</span>
                                </h3>
                                <p style="font-size: 12px; color: #374151; margin-top: 8px;" id="card-materi-desc">
                                    Belajar lewat gambar dan cerita. 15 menit.
                                </p>
                            </div>
                            <button type="button" onclick="openReadingModal()" class="btn btn-primary" style="width:100%; margin-top: 16px;">
                                Mulai misi
                                <span class="arrow-circle">↗</span>
                            </button>
                        </div>

                        <!-- KARTU 2: LATIHAN SERU (TANTANGAN LATIHAN MANDIRI) -->
                        <div class="journey-tall-card" style="background: var(--primary); color: #FFFFFF;">
                            <div>
                                <div style="width:42px; height:42px; border-radius:50%; background:rgba(255,255,255,0.2); display:flex; align-items:center; justify-content:center; font-size:18px; margin-bottom: 44px;">
                                    💡
                                </div>
                                <h3 style="font-size: 21px; font-weight: 800; line-height: 1.2;">
                                    Latihan<br><span class="serif-accent">Seru</span>
                                </h3>
                                <p style="font-size: 12px; color: #EDE9FE; margin-top: 8px;">
                                    Latihan kecil untuk melatih percaya diri.
                                </p>
                            </div>
                            <button type="button" onclick="openExerciseModal()" class="btn btn-white" style="width:100%; margin-top: 16px;">
                                Coba latihan
                                <span class="arrow-circle arrow-circle-purple">↗</span>
                            </button>
                        </div>

                        <!-- KARTU 3: KUIS HARIAN (UJI PEMAHAMAN DAPAT XP & KOIN) -->
                        <div class="journey-tall-card" style="background: var(--yellow);">
                            <div>
                                <div style="width:42px; height:42px; border-radius:50%; background:rgba(255,255,255,0.65); display:flex; align-items:center; justify-content:center; font-size:18px; margin-bottom: 44px;">
                                    🎮
                                </div>
                                <h3 style="font-size: 21px; font-weight: 800; line-height: 1.2;">
                                    Kuis<br><span class="serif-accent">Harian</span>
                                </h3>
                                <p style="font-size: 12px; color: #374151; margin-top: 8px;">
                                    Uji pemahamanmu dengan kuis yang seru.
                                </p>
                            </div>
                            <button type="button" onclick="openQuizModal(state.currentMaterialId)" class="btn btn-outline" style="width:100%; margin-top: 16px; background:#FFFFFF; border-color:#FFFFFF;">
                                Coba kuis
                                <span class="arrow-circle">↗</span>
                            </button>
                        </div>

                    </div>


                    <!-- =========================================================================
                         KARTU VIDEO PEMBELAJARAN EKSKLUSIF (BAGIAN DARI ALUR MATERI)
                         ========================================================================= -->
                    <div class="mv-card" style="padding: 22px 26px; border: 2px solid var(--primary-border); background: #FAF5FF; margin-bottom: 24px; border-radius: 20px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                            <div style="display:flex; align-items:center; gap: 16px;">
                                <div style="width: 50px; height: 50px; border-radius: 50%; background: #EF4444; color: #FFFFFF; display:flex; align-items:center; justify-content:center; font-size: 22px; box-shadow: 0 4px 12px rgba(239,68,68,0.35);">
                                    ▶️
                                </div>
                                <div>
                                    <span class="badge-pill badge-yellow" style="font-size:10px; margin-bottom:3px;">Video Eksklusif Premium</span>
                                    <h3 style="font-size: 16px; font-weight: 800; margin: 0; color: var(--text-dark);" id="materi-video-card-title">
                                        Video Pembahasan: Trik Cepat Soal Cerita KPK &amp; FPB
                                    </h3>
                                    <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                                        Dipandu oleh: <strong style="color:var(--primary);" id="materi-video-host-name">Kak Farhana Wahidiyah</strong> · Durasi: 12 Menit
                                    </div>
                                </div>
                            </div>

                            <div>
                                <button type="button" onclick="handleStudentVideoClick()" class="btn btn-primary" style="padding: 10px 22px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                                    Tonton Video Pembahasan ▶️
                                </button>
                            </div>
                        </div>
                    </div>


                    <!-- =========================================================================
                         TIMELINE STEPPER DETAIL MATERI (PERSIS SCREENSHOT 6 DARI PROTOTYPE ASLI)
                         ========================================================================= -->
                    <div class="mv-card" style="padding: 24px; border-radius: 20px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px;">
                            <h3 style="font-size: 18px; font-weight: 800;" id="timeline-materi-title">Materi 2: KPK &amp; FPB</h3>
                            <span class="badge-pill badge-purple-soft" style="font-size: 11px;">4 Tahap Pembelajaran</span>
                        </div>
                        <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 20px;">
                            Ikuti setiap tahap materi secara bertahap, dari cerita konsep, video, latihan hingga kuis evaluasi.
                        </p>

                        <!-- Tahap 1: Baca Konsep -->
                        <div class="timeline-step" style="display:flex; align-items:center; gap: 14px; padding: 12px 14px; border-radius: 12px; margin-bottom: 8px; background: #F8FAFC;">
                            <div class="step-node-badge node-done" style="width: 32px; height: 32px; border-radius: 50%; background: #10B981; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:14px;">✓</div>
                            <div style="flex:1;">
                                <div style="font-size: 14px; font-weight: 800;">1. Mengenal Konsep &amp; Cerita Matematika</div>
                                <div style="font-size: 11.5px; color: #10B981; font-weight: 700;">Konsep Dasar Selesai Dibaca</div>
                            </div>
                            <button type="button" onclick="openReadingModal()" class="btn btn-outline" style="padding: 5px 14px; font-size: 11.5px;">Baca Ulang</button>
                        </div>

                        <!-- Tahap 2: Video Penjelasan -->
                        <div class="timeline-step" style="display:flex; align-items:center; gap: 14px; padding: 12px 14px; border-radius: 12px; margin-bottom: 8px; background: #F8FAFC;">
                            <div class="step-node-badge node-done" style="width: 32px; height: 32px; border-radius: 50%; background: #6366F1; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:14px;">▶</div>
                            <div style="flex:1;">
                                <div style="font-size: 14px; font-weight: 800;">2. Tonton Video Pembahasan Fasilitator</div>
                                <div style="font-size: 11.5px; color: var(--primary); font-weight: 700;">Video Siap Diputar</div>
                            </div>
                            <button type="button" onclick="handleStudentVideoClick()" class="btn btn-outline" style="padding: 5px 14px; font-size: 11.5px;">Putar Video</button>
                        </div>

                        <!-- Tahap 3: Latihan Tantangan -->
                        <div class="timeline-step" style="display:flex; align-items:center; gap: 14px; padding: 14px; border-radius: 14px; margin-bottom: 8px; background: #FAF5FF; border: 1.5px solid #E9D5FF;">
                            <div class="step-node-badge node-current" style="width: 32px; height: 32px; border-radius: 50%; background: var(--primary); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:14px;">3</div>
                            <div style="flex:1;">
                                <span class="badge-pill badge-yellow" style="font-size:9.5px; margin-bottom:2px;">Sedang Dipelajari</span>
                                <div style="font-size: 14.5px; font-weight: 800;">3. Latihan Soal Bertingkat</div>
                                <div style="font-size: 11.5px; color: var(--text-muted);">Latihan pemahaman dengan petunjuk penyelesaian</div>
                            </div>
                            <button type="button" onclick="openExerciseModal()" class="btn btn-primary" style="padding: 6px 16px; font-size: 12px; font-weight:800;">Coba Latihan ↗</button>
                        </div>

                        <!-- Tahap 4: Kuis Evaluasi -->
                        <div class="timeline-step" style="display:flex; align-items:center; gap: 14px; padding: 12px 14px; border-radius: 12px; background: #F8FAFC;">
                            <div class="step-node-badge node-pending" style="width: 32px; height: 32px; border-radius: 50%; background: #FFCE47; color:#18181B; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:14px;">⭐</div>
                            <div style="flex:1;">
                                <div style="font-size: 14px; font-weight: 800;">4. Kuis Evaluasi &amp; Umpan Balik</div>
                                <div style="font-size: 11.5px; color: var(--text-muted);">Hadiah: +50 XP &amp; +20 Koin Emas</div>
                            </div>
                            <button type="button" onclick="openQuizModal(state.currentMaterialId)" class="btn btn-yellow" style="padding: 5px 14px; font-size: 11.5px; font-weight:800;">Mulai Kuis</button>
                        </div>
                    </div>

                </div>


                <!-- KOLOM KANAN: SIDEBAR DARI SCREENSHOT 5 ("BELAJARMU, RITMEMU", MISI HARIAN & LENCANA) -->
                <div style="display: flex; flex-direction: column; gap: 20px;">

                    <!-- KARTU 1: BELAJARMU, RITMEMU (PERSIS SCREENSHOT 5) -->
                    <div class="mv-card" style="padding: 28px 24px; text-align: center; border-radius: 24px;">
                        <h2 style="font-size: 22px; font-weight: 800; margin-bottom: 12px; color: var(--text-dark); line-height: 1.2;">
                            Belajarmu,<br>ritmemu.
                        </h2>

                        <!-- Maskot Kalender 15 Tersenyum (SVG Asli) -->
                        <div style="margin: 16px 0;">
                            <svg width="120" height="110" viewBox="0 0 120 110" fill="none">
                                <circle cx="60" cy="55" r="42" fill="#F3EEFF"/>
                                <circle cx="22" cy="26" r="7" fill="#FFCE47"/>
                                <circle cx="98" cy="82" r="5" fill="#FFCE47"/>
                                <!-- Tangan Kalender -->
                                <path d="M32 55C24 55 24 72 34 72" stroke="#FFCE47" stroke-width="4" stroke-linecap="round"/>
                                <path d="M88 55C96 55 96 72 86 72" stroke="#FFCE47" stroke-width="4" stroke-linecap="round"/>
                                <!-- Badan Kalender -->
                                <rect x="33" y="28" width="54" height="56" rx="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
                                <path d="M33 38C33 32 38 28 44 28H76C82 28 87 32 87 38V42H33V38Z" fill="#FFCE47"/>
                                <rect x="44" y="23" width="5" height="10" rx="2" fill="#DDD6FE"/>
                                <rect x="71" y="23" width="5" height="10" rx="2" fill="#DDD6FE"/>
                                <text x="60" y="62" text-anchor="middle" fill="#6344E8" font-size="18" font-weight="800">15</text>
                                <circle cx="50" cy="70" r="2" fill="#18181B"/>
                                <circle cx="70" cy="70" r="2" fill="#18181B"/>
                                <path d="M56 71C58 74 62 74 64 71" stroke="#6344E8" stroke-width="1.5" stroke-linecap="round"/>
                            </svg>
                        </div>

                        <p style="font-size: 12.5px; color: var(--text-muted); line-height: 1.5; margin-bottom: 20px;">
                            Tak apa kalau belum langsung bisa. Pelajari, coba, lalu coba lagi.
                        </p>

                        <div>
                            <button type="button" onclick="switchView('onboard-1')" style="background:none; border:none; color:var(--primary); font-size:13px; font-weight:800; cursor:pointer;">
                                Ubah kelas
                            </button>
                        </div>
                    </div>


                    <!-- KARTU 2: MISI HARIAN (DUOLINGO DAILY QUESTS) -->
                    <div class="mv-card" style="padding: 22px; border-radius: 20px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 14px;">
                            <h3 style="font-size: 15px; font-weight: 800; margin: 0;">Misi Harian 🎯</h3>
                            <span style="font-size: 11px; color: var(--text-muted);">Reset 24 Jam</span>
                        </div>

                        <!-- Misi 1 -->
                        <div style="margin-bottom: 12px;">
                            <div style="display:flex; justify-content:space-between; font-size: 12px; font-weight: 700; margin-bottom: 4px;">
                                <span>⚡ Dapatkan 10 XP</span>
                                <span style="color: #10B981;">10 / 10 XP ✓</span>
                            </div>
                            <div style="height: 8px; background: #F1EFFB; border-radius: 999px; overflow: hidden;">
                                <div style="width: 100%; height: 100%; background: #10B981; border-radius: 999px;"></div>
                            </div>
                        </div>

                        <!-- Misi 2 -->
                        <div style="margin-bottom: 12px;">
                            <div style="display:flex; justify-content:space-between; font-size: 12px; font-weight: 700; margin-bottom: 4px;">
                                <span>⏱️ Belajar 3 Menit</span>
                                <span style="color: #10B981;">3 / 3 Menit ✓</span>
                            </div>
                            <div style="height: 8px; background: #F1EFFB; border-radius: 999px; overflow: hidden;">
                                <div style="width: 100%; height: 100%; background: #10B981; border-radius: 999px;"></div>
                            </div>
                        </div>

                        <!-- Misi 3 -->
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size: 12px; font-weight: 700; margin-bottom: 4px;">
                                <span>⭐ Selesaikan 1 Kuis</span>
                                <span style="color: var(--primary);">0 / 1 Selesai</span>
                            </div>
                            <div style="height: 8px; background: #F1EFFB; border-radius: 999px; overflow: hidden;">
                                <div style="width: 0%; height: 100%; background: var(--primary); border-radius: 999px;"></div>
                            </div>
                        </div>
                    </div>


                    <!-- KARTU 3: LENCANA KOLEKSI -->
                    <div class="mv-card" style="padding: 22px; border-radius: 20px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 14px;">
                            <h3 style="font-size: 15px; font-weight: 800; margin: 0;">Lencana Koleksi 🏆</h3>
                            <a href="javascript:void(0)" onclick="switchView('profile')" style="font-size: 11.5px; color: var(--primary); font-weight: 700; text-decoration: none;">Lihat Semua →</a>
                        </div>

                        <div style="display:flex; flex-direction:column; gap: 10px;">
                            <div class="stat-mini-card" style="padding: 10px 14px; border-radius: 14px;">
                                <div class="stat-icon-circle" style="background: #FEF3C7; font-size: 20px;">
                                    🥇
                                </div>
                                <div style="line-height: 1.2;">
                                    <strong style="font-size: 12.5px; color: var(--text-dark); display:block;">Master Pecahan</strong>
                                    <span style="font-size: 10.5px; color: var(--text-muted);">Selesai Materi 1</span>
                                </div>
                            </div>

                            <div class="stat-mini-card" style="padding: 10px 14px; border-radius: 14px;">
                                <div class="stat-icon-circle" style="background: #FEE2E2; font-size: 20px;">
                                    🔥
                                </div>
                                <div style="line-height: 1.2;">
                                    <strong style="font-size: 12.5px; color: var(--text-dark); display:block;">Streak 7 Hari</strong>
                                    <span style="font-size: 10.5px; color: var(--text-muted);">Disiplin harian</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>

        </main>
    </section>
`;
