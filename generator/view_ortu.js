// generator/view_ortu.js
// 4. DASHBOARD ORANG TUA (PEMANTAU PROGRES ANAK)
module.exports = `
    <!-- =========================================================================
         VIEW 4: DASHBOARD ORANG TUA (PEMANTAU PROGRES BELAJAR)
         ========================================================================= -->
    <section id="view-parent" class="hidden" style="display:none; min-height: 100vh; background: var(--bg-cream);">
        <!-- Topbar Orang Tua -->
        <header class="topbar">
            <div class="topbar-inner">
                <div class="mv-brand" onclick="switchView('parent')">
                    <div class="mv-logo-grid"><span></span><span></span><span></span><span></span></div>
                    <span>Mathverse</span>
                    <span class="badge-pill badge-yellow" style="font-size: 11px;">Portal Orang Tua</span>
                </div>

                <div style="display:flex; align-items:center; gap: 12px;">
                    <div style="text-align:right; line-height:1.2;">
                        <div style="font-size:13px; font-weight:800; color:var(--text-dark);" id="ortu-parent-name">Bunda Sinta Dewi</div>
                        <div style="font-size:11px; color:var(--text-muted);" id="ortu-parent-email">sinta.dewi@gmail.com</div>
                    </div>
                    <button type="button" onclick="switchView('landing')" class="btn btn-outline" style="padding: 6px 14px; font-size: 12px;">
                        Keluar
                    </button>
                </div>
            </div>
        </header>

        <main class="container" style="padding: 30px 16px 80px; max-width: 840px;">

            <!-- Banner Wajib: Info Email Laporan Bulanan -->
            <div class="mv-card" style="padding: 20px 24px; background: #FAF5FF; border: 2px solid #E9D5FF; margin-bottom: 24px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                <div style="display:flex; align-items:center; gap: 14px;">
                    <div style="font-size: 32px;">📧</div>
                    <div>
                        <div style="font-size: 11px; font-weight: 800; color: var(--primary); text-transform: uppercase;">Penerima Laporan Kemajuan Belajar</div>
                        <div style="font-size: 14px; font-weight: 700; color: var(--text-dark);">
                            Laporan bulanan dikirim ke: <span style="color: var(--primary); text-decoration: underline;" id="ortu-email-target-banner">sinta.dewi@gmail.com</span>
                        </div>
                        <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">
                            Diterbitkan secara resmi oleh Administrator Mathverse setiap akhir bulan.
                        </div>
                    </div>
                </div>
                <button type="button" onclick="openEmailReportModal()" class="btn btn-outline" style="padding: 8px 16px; font-size: 12px; font-weight: 700;">
                    Simulasi Buka Email ↗
                </button>
            </div>

            <!-- Ringkasan Progres Anak -->
            <div class="mv-card" style="padding: 26px; margin-bottom: 24px;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom: 20px;">
                    <div>
                        <span class="badge-pill badge-purple-soft" style="font-size:10.5px; margin-bottom:4px;">Anak Terhubung</span>
                        <h2 style="font-size: 20px; font-weight: 800; color: var(--text-dark);" id="ortu-child-name-display">
                            Alya Putri · Kelas 5 SD
                        </h2>
                        <div style="font-size: 12px; color: var(--text-muted);">
                            Username Siswa: <code style="background:#F4F4F5; padding:2px 6px; border-radius:4px; font-weight:800; color:var(--primary);" id="ortu-child-username-display">alya_math</code>
                        </div>
                    </div>
                    <span id="ortu-plan-status-badge" class="badge-pill badge-yellow" style="font-size:12px; padding:6px 14px;">
                        Paket: Gratis (Free)
                    </span>
                </div>

                <!-- 4 Metrik Kartu Progres -->
                <div class="grid-4" style="gap: 12px;">
                    <div style="background:#F8FAFC; border:1px solid var(--border-light); border-radius:12px; padding:14px; text-align:center;">
                        <div style="font-size:11px; color:var(--text-muted); font-weight:700;">TOTAL XP</div>
                        <div style="font-size:22px; font-weight:800; color:var(--primary); margin:4px 0;" id="ortu-metric-xp">340 XP</div>
                        <div style="font-size:10.5px; color:var(--text-muted);">Aktivitas kuis</div>
                    </div>

                    <div style="background:#F8FAFC; border:1px solid var(--border-light); border-radius:12px; padding:14px; text-align:center;">
                        <div style="font-size:11px; color:var(--text-muted); font-weight:700;">STREAK BELAJAR</div>
                        <div style="font-size:22px; font-weight:800; color:#F59E0B; margin:4px 0;" id="ortu-metric-streak">5 Hari 🔥</div>
                        <div style="font-size:10.5px; color:var(--text-muted);">Disiplin harian</div>
                    </div>

                    <div style="background:#F8FAFC; border:1px solid var(--border-light); border-radius:12px; padding:14px; text-align:center;">
                        <div style="font-size:11px; color:var(--text-muted); font-weight:700;">MODUL SELESAI</div>
                        <div style="font-size:22px; font-weight:800; color:#10B981; margin:4px 0;" id="ortu-metric-modules">2 Modul</div>
                        <div style="font-size:10.5px; color:var(--text-muted);">Pecahan &amp; FPB</div>
                    </div>

                    <div style="background:#F8FAFC; border:1px solid var(--border-light); border-radius:12px; padding:14px; text-align:center;">
                        <div style="font-size:11px; color:var(--text-muted); font-weight:700;">LIVE ZOOM</div>
                        <div style="font-size:22px; font-weight:800; color:var(--text-dark); margin:4px 0;" id="ortu-metric-live">1 Sesi</div>
                        <div style="font-size:10.5px; color:var(--text-muted);">Kehadiran kelas</div>
                    </div>
                </div>
            </div>

            <!-- Kartu Upgrade ke Premium (Rp 50.000 / bulan) -->
            <div id="ortu-upgrade-card" class="mv-card" style="padding: 26px; border: 2px solid var(--yellow); background: #FFFDF5;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
                    <div>
                        <span class="badge-pill badge-yellow" style="margin-bottom:6px;">Langganan Belajar Anak</span>
                        <h3 style="font-size: 18px; font-weight: 800; margin-bottom: 4px;">Tingkatkan ke Paket Premium ⭐</h3>
                        <p style="font-size: 12.5px; color: var(--text-muted); margin: 0; max-width: 480px;">
                            Buka sesi <strong>Live Zoom mingguan</strong> bersama Fasilitator serta akses rekaman video pembahasan YouTube private.
                        </p>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-size: 20px; font-weight: 800; color: var(--primary);">Rp 50.000 <span style="font-size:12px; font-weight:600; color:var(--text-muted);">/ bulan</span></div>
                        <button type="button" id="btn-ortu-upgrade-action" onclick="handleParentUpgrade()" class="btn btn-primary" style="margin-top:8px; padding: 10px 22px; font-size: 13px; font-weight: 800;">
                            Upgrade Sekarang ↗
                        </button>
                    </div>
                </div>
            </div>

        </main>
    </section>
`;
