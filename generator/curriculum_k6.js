// generator/curriculum_k6.js
// KURIKULUM LENGKAP KELAS 6 SD (7 BAB, 32 SUB-BAB & LATIHAN BAB × 5 SOAL = 160 SOAL ASLI)

module.exports = {
    grade: 'Kelas 6 SD',
    world: 'Dunia 3 · Zona Master',
    icon: '👑',
    chapters: [
        {
            id: 'k6_b1',
            bab: 'Bab 1',
            title: 'Bilangan Bulat',
            icon: '🧮',
            desc: 'Sifat-sifat operasi hitung, perpangkatan & akar pangkat tiga, menentukan FPB & KPK, dan Latihan Bab 1.',
            guide: '<h4>Ringkasan Bab 1: Bilangan Bulat</h4><ul><li><strong>A. Sifat Operasi Hitung:</strong> Komutatif, Asosiatif, Distributif, serta aturan tanda perkalian/pembagian bilangan bulat (+ × - = -, - × - = +).</li><li><strong>B. Pangkat &amp; Akar Pangkat Tiga:</strong> a³ = a × a × a; ∛(a³) = a (contoh: 4³ = 64, ∛125 = 5).</li><li><strong>C. FPB &amp; KPK:</strong> Menggunakan faktorisasi prima untuk 2 atau 3 bilangan.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Sifat-Sifat Operasi Hitung', icon: '⭐',
                    questions: [
                        ['Hasil dari (-6) × 4 adalah...', ['-24', '24', '-10'], 0, 'Negatif dikali positif menghasilkan negatif: -24.'],
                        ['Hasil dari (-5) × (-7) adalah...', ['-35', '35', '-12'], 1, 'Negatif dikali negatif menghasilkan positif: 35.'],
                        ['Bentuk distributif dari 8 × (20 - 3) adalah...', ['(8 × 20) - (8 × 3)', '8 × 20 - 3', '(8 - 20) × 3'], 0, 'Distributif terhadap pengurangan: (8 × 20) - (8 × 3) = 136.'],
                        ['Hasil dari (-36) ÷ 9 adalah...', ['4', '-4', '-27'], 1, 'Negatif dibagi positif hasilnya negatif: -4.'],
                        ['Hasil dari 12 + (-8) × 2 adalah...', ['8', '-4', '4'], 1, 'Kerjakan perkalian dulu: (-8) × 2 = -16, lalu 12 + (-16) = -4.']
                    ]
                },
                {
                    code: 'B', title: 'Perpangkatan & Akar Pangkat Tiga', icon: '📖',
                    questions: [
                        ['Hasil dari 4³ (empat pangkat tiga) adalah...', ['12', '16', '64'], 2, '4³ = 4 × 4 × 4 = 64.'],
                        ['Hasil dari ∛125 (akar pangkat tiga dari 125) adalah...', ['5', '15', '25'], 0, 'Karena 5 × 5 × 5 = 125, maka ∛125 = 5.'],
                        ['Hasil dari 6³ adalah...', ['36', '216', '180'], 1, '6 × 6 × 6 = 216.'],
                        ['Hasil dari ∛1.000 adalah...', ['10', '100', '20'], 0, '10 × 10 × 10 = 1.000, maka ∛1.000 = 10.'],
                        ['Hasil dari 3³ + 2³ adalah...', ['15', '35', '125'], 1, '27 + 8 = 35.']
                    ]
                },
                {
                    code: 'C', title: 'Menentukan FPB dan KPK', icon: '⚡',
                    questions: [
                        ['FPB dari 24, 36, dan 48 adalah...', ['6', '12', '24'], 1, '12 adalah faktor terbesar yang membagi habis 24, 36, dan 48.'],
                        ['KPK dari 12, 15, dan 20 adalah...', ['30', '60', '120'], 1, '60 habis dibagi 12 (5), 15 (4), dan 20 (3).'],
                        ['Faktorisasi prima dari 36 adalah...', ['2² × 3²', '2³ × 3', '4 × 9'], 0, '36 = 4 × 9 = 2² × 3².'],
                        ['Tiga lampu berkedip tiap 4, 6, dan 8 detik. Kapan ketiganya berkedip bersamaan?', ['12 detik', '24 detik', '48 detik'], 1, 'KPK dari 4, 6, dan 8 adalah 24 detik.'],
                        ['Ada 40 apel dan 60 jeruk dibagi dalam parsel sama rata. Maksimal berapa parsel?', ['10 parsel', '20 parsel', '15 parsel'], 1, 'FPB dari 40 dan 60 adalah 20 parsel.']
                    ]
                },
                {
                    code: '★', title: 'Latihan Bab 1 (Evaluasi)', icon: '🏆',
                    questions: [
                        ['Hasil dari 5³ - ∛64 adalah...', ['121', '117', '129'], 0, '125 - 4 = 121.'],
                        ['Hasil dari (-48) ÷ (-6) + 12 adalah...', ['4', '20', '-20'], 1, '(-48) ÷ (-6) = 8, lalu 8 + 12 = 20.'],
                        ['Sebuah kubus volumenya 343 cm³. Panjang rusuk kubus tersebut adalah...', ['6 cm', '7 cm', '8 cm'], 1, '∛343 = 7 cm karena 7 × 7 × 7 = 343.'],
                        ['KPK dari 18 dan 24 adalah...', ['36', '72', '48'], 1, '18 = 2×3² dan 24 = 2³×3 -> KPK = 2³×3² = 72.'],
                        ['FPB dari 30 dan 45 adalah...', ['5', '15', '10'], 1, '30 = 2×3×5 dan 45 = 3²×5 -> FPB = 3×5 = 15.']
                    ]
                }
            ]
        },
        {
            id: 'k6_b2',
            bab: 'Bab 2',
            title: 'Satuan Volume dan Debit',
            icon: '💧',
            desc: 'Konversi satuan volume (m³, dm³/liter, cm³/cc), satuan debit, dan Latihan Bab 2.',
            guide: '<h4>Ringkasan Bab 2: Satuan Volume &amp; Debit</h4><ul><li><strong>A. Satuan Volume:</strong> Tangga kubik (km³..mm³) tiap turun 1 tangga ×1.000, naik ÷1.000. Hubungan penting: <strong>1 dm³ = 1 liter</strong>, <strong>1 cm³ = 1 ml = 1 cc</strong>, <strong>1 m³ = 1.000 liter</strong>.</li><li><strong>B. Satuan Debit:</strong> Debit (D) = Volume (V) ÷ Waktu (W). Volume = D × W. Waktu = V ÷ D.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Satuan Volume', icon: '⭐',
                    questions: [
                        ['1 dm³ sama dengan berapa liter?', ['1 liter', '10 liter', '1.000 liter'], 0, '1 dm³ tepat sama dengan 1 liter!'],
                        ['2 m³ sama dengan berapa liter (dm³)?', ['200 liter', '2.000 liter', '20 liter'], 1, 'Turun 1 tangga kubik (×1.000): 2 × 1.000 = 2.000 liter.'],
                        ['3 liter sama dengan berapa cm³ (ml)?', ['300 cm³', '3.000 cm³', '30 cm³'], 1, '1 liter = 1.000 ml = 1.000 cm³, jadi 3 liter = 3.000 cm³.'],
                        ['5.000 cm³ sama dengan berapa liter?', ['5 liter', '50 liter', '0,5 liter'], 0, '5.000 ÷ 1.000 = 5 dm³ = 5 liter.'],
                        ['1.500 ml + 2 liter sama dengan berapa liter?', ['3,5 liter', '1.502 liter', '2,5 liter'], 0, '1,5 liter + 2 liter = 3,5 liter.']
                    ]
                },
                {
                    code: 'B', title: 'Satuan Debit', icon: '⚡',
                    questions: [
                        ['Rumus untuk menghitung Debit air adalah...', ['Volume ÷ Waktu', 'Volume × Waktu', 'Waktu ÷ Volume'], 0, 'Debit = Volume ÷ Waktu.'],
                        ['Air sebanyak 60 liter mengalir dalam 3 menit. Debitnya adalah...', ['20 liter/menit', '180 liter/menit', '30 liter/menit'], 0, '60 ÷ 3 = 20 liter/menit.'],
                        ['Debit keran 5 liter/menit. Dalam 8 menit, volume air yang keluar adalah...', ['40 liter', '13 liter', '35 liter'], 0, 'Volume = Debit × Waktu = 5 × 8 = 40 liter.'],
                        ['Debit 120 liter/menit sama dengan berapa liter/detik?', ['2 liter/detik', '20 liter/detik', '60 liter/detik'], 0, '1 menit = 60 detik, maka 120 ÷ 60 = 2 liter/detik.'],
                        ['Bak 100 liter diisi keran berdebit 25 liter/menit. Waktu yang dibutuhkan adalah...', ['4 menit', '5 menit', '25 menit'], 0, 'Waktu = Volume ÷ Debit = 100 ÷ 25 = 4 menit.']
                    ]
                },
                {
                    code: '★', title: 'Latihan Bab 2 (Evaluasi)', icon: '🏆',
                    questions: [
                        ['4.000 ml + 3 dm³ sama dengan berapa liter?', ['7 liter', '43 liter', '70 liter'], 0, '4 liter + 3 liter = 7 liter.'],
                        ['Keran mengalirkan 240 liter dalam 4 menit. Debitnya adalah...', ['60 liter/menit', '40 liter/menit', '80 liter/menit'], 0, '240 ÷ 4 = 60 liter/menit.'],
                        ['Debit 3 liter/detik selama 1 menit menghasilkan volume...', ['180 liter', '30 liter', '63 liter'], 0, '3 liter/detik × 60 detik = 180 liter.'],
                        ['Kolam 600 liter diisi selang berdebit 30 liter/menit. Kolam penuh dalam...', ['20 menit', '15 menit', '30 menit'], 0, '600 ÷ 30 = 20 menit.'],
                        ['0,5 m³ sama dengan berapa liter?', ['50 liter', '500 liter', '5.000 liter'], 1, '0,5 × 1.000 = 500 liter.']
                    ]
                }
            ]
        },
        {
            id: 'k6_b3',
            bab: 'Bab 3',
            title: 'Bangun Datar dan Bangun Ruang',
            icon: '📦',
            desc: 'Luas bangun datar (termasuk lingkaran), volume & luas permukaan bangun ruang, serta Latihan Bab 3.',
            guide: '<h4>Ringkasan Bab 3: Bangun Datar &amp; Bangun Ruang</h4><ul><li><strong>A. Luas Bangun Datar:</strong> Lingkaran L = π × r² (π = 22/7 atau 3,14), Layang-layang/Belah Ketupat L = ½ × d1 × d2, Trapesium L = ½ × (a+b) × t.</li><li><strong>B. Bangun Ruang:</strong> Prisma V = Luas Alas × t; Tabung V = π × r² × t; Kubus V = s³; Balok V = p × l × t.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Luas Bangun Datar', icon: '⭐',
                    questions: [
                        ['Luas lingkaran berjari-jari 7 cm (π = 22/7) adalah...', ['44 cm²', '154 cm²', '77 cm²'], 1, 'L = 22/7 × 7 × 7 = 154 cm².'],
                        ['Luas belah ketupat dengan diagonal 10 cm dan 8 cm adalah...', ['40 cm²', '80 cm²', '18 cm²'], 0, 'L = ½ × 10 × 8 = 40 cm².'],
                        ['Luas lingkaran berjari-jari 10 cm (π = 3,14) adalah...', ['31,4 cm²', '314 cm²', '62,8 cm²'], 1, 'L = 3,14 × 10 × 10 = 314 cm².'],
                        ['Luas trapesium sisi sejajar 10 cm & 14 cm dengan tinggi 6 cm adalah...', ['72 cm²', '144 cm²', '60 cm²'], 0, 'L = ½ × (10 + 14) × 6 = 12 × 6 = 72 cm².'],
                        ['Jika diameter lingkaran 14 cm, maka panjang jari-jarinya (r) adalah...', ['7 cm', '28 cm', '14 cm'], 0, 'Jari-jari = ½ × diameter = 14 ÷ 2 = 7 cm.']
                    ]
                },
                {
                    code: 'B', title: 'Bangun Ruang', icon: '⚡',
                    questions: [
                        ['Volume tabung dengan jari-jari 7 cm dan tinggi 10 cm (π = 22/7) adalah...', ['1.540 cm³', '770 cm³', '440 cm³'], 0, 'V = π × r² × t = 154 × 10 = 1.540 cm³.'],
                        ['Volume prisma segitiga dengan luas alas 24 cm² dan tinggi 10 cm adalah...', ['240 cm³', '120 cm³', '34 cm³'], 0, 'Volume prisma = Luas Alas × tinggi = 24 × 10 = 240 cm³.'],
                        ['Volume balok berukuran 12 cm × 5 cm × 4 cm adalah...', ['240 cm³', '120 cm³', '210 cm³'], 0, '12 × 5 × 4 = 240 cm³.'],
                        ['Volume kubus dengan rusuk 8 cm adalah...', ['64 cm³', '512 cm³', '256 cm³'], 1, '8 × 8 × 8 = 512 cm³.'],
                        ['Rumus volume tabung adalah...', ['π × r² × t', '2 × π × r', '⅓ × s³'], 0, 'Tabung = Luas alas lingkaran (πr²) × tinggi (t).']
                    ]
                },
                {
                    code: '★', title: 'Latihan Bab 3 (Evaluasi)', icon: '🏆',
                    questions: [
                        ['Luas setengah lingkaran berjari-jari 7 cm adalah...', ['77 cm²', '154 cm²', '44 cm²'], 0, '½ × 154 = 77 cm².'],
                        ['Prisma segitiga alas 6 cm, tinggi segitiga 4 cm, tinggi prisma 10 cm. Volumenya...', ['120 cm³', '240 cm³', '60 cm³'], 0, 'Luas alas = ½×6×4 = 12 cm², V = 12 × 10 = 120 cm³.'],
                        ['Tabung luas alasnya 100 cm² dan tingginya 15 cm. Volumenya adalah...', ['1.500 cm³', '115 cm³', '750 cm³'], 0, '100 × 15 = 1.500 cm³.'],
                        ['Luas layang-layang dengan diagonal 12 cm dan 9 cm adalah...', ['54 cm²', '108 cm²', '42 cm²'], 0, '½ × 12 × 9 = 54 cm².'],
                        ['Keliling lingkaran berdiameter 14 cm (π = 22/7) adalah...', ['44 cm', '22 cm', '88 cm'], 0, 'K = π × d = 22/7 × 14 = 44 cm.']
                    ]
                }
            ]
        },
        {
            id: 'k6_b4',
            bab: 'Bab 4',
            title: 'Pengumpulan dan Penyajian Data',
            icon: '📈',
            desc: 'Mengumpulkan & menyajikan data (tabel, diagram batang, garis, lingkaran), menafsirkan data, dan Latihan Bab 4.',
            guide: '<h4>Ringkasan Bab 4: Pengumpulan &amp; Penyajian Data</h4><ul><li><strong>A. Menyajikan Data:</strong> Tabel frekuensi, Diagram Batang, Diagram Garis (cocok untuk perkembangan dari waktu ke waktu), dan Diagram Lingkaran (100% atau 360°).</li><li><strong>B. Menafsirkan Data:</strong> Membaca nilai tertinggi, terendah, selisih, dan persentase bagian pada diagram lingkaran.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Mengumpulkan dan Menyajikan Data', icon: '⭐',
                    questions: [
                        ['Diagram yang paling cocok untuk menyajikan perubahan suhu tubuh dari pagi hingga malam adalah...', ['Diagram garis', 'Diagram lingkaran', 'Piktogram'], 0, 'Diagram garis paling baik menampilkan perubahan data dari waktu ke waktu.'],
                        ['Satu lingkaran penuh pada diagram lingkaran persen bernilai...', ['100%', '180%', '360%'], 0, 'Total seluruh persentase pada diagram lingkaran selalu 100%.'],
                        ['Satu lingkaran penuh pada diagram lingkaran derajat bernilai...', ['180°', '360°', '100°'], 1, 'Satu putaran lingkaran penuh adalah 360°.'],
                        ['Jika 25% siswa suka Futsal dari total 40 siswa, jumlah siswa yang suka Futsal adalah...', ['10 siswa', '15 siswa', '20 siswa'], 0, '25% × 40 = ¼ × 40 = 10 siswa.'],
                        ['Besar sudut 90° pada diagram lingkaran sama dengan berapa persen?', ['25%', '50%', '30%'], 0, '90°/360° × 100% = ¼ × 100% = 25%.']
                    ]
                },
                {
                    code: 'B', title: 'Menafsirkan Data', icon: '⚡',
                    questions: [
                        ['Diagram lingkaran panen: Padi 50%, Jagung 30%, sisanya Kedelai. Persentase Kedelai adalah...', ['20%', '25%', '15%'], 0, '100% - (50% + 30%) = 20%.'],
                        ['Dari 200 ton panen, 50% adalah Padi. Berat panen Padi adalah...', ['50 ton', '100 ton', '150 ton'], 1, '50% × 200 = 100 ton.'],
                        ['Nilai ulangan kelas 6: nilai 6 (3 anak), nilai 7 (5 anak), nilai 8 (10 anak), nilai 9 (2 anak). Nilai terbanyak adalah...', ['Nilai 8', 'Nilai 9', 'Nilai 7'], 0, 'Nilai 8 diperoleh 10 anak (paling banyak).'],
                        ['Pada data di atas, banyaknya siswa yang mendapat nilai di atas 7 adalah...', ['12 anak', '10 anak', '17 anak'], 0, 'Nilai di atas 7 = nilai 8 (10) + nilai 9 (2) = 12 anak.'],
                        ['Penjualan Senin 30 buku, Selasa 45 buku. Kenaikan penjualan dari Senin ke Selasa adalah...', ['15 buku', '75 buku', '25 buku'], 0, '45 - 30 = 15 buku.']
                    ]
                },
                {
                    code: '★', title: 'Latihan Bab 4 (Evaluasi)', icon: '🏆',
                    questions: [
                        ['Diagram lingkaran: 180° menunjukkan hobi Membaca. Persentase hobi Membaca adalah...', ['50%', '25%', '40%'], 0, '180°/360° = ½ = 50%.'],
                        ['Dari 60 siswa, 20% ikut Pramuka. Banyak siswa Pramuka adalah...', ['12 siswa', '20 siswa', '15 siswa'], 0, '20/100 × 60 = 12 siswa.'],
                        ['Data berat badan (kg): 32, 35, 30, 38, 34. Selisih berat tertinggi dan terendah adalah...', ['8 kg', '6 kg', '4 kg'], 0, '38 - 30 = 8 kg.'],
                        ['Pada diagram batang, total pengunjung 3 hari adalah 120 orang. Hari 1 = 40, Hari 2 = 35. Hari 3 adalah...', ['45 orang', '55 orang', '35 orang'], 0, '120 - (40 + 35) = 45 orang.'],
                        ['Besar sudut untuk bagian 10% pada diagram lingkaran adalah...', ['36°', '10°', '45°'], 0, '10% × 360° = 36°.']
                    ]
                }
            ]
        },
        {
            id: 'k6_b5',
            bab: 'Bab 5',
            title: 'Pecahan',
            icon: '🍕',
            desc: 'Pecahan senilai, menyederhanakan, mengurutkan, bentuk desimal, nilai pecahan, operasi hitung, campuran, perbandingan, & Latihan Bab 5.',
            guide: '<h4>Ringkasan Bab 5: Pecahan &amp; Perbandingan</h4><ul><li><strong>A–D:</strong> Pecahan senilai, menyederhanakan dengan FPB, mengurutkan, serta mengubah pecahan ke desimal (pembilang ÷ penyebut).</li><li><strong>E–G:</strong> Nilai pecahan dari suatu bilangan (a/b × N), perkalian (atas×atas / bawah×bawah), pembagian (balik pecahan kedua lalu kali), dan operasi campuran.</li><li><strong>H. Perbandingan:</strong> Rasio a : b dan skala peta (Skala = Jarak Peta : Jarak Sebenarnya).</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Pecahan yang Senilai', icon: '⭐',
                    questions: [
                        ['Pecahan yang senilai dengan 3/5 adalah...', ['6/10', '6/15', '9/10'], 0, '3/5 × 2/2 = 6/10.'],
                        ['Nilai n agar 2/7 = n/21 adalah...', ['4', '6', '8'], 1, 'Penyebut dikali 3 (7×3=21), maka pembilang 2×3 = 6.'],
                        ['Pecahan berikut yang senilai dengan 4/6 adalah...', ['2/3', '3/4', '1/3'], 0, '4/6 dibagi 2/2 menjadi 2/3.'],
                        ['Nilai x agar 5/8 = 15/x adalah...', ['16', '24', '32'], 1, 'Pembilang dikali 3 (5×3=15), maka penyebut 8×3 = 24.'],
                        ['Manakah pecahan yang TIDAK senilai dengan 1/3?', ['2/6', '3/9', '4/10'], 2, '4/10 = 2/5, bukan 1/3.']
                    ]
                },
                {
                    code: 'B', title: 'Menyederhanakan Pecahan', icon: '📖',
                    questions: [
                        ['Bentuk paling sederhana dari 12/18 adalah...', ['2/3', '3/4', '4/6'], 0, 'Bagi pembilang dan penyebut dengan FPB(12,18)=6 -> 2/3.'],
                        ['Bentuk paling sederhana dari 15/25 adalah...', ['3/5', '5/3', '1/5'], 0, 'Bagi dengan 5 -> 3/5.'],
                        ['Bentuk paling sederhana dari 20/32 adalah...', ['5/8', '4/8', '10/16'], 0, 'Bagi dengan FPB = 4 -> 5/8.'],
                        ['Bentuk paling sederhana dari 14/21 adalah...', ['2/3', '3/4', '1/2'], 0, 'Bagi dengan 7 -> 2/3.'],
                        ['Bentuk paling sederhana dari 24/36 adalah...', ['2/3', '3/4', '4/9'], 0, 'Bagi dengan 12 -> 2/3.']
                    ]
                },
                {
                    code: 'C', title: 'Mengurutkan Pecahan', icon: '⚡',
                    questions: [
                        ['Urutan dari terkecil ke terbesar: 0,5; 1/4; 75% adalah...', ['1/4; 0,5; 75%', '0,5; 1/4; 75%', '75%; 0,5; 1/4'], 0, 'Dalam desimal: 0,25 < 0,50 < 0,75.'],
                        ['Urutan dari terbesar: 2/3, 1/2, 5/6 adalah...', ['5/6, 2/3, 1/2', '2/3, 5/6, 1/2', '1/2, 2/3, 5/6'], 0, 'Dalam perenam: 5/6 > 4/6 > 3/6.'],
                        ['Tanda yang tepat untuk 0,6 ... 3/5 adalah...', ['>', '<', '='], 2, '3/5 = 6/10 = 0,6, jadi sama besar (=).'],
                        ['Manakah yang nilainya PALING KECIL?', ['0,4', '1/2', '35%'], 2, '35% = 0,35 < 0,40 < 0,50.'],
                        ['Urutan dari terkecil: 2/5, 1/2, 3/10 adalah...', ['3/10, 2/5, 1/2', '2/5, 3/10, 1/2', '1/2, 2/5, 3/10'], 0, 'Dalam persepuluh: 3/10 < 4/10 < 5/10.']
                    ]
                },
                {
                    code: 'D', title: 'Mengubah Pecahan ke Bentuk Desimal', icon: '🔥',
                    questions: [
                        ['Bentuk desimal dari 3/4 adalah...', ['0,75', '0,34', '0,5'], 0, '3 ÷ 4 = 0,75 (atau 75/100).'],
                        ['Bentuk desimal dari 2/5 adalah...', ['0,25', '0,4', '0,2'], 1, '2/5 = 4/10 = 0,4.'],
                        ['Bentuk desimal dari 1/8 adalah...', ['0,125', '0,18', '0,25'], 0, '1 ÷ 8 = 0,125.'],
                        ['Bentuk desimal dari 7/20 adalah...', ['0,35', '0,72', '0,27'], 0, '7/20 = 35/100 = 0,35.'],
                        ['Bentuk pecahan paling sederhana dari 0,6 adalah...', ['3/5', '6/100', '2/3'], 0, '0,6 = 6/10 = 3/5.']
                    ]
                },
                {
                    code: 'E', title: 'Nilai Pecahan Suatu Bilangan', icon: '⭐',
                    questions: [
                        ['Nilai dari 2/5 bagian dari 30 adalah...', ['12', '15', '10'], 0, '(2 × 30) ÷ 5 = 60 ÷ 5 = 12.'],
                        ['Nilai dari 3/4 bagian dari 40 siswa adalah...', ['30 siswa', '25 siswa', '20 siswa'], 0, '3/4 × 40 = 3 × 10 = 30 siswa.'],
                        ['25% dari Rp80.000 adalah...', ['Rp20.000', 'Rp25.000', 'Rp16.000'], 0, '¼ × 80.000 = Rp20.000.'],
                        ['Nilai dari 2/3 dari 1 lusin (12 buah) adalah...', ['8 buah', '6 buah', '9 buah'], 0, '2/3 × 12 = 8 buah.'],
                        ['0,5 dari 60 menit sama dengan...', ['30 menit', '20 menit', '45 menit'], 0, '½ × 60 = 30 menit.']
                    ]
                },
                {
                    code: 'F', title: 'Operasi Hitung pada Pecahan', icon: '📖',
                    questions: [
                        ['Hasil dari 2/3 × 3/5 adalah...', ['2/5', '5/8', '6/8'], 0, '6/15 disederhanakan menjadi 2/5.'],
                        ['Hasil dari 4/5 ÷ 2/5 adalah...', ['2', '8/25', '1/2'], 0, '4/5 × 5/2 = 20/10 = 2.'],
                        ['Hasil dari 1/2 ÷ 1/4 adalah...', ['2', '1/8', '4'], 0, '1/2 × 4/1 = 4/2 = 2.'],
                        ['Hasil dari 0,4 × 0,5 adalah...', ['0,2', '2,0', '0,02'], 0, '4/10 × 5/10 = 20/100 = 0,2.'],
                        ['Hasil dari 3/4 × 8 adalah...', ['6', '4', '12'], 0, '(3 × 8) ÷ 4 = 24 ÷ 4 = 6.']
                    ]
                },
                {
                    code: 'G', title: 'Operasi Hitung Campuran Pecahan', icon: '⚡',
                    questions: [
                        ['Hasil dari 1/2 + 1/4 × 2 adalah...', ['1', '1 1/2', '3/4'], 0, 'Kerjakan perkalian dulu: 1/4 × 2 = 1/2, lalu 1/2 + 1/2 = 1.'],
                        ['Hasil dari (1/2 + 1/4) × 4 adalah...', ['3', '2', '4'], 0, '3/4 × 4 = 3.'],
                        ['Hasil dari 2 - 0,5 × 2 adalah...', ['1', '3', '0,5'], 0, '0,5 × 2 = 1, lalu 2 - 1 = 1.'],
                        ['Hasil dari 3/4 + 0,25 - 1/2 adalah...', ['0,5', '1', '0,25'], 0, '0,75 + 0,25 - 0,5 = 0,5.'],
                        ['Hasil dari 50% + 1/4 adalah...', ['0,75', '0,55', '0,6'], 0, '0,5 + 0,25 = 0,75 (atau 75%).']
                    ]
                },
                {
                    code: 'H', title: 'Perbandingan', icon: '🔥',
                    questions: [
                        ['Perbandingan kelereng Andi dan Budi 2 : 3. Jika kelereng Andi 10, kelereng Budi adalah...', ['15', '12', '20'], 0, '(3/2) × 10 = 15 kelereng.'],
                        ['Bentuk paling sederhana dari perbandingan 12 : 18 adalah...', ['2 : 3', '3 : 4', '4 : 6'], 0, 'Bagi keduanya dengan 6 -> 2 : 3.'],
                        ['Umur kakak dan adik 5 : 3 dengan jumlah umur 24 tahun. Umur adik adalah...', ['9 tahun', '15 tahun', '12 tahun'], 0, '3/(5+3) × 24 = 3/8 × 24 = 9 tahun.'],
                        ['Skala peta 1 : 100.000. Jarak 4 cm di peta sama dengan jarak sebenarnya...', ['4 km', '40 km', '0,4 km'], 0, '4 × 100.000 cm = 400.000 cm = 4 km.'],
                        ['Perbandingan buku dan pensil 3 : 4. Jika selisihnya 5 buah, banyak pensil adalah...', ['20 buah', '15 buah', '12 buah'], 0, '4/(4-3) × 5 = 4 × 5 = 20 pensil.']
                    ]
                },
                {
                    code: '★', title: 'Latihan Bab 5 (Evaluasi)', icon: '🏆',
                    questions: [
                        ['Bentuk desimal dari 4/5 adalah...', ['0,8', '0,45', '0,4'], 0, '4/5 = 8/10 = 0,8.'],
                        ['Hasil dari 3/5 × 15 + 1 adalah...', ['10', '9', '12'], 0, '3/5 × 15 = 9, ditambah 1 = 10.'],
                        ['Harga baju Rp100.000 diskon 20%. Harga yang harus dibayar adalah...', ['Rp80.000', 'Rp20.000', 'Rp85.000'], 0, 'Diskon Rp20.000, bayar = 100.000 - 20.000 = Rp80.000.'],
                        ['Hasil dari 2/3 ÷ 4/9 adalah...', ['1 1/2', '8/27', '2/3'], 0, '2/3 × 9/4 = 18/12 = 3/2 = 1 1/2.'],
                        ['Perbandingan uang Rina : Sinta = 2 : 5. Jika uang Rina Rp14.000, uang Sinta adalah...', ['Rp35.000', 'Rp28.000', 'Rp40.000'], 0, '(5/2) × 14.000 = Rp35.000.']
                    ]
                }
            ]
        },
        {
            id: 'k6_b6',
            bab: 'Bab 6',
            title: 'Sistem Koordinat',
            icon: '🗺️',
            desc: 'Denah letak benda, koordinat, sistem koordinat Kartesius (x, y), menggambar bangun datar, & Latihan Bab 6.',
            guide: '<h4>Ringkasan Bab 6: Sistem Koordinat</h4><ul><li><strong>A. Denah &amp; Mata Angin:</strong> Utara (atas), Selatan (bawah), Timur (kanan), Barat (kiri).</li><li><strong>B–C. Koordinat Kartesius (x, y):</strong> Sumbu X mendatar (absis), Sumbu Y tegak (ordinat), titik asal O(0, 0). Selalu baca <strong>X dulu, baru Y</strong>!</li><li><strong>D. Bangun Datar di Koordinat:</strong> Hubungkan titik-titik (x, y) untuk membentuk persegi, persegi panjang, atau segitiga.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Membaca & Membuat Denah Letak Benda', icon: '⭐',
                    questions: [
                        ['Pada peta atau denah, arah mata angin yang umumnya menunjuk ke atas adalah...', ['Utara', 'Selatan', 'Timur'], 0, 'Arah Utara selalu ditempatkan di bagian atas peta.'],
                        ['Arah yang berlawanan langsung dengan arah Timur adalah...', ['Barat', 'Utara', 'Selatan'], 0, 'Timur (kanan) berlawanan dengan Barat (kiri).'],
                        ['Jika sekolah berada di sebelah Timur rumah, maka rumah berada di sebelah ... sekolah.', ['Barat', 'Utara', 'Timur'], 0, 'Kebalikan dari Timur adalah Barat.'],
                        ['Arah mata angin di antara Utara dan Timur adalah...', ['Timur Laut', 'Barat Daya', 'Tenggara'], 0, 'Antara Utara dan Timur adalah Timur Laut.'],
                        ['Pada papan catur, posisi kotak ditulis kombinasi kolom huruf dan baris angka, misalnya...', ['(C, 4)', '(4, 4, 4)', '(Utara)'], 0, 'Koordinat denah ditulis (Kolom, Baris) seperti (C, 4).']
                    ]
                },
                {
                    code: 'B', title: 'Koordinat', icon: '📖',
                    questions: [
                        ['Dalam penulisan koordinat titik A(3, 5), angka 3 menunjukkan posisi pada sumbu...', ['Sumbu X (mendatar)', 'Sumbu Y (tegak)', 'Sumbu Z'], 0, 'Aturan koordinat selalu (x, y): angka pertama adalah sumbu X.'],
                        ['Pada titik B(4, 2), nilai ordinat (sumbu Y) adalah...', ['4', '2', '6'], 1, 'Ordinat adalah nilai y = 2.'],
                        ['Titik potong antara sumbu X dan sumbu Y disebut titik asal dengan koordinat...', ['(0, 0)', '(1, 1)', '(0, 1)'], 0, 'Titik pusat koordinat adalah O(0, 0).'],
                        ['Titik yang bergerak 5 langkah ke kanan dan 3 langkah ke atas dari (0, 0) berada di...', ['(5, 3)', '(3, 5)', '(-5, 3)'], 0, 'Ke kanan berarti x = +5, ke atas berarti y = +3 -> (5, 3).'],
                        ['Sumbu mendatar pada bidang koordinat disebut sumbu...', ['Sumbu X (absis)', 'Sumbu Y (ordinat)', 'Sumbu simetri'], 0, 'Sumbu mendatar/horizontal adalah sumbu X.']
                    ]
                },
                {
                    code: 'C', title: 'Sistem Koordinat Kartesius', icon: '⚡',
                    questions: [
                        ['Titik (-3, 4) terletak pada kuadran berapa?', ['Kuadran I', 'Kuadran II', 'Kuadran IV'], 1, 'x negatif dan y positif berada di Kuadran II (kiri atas).'],
                        ['Titik (5, -2) terletak pada kuadran berapa?', ['Kuadran I', 'Kuadran III', 'Kuadran IV'], 2, 'x positif dan y negatif berada di Kuadran IV (kanan bawah).'],
                        ['Titik (-4, -5) terletak pada kuadran berapa?', ['Kuadran III', 'Kuadran II', 'Kuadran I'], 0, 'x negatif dan y negatif berada di Kuadran III (kiri bawah).'],
                        ['Jarak titik P(2, 1) ke titik Q(7, 1) pada bidang Kartesius adalah...', ['5 satuan', '6 satuan', '8 satuan'], 0, 'Karena y sama (1), jarak = 7 - 2 = 5 satuan.'],
                        ['Titik yang berada di Kuadran I memiliki tanda koordinat...', ['(+, +)', '(-, +)', '(-, -)'], 0, 'Kuadran I (kanan atas) memiliki x positif dan y positif.']
                    ]
                },
                {
                    code: 'D', title: 'Menggambar Bangun Datar di Koordinat', icon: '🔥',
                    questions: [
                        ['Titik A(1,1), B(5,1), C(5,5), dan D(1,5) jika dihubungkan membentuk bangun...', ['Persegi', 'Segitiga', 'Trapesium'], 0, 'Panjang sisi mendatar 4 satuan dan tegak 4 satuan -> Persegi!'],
                        ['Titik P(0,0), Q(6,0), R(6,3), S(0,3) membentuk persegi panjang dengan luas...', ['18 satuan luas', '9 satuan luas', '12 satuan luas'], 0, 'p = 6 dan l = 3, sehingga luas = 6 × 3 = 18 satuan luas.'],
                        ['Jika A(2,1), B(6,1), C(6,4), maka titik D agar menjadi persegi panjang adalah...', ['(2, 4)', '(4, 2)', '(6, 2)'], 0, 'D sejajar vertikal dengan A(x=2) dan horizontal dengan C(y=4) -> (2, 4).'],
                        ['Tiga titik K(0,0), L(4,0), M(0,3) jika dihubungkan membentuk...', ['Segitiga siku-siku', 'Persegi', 'Jajargenjang'], 0, 'Sudut di (0,0) tepat siku-siku 90°.'],
                        ['Luas segitiga dengan titik (0,0), (6,0), dan (0,4) adalah...', ['12 satuan luas', '24 satuan luas', '10 satuan luas'], 0, 'alas = 6, tinggi = 4 -> ½ × 6 × 4 = 12 satuan luas.']
                    ]
                },
                {
                    code: '★', title: 'Latihan Bab 6 (Evaluasi)', icon: '🏆',
                    questions: [
                        ['Koordinat titik yang terletak 4 satuan ke kiri dan 2 satuan ke atas dari O(0,0) adalah...', ['(-4, 2)', '(4, -2)', '(2, -4)'], 0, 'Ke kiri berarti x = -4, ke atas y = +2 -> (-4, 2).'],
                        ['Absis dari titik K(-7, 9) adalah...', ['-7', '9', '2'], 0, 'Absis adalah nilai koordinat x = -7.'],
                        ['Jarak titik A(3, 2) ke titik B(3, 8) adalah...', ['6 satuan', '5 satuan', '10 satuan'], 0, 'x sama (3), jarak = 8 - 2 = 6 satuan.'],
                        ['Titik yang terletak tepat pada sumbu X adalah...', ['(5, 0)', '(0, 5)', '(5, 5)'], 0, 'Setiap titik di sumbu X memiliki nilai y = 0.'],
                        ['Agar A(-2,1), B(2,1), C(2,5), D membentuk persegi, koordinat titik D adalah...', ['(-2, 5)', '(5, -2)', '(-2, -5)'], 0, 'x sejajar A(-2) dan y sejajar C(5) -> (-2, 5).']
                    ]
                }
            ]
        },
        {
            id: 'k6_b7',
            bab: 'Bab 7',
            title: 'Pengelolaan Data',
            icon: '📊',
            desc: 'Menyajikan data, mengurutkan data, menentukan rata-rata (mean) & modus, menafsirkan data, & Latihan Bab 7.',
            guide: '<h4>Ringkasan Bab 7: Pengelolaan Data</h4><ul><li><strong>A–B. Menyajikan &amp; Mengurutkan:</strong> Urutkan data dari terkecil ke terbesar untuk memudahkan mencari median, nilai minimum, dan maksimum.</li><li><strong>C. Rata-Rata (Mean) &amp; Modus:</strong> <strong>Mean</strong> = Jumlah seluruh data ÷ Banyaknya data. <strong>Modus</strong> = nilai yang paling sering muncul. <strong>Median</strong> = nilai tengah setelah data diurutkan.</li><li><strong>D. Menafsirkan Data:</strong> Menyimpulkan tren, rata-rata kelas, dan perbandingan data.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Menyajikan Data', icon: '⭐',
                    questions: [
                        ['Data nilai: 7, 8, 9, 8, 10, 8. Jika disajikan dalam tabel, frekuensi nilai 8 adalah...', ['3', '2', '4'], 0, 'Angka 8 muncul 3 kali.'],
                        ['Jumlah seluruh data pada daftar: 5, 6, 7, 8, 9 adalah...', ['35', '30', '40'], 0, '5 + 6 + 7 + 8 + 9 = 35.'],
                        ['Banyaknya data pada himpunan nilai: 80, 90, 70, 85, 95, 75 adalah...', ['6 data', '5 data', '7 data'], 0, 'Terdapat 6 buah angka nilai.'],
                        ['Data tinggi badan (cm): 140, 145, 138, 150. Tinggi tertinggi adalah...', ['150 cm', '145 cm', '138 cm'], 0, 'Nilai maksimum adalah 150 cm.'],
                        ['Tabel frekuensi memudahkan kita untuk melihat...', ['Banyak kemunculan tiap nilai dengan cepat', 'Warna buku', 'Jarak rumah'], 0, 'Tabel frekuensi mengelompokkan nilai beserta jumlah kemunculannya.']
                    ]
                },
                {
                    code: 'B', title: 'Mengurutkan Data', icon: '📖',
                    questions: [
                        ['Urutan data dari terkecil: 8, 5, 9, 6, 7 adalah...', ['5, 6, 7, 8, 9', '9, 8, 7, 6, 5', '5, 7, 6, 8, 9'], 0, 'Dari terkecil ke terbesar: 5, 6, 7, 8, 9.'],
                        ['Nilai tengah (median) dari data terurut 5, 6, 7, 8, 9 adalah...', ['7', '6', '8'], 0, 'Data ke-3 tepat berada di tengah = 7.'],
                        ['Jangkauan (selisih nilai tertinggi & terendah) dari data 65, 70, 80, 95, 75 adalah...', ['30', '25', '20'], 0, '95 - 65 = 30.'],
                        ['Median dari data: 10, 6, 8, 4, 12 adalah...', ['8', '6', '10'], 0, 'Urutkan dulu: 4, 6, 8, 10, 12 -> nilai tengahnya 8!'],
                        ['Data 4 angka terurut: 6, 8, 10, 12. Nilai median (tengah)-nya adalah...', ['9', '8', '10'], 0, 'Rata-rata dua angka tengah: (8 + 10) ÷ 2 = 9.']
                    ]
                },
                {
                    code: 'C', title: 'Menentukan Rata-Rata dan Modus', icon: '⚡',
                    questions: [
                        ['Rata-rata (mean) dari data 6, 8, 10 adalah...', ['8', '7', '9'], 0, '(6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8.'],
                        ['Modus dari data: 7, 8, 9, 7, 6, 7, 8 adalah...', ['7', '8', '9'], 0, 'Modus adalah nilai yang paling sering muncul -> 7 (muncul 3 kali).'],
                        ['Rata-rata dari nilai 70, 80, 90, 80 adalah...', ['80', '85', '75'], 0, '320 ÷ 4 = 80.'],
                        ['Modus dari data sepatu: 36, 37, 38, 37, 39, 37, 38 adalah...', ['37', '38', '36'], 0, 'Ukuran 37 muncul paling sering (3 kali).'],
                        ['Rata-rata 5 bilangan adalah 10. Jumlah kelima bilangan tersebut adalah...', ['50', '15', '25'], 0, 'Jumlah = Rata-rata × Banyak data = 10 × 5 = 50.']
                    ]
                },
                {
                    code: 'D', title: 'Menafsirkan Data', icon: '🔥',
                    questions: [
                        ['Rata-rata nilai kelas adalah 75. Siswa dengan nilai 80 berarti nilainya...', ['Di atas rata-rata', 'Di bawah rata-rata', 'Sama dengan rata-rata'], 0, '80 > 75, berarti di atas rata-rata kelas.'],
                        ['Nilai 4 ulangan Alya: 80, 85, 90, 85. Rata-rata nilai Alya adalah...', ['85', '82', '88'], 0, '340 ÷ 4 = 85.'],
                        ['Data nilai: 60, 70, 80, 90, 100. Banyak siswa yang nilainya di atas rata-rata (80) adalah...', ['2 siswa', '3 siswa', '1 siswa'], 0, 'Nilai di atas 80 adalah 90 dan 100 (2 siswa).'],
                        ['Jika modus penjualan buah adalah Mangga, artinya buah yang paling laris adalah...', ['Mangga', 'Apel', 'Jeruk'], 0, 'Modus menunjukkan frekuensi terbanyak / paling laris.'],
                        ['Selisih rata-rata 82 dan nilai tertinggi 96 adalah...', ['14', '12', '16'], 0, '96 - 82 = 14.']
                    ]
                },
                {
                    code: '★', title: 'Latihan Bab 7 (Evaluasi)', icon: '🏆',
                    questions: [
                        ['Rata-rata dari data 5, 7, 8, 10, 10 adalah...', ['8', '7', '9'], 0, '(5 + 7 + 8 + 10 + 10) ÷ 5 = 40 ÷ 5 = 8.'],
                        ['Modus dari data 5, 7, 8, 10, 10 adalah...', ['10', '8', '5'], 0, '10 muncul 2 kali (paling sering).'],
                        ['Median dari data 5, 7, 8, 10, 10 adalah...', ['8', '7', '10'], 0, 'Nilai tengah (data ke-3) adalah 8.'],
                        ['Rata-rata 4 anak adalah 75. Jika 1 anak baru bernilai 100 bergabung, rata-rata baru menjadi...', ['80', '85', '78'], 0, '(300 + 100) ÷ 5 = 400 ÷ 5 = 80!'],
                        ['Jangkauan dari data 45, 60, 55, 85, 70 adalah...', ['40', '35', '45'], 0, '85 - 45 = 40.']
                    ]
                }
            ]
        }
    ]
};
