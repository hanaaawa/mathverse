// generator/views_landing.js
// 1. LANDING PAGE (HALAMAN AWAL PUBLIK)
module.exports = `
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
`;
