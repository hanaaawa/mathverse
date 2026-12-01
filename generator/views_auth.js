// generator/views_auth.js
// 1. HALAMAN MASUK (01), DAFTAR (02), & ONBOARDING (03 PILIH KELAS, 04 SIAP BELAJAR) SESUAI DESAIN PROTOTYPE
module.exports = `
    <!-- =========================================================================
         VIEW 1A: 01 · MASUK — MATHVERSE (SCREENSHOT 1)
         ========================================================================= -->
    <section id="view-login" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('landing')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                </div>
                <div style="font-size: 13px; color: var(--text-muted); font-weight: 600;">
                    Belajar seru untuk kelas 4–6 SD
                </div>
            </div>
        </header>

        <div class="auth-split-layout">
            <!-- Kolom Kiri: Panel Ungu Mathverse dengan Ilustrasi Planet Saturnus Tersenyum -->
            <div class="auth-hero-panel">
                <div>
                    <span class="badge-pill badge-yellow">Untuk petualang kelas 4–6 SD</span>
                </div>

                <div style="text-align:center; padding: 20px 0;">
                    <svg width="210" height="190" viewBox="0 0 210 190" fill="none">
                        <circle cx="105" cy="95" r="74" fill="#7C62F2"/>
                        <circle cx="34" cy="42" r="13" fill="#FFCE47"/>
                        <circle cx="176" cy="144" r="9" fill="#FFCE47"/>
                        <path d="M168 50V62M162 56H174" stroke="#FFCE47" stroke-width="3" stroke-linecap="round"/>
                        <path d="M30 138L38 146M38 138L30 146" stroke="#DDD6FE" stroke-width="2.5" stroke-linecap="round"/>
                        <!-- Planet Kuning -->
                        <circle cx="105" cy="95" r="50" fill="#FFCE47"/>
                        <circle cx="84" cy="74" r="10" fill="#F5B800"/>
                        <circle cx="132" cy="112" r="7" fill="#F5B800"/>
                        <!-- Cincin Saturnus -->
                        <path d="M40 105C36 124 68 134 112 122C156 110 178 88 172 72" stroke="#DDD6FE" stroke-width="7" stroke-linecap="round"/>
                        <!-- Wajah Tersenyum -->
                        <ellipse cx="94" cy="90" rx="3.5" ry="5" fill="#18181B"/>
                        <ellipse cx="116" cy="90" rx="3.5" ry="5" fill="#18181B"/>
                        <path d="M97 102C100 109 110 109 113 102" stroke="#18181B" stroke-width="3" stroke-linecap="round"/>
                    </svg>
                </div>

                <div>
                    <h2 style="font-size: 26px; font-weight: 800; line-height: 1.25; margin-bottom: 8px;">
                        Matematika jadi <span class="serif-accent" style="color: var(--yellow);">petualangan seru.</span>
                    </h2>
                    <p style="font-size: 13px; color: #EDE9FE;">Belajar, bermain, dan tumbuh percaya diri.</p>
                </div>
            </div>

            <!-- Kolom Kanan: Kartu Form Login -->
            <div class="mv-card" style="padding: 36px 32px; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                    <h1 style="font-size: 28px; font-weight: 800; color: var(--text-dark); margin-bottom: 4px;">
                        Selamat Datang Kembali!
                    </h1>
                    <p style="font-size: 13.5px; color: var(--text-muted); margin-bottom: 24px;">
                        Yuk, lanjutkan petualangan belajarmu di Mathverse.
                    </p>

                    <form id="form-login-public" onsubmit="handleLoginSubmit(event)">
                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" id="login-identifier" class="form-input pill-input" placeholder="contoh@gmail.com" autocomplete="email" required>
                        </div>

                        <div class="form-group">
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <label class="form-label">Kata Sandi</label>
                                <button type="button" onclick="openForgotModal()" style="background:none; border:none; color:var(--primary); font-size:12px; font-weight:700; cursor:pointer; margin-bottom:6px;">Lupa kata sandi?</button>
                            </div>
                            <div class="pass-wrap">
                                <input type="password" id="login-password" class="form-input pill-input" placeholder="Masukkan kata sandi" autocomplete="current-password" style="padding-right: 84px;" required>
                                <button type="button" id="btn-toggle-login-pass" onclick="togglePassVisibility('login-password', 'btn-toggle-login-pass')" class="pass-toggle-btn">Tampilkan</button>
                            </div>
                        </div>

                        <div id="login-auth-msg" style="display:none; padding: 10px 14px; border-radius: 12px; font-size: 12.5px; font-weight: 600; margin-bottom: 12px; line-height: 1.45;"></div>

                        <button type="submit" id="btn-login-submit" class="btn btn-primary" style="width: 100%; padding: 13px; font-size: 14px; font-weight: 800; border-radius: 999px; margin-top: 10px;">
                            Masuk
                            <span class="arrow-circle">↗</span>
                        </button>
                    </form>

                    <div style="display:flex; align-items:center; gap: 12px; margin: 20px 0;">
                        <div style="flex:1; height:1px; background:var(--border-light);"></div>
                        <span style="font-size: 12px; color: var(--text-muted);">atau</span>
                        <div style="flex:1; height:1px; background:var(--border-light);"></div>
                    </div>

                    <!-- Tombol Masuk dengan Google Sungguhan (Google OAuth via Supabase) -->
                    <button type="button" onclick="handleGoogleOAuth()" class="btn btn-outline" style="width: 100%; padding: 11px; font-size: 13px; font-weight: 700; display:flex; align-items:center; justify-content:center; gap: 10px; border-radius: 999px;">
                        <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
                        <span>Masuk dengan Google</span>
                    </button>
                </div>

                <div style="margin-top: 26px; text-align: center; border-top: 1px solid var(--border-light); padding-top: 14px; font-size: 13px;">
                    <span style="color: var(--text-muted);">Belum punya akun? </span>
                    <a href="javascript:void(0)" onclick="switchView('register')" style="color: var(--primary); font-weight: 700; text-decoration: none;">
                        Daftar sekarang
                    </a>
                </div>
            </div>
        </div>
    </section>


    <!-- =========================================================================
         VIEW 1B: 02 · DAFTAR — MATHVERSE (SCREENSHOT 2)
         ========================================================================= -->
    <section id="view-register" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('landing')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                </div>
                <div style="font-size: 13px; color: var(--text-muted); font-weight: 600;">
                    Belajar seru untuk kelas 4–6 SD
                </div>
            </div>
        </header>

        <div class="auth-split-layout">
            <!-- Kolom Kiri: Panel Ungu Mathverse dengan Ilustrasi Planet Saturnus Tersenyum -->
            <div class="auth-hero-panel">
                <div>
                    <span class="badge-pill badge-yellow">Untuk petualang kelas 4–6 SD</span>
                </div>

                <div style="text-align:center; padding: 20px 0;">
                    <svg width="210" height="190" viewBox="0 0 210 190" fill="none">
                        <circle cx="105" cy="95" r="74" fill="#7C62F2"/>
                        <circle cx="34" cy="42" r="13" fill="#FFCE47"/>
                        <circle cx="176" cy="144" r="9" fill="#FFCE47"/>
                        <path d="M168 50V62M162 56H174" stroke="#FFCE47" stroke-width="3" stroke-linecap="round"/>
                        <path d="M30 138L38 146M38 138L30 146" stroke="#DDD6FE" stroke-width="2.5" stroke-linecap="round"/>
                        <!-- Planet Kuning -->
                        <circle cx="105" cy="95" r="50" fill="#FFCE47"/>
                        <circle cx="84" cy="74" r="10" fill="#F5B800"/>
                        <circle cx="132" cy="112" r="7" fill="#F5B800"/>
                        <!-- Cincin Saturnus -->
                        <path d="M40 105C36 124 68 134 112 122C156 110 178 88 172 72" stroke="#DDD6FE" stroke-width="7" stroke-linecap="round"/>
                        <!-- Wajah Tersenyum -->
                        <ellipse cx="94" cy="90" rx="3.5" ry="5" fill="#18181B"/>
                        <ellipse cx="116" cy="90" rx="3.5" ry="5" fill="#18181B"/>
                        <path d="M97 102C100 109 110 109 113 102" stroke="#18181B" stroke-width="3" stroke-linecap="round"/>
                    </svg>
                </div>

                <div>
                    <h2 style="font-size: 26px; font-weight: 800; line-height: 1.25; margin-bottom: 8px;">
                        Matematika jadi <span class="serif-accent" style="color: var(--yellow);">petualangan seru.</span>
                    </h2>
                    <p style="font-size: 13px; color: #EDE9FE;">Belajar, bermain, dan tumbuh percaya diri.</p>
                </div>
            </div>

            <!-- Kolom Kanan: Form Pendaftaran -->
            <div class="mv-card" style="padding: 36px 32px; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                    <h1 style="font-size: 28px; font-weight: 800; color: var(--text-dark); margin-bottom: 4px;">
                        Buat Akun Mathverse!
                    </h1>
                    <p style="font-size: 13.5px; color: var(--text-muted); margin-bottom: 22px;">
                        Mulai petualangan matematika seru bersama Mathverse.
                    </p>

                    <form id="form-registration" onsubmit="handleRegisterSubmit(event)">
                        <div class="form-group">
                            <label class="form-label">Nama Lengkap</label>
                            <input type="text" id="reg-child-name" class="form-input pill-input" placeholder="Masukkan nama lengkap siswa" autocomplete="name" required>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" id="reg-parent-email" class="form-input pill-input" placeholder="contoh@gmail.com" autocomplete="email" required>
                            <span style="font-size: 11px; color: var(--primary); display:block; margin-top: 3px;">
                                ✉️ Email aktif digunakan untuk verifikasi akun &amp; laporan nilai bulanan.
                            </span>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Kata Sandi</label>
                            <div class="pass-wrap">
                                <input type="password" id="reg-password" class="form-input pill-input" placeholder="Buat kata sandi (min. 8 karakter)" minlength="8" autocomplete="new-password" style="padding-right: 84px;" required>
                                <button type="button" id="btn-toggle-reg-pass" onclick="togglePassVisibility('reg-password', 'btn-toggle-reg-pass')" class="pass-toggle-btn">Tampilkan</button>
                            </div>
                            <span style="font-size: 11px; color: var(--text-muted); display:block; margin-top: 3px;">Gunakan minimal 8 karakter.</span>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Konfirmasi Kata Sandi</label>
                            <div class="pass-wrap">
                                <input type="password" id="reg-password-confirm" class="form-input pill-input" placeholder="Masukkan kembali kata sandi" minlength="8" autocomplete="new-password" style="padding-right: 84px;" required>
                                <button type="button" id="btn-toggle-reg-pass2" onclick="togglePassVisibility('reg-password-confirm', 'btn-toggle-reg-pass2')" class="pass-toggle-btn">Tampilkan</button>
                            </div>
                        </div>

                        <div id="reg-auth-msg" style="display:none; padding: 10px 14px; border-radius: 12px; font-size: 12.5px; font-weight: 600; margin-bottom: 12px; line-height: 1.45;"></div>

                        <button type="submit" id="btn-reg-submit" class="btn btn-primary" style="width: 100%; padding: 13px; font-size: 14px; font-weight: 800; border-radius: 999px; margin-top: 8px;">
                            Daftar Sekarang
                            <span class="arrow-circle">↗</span>
                        </button>
                    </form>

                    <div style="display:flex; align-items:center; gap: 12px; margin: 16px 0;">
                        <div style="flex:1; height:1px; background:var(--border-light);"></div>
                        <span style="font-size: 12px; color: var(--text-muted);">atau daftar cepat dengan</span>
                        <div style="flex:1; height:1px; background:var(--border-light);"></div>
                    </div>

                    <!-- Tombol Daftar dengan Google Sungguhan (Google OAuth via Supabase) -->
                    <button type="button" onclick="handleGoogleOAuth()" class="btn btn-outline" style="width: 100%; padding: 11px; font-size: 13px; font-weight: 700; display:flex; align-items:center; justify-content:center; gap: 10px; border-radius: 999px;">
                        <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
                        <span>Daftar dengan Akun Google</span>
                    </button>

                    <div style="font-size: 11.5px; color: var(--text-muted); text-align: center; margin-top: 14px; line-height: 1.4;">
                        Dengan mendaftar, kamu menyetujui Syarat Layanan dan Kebijakan Privasi Mathverse.
                    </div>
                </div>

                <div style="margin-top: 20px; text-align: center; border-top: 1px solid var(--border-light); padding-top: 14px; font-size: 13px;">
                    <span style="color: var(--text-muted);">Sudah punya akun? </span>
                    <a href="javascript:void(0)" onclick="switchView('login')" style="color: var(--primary); font-weight: 700; text-decoration: none;">
                        Masuk di sini
                    </a>
                </div>
            </div>
        </div>
    </section>


    <!-- =========================================================================
         VIEW 2A: 03 · PILIH KELAS — MATHVERSE (SCREENSHOT 3)
         ========================================================================= -->
    <section id="view-onboard-1" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('landing')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                </div>
                <div class="stepper-wrap">
                    <div class="step-item active"><span class="step-circle">1</span> Pilih kelas</div>
                    <div class="step-line"></div>
                    <div class="step-item"><span class="step-circle">2</span> Siap belajar</div>
                </div>
                <div style="font-size: 12.5px; color: var(--text-muted); font-weight: 600;">
                    Hanya satu pertanyaan
                </div>
            </div>
        </header>

        <div class="onboard-layout">
            <!-- Panel Ungu Kiri: Ilustrasi Planet Saturnus -->
            <div class="onboard-purple-panel">
                <div>
                    <span class="badge-pill badge-yellow">Pilih duniamu</span>
                </div>

                <div style="text-align:center; padding: 20px 0;">
                    <svg width="210" height="190" viewBox="0 0 210 190" fill="none">
                        <circle cx="105" cy="95" r="74" fill="#7C62F2"/>
                        <circle cx="34" cy="42" r="13" fill="#FFCE47"/>
                        <circle cx="176" cy="144" r="9" fill="#FFCE47"/>
                        <path d="M168 50V62M162 56H174" stroke="#FFCE47" stroke-width="3" stroke-linecap="round"/>
                        <path d="M30 138L38 146M38 138L30 146" stroke="#DDD6FE" stroke-width="2.5" stroke-linecap="round"/>
                        <!-- Planet Kuning -->
                        <circle cx="105" cy="95" r="50" fill="#FFCE47"/>
                        <circle cx="84" cy="74" r="10" fill="#F5B800"/>
                        <circle cx="132" cy="112" r="7" fill="#F5B800"/>
                        <!-- Cincin Saturnus -->
                        <path d="M40 105C36 124 68 134 112 122C156 110 178 88 172 72" stroke="#DDD6FE" stroke-width="7" stroke-linecap="round"/>
                        <!-- Wajah Tersenyum -->
                        <ellipse cx="94" cy="90" rx="3.5" ry="5" fill="#18181B"/>
                        <ellipse cx="116" cy="90" rx="3.5" ry="5" fill="#18181B"/>
                        <path d="M97 102C100 109 110 109 113 102" stroke="#18181B" stroke-width="3" stroke-linecap="round"/>
                    </svg>
                </div>

                <div>
                    <h3 style="font-size: 24px; font-weight: 800; line-height: 1.25; margin-bottom: 6px;">
                        Dunia baru,<br>semangat baru!
                    </h3>
                    <p class="serif-accent" style="color: var(--yellow); font-size: 16px;">Ayo, jelajahi bersama!</p>
                </div>
            </div>

            <!-- Panel Kanan: 3 Pilihan Kartu Kelas -->
            <div>
                <h1 style="font-size: 32px; font-weight: 800; line-height: 1.2; margin-bottom: 10px; color: var(--text-dark);">
                    Halo, petualang!<br>Kamu kelas berapa?
                </h1>
                <p style="font-size: 14px; color: var(--text-muted); margin-bottom: 24px;">
                    Pilih kelasmu, lalu temukan dunia matematika yang pas untukmu.
                </p>

                <!-- Kartu Kelas 4 SD -->
                <div onclick="selectOnboardGrade('Kelas 4 SD')" id="gcard-4" class="grade-option-card">
                    <div style="display:flex; align-items:center; gap: 16px;">
                        <div style="width:46px; height:46px; border-radius:50%; background:var(--yellow-soft); display:flex; align-items:center; justify-content:center; font-size:22px;">🧭</div>
                        <div>
                            <div style="font-size: 16px; font-weight: 800; color:var(--text-dark);">Kelas 4 SD</div>
                            <div style="font-size: 12.5px; color: var(--text-muted);">Dunia 1 · Zona Penjelajah</div>
                        </div>
                    </div>
                    <div class="radio-dot" id="radio-dot-4"></div>
                </div>

                <!-- Kartu Kelas 5 SD (Default Selected) -->
                <div onclick="selectOnboardGrade('Kelas 5 SD')" id="gcard-5" class="grade-option-card selected">
                    <div style="display:flex; align-items:center; gap: 16px;">
                        <div style="width:46px; height:46px; border-radius:50%; background:var(--primary-soft); display:flex; align-items:center; justify-content:center; font-size:22px;">🚩</div>
                        <div>
                            <div style="font-size: 16px; font-weight: 800; color:var(--text-dark);">Kelas 5 SD</div>
                            <div style="font-size: 12.5px; color: var(--text-muted);">Dunia 2 · Zona Petualang</div>
                        </div>
                    </div>
                    <div class="radio-dot" id="radio-dot-5">✓</div>
                </div>

                <!-- Kartu Kelas 6 SD -->
                <div onclick="selectOnboardGrade('Kelas 6 SD')" id="gcard-6" class="grade-option-card">
                    <div style="display:flex; align-items:center; gap: 16px;">
                        <div style="width:46px; height:46px; border-radius:50%; background:var(--yellow-soft); display:flex; align-items:center; justify-content:center; font-size:22px;">👑</div>
                        <div>
                            <div style="font-size: 16px; font-weight: 800; color:var(--text-dark);">Kelas 6 SD</div>
                            <div style="font-size: 12.5px; color: var(--text-muted);">Dunia 3 · Zona Master</div>
                        </div>
                    </div>
                    <div class="radio-dot" id="radio-dot-6"></div>
                </div>

                <p style="font-size: 12.5px; color: var(--text-muted); margin-top: 18px;">
                    Kelas menentukan dunia dan materi awalmu. Bisa diubah nanti.
                </p>

                <div style="display:flex; justify-content:space-between; align-items:center; margin-top: 28px;">
                    <button type="button" onclick="switchView('register')" style="background:none; border:none; color:var(--primary); font-weight:700; font-size:13.5px; cursor:pointer;">
                        Kembali
                    </button>
                    <button type="button" onclick="goOnboardStep2()" class="btn btn-primary" style="padding: 12px 28px; font-weight:800; border-radius: 999px;">
                        Lanjutkan
                        <span class="arrow-circle">↗</span>
                    </button>
                </div>
            </div>
        </div>
    </section>


    <!-- =========================================================================
         VIEW 2B: 04 · SIAP BELAJAR — MATHVERSE (SCREENSHOT 4)
         ========================================================================= -->
    <section id="view-onboard-2" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('landing')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                </div>
                <div class="stepper-wrap">
                    <div class="step-item active"><span class="step-circle">✓</span> Pilih kelas</div>
                    <div class="step-line" style="background: var(--primary);"></div>
                    <div class="step-item active"><span class="step-circle">✓</span> Siap belajar</div>
                </div>
                <div style="font-size: 12.5px; color: var(--text-muted); font-weight: 600;">
                    Semua sudah siap
                </div>
            </div>
        </header>

        <div class="onboard-layout">
            <!-- Panel Ungu Kiri: Maskot Kalender "15" Tersenyum -->
            <div class="onboard-purple-panel">
                <div>
                    <span class="badge-pill badge-yellow">Siap melangkah!</span>
                </div>

                <div style="text-align:center; padding: 20px 0;">
                    <svg width="210" height="190" viewBox="0 0 210 190" fill="none">
                        <circle cx="105" cy="95" r="74" fill="#7C62F2"/>
                        <circle cx="38" cy="44" r="12" fill="#FFCE47"/>
                        <circle cx="174" cy="142" r="9" fill="#FFCE47"/>
                        <path d="M166 52V64M160 58H172" stroke="#FFCE47" stroke-width="3" stroke-linecap="round"/>
                        <path d="M32 134L40 142M40 134L32 142" stroke="#DDD6FE" stroke-width="2.5" stroke-linecap="round"/>
                        <!-- Tangan Kalender -->
                        <path d="M56 96C42 96 42 126 60 126" stroke="#FFCE47" stroke-width="6" stroke-linecap="round"/>
                        <path d="M154 96C168 96 168 126 150 126" stroke="#FFCE47" stroke-width="6" stroke-linecap="round"/>
                        <!-- Badan Kalender -->
                        <rect x="58" y="48" width="94" height="98" rx="18" fill="#FFFFFF"/>
                        <path d="M58 66C58 56 66 48 76 48H134C144 48 152 56 152 66V74H58V66Z" fill="#FFCE47"/>
                        <rect x="78" y="40" width="8" height="16" rx="4" fill="#DDD6FE"/>
                        <rect x="124" y="40" width="8" height="16" rx="4" fill="#DDD6FE"/>
                        <text x="105" y="109" text-anchor="middle" fill="#6344E8" font-size="30" font-weight="800">15</text>
                        <circle cx="88" cy="122" r="3" fill="#18181B"/>
                        <circle cx="122" cy="122" r="3" fill="#18181B"/>
                        <path d="M98 124C101 130 109 130 112 124" stroke="#6344E8" stroke-width="2.5" stroke-linecap="round"/>
                    </svg>
                </div>

                <div>
                    <h3 style="font-size: 24px; font-weight: 800; line-height: 1.25; margin-bottom: 6px;">
                        Satu langkah kecil,<br>kemajuan besar.
                    </h3>
                    <p class="serif-accent" style="color: var(--yellow); font-size: 16px;">Kamu pasti bisa!</p>
                </div>
            </div>

            <!-- Panel Kanan: Konfirmasi & 3 Langkah Kecil -->
            <div>
                <h1 style="font-size: 32px; font-weight: 800; line-height: 1.2; margin-bottom: 10px; color: var(--text-dark);">
                    Duniamu<br>sudah siap!
                </h1>
                <p style="font-size: 14px; color: var(--text-muted); margin-bottom: 22px;">
                    Misi yang pas dengan kelasmu sudah menanti. Yuk, mulai!
                </p>

                <!-- Ringkasan Kelas & Zona Terpilih -->
                <div class="mv-card" style="display:flex; align-items:center; gap: 16px; border: 1.5px solid var(--primary-border); margin-bottom: 24px;">
                    <div style="width:52px; height:52px; border-radius:50%; background:var(--yellow-soft); display:flex; align-items:center; justify-content:center; font-size:24px;" id="ob2-icon">🚩</div>
                    <div>
                        <div id="ob2-grade-title" style="font-size: 20px; font-weight: 800; color:var(--text-dark);">Kelas 5 SD</div>
                        <div id="ob2-world-title" style="font-size: 13.5px; color: var(--primary); font-weight: 700;">Dunia 2 · Zona Petualang</div>
                        <div style="font-size: 12px; color: var(--text-muted);">Pecahan dan bilangan</div>
                    </div>
                </div>

                <!-- Petualangan Seru dalam Tiga Langkah Kecil -->
                <h3 style="font-size: 15px; font-weight: 800; margin-bottom: 14px; color:var(--text-dark);">
                    Petualangan seru dalam tiga langkah kecil
                </h3>

                <div class="grid-3" style="gap: 12px; margin-bottom: 22px;">
                    <div class="mv-card" style="padding: 16px; text-align: left; background:#FAF5FF; border:1px solid #E9D5FF; border-radius:16px;">
                        <span class="badge-pill" style="background:#EDE9FE; color:var(--primary); font-size:11px; margin-bottom:8px;">1</span>
                        <h4 style="font-size: 13.5px; font-weight: 800; margin-bottom: 4px;">Pelajari cerita</h4>
                        <p style="font-size: 11.5px; color: var(--text-muted); margin: 0; line-height: 1.4;">Pahami konsep lewat gambar dan cerita sehari-hari.</p>
                    </div>

                    <div class="mv-card" style="padding: 16px; text-align: left; background:#FAF5FF; border:1px solid #E9D5FF; border-radius:16px;">
                        <span class="badge-pill" style="background:#EDE9FE; color:var(--primary); font-size:11px; margin-bottom:8px;">2</span>
                        <h4 style="font-size: 13.5px; font-weight: 800; margin-bottom: 4px;">Coba tantangan</h4>
                        <p style="font-size: 11.5px; color: var(--text-muted); margin: 0; line-height: 1.4;">Latihan kecil untuk menumbuhkan rasa percaya diri.</p>
                    </div>

                    <div class="mv-card" style="padding: 16px; text-align: left; background:#FAF5FF; border:1px solid #E9D5FF; border-radius:16px;">
                        <span class="badge-pill" style="background:#EDE9FE; color:var(--primary); font-size:11px; margin-bottom:8px;">3</span>
                        <h4 style="font-size: 13.5px; font-weight: 800; margin-bottom: 4px;">Rayakan progres</h4>
                        <p style="font-size: 11.5px; color: var(--text-muted); margin: 0; line-height: 1.4;">Setiap langkah berarti. Belajar sesuai ritmemu.</p>
                    </div>
                </div>

                <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 22px;">
                    Tidak perlu terburu-buru. Kita belajar selangkah demi selangkah.
                </p>

                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <button type="button" onclick="switchView('onboard-1')" style="background:none; border:none; color:var(--primary); font-weight:700; font-size:13.5px; cursor:pointer;">
                        Ubah kelas
                    </button>
                    <button type="button" onclick="finishOnboardingAndGoStudent()" class="btn btn-primary" style="padding: 12px 30px; font-weight:800; border-radius: 999px;">
                        Mulai petualangan
                        <span class="arrow-circle">↗</span>
                    </button>
                </div>
            </div>
        </div>
    </section>
`;
