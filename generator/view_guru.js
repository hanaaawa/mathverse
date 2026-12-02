// generator/view_guru.js
// 6. PANEL FASILITATOR (3 ORANG PENDIRI SEBAGAI PENGAJAR: MOURIN, FARHANA, RIFALSYA)
module.exports = `
    <!-- =========================================================================
         VIEW 6A: LOGIN FASILITATOR
         ========================================================================= -->
    <section id="view-guru-login" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('landing')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                    <span class="badge-pill badge-purple-soft" style="font-size: 11px;">Portal Fasilitator</span>
                </div>
                <div>
                    <button type="button" onclick="switchView('landing')" class="btn btn-outline" style="padding: 7px 16px; font-size: 12px;">
                        ← Kembali ke Web Publik
                    </button>
                </div>
            </div>
        </header>

        <main class="container" style="padding: 40px 16px 80px; max-width: 540px;">
            <div class="mv-card" style="padding: 32px 36px;">
                <div style="text-align: center; margin-bottom: 24px;">
                    <div style="font-size: 44px; margin-bottom: 8px;">👩‍🏫</div>
                    <h1 style="font-size: 24px; font-weight: 800; color: var(--text-dark); margin-bottom: 4px;">
                        Login Fasilitator
                    </h1>
                    <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
                        Portal khusus 3 Fasilitator Pengajar Live Class Mathverse.
                    </p>
                </div>

                <form id="form-guru-login" onsubmit="handleGuruLoginSubmit(event)">
                    <div class="form-group">
                        <label class="form-label">Pilih Akun Fasilitator</label>
                        <select id="guru-login-select" class="form-input pill-input" required onchange="handleGuruSelectChange()">
                            <option value="mourin" selected>Kak Mourin Aulia Renata (Fasilitator Kelas 4 SD)</option>
                            <option value="farhana">Kak Farhana Wahidiyah (Fasilitator Kelas 5 SD)</option>
                            <option value="rifalsya">Kak Rifalsya Dwi Putra S (Fasilitator Kelas 6 SD)</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Email Kedinasan</label>
                        <input type="email" id="guru-login-email" class="form-input pill-input" value="mourin@mathverse.id" readonly style="background:#F8FAFC;">
                    </div>

                    <div class="form-group">
                        <label class="form-label">Kata Sandi</label>
                        <div class="pass-wrap">
                            <input type="password" id="guru-login-pass" class="form-input pill-input" value="fasilitator123" placeholder="Masukkan kata sandi" style="padding-right: 84px;" required>
                            <button type="button" id="btn-toggle-guru-pass" onclick="togglePassVisibility('guru-login-pass', 'btn-toggle-guru-pass')" class="pass-toggle-btn">Tampilkan</button>
                        </div>
                    </div>

                    <button type="submit" class="btn btn-primary" style="width: 100%; padding: 13px; font-size: 14px; font-weight: 800; margin-top: 8px;">
                        Masuk ke Dashboard Fasilitator 🚀
                    </button>
                </form>

                <div style="margin-top: 24px; text-align: center; border-top: 1px solid var(--border-light); padding-top: 14px; font-size: 12px;">
                    <a href="javascript:void(0)" onclick="switchView('landing')" style="color: var(--primary); font-weight: 700; text-decoration: none;">
                        ← Kembali ke Beranda Mathverse
                    </a>
                </div>
            </div>
        </main>
    </section>


    <!-- =========================================================================
         VIEW 6B: DASHBOARD FASILITATOR (2 MENU: JADWAL LIVE & PROGRESS SISWA)
         ========================================================================= -->
    <section id="view-guru" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <!-- Topbar Fasilitator -->
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('guru')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                    <span class="badge-pill badge-purple-soft" style="font-size: 11px;">Portal Fasilitator</span>
                </div>

                <div style="display:flex; align-items:center; gap: 14px;">
                    <div style="text-align:right; line-height:1.2;">
                        <div style="font-size:13.5px; font-weight:800; color:var(--text-dark);" id="guru-name-display">Kak Mourin Aulia Renata</div>
                        <div style="font-size:11px; color:var(--primary); font-weight:700;" id="guru-grade-display">Pengajar Kelas 4 SD</div>
                    </div>
                    <button type="button" onclick="switchView('guru-login')" class="btn btn-outline" style="padding: 6px 14px; font-size: 12px; font-weight:700;">
                        Keluar
                    </button>
                </div>
            </div>
        </header>

        <!-- Sub-Navigation Fasilitator (2 Menu Utama) -->
        <div style="background:#FFFFFF; border-bottom: 1px solid var(--border-light); position: sticky; top: 0; z-index: 50;">
            <div class="container" style="display:flex; justify-content:space-between; align-items:center; padding: 10px 16px;">
                <div class="nav-pills" style="margin: 0; gap: 8px;">
                    <button id="guru-tab-btn-jadwal" type="button" onclick="switchGuruSubTab('jadwal')" class="nav-pill active">
                        ▶️ 1. Jadwal &amp; Link YouTube
                    </button>
                    <button id="guru-tab-btn-progress" type="button" onclick="switchGuruSubTab('progress')" class="nav-pill">
                        📊 2. Progress Siswa
                    </button>
                </div>

                <div>
                    <span class="badge-pill badge-yellow" id="guru-status-pill">Sesi Aktif: 2x Seminggu</span>
                </div>
            </div>
        </div>

        <main class="container" style="padding: 28px 16px 80px; max-width: 960px;">

            <!-- Sapaan Personal Fasilitator Sesuai Prompt: 'Halo, Kak Mourin! Anda mengampu Kelas 4' -->
            <div style="background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%); color:#FFFFFF; border-radius: 20px; padding: 22px 28px; margin-bottom: 24px; box-shadow: 0 8px 24px rgba(30,27,75,0.25); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
                <div>
                    <span class="badge-pill badge-yellow" style="margin-bottom:8px;">Ruang Kerja Fasilitator</span>
                    <h1 style="font-size: 22px; font-weight: 800; margin-bottom: 4px;" id="guru-banner-greeting">
                        Halo, Kak Mourin! Anda mengampu Kelas 4 SD
                    </h1>
                    <p style="font-size: 13px; color: #C7D2FE; margin: 0; max-width: 640px;">
                        Fokus mengelola <strong>Link Video YouTube</strong> pembahasan materi untuk siswa Anda. Link Zoom Live Class diatur oleh Admin (Read-Only), dan pantau progress nilai kuis serta kehadiran siswa di tab Progress Siswa.
                    </p>
                </div>
                <div>
                    <div style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 14px; padding: 10px 18px; text-align:center;">
                        <span style="font-size: 11px; color: #C7D2FE; display:block;">STATUS VERIFIKASI</span>
                        <strong style="color: #34D399; font-size: 13px;">✓ Terverifikasi Admin</strong>
                    </div>
                </div>
            </div>


            <!-- ==================== MENU 1: JADWAL LIVE (ZOOM READ-ONLY) & LINK YOUTUBE MATERI ==================== -->
            <div id="guru-subpage-jadwal">
                <!-- BAGIAN A: KELOLA LINK VIDEO YOUTUBE PER BAB MATERI (TERHUBUNG KE TOMBOL VIDEO SISWA) -->
                <div class="mv-card" style="padding: 24px; margin-bottom: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom: 16px;">
                        <div>
                            <span class="badge-pill badge-yellow" style="margin-bottom:4px;">Terhubung ke Dashboard Siswa</span>
                            <h2 style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin: 0 0 4px 0;">
                                ▶️ Kelola Link Video YouTube Materi (<span id="guru-materi-class-tag">Kelas 4 SD</span>)
                            </h2>
                            <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">
                                Masukkan URL YouTube untuk setiap bab materi. Saat siswa mengklik tombol <strong>"🎬 Video"</strong> di dashboardnya, browser akan langsung membuka link YouTube yang Anda simpan di sini!
                            </p>
                        </div>
                    </div>

                    <div id="guru-materi-youtube-container" style="display:flex; flex-direction:column; gap:12px;">
                        <!-- Rendered dynamically via state.materiVideos -->
                    </div>
                </div>

                <!-- BAGIAN B: JADWAL LIVE CLASS DARI ADMIN (LINK ZOOM READ-ONLY) -->
                <div class="mv-card" style="padding: 24px; margin-bottom: 24px;">
                    <div style="margin-bottom: 16px;">
                        <span class="badge-pill badge-purple-soft" style="margin-bottom:4px;">Jadwal Mingguan (2x Seminggu) · Diatur Admin</span>
                        <h2 style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin: 0 0 4px 0;">
                            📹 Jadwal Live Class dari Admin
                        </h2>
                        <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">
                            <strong>Tautan Zoom Meeting bersifat Read-Only</strong> karena diatur langsung oleh Admin. Anda cukup menginput atau memperbarui <strong>Link Video YouTube Pembahasan</strong> untuk setiap sesi.
                        </p>
                    </div>

                    <!-- Container Kartu Jadwal Fasilitator -->
                    <div id="guru-schedules-cards-container" style="display:flex; flex-direction:column; gap:16px;">
                        <!-- Rendered dynamically via state.liveSessions -->
                    </div>
                </div>
            </div>


            <!-- ==================== MENU 2: PROGRESS SISWA (PROGRESS BAR NILAI KUIS & KEHADIRAN LIVE) ==================== -->
            <div id="guru-subpage-progress" style="display:none;">
                <div class="mv-card" style="padding: 24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px; flex-wrap:wrap; gap:12px;">
                        <div>
                            <span class="badge-pill badge-yellow" style="margin-bottom:4px;">Pantauan Nilai &amp; Kehadiran</span>
                            <h2 style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin: 0 0 4px 0;">
                                📊 Progress Siswa Binaan
                            </h2>
                            <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">
                                Daftar siswa sesuai kelas yang Anda ampu beserta <strong>progress bar nilai kuis</strong> dan <strong>status kehadiran Live Class (Hadir / Tidak Hadir)</strong>.
                            </p>
                        </div>
                        <div style="display:flex; gap: 8px; align-items:center;">
                            <span class="badge-pill badge-purple-soft" id="guru-progress-class-tag">Kelas 4 SD</span>
                            <button type="button" onclick="renderFacilitatorPortal(); showToast('Data progress siswa telah diperbarui!')" class="btn btn-outline" style="padding: 6px 12px; font-size: 11.5px;">
                                🔄 Refresh
                            </button>
                        </div>
                    </div>

                    <div style="overflow-x:auto;">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Nama Siswa</th>
                                    <th>Paket</th>
                                    <th style="min-width: 230px;">Progress Nilai Kuis</th>
                                    <th>Rata-rata</th>
                                    <th>Status Kehadiran Live Class</th>
                                </tr>
                            </thead>
                            <tbody id="guru-students-tbody">
                                <!-- Populated dynamically based on current facilitator class -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

        </main>
    </section>
`;
