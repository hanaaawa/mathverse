// generator/curriculum_k4.js
// KURIKULUM LENGKAP KELAS 4 SD (8 BAB, 28 SUB-BAB × 5 SOAL = 140 SOAL ASLI)
// Format ringkas per soal: [pertanyaan, [opsiA, opsiB, opsiC], indeksBenar, penjelasan]

module.exports = {
    grade: 'Kelas 4 SD',
    world: 'Dunia 1 · Zona Penjelajah',
    icon: '🧭',
    chapters: [
        {
            id: 'k4_b1',
            bab: 'Bab 1',
            title: 'Operasi Hitung Bilangan',
            icon: '🧮',
            desc: 'Sifat operasi hitung, bilangan ribuan, perkalian & pembagian, hitung campuran, serta pembulatan & penaksiran.',
            guide: '<h4>Ringkasan Bab 1: Operasi Hitung Bilangan</h4><ul><li><strong>A. Sifat Operasi Hitung:</strong> Komutatif (a + b = b + a), Asosiatif ((a+b)+c = a+(b+c)), Distributif (a × (b+c) = a×b + a×c).</li><li><strong>B. Bilangan Ribuan:</strong> Contoh 4.528 = 4 ribuan + 5 ratusan + 2 puluhan + 8 satuan.</li><li><strong>C. Perkalian &amp; Pembagian:</strong> Perkalian adalah penjumlahan berulang; pembagian adalah kebalikan perkalian.</li><li><strong>D. Operasi Hitung Campuran:</strong> Kerjakan <em>Tanda Kurung</em> dulu, lalu <em>Kali/Bagi</em>, terakhir <em>Tambah/Kurang</em>.</li><li><strong>E. Pembulatan &amp; Penaksiran:</strong> Angka &lt; 5 dibulatkan ke bawah; angka ≥ 5 dibulatkan ke atas.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Mengidentifikasi Sifat Operasi Hitung', icon: '⭐',
                    questions: [
                        ['Sifat pertukaran seperti 12 + 8 = 8 + 12 disebut sifat...', ['Komutatif', 'Asosiatif', 'Distributif'], 0, 'Komutatif adalah sifat pertukaran pada penjumlahan dan perkalian.'],
                        ['Nilai n yang tepat untuk 15 × 4 = 4 × n adalah...', ['4', '15', '60'], 1, 'Berdasarkan sifat komutatif perkalian, 15 × 4 = 4 × 15.'],
                        ['(5 + 7) + 3 = 5 + (7 + 3) menunjukkan sifat...', ['Komutatif', 'Asosiatif', 'Distributif'], 1, 'Asosiatif adalah sifat pengelompokan bilangan.'],
                        ['Bentuk distributif dari 6 × (10 + 2) adalah...', ['(6 × 10) + (6 × 2)', '(6 + 10) × (6 + 2)', '6 × 10 + 2'], 0, 'Sifat distributif menyebarkan perkalian: (6 × 10) + (6 × 2).'],
                        ['Operasi berikut yang TIDAK berlaku sifat komutatif adalah...', ['Penjumlahan', 'Perkalian', 'Pengurangan'], 2, 'Pada pengurangan, 8 - 3 tidak sama dengan 3 - 8.']
                    ]
                },
                {
                    code: 'B', title: 'Bilangan Ribuan', icon: '📖',
                    questions: [
                        ['Lambang bilangan dari "empat ribu tiga ratus lima puluh" adalah...', ['4.350', '4.305', '4.530'], 0, 'Empat ribu (4.000) + tiga ratus (300) + lima puluh (50) = 4.350.'],
                        ['Angka 7 pada bilangan 7.842 menempati nilai tempat...', ['Ratusan', 'Ribuan', 'Puluhan'], 1, 'Angka paling kiri pada bilangan 4 digit adalah nilai tempat ribuan.'],
                        ['Nilai angka 6 pada bilangan 3.691 adalah...', ['60', '6.000', '600'], 2, 'Angka 6 menempati ratusan, sehingga nilainya 600.'],
                        ['Tanda perbandingan yang tepat untuk 5.420 ... 5.240 adalah...', ['>', '<', '='], 0, 'Ratusannya 4 > 2, sehingga 5.420 lebih besar dari 5.240.'],
                        ['Bentuk panjang dari 2.509 adalah...', ['2.000 + 50 + 9', '2.000 + 500 + 9', '2.000 + 500 + 90'], 1, '2.509 terdiri dari 2 ribuan, 5 ratusan, 0 puluhan, dan 9 satuan.']
                    ]
                },
                {
                    code: 'C', title: 'Perkalian dan Pembagian Bilangan', icon: '⚡',
                    questions: [
                        ['Hasil dari 24 × 5 adalah...', ['110', '120', '125'], 1, '24 × 5 = (20 × 5) + (4 × 5) = 100 + 20 = 120.'],
                        ['Hasil dari 144 ÷ 12 adalah...', ['11', '12', '14'], 1, 'Karena 12 × 12 = 144, maka 144 ÷ 12 = 12.'],
                        ['Sebuah kotak berisi 15 pensil. Jika ada 6 kotak, total pensilnya adalah...', ['80 pensil', '90 pensil', '95 pensil'], 1, '15 × 6 = 90 pensil.'],
                        ['Ibu membagi 84 kue ke dalam 7 piring sama banyak. Isi tiap piring adalah...', ['12 kue', '14 kue', '11 kue'], 0, '84 ÷ 7 = 12 kue per piring.'],
                        ['Hasil dari 35 × 10 adalah...', ['305', '350', '3.500'], 1, 'Mengalikan bilangan dengan 10 cukup menambahkan satu angka 0 di belakangnya: 350.']
                    ]
                },
                {
                    code: 'D', title: 'Operasi Hitungan Campuran', icon: '🔥',
                    questions: [
                        ['Hasil dari 10 + 5 × 4 adalah...', ['60', '30', '25'], 1, 'Kerjakan perkalian dulu: 5 × 4 = 20, lalu 10 + 20 = 30.'],
                        ['Hasil dari (12 + 8) × 3 adalah...', ['60', '36', '44'], 0, 'Kerjakan dalam kurung dulu: 12 + 8 = 20, lalu 20 × 3 = 60.'],
                        ['Hasil dari 50 - 24 ÷ 4 adalah...', ['6', '44', '42'], 1, 'Kerjakan pembagian dulu: 24 ÷ 4 = 6, lalu 50 - 6 = 44.'],
                        ['Hasil dari 18 ÷ 3 + 7 × 2 adalah...', ['26', '20', '19'], 1, '(18 ÷ 3) + (7 × 2) = 6 + 14 = 20.'],
                        ['Hasil dari 100 - (15 × 4) adalah...', ['40', '60', '340'], 0, '15 × 4 = 60, lalu 100 - 60 = 40.']
                    ]
                },
                {
                    code: 'E', title: 'Pembulatan dan Penaksiran', icon: '🏆',
                    questions: [
                        ['Bilangan 47 jika dibulatkan ke puluhan terdekat menjadi...', ['40', '50', '45'], 1, 'Angka satuannya 7 (≥ 5), sehingga dibulatkan ke atas menjadi 50.'],
                        ['Bilangan 324 jika dibulatkan ke ratusan terdekat menjadi...', ['300', '400', '320'], 0, 'Angka puluhannya 2 (< 5), sehingga dibulatkan ke bawah menjadi 300.'],
                        ['Taksiran terdekat dari 38 + 51 ke puluhan terdekat adalah...', ['80', '90', '100'], 1, '38 dibulatkan jadi 40 dan 51 jadi 50, maka 40 + 50 = 90.'],
                        ['Bilangan 2.680 dibulatkan ke ribuan terdekat menjadi...', ['2.000', '3.000', '2.700'], 1, 'Angka ratusannya 6 (≥ 5), sehingga dibulatkan ke atas menjadi 3.000.'],
                        ['Taksiran hasil 19 × 11 ke puluhan terdekat adalah...', ['100', '200', '300'], 1, '19 ≈ 20 dan 11 ≈ 10, sehingga 20 × 10 = 200.']
                    ]
                }
            ]
        },
        {
            id: 'k4_b2',
            bab: 'Bab 2',
            title: 'Kelipatan dan Faktor Bilangan',
            icon: '🔢',
            desc: 'Kelipatan bilangan, faktor bilangan, bilangan prima, serta menentukan KPK dan FPB.',
            guide: '<h4>Ringkasan Bab 2: Kelipatan dan Faktor Bilangan</h4><ul><li><strong>A. Kelipatan:</strong> Hasil perkalian bilangan dengan 1, 2, 3, ... (contoh kelipatan 4: 4, 8, 12, 16).</li><li><strong>B. Faktor:</strong> Bilangan yang dapat membagi habis suatu bilangan (faktor 12: 1, 2, 3, 4, 6, 12).</li><li><strong>C. Bilangan Prima:</strong> Bilangan > 1 yang hanya punya 2 faktor, yaitu 1 dan dirinya sendiri (2, 3, 5, 7, 11, 13...).</li><li><strong>D. KPK &amp; FPB:</strong> KPK = kelipatan persekutuan terkecil; FPB = faktor persekutuan terbesar.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Kelipatan Bilangan', icon: '⭐',
                    questions: [
                        ['Empat kelipatan pertama dari bilangan 6 adalah...', ['6, 12, 18, 24', '6, 10, 14, 18', '1, 2, 3, 6'], 0, '6×1=6, 6×2=12, 6×3=18, 6×4=24.'],
                        ['Bilangan berikut yang merupakan kelipatan 8 adalah...', ['28', '32', '36'], 1, '8 × 4 = 32, jadi 32 adalah kelipatan 8.'],
                        ['Kelipatan 5 yang terletak di antara 12 dan 24 adalah...', ['15 dan 20', '10 dan 15', '20 dan 25'], 0, 'Kelipatan 5 antara 12 dan 24 adalah 15 dan 20.'],
                        ['Kelipatan persekutuan pertama dari 3 dan 4 adalah...', ['7', '12', '24'], 1, 'Kelipatan 3: 3,6,9,12; kelipatan 4: 4,8,12. Yang sama pertama adalah 12.'],
                        ['Bilangan 45 adalah kelipatan dari...', ['7', '9', '8'], 1, '9 × 5 = 45, sehingga 45 adalah kelipatan 9.']
                    ]
                },
                {
                    code: 'B', title: 'Faktor Bilangan', icon: '📖',
                    questions: [
                        ['Semua faktor dari bilangan 10 adalah...', ['1, 2, 5, 10', '2, 5, 10', '1, 5, 10'], 0, '10 habis dibagi oleh 1, 2, 5, dan 10.'],
                        ['Bilangan berikut yang BUKAN merupakan faktor dari 18 adalah...', ['3', '4', '6'], 1, '18 tidak habis dibagi 4 (sisa 2).'],
                        ['Banyaknya faktor dari bilangan 12 adalah...', ['4 faktor', '6 faktor', '5 faktor'], 1, 'Faktor 12 adalah 1, 2, 3, 4, 6, 12 (ada 6 faktor).'],
                        ['Faktor persekutuan dari 8 dan 12 adalah...', ['1, 2, 4', '1, 2, 3, 4', '2, 4, 8'], 0, 'Bilangan yang membagi habis 8 dan 12 sekaligus adalah 1, 2, dan 4.'],
                        ['Angka 7 merupakan faktor dari bilangan...', ['25', '28', '30'], 1, '28 ÷ 7 = 4 tanpa sisa.']
                    ]
                },
                {
                    code: 'C', title: 'Bilangan Prima', icon: '⚡',
                    questions: [
                        ['Bilangan prima yang paling kecil adalah...', ['1', '2', '3'], 1, '2 adalah bilangan prima terkecil dan satu-satunya bilangan prima genap.'],
                        ['Manakah di bawah ini yang termasuk bilangan prima?', ['9', '11', '15'], 1, '11 hanya habis dibagi 1 dan 11.'],
                        ['Bilangan prima yang terletak antara 10 dan 20 adalah...', ['11, 13, 17, 19', '11, 13, 15, 17', '12, 13, 17, 19'], 0, '15 habis dibagi 3 dan 5, jadi bukan prima. Yang prima: 11, 13, 17, 19.'],
                        ['Faktor prima dari bilangan 20 adalah...', ['2 dan 5', '4 dan 5', '2 dan 10'], 0, '20 = 2² × 5, jadi faktor primanya adalah 2 dan 5.'],
                        ['Bilangan 9 bukan bilangan prima karena habis dibagi...', ['2', '3', '5'], 1, '9 memiliki faktor 1, 3, dan 9 (lebih dari 2 faktor).']
                    ]
                },
                {
                    code: 'D', title: 'KPK dan FPB', icon: '🏆',
                    questions: [
                        ['Berapakah KPK dari 4 dan 6?', ['12', '24', '10'], 0, 'Kelipatan 4 = 4, 8, 12 dan kelipatan 6 = 6, 12. KPK-nya 12!'],
                        ['Berapakah FPB dari 12 dan 18?', ['3', '6', '9'], 1, 'Faktor terbesar yang membagi habis 12 dan 18 adalah 6.'],
                        ['Berapakah KPK dari 6 dan 8?', ['14', '24', '48'], 1, 'Kelipatan persekutuan terkecil 6 dan 8 adalah 24.'],
                        ['Berapakah FPB dari 20 dan 30?', ['10', '5', '15'], 0, '20 = 2 × 10 dan 30 = 3 × 10, sehingga FPB-nya 10.'],
                        ['Lampu A menyala tiap 3 detik dan Lampu B tiap 5 detik. Kapan keduanya menyala bersama lagi?', ['8 detik', '15 detik', '30 detik'], 1, 'KPK dari 3 dan 5 adalah 15 detik.']
                    ]
                }
            ]
        },
        {
            id: 'k4_b3',
            bab: 'Bab 3',
            title: 'Pengukuran',
            icon: '📏',
            desc: 'Pengukuran sudut, satuan waktu, satuan panjang, satuan berat, dan satuan kuantitas.',
            guide: '<h4>Ringkasan Bab 3: Pengukuran</h4><ul><li><strong>A. Sudut:</strong> Lancip (&lt;90°), Siku-siku (=90°), Tumpul (&gt;90° dan &lt;180°), Lurus (=180°).</li><li><strong>B. Satuan Waktu:</strong> 1 jam = 60 menit, 1 menit = 60 detik, 1 hari = 24 jam.</li><li><strong>C. Satuan Panjang:</strong> km - hm - dam - m - dm - cm - mm (turun 1 tangga ×10, naik ÷10).</li><li><strong>D. Satuan Berat:</strong> 1 kg = 1.000 gram, 1 ton = 1.000 kg, 1 kuintal = 100 kg.</li><li><strong>E. Satuan Kuantitas:</strong> 1 lusin = 12 buah, 1 kodi = 20 lembar, 1 rim = 500 lembar, 1 gros = 144 buah.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Pengukuran Sudut', icon: '⭐',
                    questions: [
                        ['Alat yang digunakan untuk mengukur besar sudut adalah...', ['Penggaris', 'Busur derajat', 'Jangka'], 1, 'Busur derajat digunakan untuk mengukur sudut dalam satuan derajat (°).'],
                        ['Besar sudut siku-siku adalah...', ['45°', '90°', '180°'], 1, 'Sudut siku-siku tepat berukuran 90°.'],
                        ['Sudut yang besarnya 60° termasuk jenis sudut...', ['Lancip', 'Siku-siku', 'Tumpul'], 0, 'Sudut yang besarnya kurang dari 90° disebut sudut lancip.'],
                        ['Sudut yang besarnya 120° disebut sudut...', ['Lancip', 'Lurus', 'Tumpul'], 2, 'Sudut antara 90° dan 180° disebut sudut tumpul.'],
                        ['Besar sudut terkecil jarum jam pada pukul 03.00 adalah...', ['60°', '90°', '120°'], 1, 'Pukul 03.00 membentuk sudut siku-siku 90°.']
                    ]
                },
                {
                    code: 'B', title: 'Satuan Waktu', icon: '📖',
                    questions: [
                        ['2 jam sama dengan berapa menit?', ['60 menit', '120 menit', '180 menit'], 1, '1 jam = 60 menit, maka 2 × 60 = 120 menit.'],
                        ['3 menit sama dengan berapa detik?', ['120 detik', '180 detik', '300 detik'], 1, '3 × 60 detik = 180 detik.'],
                        ['Alya mulai belajar pukul 08.15 selama 45 menit. Alya selesai pukul...', ['08.50', '09.00', '09.15'], 1, '08.15 + 45 menit = 09.00.'],
                        ['2 hari sama dengan berapa jam?', ['24 jam', '48 jam', '72 jam'], 1, '1 hari = 24 jam, maka 2 hari = 48 jam.'],
                        ['1 minggu 3 hari sama dengan berapa hari?', ['10 hari', '9 hari', '11 hari'], 0, '7 hari + 3 hari = 10 hari.']
                    ]
                },
                {
                    code: 'C', title: 'Satuan Panjang', icon: '⚡',
                    questions: [
                        ['3 meter sama dengan berapa sentimeter (cm)?', ['30 cm', '300 cm', '3.000 cm'], 1, '1 m = 100 cm, sehingga 3 m = 300 cm.'],
                        ['2 km + 500 m sama dengan berapa meter?', ['2.500 m', '700 m', '250 m'], 0, '2 km = 2.000 m, ditambah 500 m = 2.500 m.'],
                        ['400 cm sama dengan berapa meter?', ['4 m', '40 m', '0,4 m'], 0, 'Naik 2 tangga (÷100): 400 ÷ 100 = 4 meter.'],
                        ['5 cm sama dengan berapa milimeter (mm)?', ['50 mm', '500 mm', '0,5 mm'], 0, '1 cm = 10 mm, maka 5 cm = 50 mm.'],
                        ['Pita panjang 2 m dipotong 75 cm. Sisa pita adalah...', ['125 cm', '135 cm', '25 cm'], 0, '200 cm - 75 cm = 125 cm.']
                    ]
                },
                {
                    code: 'D', title: 'Satuan Berat', icon: '🔥',
                    questions: [
                        ['2 kg sama dengan berapa gram?', ['200 gram', '2.000 gram', '20 gram'], 1, '1 kg = 1.000 gram, maka 2 kg = 2.000 gram.'],
                        ['1 ton sama dengan berapa kilogram (kg)?', ['100 kg', '1.000 kg', '10 kg'], 1, '1 ton = 1.000 kg.'],
                        ['3 kuintal sama dengan berapa kg?', ['30 kg', '300 kg', '3.000 kg'], 1, '1 kuintal = 100 kg, maka 3 kuintal = 300 kg.'],
                        ['Ibu membeli 1.500 gram gula dan 500 gram tepung. Total berat belanjaan Ibu adalah...', ['2 kg', '3 kg', '1,5 kg'], 0, '1.500 + 500 = 2.000 gram = 2 kg.'],
                        ['1 kg sama dengan berapa ons (hg)?', ['10 ons', '100 ons', '5 ons'], 0, '1 kg = 10 hg (ons).']
                    ]
                },
                {
                    code: 'E', title: 'Satuan Kuantitas', icon: '🏆',
                    questions: [
                        ['1 lusin pensil berisi berapa buah?', ['10 buah', '12 buah', '20 buah'], 1, '1 lusin = 12 buah.'],
                        ['1 kodi kain berisi berapa lembar?', ['12 lembar', '20 lembar', '50 lembar'], 1, '1 kodi = 20 lembar.'],
                        ['1 rim kertas HVS berisi berapa lembar?', ['100 lembar', '250 lembar', '500 lembar'], 2, '1 rim = 500 lembar.'],
                        ['Ibu membeli 2 lusin gelas. Total gelas yang dibeli Ibu adalah...', ['24 gelas', '20 gelas', '14 gelas'], 0, '2 × 12 = 24 gelas.'],
                        ['1 gros sama dengan berapa lusin?', ['10 lusin', '12 lusin', '20 lusin'], 1, '1 gros = 144 buah = 12 lusin.']
                    ]
                }
            ]
        },
        {
            id: 'k4_b4',
            bab: 'Bab 4',
            title: 'Segitiga dan Jajargenjang',
            icon: '📐',
            desc: 'Menghitung keliling dan luas bangun datar segitiga serta jajargenjang.',
            guide: '<h4>Ringkasan Bab 4: Segitiga &amp; Jajargenjang</h4><ul><li><strong>A. Segitiga:</strong> Keliling = sisi 1 + sisi 2 + sisi 3. Luas = ½ × alas × tinggi.</li><li><strong>B. Jajargenjang:</strong> Keliling = 2 × (alas + sisi miring). Luas = alas × tinggi.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Keliling dan Luas Segitiga', icon: '⭐',
                    questions: [
                        ['Segitiga memiliki sisi 6 cm, 8 cm, dan 10 cm. Kelilingnya adalah...', ['24 cm', '48 cm', '14 cm'], 0, 'Keliling = 6 + 8 + 10 = 24 cm.'],
                        ['Rumus luas segitiga yang benar adalah...', ['alas × tinggi', '½ × alas × tinggi', 'sisi × sisi'], 1, 'Luas segitiga = ½ × alas × tinggi.'],
                        ['Segitiga dengan alas 10 cm dan tinggi 6 cm memiliki luas...', ['60 cm²', '30 cm²', '16 cm²'], 1, 'Luas = ½ × 10 × 6 = 30 cm².'],
                        ['Keliling segitiga sama sisi dengan panjang sisi 9 cm adalah...', ['18 cm', '27 cm', '81 cm'], 1, 'Keliling = 3 × 9 = 27 cm.'],
                        ['Segitiga alas 12 cm dan tinggi 5 cm memiliki luas...', ['30 cm²', '60 cm²', '17 cm²'], 0, 'Luas = ½ × 12 × 5 = 30 cm².']
                    ]
                },
                {
                    code: 'B', title: 'Keliling dan Luas Jajargenjang', icon: '🏆',
                    questions: [
                        ['Rumus luas jajargenjang adalah...', ['alas × tinggi', '½ × alas × tinggi', '4 × sisi'], 0, 'Luas jajargenjang = alas × tinggi.'],
                        ['Jajargenjang dengan alas 12 cm dan tinggi 5 cm memiliki luas...', ['30 cm²', '60 cm²', '17 cm²'], 1, 'Luas = 12 × 5 = 60 cm².'],
                        ['Jajargenjang memiliki panjang alas 10 cm dan sisi miring 6 cm. Kelilingnya adalah...', ['16 cm', '32 cm', '60 cm'], 1, 'Keliling = 2 × (10 + 6) = 32 cm.'],
                        ['Jika luas jajargenjang 48 cm² dan alasnya 8 cm, maka tingginya adalah...', ['6 cm', '8 cm', '4 cm'], 0, 'tinggi = Luas ÷ alas = 48 ÷ 8 = 6 cm.'],
                        ['Jajargenjang alas 9 cm dan tinggi 7 cm memiliki luas...', ['63 cm²', '32 cm²', '16 cm²'], 0, 'Luas = 9 × 7 = 63 cm².']
                    ]
                }
            ]
        },
        {
            id: 'k4_b5',
            bab: 'Bab 5',
            title: 'Bilangan Bulat',
            icon: '➕',
            desc: 'Mengenal bilangan bulat positif, nol, dan negatif serta operasi hitung bilangan bulat.',
            guide: '<h4>Ringkasan Bab 5: Bilangan Bulat</h4><ul><li><strong>A. Mengenal Bilangan Bulat:</strong> Terdiri dari bilangan negatif (-3, -2, -1), nol (0), dan positif (1, 2, 3). Semakin ke kanan di garis bilangan, nilainya semakin besar.</li><li><strong>B. Operasi Bilangan Bulat:</strong> Menjumlahkan dengan positif bergerak ke kanan; menjumlahkan dengan negatif bergerak ke kiri.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Mengenal Bilangan Bulat', icon: '⭐',
                    questions: [
                        ['Suhu 5 derajat di bawah nol ditulis sebagai...', ['5°C', '-5°C', '0,5°C'], 1, 'Di bawah nol ditulis dengan tanda minus: -5°C.'],
                        ['Lawan dari bilangan bulat 14 adalah...', ['-14', '41', '0'], 0, 'Lawan bilangan positif adalah bilangan negatifnya (-14).'],
                        ['Manakah bilangan yang nilainya PALING BESAR?', ['-10', '-2', '-5'], 1, 'Pada garis bilangan, -2 berada paling kanan sehingga nilainya paling besar.'],
                        ['Urutan dari terkecil ke terbesar untuk 3, -4, 0, -1 adalah...', ['-4, -1, 0, 3', '-1, -4, 0, 3', '0, -1, 3, -4'], 0, 'Dari kiri ke kanan garis bilangan: -4, -1, 0, 3.'],
                        ['Tanda yang tepat untuk -7 ... 2 adalah...', ['>', '<', '='], 1, 'Setiap bilangan negatif selalu lebih kecil (<) dari bilangan positif.']
                    ]
                },
                {
                    code: 'B', title: 'Operasi Bilangan Bulat', icon: '🏆',
                    questions: [
                        ['Hasil dari -5 + 8 adalah...', ['3', '-3', '13'], 0, 'Mulai dari -5 lalu maju 8 langkah ke kanan = 3.'],
                        ['Hasil dari 4 + (-9) adalah...', ['5', '-5', '-13'], 1, '4 dikurangi 9 menghasilkan -5.'],
                        ['Hasil dari -6 + (-4) adalah...', ['-10', '10', '-2'], 0, 'Negatif ditambah negatif hasilnya negatif: -(6 + 4) = -10.'],
                        ['Hasil dari 7 - (-3) adalah...', ['4', '10', '-10'], 1, 'Mengurangi bilangan negatif sama dengan menjumlahkan: 7 + 3 = 10.'],
                        ['Suhu awal -2°C lalu naik 7°C. Suhu sekarang menjadi...', ['5°C', '9°C', '-9°C'], 0, '-2 + 7 = 5°C.']
                    ]
                }
            ]
        },
        {
            id: 'k4_b6',
            bab: 'Bab 6',
            title: 'Bilangan Pecahan',
            icon: '🍕',
            desc: 'Mengenal pecahan & urutannya, menyederhanakan, penjumlahan & pengurangan, serta masalah pecahan.',
            guide: '<h4>Ringkasan Bab 6: Bilangan Pecahan</h4><ul><li><strong>A. Mengenal &amp; Urutan:</strong> Pecahan a/b memiliki pembilang (a) dan penyebut (b).</li><li><strong>B. Menyederhanakan:</strong> Bagi pembilang dan penyebut dengan FPB-nya.</li><li><strong>C. Penjumlahan &amp; Pengurangan:</strong> Samakan penyebutnya terlebih dahulu lalu jumlahkan/kurangkan pembilangnya.</li><li><strong>D. Masalah Pecahan:</strong> Terapkan operasi pecahan pada soal cerita kue, pita, atau pizza.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Mengenal Pecahan dan Urutannya', icon: '⭐',
                    questions: [
                        ['Pada pecahan 3/7, angka 3 disebut...', ['Pembilang', 'Penyebut', 'Faktor'], 0, 'Angka di atas garis pecahan disebut pembilang.'],
                        ['Pecahan yang senilai dengan 1/2 adalah...', ['2/4', '2/3', '1/4'], 0, '1/2 × 2/2 = 2/4.'],
                        ['Manakah pecahan yang nilainya paling besar?', ['1/5', '1/2', '1/4'], 1, 'Jika pembilang sama, penyebut terkecil memiliki nilai terbesar (1/2).'],
                        ['Urutan pecahan dari terkecil: 3/5, 1/5, 4/5 adalah...', ['1/5, 3/5, 4/5', '4/5, 3/5, 1/5', '3/5, 1/5, 4/5'], 0, 'Penyebut sudah sama (5), urutkan pembilangnya: 1, 3, 4.'],
                        ['Tanda yang tepat untuk 2/6 ... 4/6 adalah...', ['>', '<', '='], 1, 'Karena 2 < 4 pada penyebut yang sama, maka 2/6 < 4/6.']
                    ]
                },
                {
                    code: 'B', title: 'Menyederhanakan Pecahan', icon: '📖',
                    questions: [
                        ['Bentuk paling sederhana dari 4/8 adalah...', ['1/2', '2/4', '1/4'], 0, 'Bagi pembilang dan penyebut dengan 4: 4÷4=1, 8÷4=2 -> 1/2.'],
                        ['Bentuk paling sederhana dari 6/9 adalah...', ['1/3', '2/3', '3/4'], 1, 'Bagi pembilang dan penyebut dengan 3 -> 2/3.'],
                        ['Bentuk paling sederhana dari 10/15 adalah...', ['2/3', '1/3', '5/3'], 0, 'Bagi pembilang dan penyebut dengan 5 -> 2/3.'],
                        ['Bentuk paling sederhana dari 8/12 adalah...', ['2/3', '4/6', '1/3'], 0, 'FPB(8,12) = 4, maka 8÷4 = 2 dan 12÷4 = 3 -> 2/3.'],
                        ['Pecahan yang sudah dalam bentuk paling sederhana adalah...', ['4/6', '3/5', '6/8'], 1, '3 dan 5 hanya memiliki FPB = 1, sehingga 3/5 sudah paling sederhana.']
                    ]
                },
                {
                    code: 'C', title: 'Penjumlahan dan Pengurangan Pecahan', icon: '⚡',
                    questions: [
                        ['Hasil dari 1/4 + 2/4 adalah...', ['3/8', '3/4', '2/4'], 1, '1 + 2 = 3 dengan penyebut tetap 4 -> 3/4.'],
                        ['Hasil dari 5/7 - 2/7 adalah...', ['3/7', '3/0', '7/7'], 0, '5 - 2 = 3 dengan penyebut tetap 7 -> 3/7.'],
                        ['Hasil dari 1/2 + 1/4 adalah...', ['2/6', '3/4', '2/4'], 1, 'Samakan penyebut: 2/4 + 1/4 = 3/4.'],
                        ['Hasil dari 1 - 1/3 adalah...', ['2/3', '1/3', '3/3'], 0, '1 = 3/3, maka 3/3 - 1/3 = 2/3.'],
                        ['Hasil dari 3/5 + 1/5 adalah...', ['4/10', '4/5', '2/5'], 1, '3 + 1 = 4 dengan penyebut tetap 5 -> 4/5.']
                    ]
                },
                {
                    code: 'D', title: 'Menyelesaikan Masalah Pecahan', icon: '🏆',
                    questions: [
                        ['Alya makan 2/8 pizza dan adiknya 3/8 pizza. Total yang dimakan adalah...', ['5/8 bagian', '5/16 bagian', '1/8 bagian'], 0, '2/8 + 3/8 = 5/8 bagian pizza.'],
                        ['Ibu punya 1 kue utuh. Diberikan 2/5 bagian ke nenek. Sisa kue Ibu adalah...', ['3/5 bagian', '2/5 bagian', '4/5 bagian'], 0, '5/5 - 2/5 = 3/5 bagian.'],
                        ['Pita merah 3/6 m dan pita biru 2/6 m disambung. Panjang seluruhnya adalah...', ['5/6 m', '5/12 m', '1/6 m'], 0, '3/6 + 2/6 = 5/6 meter.'],
                        ['Dari 10 kelereng, 1/2 bagian berwarna biru. Banyak kelereng biru adalah...', ['2 buah', '5 buah', '8 buah'], 1, '1/2 × 10 = 5 kelereng.'],
                        ['Budi menuang 3/4 liter air lalu meminum 1/4 liter. Sisa air adalah...', ['2/4 liter', '4/4 liter', '1/4 liter'], 0, '3/4 - 1/4 = 2/4 liter (atau 1/2 liter).']
                    ]
                }
            ]
        },
        {
            id: 'k4_b7',
            bab: 'Bab 7',
            title: 'Bilangan Romawi',
            icon: '🏛️',
            desc: 'Mengenal lambang dasar bilangan Romawi (I, V, X, L, C, D, M) dan cara membacanya.',
            guide: '<h4>Ringkasan Bab 7: Bilangan Romawi</h4><ul><li><strong>A. Lambang Dasar:</strong> I=1, V=5, X=10, L=50, C=100, D=500, M=1.000.</li><li><strong>B. Aturan Membaca:</strong> Lambang kecil di kiri mengurangi (IV = 5-1 = 4, IX = 9); lambang kecil di kanan menambah (VI = 6, XI = 11).</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Mengenal Lambang Bilangan Romawi', icon: '⭐',
                    questions: [
                        ['Lambang bilangan Romawi untuk angka 10 adalah...', ['V', 'X', 'L'], 1, 'X melambangkan angka 10.'],
                        ['Lambang bilangan Romawi untuk angka 50 adalah...', ['L', 'C', 'D'], 0, 'L melambangkan angka 50.'],
                        ['Lambang bilangan Romawi untuk angka 4 adalah...', ['IIII', 'IV', 'VI'], 1, 'IV = 5 - 1 = 4.'],
                        ['Lambang bilangan Romawi untuk angka 100 adalah...', ['L', 'C', 'M'], 1, 'C (Centum) melambangkan angka 100.'],
                        ['Lambang bilangan Romawi untuk angka 9 adalah...', ['IX', 'XI', 'VIIII'], 0, 'IX = 10 - 1 = 9.']
                    ]
                },
                {
                    code: 'B', title: 'Membaca Bilangan Romawi', icon: '🏆',
                    questions: [
                        ['Bilangan Romawi XIV dibaca sebagai angka...', ['14', '16', '24'], 0, 'X (10) + IV (4) = 14.'],
                        ['Bilangan Romawi XXIV nilainya adalah...', ['24', '26', '19'], 0, 'XX (20) + IV (4) = 24.'],
                        ['Bilangan Romawi XL nilainya adalah...', ['60', '40', '51'], 1, 'X (10) di kiri L (50) berarti 50 - 10 = 40.'],
                        ['Bilangan Romawi LXXV nilainya adalah...', ['65', '75', '85'], 1, 'L (50) + XX (20) + V (5) = 75.'],
                        ['Angka 19 jika ditulis dalam bilangan Romawi adalah...', ['XIX', 'XXI', 'IXX'], 0, 'X (10) + IX (9) = XIX.']
                    ]
                }
            ]
        },
        {
            id: 'k4_b8',
            bab: 'Bab 8',
            title: 'Bangun Ruang dan Bangun Datar',
            icon: '📦',
            desc: 'Bangun ruang sederhana, jaring-jaring kubus & balok, bangun datar simetris, dan pencerminan.',
            guide: '<h4>Ringkasan Bab 8: Bangun Ruang &amp; Bangun Datar</h4><ul><li><strong>A. Bangun Ruang Sederhana:</strong> Kubus (6 sisi persegi, 12 rusuk, 8 titik sudut), Balok, Tabung, Kerucut, Bola.</li><li><strong>B. Jaring-Jaring:</strong> Bentangan permukaan kubus/balok pada bidang datar jika dibuka sepanjang rusuknya.</li><li><strong>C. Simetri:</strong> Simetri lipat membagi bangun menjadi 2 bagian sama persis.</li><li><strong>D. Pencerminan:</strong> Bayangan benda memiliki bentuk &amp; ukuran sama, jarak ke cermin sama, tetapi arah kiri-kanan berlawanan.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Bangun Ruang Sederhana', icon: '⭐',
                    questions: [
                        ['Berapakah jumlah sisi pada bangun kubus?', ['4 sisi', '6 sisi', '8 sisi'], 1, 'Kubus memiliki 6 sisi berbentuk persegi sama besar.'],
                        ['Berapakah jumlah rusuk pada bangun balok?', ['8 rusuk', '12 rusuk', '6 rusuk'], 1, 'Balok memiliki tepat 12 rusuk.'],
                        ['Bangun ruang yang tidak memiliki titik sudut adalah...', ['Kubus', 'Bola', 'Kerucut'], 1, 'Bola berbentuk bulat lengkung sempurna tanpa titik sudut.'],
                        ['Kaleng susu berbentuk bangun ruang...', ['Tabung', 'Limas', 'Kubus'], 0, 'Kaleng susu memiliki alas & tutup lingkaran, yaitu tabung.'],
                        ['Jumlah titik sudut pada sebuah kubus adalah...', ['6 titik', '8 titik', '12 titik'], 1, 'Kubus memiliki 8 titik sudut (4 di atas, 4 di bawah).']
                    ]
                },
                {
                    code: 'B', title: 'Jaring-Jaring Kubus dan Balok', icon: '📖',
                    questions: [
                        ['Jaring-jaring kubus terdiri dari berapa buah persegi?', ['4 persegi', '6 persegi', '8 persegi'], 1, 'Karena kubus punya 6 sisi persegi, jaring-jaringnya terdiri dari 6 persegi.'],
                        ['Pada jaring-jaring balok, sisi yang saling berhadapan memiliki ukuran...', ['Sama besar', 'Berbeda jauh', 'Selalu segitiga'], 0, 'Balok punya 3 pasang sisi berhadapan yang sama bentuk dan ukurannya.'],
                        ['Jika jaring-jaring kubus dilipat, sisi alas akan berhadapan dengan sisi...', ['Tutup (atas)', 'Samping kiri', 'Samping kanan'], 0, 'Sisi alas selalu berhadapan sejajar dengan sisi tutup.'],
                        ['Jaring-jaring balok paling banyak disusun oleh bangun datar...', ['Persegi panjang', 'Lingkaran', 'Segitiga'], 0, 'Sisi-sisi balok berbentuk persegi panjang (atau kombinasi persegi).'],
                        ['Jika sebuah jaring-jaring hanya memiliki 5 persegi, maka saat dilipat akan menjadi...', ['Kubus sempurna', 'Kubus tanpa tutup', 'Balok tertutup'], 1, 'Kubus utuh butuh 6 sisi, jadi 5 persegi membentuk kubus tanpa tutup.']
                    ]
                },
                {
                    code: 'C', title: 'Mengenal Bangun Datar Simetris', icon: '⚡',
                    questions: [
                        ['Persegi memiliki berapa sumbu simetri lipat?', ['2 sumbu', '4 sumbu', '1 sumbu'], 1, 'Persegi punya 4 sumbu simetri (vertikal, horizontal, dan 2 diagonal).'],
                        ['Persegi panjang memiliki berapa sumbu simetri lipat?', ['2 sumbu', '4 sumbu', '3 sumbu'], 0, 'Persegi panjang punya 2 sumbu simetri (vertikal & horizontal).'],
                        ['Segitiga sama sisi memiliki berapa sumbu simetri?', ['1 sumbu', '2 sumbu', '3 sumbu'], 2, 'Ketiga sisinya sama panjang sehingga punya 3 sumbu simetri.'],
                        ['Bangun datar yang memiliki simetri lipat tak terhingga adalah...', ['Persegi', 'Lingkaran', 'Trapesium'], 1, 'Garis lurus mana pun melewati titik pusat lingkaran adalah sumbu simetri.'],
                        ['Huruf kapital berikut yang memiliki simetri lipat vertikal adalah...', ['A', 'F', 'R'], 0, 'Huruf A jika dilipat vertikal di tengah akan tepat saling menutup.']
                    ]
                },
                {
                    code: 'D', title: 'Pencerminan Bangun Datar', icon: '🏆',
                    questions: [
                        ['Ukuran bayangan hasil pencerminan dibandingkan benda aslinya adalah...', ['Lebih besar', 'Sama besar', 'Lebih kecil'], 1, 'Pencerminan tidak mengubah bentuk maupun ukuran bangun.'],
                        ['Jika sebuah titik berjarak 4 cm di depan cermin, maka jarak bayangannya ke cermin adalah...', ['2 cm', '4 cm', '8 cm'], 1, 'Jarak benda ke cermin selalu sama dengan jarak bayangan ke cermin (4 cm).'],
                        ['Huruf "b" jika dicerminkan terhadap cermin tegak akan tampak seperti huruf...', ['d', 'p', 'q'], 0, 'Cermin tegak membalik arah kiri dan kanan, sehingga "b" tampak seperti "d".'],
                        ['Garis cermin pada pencerminan berfungsi seperti...', ['Sumbu simetri', 'Keliling', 'Volume'], 0, 'Garis cermin membagi benda dan bayangannya secara simetris.'],
                        ['Jika kamu mengangkat tangan kanan di depan cermin, bayanganmu tampak mengangkat tangan...', ['Kanan', 'Kiri', 'Keduanya'], 1, 'Pencerminan membalik sisi kiri dan kanan secara berlawanan.']
                    ]
                }
            ]
        }
    ]
};
