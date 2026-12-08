// generator/view_admin.js
// 5. PANEL ADMIN TERPISAH (LOGIN ADMIN & 3 TABEL: JADWAL LIVE, VERIFIKASI VIDEO, KELOLA USER & ACC PREMIUM)
module.exports = `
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
`;
