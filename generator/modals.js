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
                    <button type="button" onclick="closeModal('modal-reading'); openExerciseModal();" class="btn btn-primary" style="padding: 10px 24px; font-weight: 800; border-radius: 999px;">
                        Lanjut ke Latihan Soal →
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


    <!-- MODAL 3: TONTON VIDEO YOUTUBE MATERI (PREMIUM) -->
    <div id="modal-video" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 680px; padding: 0; overflow:hidden; background: #0F172A; color: #FFFFFF;">
            <div style="background: #1E293B; padding: 12px 20px; display:flex; justify-content:space-between; align-items:center; border-bottom: 1px solid #334155;">
                <div style="display:flex; align-items:center; gap: 8px;">
                    <span style="color:#EF4444; font-size:18px;">▶️</span>
                    <strong style="font-size: 13.5px;" id="modal-video-title">Video Pembahasan: Trik Cepat KPK &amp; FPB</strong>
                </div>
                <button type="button" onclick="closeModal('modal-video')" style="background: none; border: none; color: #FFFFFF; font-size: 18px; cursor: pointer;">✕</button>
            </div>

            <!-- Frame Simulasi Player YouTube -->
            <div style="background: #000000; padding: 36px 20px; text-align:center;">
                <div style="max-width: 520px; margin: 0 auto; background: #1E293B; border-radius: 16px; padding: 30px 20px; border: 2px dashed #475569;">
                    <div style="font-size: 54px; margin-bottom: 12px;">📺</div>
                    <h3 style="font-size: 17px; font-weight: 800; color: #F8FAFC; margin-bottom: 6px;">
                        Kupas Tuntas Soal Cerita KPK &amp; FPB
                    </h3>
                    <p style="font-size: 12.5px; color: #94A3B8; margin-bottom: 16px;">
                        Dipandu oleh: <strong style="color: #FFCE47;" id="modal-video-host">Kak Farhana Wahidiyah</strong> · Durasi: 12 Menit
                    </p>
                    <div style="display:inline-flex; gap:10px; background: rgba(0,0,0,0.6); padding: 8px 18px; border-radius: 999px; font-size: 12px; color: #34D399; font-weight:700;">
                        <span>▶️ Memutar Video Definisi &amp; Contoh Soal...</span>
                    </div>
                </div>
            </div>

            <div style="background: #1E293B; padding: 12px 20px; display:flex; justify-content:space-between; align-items:center; border-top: 1px solid #334155;">
                <span style="font-size: 12px; color: #94A3B8;">Akses Eksklusif Mathverse Premium</span>
                <button type="button" onclick="closeModal('modal-video')" class="btn btn-primary" style="padding: 7px 18px; font-size: 12px;">
                    Tutup Video
                </button>
            </div>
        </div>
    </div>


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


    <!-- MODAL 5: SIMULASI ZOOM LIVE CLASS -->
    <div id="modal-zoom" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 820px; padding: 0; overflow: hidden; background: #0F172A; color: #FFFFFF; border: 1.5px solid #334155;">
            <!-- Zoom Header Bar -->
            <div style="background: #1E293B; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #334155;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #EF4444;"></span>
                    <span style="font-size: 13px; font-weight: 800; color: #F8FAFC;">LIVE: Kelas 5 SD — Kupas Tuntas KPK &amp; FPB</span>
                    <span class="badge-pill" style="background: rgba(99, 102, 241, 0.2); color: #A5B4FC; font-size: 11px;">Zoom ID: 883-9201-9485</span>
                </div>
                <div style="display: flex; align-items: center; gap: 12px;">
                    <span style="font-size: 12px; color: #94A3B8;">Fasilitator: <strong style="color:#FFCE47;" id="modal-zoom-host">Kak Farhana Wahidiyah</strong></span>
                    <button type="button" onclick="closeModal('modal-zoom')" class="btn" style="background: #EF4444; color: #FFFFFF; padding: 5px 12px; font-size: 11.5px; border-radius: 6px;">
                        Tinggalkan Sesi ✕
                    </button>
                </div>
            </div>

            <!-- Zoom Video Stage Layout -->
            <div style="display: flex; min-height: 380px; background: #0B0F19;">
                <div style="flex: 1; padding: 24px; display: flex; flex-direction: column; justify-content: space-between; background: radial-gradient(circle at center, #1E293B 0%, #0F172A 100%); position: relative;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span class="badge-pill badge-yellow" style="color: #000; font-weight: 800;">Papan Tulis Interaktif</span>
                        <span style="font-size: 12px; color: #34D399;">Presensi Siswa: Tercatat Otomatis ✓</span>
                    </div>

                    <div style="text-align: center; padding: 24px; background: rgba(15, 23, 42, 0.75); border: 1.5px dashed #475569; border-radius: 14px; margin: 20px 0;">
                        <div style="font-size: 13px; color: #38BDF8; font-weight: 700; margin-bottom: 6px;">PEMBAHASAN SOAL KPK &amp; FPB:</div>
                        <h3 style="font-size: 19px; font-weight: 800; color: #FFFFFF; margin-bottom: 12px; line-height: 1.4;">
                            "Lampu A menyala tiap 6 detik, Lampu B tiap 8 detik.<br>Pada detik keberapakah menyala bersama?"
                        </h3>
                        <div style="display: inline-flex; gap: 14px; background: #1E293B; padding: 8px 18px; border-radius: 999px; font-size: 13.5px; font-weight: 700;">
                            <span style="color: #FBBF24;">KPK(6, 8) = 24</span>
                            <span style="color: #94A3B8;">·</span>
                            <span style="color: #34D399;">Jawaban: Detik ke-24</span>
                        </div>
                    </div>

                    <div style="position: absolute; bottom: 20px; right: 20px; width: 130px; height: 95px; background: #334155; border-radius: 10px; border: 2px solid #6366F1; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; padding: 6px;">
                        <div style="text-align: center; margin-bottom: 4px; font-size: 26px;">👩‍🏫</div>
                        <div style="font-size: 9.5px; font-weight: 800; background: rgba(0,0,0,0.7); padding: 2px 4px; border-radius: 4px; text-align: center;" id="modal-zoom-badge-host">
                            Kak Farhana (Host)
                        </div>
                    </div>
                </div>

                <!-- Chat Box Sidebar -->
                <div style="width: 250px; background: #1E293B; border-left: 1px solid #334155; display: flex; flex-direction: column; justify-content: space-between;">
                    <div style="padding: 10px 14px; border-bottom: 1px solid #334155; font-size: 12px; font-weight: 800; color: #94A3B8;">
                        Obrolan Kelas Live
                    </div>
                    <div style="padding: 12px; font-size: 11.5px; display: flex; flex-direction: column; gap: 8px; overflow-y: auto; flex: 1;">
                        <div>
                            <strong style="color: #FBBF24;">Fasilitator:</strong>
                            <div style="color: #E2E8F0;">Halo adik-adik, mari kita diskusikan soal KPK!</div>
                        </div>
                        <div>
                            <strong style="color: #60A5FA;">Alya Putri:</strong>
                            <div style="color: #CBD5E1;">Siap Kak, caranya mudah dipahami!</div>
                        </div>
                    </div>
                    <div style="padding: 8px; border-top: 1px solid #334155;">
                        <button type="button" onclick="showToast('Pesan sapaan terkirim ke Fasilitator!')" class="btn btn-outline" style="width:100%; font-size:11px; padding:6px; color:#A5B4FC; border-color:#475569;">
                            Kirim Sapaan ✋
                        </button>
                    </div>
                </div>
            </div>

            <!-- Footer Control Bar -->
            <div style="background: #1E293B; padding: 10px 20px; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #334155;">
                <span style="font-size: 12px; color: #94A3B8;">Koneksi Live: Stabil (28 ms)</span>
                <button type="button" onclick="closeModal('modal-zoom')" class="btn btn-primary" style="padding: 6px 18px; font-size: 12px;">
                    Selesai &amp; Kembali
                </button>
            </div>
        </div>
    </div>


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


    <!-- MODAL 6B: PAYMENT GATEWAY (MIDTRANS / XENDIT STYLE CHECKOUT) -->
    <div id="modal-payment-gateway" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 620px; padding: 0; overflow:hidden; border-radius: 24px; border: 2px solid var(--primary-border); background:#FFFFFF; box-shadow: 0 20px 50px rgba(0,0,0,0.25);">
            <!-- Gateway Header Bar -->
            <div style="background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%); color: #FFFFFF; padding: 18px 24px; display:flex; justify-content:space-between; align-items:center;">
                <div style="display:flex; align-items:center; gap: 12px;">
                    <div style="width: 38px; height: 38px; border-radius: 50%; background: #FFCE47; color: #18181B; display:flex; align-items:center; justify-content:center; font-size: 20px;">
                        💳
                    </div>
                    <div>
                        <div style="font-size: 15px; font-weight: 800;">Mathverse Payment Gateway</div>
                        <div style="font-size: 11.5px; color: #C7D2FE;">Enkripsi SSL 256-Bit · Aman &amp; Terverifikasi</div>
                    </div>
                </div>
                <button type="button" onclick="closeModal('modal-payment-gateway')" style="background:none; border:none; color:#FFFFFF; font-size:22px; cursor:pointer;">✕</button>
            </div>

            <!-- Body Checkout -->
            <div style="padding: 24px;" id="pg-checkout-view">
                <!-- Ringkasan Tagihan Order -->
                <div style="background: #F8FAFC; border: 1.5px solid var(--border-light); border-radius: 16px; padding: 16px 20px; margin-bottom: 20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                    <div>
                        <span class="badge-pill badge-yellow" style="font-size:10px; margin-bottom:2px;">Order #MV-9024</span>
                        <div style="font-size: 15px; font-weight: 800; color:var(--text-dark);">Paket Langganan Mathverse Premium (1 Bulan)</div>
                        <div style="font-size: 11.5px; color:var(--text-muted);">Akses penuh Live Class Zoom &amp; Video Pembahasan</div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-size: 11px; color:var(--text-muted);">Total Tagihan</div>
                        <div style="font-size: 24px; font-weight: 800; color:var(--primary);">Rp 50.000</div>
                    </div>
                </div>

                <!-- Tab Pemilihan Metode Pembayaran -->
                <div style="margin-bottom: 14px;">
                    <label class="form-label" style="font-size:12.5px; font-weight:800; margin-bottom:8px;">Pilih Metode Pembayaran:</label>
                    <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px;">
                        <button type="button" onclick="switchPaymentMethod('qris')" id="btn-pm-qris" class="btn btn-outline" style="padding: 10px 8px; font-size: 12px; font-weight: 800; border-radius: 12px; border-color: var(--primary); background: #FAF5FF; color: var(--primary);">
                            📱 QRIS (Instant)
                        </button>
                        <button type="button" onclick="switchPaymentMethod('va')" id="btn-pm-va" class="btn btn-outline" style="padding: 10px 8px; font-size: 12px; font-weight: 800; border-radius: 12px;">
                            🏦 Virtual Account
                        </button>
                        <button type="button" onclick="switchPaymentMethod('card')" id="btn-pm-card" class="btn btn-outline" style="padding: 10px 8px; font-size: 12px; font-weight: 800; border-radius: 12px;">
                            💳 Kartu Kredit
                        </button>
                    </div>
                </div>

                <!-- Konten 1: QRIS -->
                <div id="pg-method-qris" style="background:#FAF5FF; border:1.5px solid #E9D5FF; border-radius:18px; padding:20px; text-align:center; margin-bottom:20px;">
                    <div style="font-size: 12.5px; font-weight: 800; color: var(--primary); margin-bottom: 4px;">
                        Pindai Kode QRIS dengan E-Wallet atau M-Banking:
                    </div>
                    <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 12px;">
                        Mendukung: GoPay, OVO, Dana, ShopeePay, LinkAja, BCA, Mandiri, BRI
                    </div>

                    <!-- Kode QR SVG Realistis -->
                    <div style="display:inline-block; background:#FFFFFF; padding:14px; border-radius:14px; border:2px solid #DDD6FE; box-shadow: 0 4px 14px rgba(0,0,0,0.06); margin-bottom:12px;">
                        <svg width="150" height="150" viewBox="0 0 100 100" fill="none">
                            <rect width="100" height="100" fill="#FFFFFF"/>
                            <!-- Pojok Kiri Atas -->
                            <rect x="10" y="10" width="24" height="24" rx="4" stroke="#1E1B4B" stroke-width="4"/>
                            <rect x="16" y="16" width="12" height="12" fill="#6344E8"/>
                            <!-- Pojok Kanan Atas -->
                            <rect x="66" y="10" width="24" height="24" rx="4" stroke="#1E1B4B" stroke-width="4"/>
                            <rect x="72" y="16" width="12" height="12" fill="#6344E8"/>
                            <!-- Pojok Kiri Bawah -->
                            <rect x="10" y="66" width="24" height="24" rx="4" stroke="#1E1B4B" stroke-width="4"/>
                            <rect x="16" y="72" width="12" height="12" fill="#6344E8"/>
                            <!-- Pola QR Tengah -->
                            <rect x="42" y="14" width="6" height="6" fill="#1E1B4B"/>
                            <rect x="52" y="24" width="6" height="6" fill="#1E1B4B"/>
                            <rect x="42" y="38" width="16" height="16" rx="2" fill="#FFCE47"/>
                            <rect x="20" y="44" width="6" height="6" fill="#1E1B4B"/>
                            <rect x="74" y="44" width="8" height="6" fill="#1E1B4B"/>
                            <rect x="42" y="66" width="8" height="8" fill="#1E1B4B"/>
                            <rect x="66" y="66" width="6" height="12" fill="#1E1B4B"/>
                            <rect x="80" y="76" width="8" height="8" fill="#1E1B4B"/>
                        </svg>
                        <div style="font-size: 11px; font-weight: 800; color: #1E1B4B; margin-top: 4px;">NMID: ID10248839201</div>
                    </div>

                    <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 16px;">
                        Batas waktu pembayaran: <strong style="color:#EF4444;" id="pg-countdown-timer">14:59</strong>
                    </div>

                    <button type="button" onclick="processPaymentSimulation('QRIS Instant')" class="btn btn-primary" style="width: 100%; padding: 13px; font-size: 14px; font-weight: 800; border-radius: 14px; box-shadow: 0 6px 18px rgba(112,79,230,0.35);">
                        ⚡ Konfirmasi Pembayaran QRIS (Simulasi Bayar)
                    </button>
                </div>

                <!-- Konten 2: Virtual Account -->
                <div id="pg-method-va" style="display:none; background:#F8FAFC; border:1.5px solid var(--border-light); border-radius:18px; padding:20px; margin-bottom:20px;">
                    <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 4px;">Nomor Virtual Account (BCA / Mandiri / BRI):</div>
                    <div style="display:flex; justify-content:space-between; align-items:center; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:12px; padding:12px 16px; margin-bottom:12px;">
                        <span style="font-size: 20px; font-weight: 800; letter-spacing: 1.5px; color:#1E1B4B;">8808 2026 8924 0122</span>
                        <button type="button" onclick="navigator.clipboard.writeText('8808202689240122'); showToast('Nomor VA berhasil disalin!');" class="btn btn-outline" style="padding: 5px 12px; font-size:11.5px;">
                            Salin 📋
                        </button>
                    </div>
                    <div style="font-size: 11.5px; color: var(--text-muted); line-height: 1.5; margin-bottom: 18px;">
                        Atas Nama: <strong>MATHVERSE - KURSUS SD</strong><br>
                        Transfer dari ATM, Internet Banking, atau Mobile Banking sesuai nominal Rp 50.000.
                    </div>

                    <button type="button" onclick="processPaymentSimulation('Virtual Account')" class="btn btn-primary" style="width: 100%; padding: 13px; font-size: 14px; font-weight: 800; border-radius: 14px;">
                        🏦 Konfirmasi Transfer Virtual Account (Simulasi)
                    </button>
                </div>

                <!-- Konten 3: Kartu Kredit / Debit -->
                <div id="pg-method-card" style="display:none; background:#F8FAFC; border:1.5px solid var(--border-light); border-radius:18px; padding:20px; margin-bottom:20px;">
                    <div class="form-group">
                        <label class="form-label" style="font-size:12px;">Nomor Kartu (Visa / Mastercard)</label>
                        <input type="text" class="form-input pill-input" value="4122 8901 2345 6789" placeholder="4xxx xxxx xxxx xxxx">
                    </div>
                    <div class="grid-2">
                        <div class="form-group">
                            <label class="form-label" style="font-size:12px;">Berlaku Hingga</label>
                            <input type="text" class="form-input pill-input" value="12/28" placeholder="MM/YY">
                        </div>
                        <div class="form-group">
                            <label class="form-label" style="font-size:12px;">CVV / CVC</label>
                            <input type="password" class="form-input pill-input" value="882" placeholder="3 digit">
                        </div>
                    </div>

                    <button type="button" onclick="processPaymentSimulation('Kartu Kredit/Debit')" class="btn btn-primary" style="width: 100%; padding: 13px; font-size: 14px; font-weight: 800; border-radius: 14px;">
                        💳 Bayar Sekarang Rp 50.000 (Simulasi)
                    </button>
                </div>
            </div>

            <!-- Tampilan Loading Verifikasi Gateway -->
            <div id="pg-loading-view" style="display:none; padding: 50px 24px; text-align:center;">
                <div style="font-size: 48px; margin-bottom: 16px;">⏳</div>
                <h3 style="font-size: 18px; font-weight: 800; color: var(--text-dark); margin-bottom: 8px;">
                    Menghubungkan ke Gateway Pembayaran...
                </h3>
                <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
                    Memverifikasi status transfer dan mengaktifkan akun Premium Anda.
                </p>
            </div>

            <!-- Tampilan Berhasil / Kwitansi Lunas -->
            <div id="pg-success-view" style="display:none; padding: 36px 28px; text-align:center;">
                <div style="width: 72px; height: 72px; border-radius: 50%; background: #ECFDF5; border: 3px solid #10B981; color: #10B981; font-size: 38px; display:flex; align-items:center; justify-content:center; margin: 0 auto 16px;">
                    ✓
                </div>

                <span class="badge-pill badge-success" style="font-size:11px; margin-bottom:8px;">Transaksi Berhasil · LUNAS</span>
                <h2 style="font-size: 24px; font-weight: 800; color: var(--text-dark); margin-bottom: 6px;">
                    Selamat! Akun Anda Telah Premium ⭐
                </h2>
                <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 20px;">
                    Pembayaran sebesar <strong>Rp 50.000</strong> berhasil diverifikasi. Seluruh fitur bimbingan Live Zoom dan Video Pembahasan kini aktif!
                </p>

                <!-- Kwitansi / Bukti Pembayaran -->
                <div style="background: #F8FAFC; border: 1.5px dashed #CBD5E1; border-radius: 16px; padding: 16px 20px; text-align:left; font-size:12.5px; margin-bottom: 24px; line-height: 1.6;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                        <span style="color:var(--text-muted);">No. Referensi:</span>
                        <strong id="pg-receipt-trx">TRX-20261130-98421</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                        <span style="color:var(--text-muted);">Metode Bayar:</span>
                        <strong id="pg-receipt-method">QRIS Instant</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                        <span style="color:var(--text-muted);">Status Langganan:</span>
                        <span style="color:#10B981; font-weight:800;">AKTIF (1 Bulan)</span>
                    </div>
                    <div style="display:flex; justify-content:space-between;">
                        <span style="color:var(--text-muted);">Email Siswa / Ortu:</span>
                        <strong id="pg-receipt-email">sinta.dewi@gmail.com</strong>
                    </div>
                </div>

                <button type="button" onclick="finishPaymentAndEnjoy()" class="btn btn-primary" style="width: 100%; padding: 13px; font-size: 14px; font-weight: 800; border-radius: 14px; box-shadow: 0 6px 18px rgba(112,79,230,0.35);">
                    Buka Akses Belajar Premium Sekarang 🚀
                </button>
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


    <!-- MODAL 8: SIMULASI EMAIL LAPORAN BULANAN KE ORANG TUA -->
    <div id="modal-email-report" class="modal-backdrop" style="display:none;">
        <div class="mv-card" style="width: 100%; max-width: 600px; padding: 0; overflow: hidden;">
            <div style="background: #18181B; color: #FFFFFF; padding: 12px 20px; display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center; gap: 8px; font-size: 12px;">
                    <span>✉️</span> <strong>Simulasi Email: Laporan Bulanan Siswa Mathverse</strong>
                </div>
                <button type="button" onclick="closeModal('modal-email-report')" style="background: none; border: none; color: #FFFFFF; font-size: 18px; cursor: pointer;">✕</button>
            </div>

            <div style="padding: 24px; max-height: 75vh; overflow-y: auto;">
                <div style="padding-bottom: 12px; border-bottom: 1px solid var(--border-light); margin-bottom: 16px; font-size: 12px;">
                    <div><strong>Dari:</strong> admin@mathverse.id (Super Administrator)</div>
                    <div><strong>Kepada:</strong> <span id="email-preview-target">sinta.dewi@gmail.com</span></div>
                    <div><strong>Subjek:</strong> 📊 Laporan Perkembangan Belajar Ananda — Periode Bulan Ini</div>
                </div>

                <div style="font-size: 13px; line-height: 1.6; color: var(--text-dark);">
                    <p>Kepada Yth. <strong>Bunda Sinta Dewi</strong> (Orang Tua / Wali),</p>
                    <p>
                        Berikut kami sampaikan rangkuman perkembangan belajar ananda <strong>Alya Putri</strong> (Kelas 5 SD) di Mathverse:
                    </p>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 16px 0;">
                        <div style="padding: 12px; background: #F8FAFC; border-radius: 8px;">
                            <div style="font-size: 11px; color: var(--text-muted);">TOTAL XP BELAJAR</div>
                            <div style="font-size: 18px; font-weight: 800; color: var(--primary);" id="email-preview-xp-val">1500 XP</div>
                        </div>
                        <div style="padding: 12px; background: #F8FAFC; border-radius: 8px;">
                            <div style="font-size: 11px; color: var(--text-muted);">STREAK BELAJAR</div>
                            <div style="font-size: 18px; font-weight: 800; color: #F59E0B;" id="email-preview-streak-val">5 Hari 🔥</div>
                        </div>
                    </div>

                    <div style="padding: 12px; background: #F0FDF4; border: 1px solid #BBF7D0; border-radius: 10px; margin-bottom: 16px;">
                        <div style="font-weight: 800; color: #166534; font-size: 12px; margin-bottom: 4px;">Catatan Fasilitator:</div>
                        <p style="margin: 0; font-size: 11.5px; color: #15803D;">
                            Ananda Alya sangat antusias dan konsisten dalam menyelesaikan misi belajar mingguan. Konsep pecahan senilai dan KPK telah dikuasai dengan sangat baik.
                        </p>
                    </div>

                    <p style="font-size: 11px; color: var(--text-muted); margin: 0;">
                        Laporan otomatis ini diterbitkan oleh Super Admin Mathverse sesuai email yang didaftarkan orang tua.
                    </p>
                </div>
            </div>

            <div style="background: #F4F4F5; padding: 12px 20px; display: flex; justify-content: flex-end;">
                <button type="button" onclick="closeModal('modal-email-report')" class="btn btn-outline" style="font-size: 12px; padding: 6px 16px;">
                    Tutup Preview Email
                </button>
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
