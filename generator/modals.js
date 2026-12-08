// generator/modals.js
// MODAL POPUPS LENGKAP: 1. Baca Materi (Misi Cerita), 2. Latihan Soal, 3. Video YouTube, 4. Kuis Evaluasi, 5. Zoom Live, 6. Upgrade Premium, 7. Toko Kostum, 8. Email Report, 9. Lupa Sandi
module.exports = `
    <!-- =========================================================================
         MODALS & OVERLAYS MATHVERSE
         ========================================================================= -->

    <!-- MODAL 1: BACA MATERI & CERITA KONSEP (MISI PERTAMAMU) -->
    <div id="modal-reading" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 620px; padding: 28px; position:relative;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid var(--border-light); padding-bottom: 12px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span class="badge-pill badge-yellow">Misi Cerita Konsep 📖</span>
                    <strong style="font-size: 14.5px;" id="modal-reading-tag-title">Materi 2: KPK &amp; FPB</strong>
                </div>
                <button type="button" onclick="closeModal('modal-reading')" style="background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-muted);">✕</button>
            </div>

            <!-- Konten Ilustrasi & Cerita Konsep -->
            <div id="modal-reading-body">
                <div style="background: #FAF5FF; border: 1.5px solid #E9D5FF; border-radius: 18px; padding: 22px; margin-bottom: 20px;">
                    <div style="display:flex; justify-content:center; margin-bottom:14px;" id="modal-reading-illustration">
                        <div style="font-size: 54px;">💡 🏮 ⏱️</div>
                    </div>
                    <h3 style="font-size: 18px; font-weight: 800; color: var(--primary); margin-bottom: 8px; text-align:center;" id="modal-reading-heading">
                        Petualangan Lampu Mercusuar: Konsep KPK
                    </h3>
                    <p style="font-size: 13.5px; line-height: 1.6; color: #374151; margin-bottom: 12px;" id="modal-reading-story">
                        Di sebuah pulau, Lampu Merah menyala setiap <strong>6 detik</strong> sekali. Sedangkan Lampu Biru menyala setiap <strong>8 detik</strong> sekali. Kapan kedua lampu itu menyala bersama-sama?
                    </p>
                    <div style="background: #FFFFFF; border-radius: 12px; padding: 14px; border: 1px solid #DDD6FE; font-size: 13px;">
                        <strong>🔑 Konsep Penting:</strong>
                        <ul style="margin: 6px 0 0 18px; padding: 0; line-height: 1.6;">
                            <li>Kelipatan 6: 6, 12, 18, <strong>24</strong>, 30, 36, ...</li>
                            <li>Kelipatan 8: 8, 16, <strong>24</strong>, 32, 40, ...</li>
                            <li>Kelipatan persekutuan terkecil yang sama adalah <strong>24</strong>. Maka kedua lampu menyala bersama di detik ke-24!</li>
                        </ul>
                    </div>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size: 12px; color: var(--text-muted);">Tahap 1 dari 4 Selesai</span>
                    <button type="button" onclick="closeModal('modal-reading'); startDuolingoQuiz(duolingoQuizState.activeChapterId || 'k5_b2', 0);" class="btn btn-primary quiz-action-btn" style="padding: 10px 24px; font-weight: 800; border-radius: 999px;">
                        Lanjut ke Quiz →
                    </button>
                </div>
            </div>
        </div>
    </div>


    <!-- MODAL 2: LATIHAN SOAL BERTINGKAT (LATIHAN SERU) -->
    <div id="modal-exercise" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 600px; padding: 28px; position:relative;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid var(--border-light); padding-bottom: 12px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span class="badge-pill badge-purple-soft">Tantangan Latihan 💡</span>
                    <strong style="font-size: 14.5px;">Latihan Mandiri &amp; Petunjuk</strong>
                </div>
                <button type="button" onclick="closeModal('modal-exercise')" style="background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-muted);">✕</button>
            </div>

            <div style="margin-bottom: 20px;">
                <span class="badge-pill badge-yellow" style="font-size:10px; margin-bottom:6px;">Soal Latihan 1</span>
                <h3 style="font-size: 16.5px; font-weight: 800; line-height: 1.4; color: var(--text-dark); margin-bottom: 14px;" id="exercise-question-title">
                    Bima berlatih renang tiap 4 hari, sedangkan Doni tiap 6 hari. Jika mereka berenang bersama pada hari Minggu, berapa hari lagikah mereka berenang bersama kembali?
                </h3>

                <!-- Petunjuk Interaktif -->
                <div style="background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 12px; padding: 12px 16px; margin-bottom: 16px;">
                    <strong style="font-size: 12.5px; color: #B45309;">💡 Petunjuk Penyelesaian:</strong>
                    <div style="font-size: 12px; color: #92400E; margin-top: 2px;">
                        Cari Kelipatan Persekutuan Terkecil (KPK) dari 4 dan 6.
                    </div>
                </div>

                <!-- Input Jawaban Latihan -->
                <div style="display:flex; gap: 10px; align-items:center; margin-bottom: 14px;">
                    <input type="number" id="inp-exercise-answer" class="form-input pill-input" placeholder="Ketik jawabanmu (contoh: 12)" style="max-width: 220px;">
                    <button type="button" onclick="checkExerciseAnswer()" class="btn btn-primary" style="padding: 10px 20px; font-weight:800; border-radius: 999px;">
                        Periksa Jawaban
                    </button>
                </div>

                <div id="exercise-feedback-box" style="display:none; padding:12px; border-radius:10px; font-size:12.5px; font-weight:700;"></div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-light); padding-top:14px;">
                <button type="button" onclick="closeModal('modal-exercise')" class="btn btn-outline" style="font-size:12px;">Tutup</button>
                <button type="button" onclick="closeModal('modal-exercise'); openQuizModal(state.currentMaterialId);" class="btn btn-yellow" style="font-size:12.5px; font-weight:800; padding:8px 20px; border-radius:999px;">
                    Lanjut ke Kuis Harian ⭐
                </button>
            </div>
        </div>
    </div>


    <!-- MODAL VIDEO SIMULASI TV DIHAPUS: Tombol Video siswa sekarang langsung redirect ke URL YouTube (window.open) -->


    <!-- MODAL 4: KUIS EVALUASI HARIAN (+50 XP, +20 KOIN) -->
    <div id="modal-quiz" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 580px; padding: 28px; position:relative;">
            <!-- Header Modal Kuis -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid var(--border-light); padding-bottom: 12px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span class="badge-pill badge-yellow">Kuis Evaluasi ⭐</span>
                    <strong style="font-size: 14px;" id="quiz-modal-level-title">Materi 2: KPK &amp; FPB</strong>
                </div>
                <button type="button" onclick="closeModal('modal-quiz')" style="background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-muted);">✕</button>
            </div>

            <!-- TAHAP 1: BACA RINGKASAN MATERI SEBELUM SOAL -->
            <div id="quiz-step-reading">
                <div style="padding: 18px; background: #FAF5FF; border: 1.5px solid #E9D5FF; border-radius: 14px; margin-bottom: 20px;">
                    <div style="font-size: 11.5px; font-weight: 800; color: var(--primary); text-transform: uppercase; margin-bottom: 4px;">
                        📖 Ringkasan Konsep Kuis:
                    </div>
                    <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 8px; color: var(--text-dark);" id="quiz-material-title">
                        Memahami KPK (Kelipatan Persekutuan Terkecil)
                    </h3>
                    <p style="font-size: 13px; line-height: 1.6; color: var(--text-dark); margin: 0;" id="quiz-material-desc">
                        KPK adalah bilangan kelipatan terkecil yang sama dari dua bilangan atau lebih. KPK sering digunakan dalam soal cerita seperti lampu yang menyala bersamaan atau jadwal piket berulang.
                    </p>
                </div>

                <div style="text-align: right;">
                    <button type="button" onclick="startQuizQuestions()" class="btn btn-primary" style="padding: 10px 24px; font-size: 13px; font-weight: 800; border-radius: 999px;">
                        Paham, Mulai Jawab Soal! →
                    </button>
                </div>
            </div>

            <!-- TAHAP 2: SOAL KUIS PILIHAN GANDA -->
            <div id="quiz-step-questions" style="display:none;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
                    <span style="font-size: 12px; font-weight: 700; color: var(--text-muted);">Pilih Jawaban yang Paling Tepat:</span>
                    <span class="badge-pill badge-purple-soft" style="font-size: 10.5px;">Hadiah: +50 XP &amp; +20 Koin</span>
                </div>

                <h3 style="font-size: 16px; font-weight: 800; line-height: 1.4; margin-bottom: 16px;" id="quiz-question-text">
                    Lampu merah menyala tiap 6 detik, lampu biru tiap 8 detik. Pada detik keberapakah kedua lampu akan menyala bersamaan?
                </h3>

                <div id="quiz-options-container" style="display:flex; flex-direction:column; gap:10px; margin-bottom: 20px;">
                    <!-- Rendered dynamically -->
                </div>

                <div id="quiz-feedback-box" style="display:none; padding:12px; border-radius:10px; margin-bottom:16px; font-size:12.5px; font-weight:700;"></div>
            </div>

            <!-- TAHAP 3: HASIL & DAPATKAN REWARD XP -->
            <div id="quiz-step-result" style="display:none; text-align:center; padding: 10px 0;">
                <div style="font-size: 56px; margin-bottom: 8px;">🎉⚡🪙</div>
                <h2 style="font-size: 22px; font-weight: 800; margin-bottom: 4px;">Luar Biasa, Kamu Hebat!</h2>
                <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px;">
                    Kamu telah menyelesaikan kuis evaluasi matematika dengan sempurna.
                </p>

                <div style="display:inline-flex; gap: 14px; background: #FAF5FF; padding: 12px 24px; border-radius: 999px; margin-bottom: 24px; border: 1.5px solid #E9D5FF;">
                    <span style="font-weight: 800; color: var(--primary);">+50 XP Diterima!</span>
                    <span>·</span>
                    <span style="font-weight: 800; color: #B45309;">+20 Koin Emas!</span>
                </div>

                <div>
                    <button type="button" onclick="claimQuizRewardAndClose()" class="btn btn-yellow" style="padding: 11px 28px; font-size: 13.5px; font-weight: 800; border-radius: 999px;">
                        Klaim XP &amp; Kembali ke Jalur Belajar 🚀
                    </button>
                </div>
            </div>
        </div>
    </div>


    <!-- MODAL SIMULASI ZOOM DIHAPUS: Tombol "Gabung Live Zoom" siswa sekarang langsung redirect ke Link Zoom dari Admin (window.open) -->


    <!-- MODAL 6: UPGRADE KE PAKET PREMIUM (TRIGGERED DARI TOMBOL ZOOM / VIDEO JIKA FREE) -->
    <div id="modal-upgrade" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 520px; padding: 32px; position:relative; border: 2.5px solid var(--primary); background: #FFFFFF;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px;">
                <span class="badge-pill badge-yellow">Mathverse Premium ⭐</span>
                <button type="button" onclick="closeModal('modal-upgrade')" style="background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-muted);">✕</button>
            </div>

            <div style="text-align:center; margin-bottom: 20px;">
                <div style="font-size: 48px; margin-bottom: 8px;">👑</div>
                <h2 style="font-size: 22px; font-weight: 800; color: var(--primary); margin-bottom: 4px;">
                    Tingkatkan ke Mathverse Premium
                </h2>
                <div style="font-size: 26px; font-weight: 800; color: var(--text-dark); margin-bottom: 4px;">
                    Rp 50.000 <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">/ bulan</span>
                </div>
                <p style="font-size: 12.5px; color: var(--text-muted); margin: 0;">
                    Buka seluruh fitur eksklusif bimbingan belajar matematika bersama Fasilitator resmi!
                </p>
            </div>

            <div style="background: #FAF5FF; border-radius: 16px; padding: 18px; margin-bottom: 24px; border: 1px solid #E9D5FF;">
                <div style="font-size: 12px; font-weight: 800; color: var(--primary); text-transform: uppercase; margin-bottom: 10px;">
                    Fitur Eksklusif yang Didapatkan:
                </div>
                <ul style="list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:8px; font-size:12.5px;">
                    <li style="display:flex; align-items:center; gap:8px;">
                        <span style="color:var(--primary); font-weight:800;">✓</span> <strong>Live Class Zoom Mingguan</strong> bersama Fasilitator
                    </li>
                    <li style="display:flex; align-items:center; gap:8px;">
                        <span style="color:var(--primary); font-weight:800;">✓</span> <strong>Video YouTube Pembahasan Eksklusif</strong>
                    </li>
                    <li style="display:flex; align-items:center; gap:8px;">
                        <span style="color:var(--primary); font-weight:800;">✓</span> <strong>Latihan &amp; Kuis Soal Tanpa Batas</strong>
                    </li>
                    <li style="display:flex; align-items:center; gap:8px;">
                        <span style="color:var(--primary); font-weight:800;">✓</span> Laporan Perkembangan Belajar ke Email Orang Tua
                    </li>
                </ul>
            </div>

            <div style="display:flex; gap:10px;">
                <button type="button" onclick="closeModal('modal-upgrade')" class="btn btn-outline" style="flex:1; padding: 12px; font-weight:700;">
                    Nanti Saja
                </button>
                <button type="button" onclick="closeModal('modal-upgrade'); openPaymentGatewayModal();" class="btn btn-primary" style="flex:2; padding: 12px; font-weight:800; box-shadow: 0 6px 18px rgba(112,79,230,0.35);">
                    Pilih Metode Pembayaran 💳 ↗
                </button>
            </div>
        </div>
    </div>


    <!-- MODAL 6B: PAYMENT GATEWAY RESMI (POWERED BY XENDIT — QRIS, E-WALLET, TRANSFER BANK VA) -->
    <div id="modal-payment-gateway" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 580px; padding: 0; overflow:hidden; border-radius: 24px; border: 2px solid var(--primary-border); background:#FFFFFF; box-shadow: 0 20px 50px rgba(0,0,0,0.25);">
            <!-- Gateway Header Bar -->
            <div style="background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%); color: #FFFFFF; padding: 18px 24px; display:flex; justify-content:space-between; align-items:center;">
                <div style="display:flex; align-items:center; gap: 12px;">
                    <div style="width: 38px; height: 38px; border-radius: 50%; background: #FFCE47; color: #18181B; display:flex; align-items:center; justify-content:center; font-size: 20px;">
                        💳
                    </div>
                    <div>
                        <div style="font-size: 15px; font-weight: 800;">Mathverse Checkout · Powered by Xendit</div>
                        <div style="font-size: 11.5px; color: #C7D2FE;">Pembayaran Resmi QRIS, E-Wallet &amp; Transfer Bank · SSL 256-Bit</div>
                    </div>
                </div>
                <button type="button" onclick="closeModal('modal-payment-gateway')" style="background:none; border:none; color:#FFFFFF; font-size:22px; cursor:pointer;">✕</button>
            </div>

            <!-- Body Checkout -->
            <div style="padding: 24px;" id="pg-checkout-view">
                <!-- Ringkasan Tagihan Order -->
                <div style="background: #F8FAFC; border: 1.5px solid var(--border-light); border-radius: 16px; padding: 16px 20px; margin-bottom: 18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                    <div>
                        <span class="badge-pill badge-yellow" style="font-size:10px; margin-bottom:4px;" id="pg-mode-badge">Xendit Official Checkout</span>
                        <div style="font-size: 15px; font-weight: 800; color:var(--text-dark);">Paket Langganan Mathverse Premium (30 Hari)</div>
                        <div style="font-size: 12px; color:var(--text-muted); margin-top:2px;">
                            Akun: <strong id="pg-buyer-name">-</strong> (<span id="pg-buyer-email">-</span>)
                        </div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-size: 11px; color:var(--text-muted);">Total Tagihan</div>
                        <div style="font-size: 24px; font-weight: 800; color:var(--primary);">Rp 50.000</div>
                    </div>
                </div>

                <!-- Daftar Metode Pembayaran Resmi Xendit -->
                <div style="margin-bottom: 18px;">
                    <div style="font-size: 12.5px; font-weight: 800; color: var(--text-dark); margin-bottom: 10px;">
                        Metode Pembayaran Resmi yang Tersedia di Halaman Xendit:
                    </div>
                    <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px;">
                        <div style="background:#FAF5FF; border:1.5px solid #E9D5FF; border-radius:14px; padding:12px; text-align:center;">
                            <div style="font-size: 22px; margin-bottom:4px;">📱</div>
                            <div style="font-size: 12px; font-weight: 800; color: var(--primary);">QRIS</div>
                            <div style="font-size: 10.5px; color: var(--text-muted); margin-top:2px;">Scan semua E-Wallet &amp; M-Banking</div>
                        </div>
                        <div style="background:#F0FDF4; border:1.5px solid #BBF7D0; border-radius:14px; padding:12px; text-align:center;">
                            <div style="font-size: 22px; margin-bottom:4px;">👛</div>
                            <div style="font-size: 12px; font-weight: 800; color: #15803D;">E-Wallet</div>
                            <div style="font-size: 10.5px; color: var(--text-muted); margin-top:2px;">OVO, DANA, ShopeePay, LinkAja</div>
                        </div>
                        <div style="background:#EFF6FF; border:1.5px solid #BFDBFE; border-radius:14px; padding:12px; text-align:center;">
                            <div style="font-size: 22px; margin-bottom:4px;">🏦</div>
                            <div style="font-size: 12px; font-weight: 800; color: #1D4ED8;">Transfer Bank</div>
                            <div style="font-size: 10.5px; color: var(--text-muted); margin-top:2px;">VA BCA, Mandiri, BRI, BNI, Permata</div>
                        </div>
                    </div>
                </div>

                <!-- Pesan Error / Status Konfigurasi -->
                <div id="pg-error-box" style="display:none; background:#FEF2F2; border:1px solid #FECACA; color:#991B1B; padding:12px 14px; border-radius:12px; font-size:12.5px; margin-bottom:16px; line-height:1.45;"></div>

                <!-- PEMBAYARAN RESMI XENDIT (REDIRECT KE HALAMAN CHECKOUT XENDIT) -->
                <button type="button" id="btn-pay-xendit" onclick="startXenditCheckout()" class="btn btn-primary" style="width: 100%; padding: 14px; font-size: 14.5px; font-weight: 800; border-radius: 14px; box-shadow: 0 6px 18px rgba(112,79,230,0.35);">
                    Bayar Sekarang via Xendit (Rp 50.000) 💳 ↗
                </button>

                <p style="font-size: 11.5px; color: var(--text-muted); text-align: center; margin: 12px 0 0 0; line-height: 1.5;">
                    Kamu akan diarahkan langsung ke halaman pembayaran resmi <strong>Xendit</strong> untuk memilih QRIS, E-Wallet, atau Virtual Account. Setelah pembayaran diterima (Webhook Xendit <strong>PAID</strong>), akun otomatis menjadi <strong>Premium ⭐</strong>.
                </p>
            </div>

            <!-- Tampilan Loading Verifikasi Gateway -->
            <div id="pg-loading-view" style="display:none; padding: 50px 24px; text-align:center;">
                <div style="font-size: 48px; margin-bottom: 16px;">⏳</div>
                <h3 id="pg-loading-title" style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin-bottom: 8px;">
                    Menghubungkan ke Xendit Payment Gateway...
                </h3>
                <p id="pg-loading-desc" style="font-size: 13px; color: var(--text-muted); margin: 0;">
                    Mohon tunggu sebentar, sedang memverifikasi status pembayaran &amp; mengaktifkan Premium Anda.
                </p>
            </div>

            <!-- Tampilan Berhasil / Kwitansi Lunas Lengkap -->
            <div id="pg-success-view" style="display:none; padding: 30px 26px; text-align:center;">
                <div style="width: 68px; height: 68px; border-radius: 50%; background: #ECFDF5; border: 3px solid #10B981; color: #10B981; font-size: 36px; display:flex; align-items:center; justify-content:center; margin: 0 auto 14px;">
                    ✓
                </div>

                <span id="pg-receipt-badge" class="badge-pill badge-success" style="font-size:11px; margin-bottom:8px;">Transaksi Berhasil · LUNAS</span>
                <h2 style="font-size: 22px; font-weight: 800; color: var(--text-dark); margin-bottom: 6px;">
                    Selamat! Akun Anda Kini Premium ⭐
                </h2>
                <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 18px;">
                    Pembayaran sebesar <strong>Rp 50.000</strong> telah terverifikasi. Akses <strong>Video YouTube Pembahasan</strong> &amp; <strong>Live Class Zoom</strong> otomatis terbuka!
                </p>

                <!-- Kwitansi / Bukti Pembayaran Resmi -->
                <div id="pg-receipt-card" style="background: #F8FAFC; border: 1.5px dashed #CBD5E1; border-radius: 16px; padding: 16px 20px; text-align:left; font-size:12.5px; margin-bottom: 20px; line-height: 1.7;">
                    <div style="text-align:center; padding-bottom: 8px; margin-bottom: 10px; border-bottom: 1px solid #E2E8F0; font-weight:800; color:var(--primary); font-size:12px; letter-spacing:0.6px; text-transform:uppercase;">
                        🧾 KWITANSI PEMBAYARAN RESMI MATHVERSE
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px; gap:8px;">
                        <span style="color:var(--text-muted);">No. Invoice:</span>
                        <strong id="pg-receipt-trx" style="color:#18181B;">-</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px; gap:8px;">
                        <span style="color:var(--text-muted);">Nama Siswa:</span>
                        <strong id="pg-receipt-name" style="color:#18181B;">-</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px; gap:8px;">
                        <span style="color:var(--text-muted);">Email Akun:</span>
                        <strong id="pg-receipt-email" style="color:#18181B;">-</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px; gap:8px;">
                        <span style="color:var(--text-muted);">Metode Bayar:</span>
                        <strong id="pg-receipt-method" style="color:#18181B;">QRIS</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px; gap:8px;">
                        <span style="color:var(--text-muted);">Waktu Lunas:</span>
                        <strong id="pg-receipt-date" style="color:#18181B;">-</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px; gap:8px;">
                        <span style="color:var(--text-muted);">Total Pembayaran:</span>
                        <strong style="color:var(--primary); font-size:14px;">Rp 50.000</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; gap:8px; padding-top:6px; border-top:1px dashed #E2E8F0; margin-top:4px;">
                        <span style="color:var(--text-muted);">Status Langganan:</span>
                        <span style="color:#059669; font-weight:800;">✓ PREMIUM AKTIF (30 Hari)</span>
                    </div>
                </div>

                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <button type="button" onclick="printPaymentReceipt()" class="btn btn-outline" style="flex:1; min-width:140px; padding: 12px; font-size: 13px; font-weight: 800; border-radius: 14px;">
                        🖨️ Cetak Kwitansi
                    </button>
                    <button type="button" onclick="finishPaymentAndEnjoy()" class="btn btn-primary" style="flex:2; min-width:190px; padding: 12px; font-size: 13.5px; font-weight: 800; border-radius: 14px; box-shadow: 0 6px 18px rgba(112,79,230,0.35);">
                        Buka Akses Premium Sekarang 🚀
                    </button>
                </div>
            </div>
        </div>
    </div>


    <!-- MODAL 7: TOKO KOSTUM & AVATAR (GAYA DUOLINGO - PENGGUNAAN KOIN) -->
    <div id="modal-costume" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 560px; padding: 28px; position:relative;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px; border-bottom: 1px solid var(--border-light); padding-bottom: 12px;">
                <div style="display:flex; align-items:center; gap: 8px;">
                    <span class="badge-pill badge-yellow">Toko Avatar 🎨</span>
                    <strong style="font-size: 15px;">Ganti Kostum Karakter</strong>
                </div>
                <div style="display:flex; align-items:center; gap: 12px;">
                    <div class="badge-pill" style="background:#FEFCE8; border:1px solid #FEF08A; color:#A16207; font-weight:800; font-size:12.5px;">
                        🪙 <span id="modal-costume-coins">140</span> Koin
                    </div>
                    <button type="button" onclick="closeModal('modal-costume')" style="background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-muted);">✕</button>
                </div>
            </div>

            <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 18px;">
                Pilih avatar kesukaanmu menggunakan koin yang didapatkan dari menyelesaikan latihan matematika!
            </p>

            <div id="costume-items-container" style="display:grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 20px;">
                <!-- Populated dynamically -->
            </div>

            <div style="text-align:right;">
                <button type="button" onclick="closeModal('modal-costume')" class="btn btn-primary" style="padding: 10px 24px; font-weight: 800; border-radius: 999px;">
                    Selesai &amp; Simpan
                </button>
            </div>
        </div>
    </div>


    <!-- MODAL 8: PREVIEW & KIRIM EMAIL LAPORAN BULANAN KE PESERTA / ORANG TUA -->
    <div id="modal-email-report" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 620px; padding: 0; overflow: hidden;">
            <div style="background: #18181B; color: #FFFFFF; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center; gap: 8px; font-size: 12px;">
                    <span>✉️</span> <strong>Preview Email Laporan Progres Bulanan Mathverse</strong>
                </div>
                <button type="button" onclick="closeModal('modal-email-report')" style="background: none; border: none; color: #FFFFFF; font-size: 18px; cursor: pointer;">✕</button>
            </div>

            <div style="padding: 24px; max-height: 72vh; overflow-y: auto;">
                <div style="padding-bottom: 12px; border-bottom: 1px solid var(--border-light); margin-bottom: 16px; font-size: 12px; line-height:1.6;">
                    <div><strong>Dari:</strong> Mathverse EdTech (admin@mathverse.id)</div>
                    <div><strong>Kepada:</strong> <span id="email-preview-target" style="color:var(--primary); font-weight:700;">-</span></div>
                    <div><strong>Subjek:</strong> 📊 Laporan Progres Belajar Mathverse — <span id="email-preview-subject-name">Peserta</span> (<span id="email-preview-period">Desember 2026</span>)</div>
                </div>

                <div style="font-size: 13px; line-height: 1.65; color: var(--text-dark);">
                    <p style="margin-top:0;">Yth. Orang Tua / Wali dari <strong id="email-preview-student-name">Siswa</strong>,</p>
                    <p>
                        Berikut rangkuman perkembangan belajar ananda <strong id="email-preview-student-name-2">Siswa</strong> (<strong id="email-preview-grade">Kelas 5 SD</strong> · <span id="email-preview-plan-val" class="badge-pill badge-yellow" style="font-size:10.5px;">FREE</span>) selama periode <strong id="email-preview-period-2">Desember 2026</strong> di Mathverse:
                    </p>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 16px 0;">
                        <div style="padding: 12px; background: #F5F3FF; border: 1px solid #DDD6FE; border-radius: 12px;">
                            <div style="font-size: 11px; color: #6D28D9; font-weight:700;">TOTAL XP BELAJAR</div>
                            <div style="font-size: 20px; font-weight: 800; color: var(--primary);" id="email-preview-xp-val">100 XP</div>
                        </div>
                        <div style="padding: 12px; background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 12px;">
                            <div style="font-size: 11px; color: #B45309; font-weight:700;">STREAK BELAJAR</div>
                            <div style="font-size: 20px; font-weight: 800; color: #D97706;" id="email-preview-streak-val">1 Hari 🔥</div>
                        </div>
                    </div>

                    <div style="padding: 14px; background: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 12px; margin-bottom: 16px;">
                        <div style="font-weight: 800; color: #065F46; font-size: 12px; margin-bottom: 4px;">
                            Catatan Fasilitator (<span id="email-preview-facilitator">Kak Farhana Wahidiyah</span>):
                        </div>
                        <p id="email-preview-note" style="margin: 0; font-size: 12px; color: #047857;">
                            Ananda menunjukkan perkembangan belajar yang sangat baik bulan ini.
                        </p>
                    </div>

                    <p style="font-size: 11px; color: var(--text-muted); margin: 0;">
                        Laporan bulanan resmi ini diterbitkan melalui Super Admin Mathverse sesuai email yang terdaftar.
                    </p>
                </div>
            </div>

            <div style="background: #F4F4F5; padding: 12px 20px; display: flex; justify-content: space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <a id="email-preview-gmail-btn" href="https://mail.google.com/mail/?view=cm&fs=1" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="font-size: 12px; padding: 7px 14px; text-decoration:none; font-weight:700;">
                    📧 Buka di Gmail Web ↗
                </a>
                <div style="display:flex; gap:8px;">
                    <button type="button" onclick="closeModal('modal-email-report')" class="btn btn-outline" style="font-size: 12px; padding: 7px 14px;">
                        Tutup
                    </button>
                    <button type="button" id="email-preview-send-btn" onclick="sendPreviewedMonthlyReport()" class="btn btn-primary" style="font-size: 12px; padding: 7px 16px; font-weight:800;">
                        ✉️ Kirim Email Sekarang
                    </button>
                </div>
            </div>
        </div>
    </div>


    <!-- MODAL 9: LUPA KATA SANDI -->
    <div id="modal-forgot" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 400px; padding: 26px;">
            <h3 style="font-size:18px; font-weight:800; margin-bottom:8px;">Atur Ulang Kata Sandi</h3>
            <p style="font-size:12px; color:var(--text-muted); margin-bottom:16px;">
                Masukkan email orang tua atau username anak yang terdaftar untuk menerima tautan pemulihan kata sandi.
            </p>
            <div class="form-group">
                <label class="form-label">Email atau Username</label>
                <input type="text" id="inp-forgot-ident" class="form-input pill-input" placeholder="contoh: sinta.dewi@gmail.com">
            </div>
            <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
                <button type="button" onclick="closeModal('modal-forgot')" class="btn btn-outline">Batal</button>
                <button type="button" onclick="handleForgotSubmit()" class="btn btn-primary">Kirim Tautan</button>
            </div>
        </div>
    </div>

    <!-- TOAST BANNER GLOBAL -->
    <div id="toast-banner" class="toast-banner" style="display:none;">
        <span id="toast-icon">✨</span>
        <span id="toast-message">Pesan notifikasi</span>
    </div>
`;
