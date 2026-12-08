// generator/view_profile.js
// 4. HALAMAN PROFIL SISWA (GAYA DUOLINGO PERSIS DENGAN STAT-MINI-CARD & LENCANA)
module.exports = `
    <!-- =========================================================================
         VIEW 4: PROFIL SISWA (PERSIS GAYA SCREENSHOT DUOLINGO)
         ========================================================================= -->
    <section id="view-profile" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <!-- Topbar Profil -->
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('student')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                </div>
                <div style="display:flex; align-items:center; gap: 10px;">
                    <button type="button" onclick="switchView('student')" class="btn btn-outline" style="padding: 7px 16px; font-size: 12.5px; font-weight: 700;">
                        ← Kembali Belajar
                    </button>
                    <button type="button" onclick="handleLogout()" class="btn btn-outline" style="padding: 7px 16px; font-size: 12.5px; font-weight: 700; color: #DC2626; border-color: #FECACA;">
                        Keluar
                    </button>
                </div>
            </div>
        </header>

        <main class="container" style="padding: 36px 16px 80px; max-width: 760px;">

            <!-- Header Profil: Avatar Besar, Nama & Bergabung Sejak -->
            <div class="mv-card" style="padding: 32px 28px; text-align: center; margin-bottom: 24px;">
                <div style="position: relative; display: inline-block; margin-bottom: 14px;">
                    <div id="profile-avatar-display" style="width: 104px; height: 104px; border-radius: 50%; background: var(--primary); color: #FFFFFF; font-size: 52px; display: flex; align-items: center; justify-content: center; margin: 0 auto; border: 4px solid #FFCE47; box-shadow: 0 8px 24px rgba(112,79,230,0.25);">
                        🦉
                    </div>
                    <button type="button" onclick="openCostumeModal()" style="position: absolute; bottom: 0; right: 0; background: #FFCE47; border: 2px solid #FFFFFF; border-radius: 50%; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 16px; box-shadow: 0 2px 6px rgba(0,0,0,0.2);" title="Ganti Kostum / Avatar">
                        🎨
                    </button>
                </div>

                <h1 style="font-size: 24px; font-weight: 800; color: var(--text-dark); margin-bottom: 4px;" id="profile-display-name">
                    Petualang Mathverse
                </h1>
                <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px;">
                    <span id="profile-display-username">@petualang</span> · <span id="profile-display-grade">Kelas 5 SD</span>
                </div>

                <div style="display:flex; justify-content:center; align-items:center; gap: 8px; font-size: 12px; color: var(--text-muted); margin-bottom: 20px; flex-wrap:wrap;">
                    <span>✉️</span>
                    <span id="profile-display-email">-</span>
                    <span>·</span>
                    <span id="profile-display-plan" class="badge-pill badge-yellow" style="font-size: 11px;">Paket Free</span>
                </div>

                <div style="display:flex; justify-content:center; gap: 12px; flex-wrap:wrap;">
                    <button type="button" onclick="openCostumeModal()" class="btn btn-yellow" style="padding: 10px 22px; font-size: 13px; font-weight: 800; border-radius: 12px;">
                        🎨 Ganti Kostum / Avatar (<span id="profile-btn-coins">50</span> Koin)
                    </button>
                    <button type="button" onclick="openUpgradeModal()" class="btn btn-primary" style="padding: 10px 22px; font-size: 13px; font-weight: 800; border-radius: 12px;">
                        ⭐ Tingkatkan ke Premium
                    </button>
                </div>
            </div>

            <!-- Bagian Statistik (Screenshot Duolingo: 4 Mini Cards dalam Grid-2) -->
            <div style="margin-bottom: 24px;">
                <h2 style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin-bottom: 12px;">
                    Statistik Belajar 📊
                </h2>

                <div class="grid-2" style="gap: 14px;">
                    <!-- Stat 1: Streak -->
                    <div class="stat-mini-card" style="padding: 16px 20px; border-radius: 18px;">
                        <div class="stat-icon-circle" style="background: #FFFBEB; font-size: 26px; border: 2px solid #FDE68A;">
                            🔥
                        </div>
                        <div>
                            <div style="font-size: 20px; font-weight: 800; color: #B45309;" id="profile-stat-streak">5 Hari</div>
                            <span style="font-size: 12px; color: var(--text-muted);">Streak Disiplin Harian</span>
                        </div>
                    </div>

                    <!-- Stat 2: Total XP -->
                    <div class="stat-mini-card" style="padding: 16px 20px; border-radius: 18px;">
                        <div class="stat-icon-circle" style="background: #F5F3FF; font-size: 26px; border: 2px solid #DDD6FE;">
                            ⚡
                        </div>
                        <div>
                            <div style="font-size: 20px; font-weight: 800; color: var(--primary);" id="profile-stat-xp">1500 XP</div>
                            <span style="font-size: 12px; color: var(--text-muted);">Total Poin Pengalaman</span>
                        </div>
                    </div>

                    <!-- Stat 3: Koin -->
                    <div class="stat-mini-card" style="padding: 16px 20px; border-radius: 18px;">
                        <div class="stat-icon-circle" style="background: #FEFCE8; font-size: 26px; border: 2px solid #FEF08A;">
                            🪙
                        </div>
                        <div>
                            <div style="font-size: 20px; font-weight: 800; color: #A16207;" id="profile-stat-coins">140 Koin</div>
                            <span style="font-size: 12px; color: var(--text-muted);">Koin Emas Hadiah Kuis</span>
                        </div>
                    </div>

                    <!-- Stat 4: Posisi Liga -->
                    <div class="stat-mini-card" style="padding: 16px 20px; border-radius: 18px;">
                        <div class="stat-icon-circle" style="background: #EFF6FF; font-size: 26px; border: 2px solid #BFDBFE;">
                            🏆
                        </div>
                        <div>
                            <div style="font-size: 20px; font-weight: 800; color: #1D4ED8;">Top 3</div>
                            <span style="font-size: 12px; color: var(--text-muted);">Liga Safir Mingguan</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Bagian Lencana Koleksi Duolingo Style -->
            <div class="mv-card" style="padding: 24px; margin-bottom: 24px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px;">
                    <div>
                        <h2 style="font-size: 18px; font-weight: 800; margin-bottom: 2px;">Lencana &amp; Prestasi 🏅</h2>
                        <span style="font-size: 12px; color: var(--text-muted);">Penghargaan atas pencapaian petualangan matematikamu.</span>
                    </div>
                    <span class="badge-pill badge-yellow">3 Diraih</span>
                </div>

                <div style="display:flex; flex-direction:column; gap: 12px;">
                    <!-- Lencana 1 -->
                    <div style="display:flex; align-items:center; gap: 14px; padding: 12px 16px; background: #F8FAFC; border-radius: 14px; border: 1px solid var(--border-light);">
                        <div style="width: 48px; height: 48px; border-radius: 50%; background: #FEF3C7; display:flex; align-items:center; justify-content:center; font-size: 24px;">
                            🥇
                        </div>
                        <div style="flex:1;">
                            <strong style="font-size: 13.5px; display:block; color:var(--text-dark);">Master Pecahan Senilai</strong>
                            <span style="font-size: 11.5px; color:var(--text-muted);">Menyelesaikan seluruh kuis dan latihan pecahan tanpa salah.</span>
                        </div>
                        <span class="badge-pill badge-purple-soft" style="font-size: 11px;">Level 1 Max</span>
                    </div>

                    <!-- Lencana 2 -->
                    <div style="display:flex; align-items:center; gap: 14px; padding: 12px 16px; background: #F8FAFC; border-radius: 14px; border: 1px solid var(--border-light);">
                        <div style="width: 48px; height: 48px; border-radius: 50%; background: #FEE2E2; display:flex; align-items:center; justify-content:center; font-size: 24px;">
                            🔥
                        </div>
                        <div style="flex:1;">
                            <strong style="font-size: 13.5px; display:block; color:var(--text-dark);">Streak Api 7 Hari</strong>
                            <span style="font-size: 11.5px; color:var(--text-muted);">Belajar berturut-turut selama 7 hari tanpa terputus.</span>
                        </div>
                        <span class="badge-pill badge-yellow" style="font-size: 11px;">Aktif 5/7 Hari</span>
                    </div>

                    <!-- Lencana 3 -->
                    <div style="display:flex; align-items:center; gap: 14px; padding: 12px 16px; background: #F8FAFC; border-radius: 14px; border: 1px solid var(--border-light);">
                        <div style="width: 48px; height: 48px; border-radius: 50%; background: #EDE9FE; display:flex; align-items:center; justify-content:center; font-size: 24px;">
                            🚀
                        </div>
                        <div style="flex:1;">
                            <strong style="font-size: 13.5px; display:block; color:var(--text-dark);">Penjelajah Bintang Mathverse</strong>
                            <span style="font-size: 11.5px; color:var(--text-muted);">Menjelajahi semua zona planet belajar kelas 5 SD.</span>
                        </div>
                        <span class="badge-pill badge-purple-soft" style="font-size: 11px;">Terbuka</span>
                    </div>
                </div>
            </div>

            <!-- Riwayat Transaksi Pembayaran Xendit (Status Real-Time PENDING -> PAID) -->
            <div class="mv-card" style="padding: 24px; margin-bottom: 24px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 14px; flex-wrap:wrap; gap:10px;">
                    <div>
                        <span class="badge-pill badge-purple-soft" style="margin-bottom:4px;">Xendit Payment Gateway</span>
                        <h2 style="font-size: 18px; font-weight: 800; margin: 0;">💳 Riwayat &amp; Status Transaksi Saya</h2>
                        <span style="font-size: 12px; color: var(--text-muted);">Status otomatis berubah menjadi <strong>PAID</strong> setelah pembayaran Xendit terverifikasi Webhook.</span>
                    </div>
                    <button type="button" onclick="fetchMyTransactions(true)" class="btn btn-outline" style="padding: 7px 14px; font-size: 12px; font-weight: 700;">
                        🔄 Cek Status Terbaru
                    </button>
                </div>

                <div style="overflow-x:auto;">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>No. Invoice</th>
                                <th>Nominal</th>
                                <th>Metode</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="profile-transactions-tbody">
                            <tr>
                                <td colspan="5" style="text-align:center; color:var(--text-muted); padding:16px;">Belum ada riwayat transaksi.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Tombol Keluar & Aksi Bawah -->
            <div style="text-align: center;">
                <button type="button" onclick="handleLogout()" class="btn btn-outline" style="padding: 12px 32px; font-weight: 800; border-radius: 12px; color: #DC2626; border-color: #FECACA;">
                    Keluar dari Akun (Logout)
                </button>
            </div>

        </main>
    </section>
`;
