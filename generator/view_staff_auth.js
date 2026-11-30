// generator/view_staff_auth.js
// Login Khusus Portal Admin & Fasilitator (Link Terpisah)
module.exports = `
    <!-- =========================================================================
         VIEW KHUSUS: LOGIN PORTAL ADMIN & FASILITATOR (LINK TERPISAH)
         ========================================================================= -->
    <section id="view-staff-login" style="display:block;">
        <header class="topbar">
            <div class="topbar-inner">
                <div style="display:flex; align-items:center; gap: 10px;">
                    <div class="mv-brand" onclick="switchStaffRole('login')">
                        <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                        <span>Mathverse</span>
                    </div>
                    <span class="badge-pill badge-yellow">Portal Pengelola &amp; Pendidik</span>
                </div>
                <div>
                    <a href="index.html" class="btn btn-outline" style="padding: 7px 16px; font-size: 12px; text-decoration:none;">
                        ← Kembali ke Web Siswa
                    </a>
                </div>
            </div>
        </header>

        <div class="auth-split-layout">
            <!-- Kolom Kiri: Hero Panel Khusus Staf & Admin -->
            <div class="auth-hero-panel" style="background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%);">
                <div>
                    <span class="badge-pill badge-yellow">Internal Management Access</span>
                </div>

                <div style="text-align:center; padding: 24px 0;">
                    <div style="font-size: 72px;">🛡️</div>
                </div>

                <div>
                    <h2 style="font-size: 24px; font-weight: 800; line-height: 1.25; margin-bottom: 8px;">Portal Khusus Administrator &amp; Fasilitator</h2>
                    <p class="serif-accent" style="color: var(--yellow); font-size: 15px; margin-bottom: 10px;">Pengendali jadwal, persetujuan pengajar, dan pelaporan bulanan orang tua.</p>
                    <p style="font-size: 12px; color: #C7D2FE;">Halaman ini diakses melalui tautan khusus. Akun staf dan admin dibuat secara langsung oleh sistem pusat (tidak melayani registrasi publik).</p>
                </div>
            </div>

            <!-- Kolom Kanan: Form Login Khusus Staf / Admin -->
            <div class="mv-card" style="padding: 30px; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                    <div style="margin-bottom: 14px;">
                        <span style="font-size: 11px; font-weight: 800; color: var(--text-muted); text-transform: uppercase;">Pilih Akses Pengelola:</span>
                    </div>

                    <!-- 2 Role Selector Tabs: Super Admin & Fasilitator -->
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 20px;">
                        <button type="button" id="staff-tab-admin" onclick="setStaffLoginRole('admin')" class="btn btn-outline" style="padding: 10px; font-size: 12px; font-weight: 800; border-radius: 12px; background: var(--primary); color: #FFFFFF; border-color: var(--primary);">
                            🛡️ Super Admin
                        </button>
                        <button type="button" id="staff-tab-guru" onclick="setStaffLoginRole('guru')" class="btn btn-outline" style="padding: 10px; font-size: 12px; font-weight: 800; border-radius: 12px;">
                            👩‍🏫 Fasilitator Guru
                        </button>
                    </div>

                    <h1 id="staff-login-heading" style="font-size: 24px; font-weight: 800; margin-bottom: 4px;">Super Administrator</h1>
                    <p id="staff-login-subheading" style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 20px;">
                        Akses penuh pengelolaan jadwal live class, approval guru, verifikasi video, dan laporan bulanan orang tua.
                    </p>

                    <form id="form-staff-login" onsubmit="handleStaffLoginSubmit(event)">
                        <div class="form-group">
                            <label class="form-label" id="lbl-staff-identifier">Email Kedinasan Administrator</label>
                            <input type="email" id="staff-login-identifier" class="form-input pill-input" value="admin@mathverse.id" placeholder="admin@mathverse.id" required>
                            <span id="hint-staff-identifier" style="font-size: 11px; color: var(--text-muted); display: block; margin-top: 4px;">
                                Kredensial resmi administrator pusat.
                            </span>
                        </div>

                        <div class="form-group">
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <label class="form-label">Kata Sandi</label>
                                <span style="font-size:11px; color:var(--text-muted);">Sistem Otentikasi Staf</span>
                            </div>
                            <div class="pass-wrap">
                                <input type="password" id="staff-login-password" class="form-input pill-input" value="admin123" placeholder="Masukkan kata sandi staf" style="padding-right: 84px;" required>
                                <button type="button" id="staff-login-toggle-btn" onclick="togglePassVisibility('staff-login-password', 'staff-login-toggle-btn')" class="pass-toggle-btn">Tampilkan</button>
                            </div>
                        </div>

                        <button type="submit" id="btn-staff-login-submit" class="btn btn-primary" style="width:100%; padding: 13px; margin-top: 6px; font-size: 13.5px;">
                            Masuk ke Panel Super Admin ↗
                        </button>
                    </form>
                </div>

                <div style="margin-top: 24px; text-align: center; border-top: 1px solid var(--border-light); padding-top: 14px;">
                    <a href="index.html" style="font-size: 12px; color: var(--primary); text-decoration: none; font-weight: 700;">
                        ← Kembali ke Halaman Utama (Siswa &amp; Orang Tua)
                    </a>
                </div>
            </div>
        </div>
    </section>
`;
