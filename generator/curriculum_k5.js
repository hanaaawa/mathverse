// generator/curriculum_k5.js
// KURIKULUM LENGKAP KELAS 5 SD (9 BAB, 33 SUB-BAB × 5 SOAL = 165 SOAL ASLI)

module.exports = {
    grade: 'Kelas 5 SD',
    world: 'Dunia 2 · Zona Petualang',
    icon: '🚩',
    chapters: [
        {
            id: 'k5_b1',
            bab: 'Bab 1',
            title: 'Bilangan Cacah Sampai 100.000',
            icon: '🔢',
            desc: 'Nilai tempat, membandingkan & mengurutkan, komposisi & dekomposisi, serta operasi hitung sampai 100.000.',
            guide: '<h4>Ringkasan Bab 1: Bilangan Cacah Sampai 100.000</h4><ul><li><strong>A. Nilai Tempat:</strong> Puluh ribuan, ribuan, ratusan, puluhan, satuan (contoh: 45.280).</li><li><strong>B. Membandingkan &amp; Mengurutkan:</strong> Bandingkan mulai dari nilai tempat paling kiri (puluh ribuan).</li><li><strong>C. Komposisi &amp; Dekomposisi:</strong> Menguraikan dan menyusun bilangan berdasarkan nilai tempatnya.</li><li><strong>D. Operasi Hitung:</strong> Penjumlahan, pengurangan, perkalian, dan pembagian bilangan cacah hingga 100.000.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Membaca, Menulis & Nilai Tempat Sampai 100.000', icon: '⭐',
                    questions: [
                        ['Lambang bilangan dari "empat puluh lima ribu dua ratus delapan puluh" adalah...', ['45.280', '45.208', '40.528'], 0, '40.000 + 5.000 + 200 + 80 = 45.280.'],
                        ['Angka 6 pada bilangan 68.420 menempati nilai tempat...', ['Ribuan', 'Puluh ribuan', 'Ratusan'], 1, 'Digit ke-5 dari kanan menempati nilai tempat puluh ribuan.'],
                        ['Nilai angka 3 pada bilangan 73.500 adalah...', ['300', '3.000', '30.000'], 1, 'Angka 3 menempati ribuan sehingga nilainya 3.000.'],
                        ['Bilangan 80.405 dibaca...', ['Delapan puluh ribu empat ratus lima', 'Delapan ribu empat ratus lima', 'Delapan puluh empat ribu lima'], 0, '80.405 dibaca delapan puluh ribu empat ratus lima.'],
                        ['Pada bilangan 92.174, angka yang menempati ratusan adalah...', ['9', '2', '1'], 2, 'Urut dari kanan: 4 (satuan), 7 (puluhan), 1 (ratusan).']
                    ]
                },
                {
                    code: 'B', title: 'Membandingkan & Mengurutkan Sampai 100.000', icon: '📖',
                    questions: [
                        ['Tanda yang tepat untuk 54.300 ... 54.030 adalah...', ['>', '<', '='], 0, 'Ratusannya 3 > 0, maka 54.300 > 54.030.'],
                        ['Manakah bilangan yang PALING BESAR?', ['78.900', '87.100', '79.999'], 1, 'Puluh ribuan 8 paling besar, sehingga 87.100 paling besar.'],
                        ['Urutan dari terkecil ke terbesar: 32.500, 23.500, 35.200 adalah...', ['23.500, 32.500, 35.200', '32.500, 23.500, 35.200', '35.200, 32.500, 23.500'], 0, '23 ribu < 32 ribu < 35 ribu.'],
                        ['Bilangan yang terletak tepat di antara 49.998 dan 50.000 adalah...', ['49.990', '49.999', '50.001'], 1, 'Setelah 49.998 adalah 49.999 lalu 50.000.'],
                        ['Tanda yang tepat untuk 61.250 ... 62.150 adalah...', ['>', '<', '='], 1, 'Ribuannya 1 < 2, sehingga 61.250 < 62.150.']
                    ]
                },
                {
                    code: 'C', title: 'Komposisi & Dekomposisi Sampai 100.000', icon: '⚡',
                    questions: [
                        ['Hasil komposisi dari 30.000 + 4.000 + 500 + 20 + 7 adalah...', ['34.527', '34.572', '30.457'], 0, '30.000 + 4.000 + 500 + 20 + 7 = 34.527.'],
                        ['Dekomposisi dari 52.080 yang benar adalah...', ['50.000 + 2.000 + 80', '50.000 + 200 + 80', '5.000 + 2.000 + 80'], 0, '52.080 = 5 puluh ribuan + 2 ribuan + 8 puluhan.'],
                        ['6 puluh ribuan + 3 ratusan + 5 satuan = ...', ['60.305', '63.005', '60.350'], 0, '60.000 + 300 + 5 = 60.305.'],
                        ['2 lembar Rp20.000 + 3 lembar Rp5.000 + 4 koin Rp500 = ...', ['Rp57.000', 'Rp55.000', 'Rp47.000'], 0, '40.000 + 15.000 + 2.000 = Rp57.000.'],
                        ['Hasil komposisi dari 70.000 + 8.000 + 90 adalah...', ['78.900', '78.090', '70.890'], 1, 'Ratusannya 0, jadi 78.090.']
                    ]
                },
                {
                    code: 'D', title: 'Operasi Hitung Sampai 100.000', icon: '🏆',
                    questions: [
                        ['Hasil dari 25.000 + 17.500 adalah...', ['42.500', '32.500', '43.500'], 0, '25.000 + 17.500 = 42.500.'],
                        ['Hasil dari 50.000 - 18.500 adalah...', ['32.500', '31.500', '38.500'], 1, '50.000 - 18.000 = 32.000, dikurangi 500 = 31.500.'],
                        ['Harga 1 buku Rp12.500. Harga 4 buku adalah...', ['Rp48.000', 'Rp50.000', 'Rp52.000'], 1, '12.500 × 4 = Rp50.000.'],
                        ['Uang Rp60.000 dibagi rata kepada 5 anak. Tiap anak menerima...', ['Rp10.000', 'Rp12.000', 'Rp15.000'], 1, '60.000 ÷ 5 = Rp12.000.'],
                        ['Alya membawa Rp50.000 lalu membeli tas Rp36.000. Kembaliannya adalah...', ['Rp14.000', 'Rp16.000', 'Rp24.000'], 0, '50.000 - 36.000 = Rp14.000.']
                    ]
                }
            ]
        },
        {
            id: 'k5_b2',
            bab: 'Bab 2',
            title: 'KPK dan FPB',
            icon: '🎯',
            desc: 'Kelipatan, kelipatan persekutuan, faktor, faktor persekutuan, dan KPK/FPB dengan faktor prima.',
            guide: '<h4>Ringkasan Bab 2: KPK dan FPB</h4><ul><li><strong>A. Kelipatan:</strong> Hasil kali bilangan dengan bilangan asli 1, 2, 3...</li><li><strong>B. Kelipatan Persekutuan:</strong> Kelipatan yang sama dari dua bilangan atau lebih.</li><li><strong>C. Faktor:</strong> Pembagi habis suatu bilangan.</li><li><strong>D. Faktor Persekutuan:</strong> Faktor yang sama dari dua bilangan atau lebih.</li><li><strong>E. Faktor Prima:</strong> KPK = kalikan semua faktor prima pangkat terbesar; FPB = kalikan faktor prima yang sama saja dengan pangkat terkecil.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Kelipatan', icon: '⭐',
                    questions: [
                        ['Kelipatan dari 4 yang kurang dari 20 adalah...', ['4, 8, 12, 16', '4, 8, 12, 16, 20', '2, 4, 6, 8'], 0, 'Kurang dari 20 berarti 20 tidak ikut: 4, 8, 12, 16.'],
                        ['Bilangan ke-5 pada kelipatan 9 adalah...', ['36', '45', '54'], 1, '9 × 5 = 45.'],
                        ['Manakah yang merupakan kelipatan dari 12?', ['30', '36', '42'], 1, '12 × 3 = 36.'],
                        ['Kelipatan 6 antara 20 dan 35 adalah...', ['24 dan 30', '18 dan 24', '30 dan 36'], 0, '6×4=24 dan 6×5=30 berada di antara 20 dan 35.'],
                        ['Bilangan 56 adalah kelipatan dari...', ['8', '9', '6'], 0, '8 × 7 = 56.']
                    ]
                },
                {
                    code: 'B', title: 'Kelipatan Persekutuan', icon: '📖',
                    questions: [
                        ['Dua kelipatan persekutuan pertama dari 4 dan 6 adalah...', ['12 dan 24', '6 dan 12', '8 dan 12'], 0, 'Kelipatan sama dari 4 dan 6: 12, 24, 36...'],
                        ['Kelipatan persekutuan terkecil (KPK) dari 4 dan 6 adalah...', ['12', '24', '10'], 0, 'Kelipatan persekutuan pertama (terkecil) dari 4 dan 6 adalah 12.'],
                        ['Kelipatan persekutuan pertama dari 3 dan 5 adalah...', ['8', '15', '30'], 1, '3 × 5 = 15.'],
                        ['Bilangan 30 merupakan kelipatan persekutuan dari...', ['5 dan 6', '4 dan 6', '7 dan 5'], 0, '30 habis dibagi 5 (6) dan habis dibagi 6 (5).'],
                        ['KPK dari 8 dan 12 adalah...', ['16', '24', '48'], 1, 'Kelipatan 8 = 8,16,24; kelipatan 12 = 12,24. Jadi KPK = 24.']
                    ]
                },
                {
                    code: 'C', title: 'Faktor', icon: '⚡',
                    questions: [
                        ['Semua faktor dari 16 adalah...', ['1, 2, 4, 8, 16', '1, 2, 4, 16', '2, 4, 8, 16'], 0, '16 = 1×16, 2×8, 4×4. Faktornya: 1, 2, 4, 8, 16.'],
                        ['Banyaknya faktor dari bilangan 15 adalah...', ['3 faktor', '4 faktor', '5 faktor'], 1, 'Faktor 15 adalah 1, 3, 5, 15 (ada 4 faktor).'],
                        ['Bilangan berikut yang BUKAN faktor dari 24 adalah...', ['6', '8', '9'], 2, '24 tidak habis dibagi 9.'],
                        ['Pasangan faktor dari 20 yang benar adalah...', ['4 dan 5', '3 dan 7', '4 dan 6'], 0, '4 × 5 = 20.'],
                        ['Semua faktor dari bilangan prima 7 adalah...', ['1 dan 7', '0 dan 7', '1, 3, 7'], 0, 'Bilangan prima hanya memiliki 2 faktor: 1 dan dirinya sendiri.']
                    ]
                },
                {
                    code: 'D', title: 'Faktor Persekutuan', icon: '🔥',
                    questions: [
                        ['Faktor persekutuan dari 12 dan 18 adalah...', ['1, 2, 3, 6', '1, 2, 4, 6', '1, 3, 6, 9'], 0, 'Faktor yang sama dari 12 dan 18 adalah 1, 2, 3, dan 6.'],
                        ['Faktor persekutuan terbesar (FPB) dari 12 dan 18 adalah...', ['3', '6', '9'], 1, 'Yang terbesar dari faktor persekutuan 12 dan 18 adalah 6.'],
                        ['FPB dari 20 dan 30 adalah...', ['10', '5', '15'], 0, '10 adalah pembagi terbesar yang membagi habis 20 dan 30.'],
                        ['Faktor persekutuan dari 9 dan 15 adalah...', ['1 dan 3', '1 dan 5', '3 dan 5'], 0, 'Faktor 9 (1,3,9) & Faktor 15 (1,3,5,15) -> yang sama 1 dan 3.'],
                        ['FPB dari 16 dan 24 adalah...', ['4', '8', '12'], 1, '8 × 2 = 16 dan 8 × 3 = 24, maka FPB = 8.']
                    ]
                },
                {
                    code: 'E', title: 'KPK & FPB dengan Faktor Prima', icon: '🏆',
                    questions: [
                        ['Faktorisasi prima dari 24 adalah...', ['2³ × 3', '2² × 6', '2 × 3²'], 0, '24 = 8 × 3 = 2³ × 3.'],
                        ['Faktorisasi prima dari 30 adalah...', ['2 × 3 × 5', '3 × 10', '2² × 5'], 0, '30 = 2 × 3 × 5.'],
                        ['Jika A = 2² × 3 dan B = 2 × 3², maka FPB(A, B) adalah...', ['6', '12', '36'], 0, 'Ambil pangkat terkecil yang sama: 2 × 3 = 6.'],
                        ['Jika A = 2² × 3 dan B = 2 × 3², maka KPK(A, B) adalah...', ['12', '18', '36'], 2, 'Ambil pangkat terbesar: 2² × 3² = 4 × 9 = 36.'],
                        ['Lampu A menyala tiap 6 detik & Lampu B tiap 8 detik. Kapan menyala bersama lagi?', ['14 detik', '24 detik', '48 detik'], 1, '6 = 2×3, 8 = 2³, maka KPK = 2³ × 3 = 24 detik.']
                    ]
                }
            ]
        },
        {
            id: 'k5_b3',
            bab: 'Bab 3',
            title: 'Bilangan Pecahan',
            icon: '🍕',
            desc: 'Membandingkan & mengurutkan pecahan, penjumlahan bilangan pecahan, dan pengurangan pecahan.',
            guide: '<h4>Ringkasan Bab 3: Bilangan Pecahan</h4><ul><li><strong>A. Membandingkan &amp; Mengurutkan:</strong> Samakan penyebut dengan KPK atau gunakan perkalian silang.</li><li><strong>B. Penjumlahan Pecahan:</strong> Samakan penyebut dahulu, lalu jumlahkan pembilang.</li><li><strong>C. Pengurangan Pecahan:</strong> Samakan penyebut dahulu, lalu kurangkan pembilang.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Membandingkan dan Mengurutkan Pecahan', icon: '⭐',
                    questions: [
                        ['Tanda yang tepat untuk 2/3 ... 3/4 adalah...', ['>', '<', '='], 1, 'Samakan penyebut (12): 8/12 < 9/12, maka 2/3 < 3/4.'],
                        ['Tanda yang tepat untuk 3/5 ... 1/2 adalah...', ['>', '<', '='], 0, 'Samakan penyebut (10): 6/10 > 5/10, maka 3/5 > 1/2.'],
                        ['Urutan pecahan dari terkecil: 1/2, 1/4, 3/4 adalah...', ['1/4, 1/2, 3/4', '1/2, 1/4, 3/4', '3/4, 1/2, 1/4'], 0, 'Dalam perempat: 1/4, 2/4, 3/4.'],
                        ['Pecahan yang senilai dengan 2/3 adalah...', ['4/6', '4/9', '3/6'], 0, '2/3 × 2/2 = 4/6.'],
                        ['Manakah yang nilainya PALING BESAR?', ['2/5', '3/4', '1/2'], 1, '3/4 = 0,75 paling besar dibandingkan 0,4 dan 0,5.']
                    ]
                },
                {
                    code: 'B', title: 'Penjumlahan Bilangan Pecahan', icon: '⚡',
                    questions: [
                        ['Hasil dari 1/2 + 1/3 adalah...', ['2/5', '5/6', '3/6'], 1, 'Samakan penyebut (6): 3/6 + 2/6 = 5/6.'],
                        ['Hasil dari 1/4 + 2/5 adalah...', ['13/20', '3/9', '11/20'], 0, '5/20 + 8/20 = 13/20.'],
                        ['Hasil dari 2/3 + 1/6 adalah...', ['3/9', '5/6', '4/6'], 1, '4/6 + 1/6 = 5/6.'],
                        ['Hasil dari 1 1/2 + 2 1/4 adalah...', ['3 3/4', '3 2/6', '4 1/4'], 0, '(1+2) + (2/4 + 1/4) = 3 3/4.'],
                        ['Ibu membeli 1/2 kg gula dan 3/4 kg tepung. Total beratnya adalah...', ['1 1/4 kg', '1 1/2 kg', '4/6 kg'], 0, '2/4 + 3/4 = 5/4 = 1 1/4 kg.']
                    ]
                },
                {
                    code: 'C', title: 'Pengurangan Bilangan Pecahan', icon: '🏆',
                    questions: [
                        ['Hasil dari 3/4 - 1/2 adalah...', ['1/4', '2/2', '1/2'], 0, '3/4 - 2/4 = 1/4.'],
                        ['Hasil dari 5/6 - 1/3 adalah...', ['4/3', '3/6', '2/6'], 1, '5/6 - 2/6 = 3/6 (atau 1/2).'],
                        ['Hasil dari 4/5 - 1/2 adalah...', ['3/3', '3/10', '5/10'], 1, '8/10 - 5/10 = 3/10.'],
                        ['Hasil dari 2 3/4 - 1 1/4 adalah...', ['1 2/4', '1 1/4', '2 1/4'], 0, '(2-1) + (3/4 - 1/4) = 1 2/4 (atau 1 1/2).'],
                        ['Pita 7/8 m dipakai 1/4 m. Sisa pita adalah...', ['5/8 m', '6/4 m', '3/8 m'], 0, '7/8 - 2/8 = 5/8 meter.']
                    ]
                }
            ]
        },
        {
            id: 'k5_b4',
            bab: 'Bab 4',
            title: 'Keliling Bangun Datar',
            icon: '📐',
            desc: 'Konsep keliling, keliling segitiga, segi empat, segi banyak, dan bangun gabungan.',
            guide: '<h4>Ringkasan Bab 4: Keliling Bangun Datar</h4><ul><li><strong>A. Konsep Keliling:</strong> Jumlah seluruh panjang sisi terluar suatu bangun datar.</li><li><strong>B. Segitiga:</strong> K = s1 + s2 + s3.</li><li><strong>C. Segi Empat:</strong> Persegi K = 4 × s; Persegi Panjang K = 2 × (p + l).</li><li><strong>D. Segi Banyak Beraturan:</strong> K = jumlah sisi × panjang sisi.</li><li><strong>E. Bangun Gabungan:</strong> Jumlahkan hanya sisi-sisi terluarnya saja!</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Apakah Keliling Bangun Datar Itu?', icon: '⭐',
                    questions: [
                        ['Keliling bangun datar adalah...', ['Jumlah panjang seluruh sisi terluarnya', 'Luas bagian dalamnya', 'Tinggi bangunnya'], 0, 'Keliling diperoleh dengan menjumlahkan panjang seluruh sisi tepi bangun.'],
                        ['Budi berlari mengelilingi lapangan 1 putaran penuh. Jarak yang ditempuh Budi sama dengan...', ['Luas lapangan', 'Keliling lapangan', 'Volume lapangan'], 1, 'Berjalan mengelilingi tepi lapangan = menghitung keliling.'],
                        ['Satuan yang biasa digunakan untuk keliling bangun datar adalah...', ['cm atau m', 'cm² atau m²', 'cm³ atau liter'], 0, 'Keliling adalah besaran panjang (cm, m, km).'],
                        ['Jika sebuah bangun memiliki 4 sisi masing-masing 5 cm, 4 cm, 5 cm, 4 cm, kelilingnya adalah...', ['18 cm', '20 cm', '9 cm'], 0, '5 + 4 + 5 + 4 = 18 cm.'],
                        ['Untuk memasang pagar di sekeliling kebun, kita perlu menghitung...', ['Keliling kebun', 'Luas kebun', 'Berat tanah'], 0, 'Pagar mengelilingi tepi kebun, sehingga membutuhkan keliling.']
                    ]
                },
                {
                    code: 'B', title: 'Keliling Segitiga', icon: '📖',
                    questions: [
                        ['Segitiga dengan panjang sisi 7 cm, 8 cm, dan 9 cm memiliki keliling...', ['24 cm', '21 cm', '27 cm'], 0, '7 + 8 + 9 = 24 cm.'],
                        ['Keliling segitiga sama sisi dengan sisi 12 cm adalah...', ['24 cm', '36 cm', '48 cm'], 1, '3 × 12 = 36 cm.'],
                        ['Segitiga sama kaki memiliki alas 10 cm dan sisi kaki 8 cm. Kelilingnya adalah...', ['26 cm', '18 cm', '28 cm'], 0, '10 + 8 + 8 = 26 cm.'],
                        ['Jika keliling segitiga sama sisi 45 cm, panjang tiap sisinya adalah...', ['12 cm', '15 cm', '18 cm'], 1, '45 ÷ 3 = 15 cm.'],
                        ['Segitiga siku-siku dengan sisi 6 cm, 8 cm, dan 10 cm memiliki keliling...', ['24 cm', '48 cm', '20 cm'], 0, '6 + 8 + 10 = 24 cm.']
                    ]
                },
                {
                    code: 'C', title: 'Keliling Segi Empat', icon: '⚡',
                    questions: [
                        ['Keliling persegi dengan panjang sisi 11 cm adalah...', ['44 cm', '22 cm', '121 cm'], 0, 'K = 4 × 11 = 44 cm.'],
                        ['Persegi panjang berukuran panjang 14 cm dan lebar 6 cm. Kelilingnya adalah...', ['20 cm', '40 cm', '84 cm'], 1, 'K = 2 × (14 + 6) = 2 × 20 = 40 cm.'],
                        ['Keliling belah ketupat dengan panjang sisi 9 cm adalah...', ['18 cm', '36 cm', '81 cm'], 1, 'Keempat sisi belah ketupat sama panjang: 4 × 9 = 36 cm.'],
                        ['Jika keliling sebuah persegi 60 cm, maka panjang sisinya adalah...', ['15 cm', '20 cm', '12 cm'], 0, 'sisi = 60 ÷ 4 = 15 cm.'],
                        ['Jajargenjang memiliki sisi 12 cm dan 8 cm. Kelilingnya adalah...', ['20 cm', '40 cm', '96 cm'], 1, 'K = 2 × (12 + 8) = 40 cm.']
                    ]
                },
                {
                    code: 'D', title: 'Keliling Segi Banyak', icon: '🔥',
                    questions: [
                        ['Segi lima beraturan memiliki panjang sisi 8 cm. Kelilingnya adalah...', ['32 cm', '40 cm', '48 cm'], 1, '5 × 8 = 40 cm.'],
                        ['Segi enam beraturan memiliki panjang sisi 7 cm. Kelilingnya adalah...', ['42 cm', '35 cm', '49 cm'], 0, '6 × 7 = 42 cm.'],
                        ['Segi delapan beraturan memiliki sisi 5 cm. Kelilingnya adalah...', ['30 cm', '40 cm', '45 cm'], 1, '8 × 5 = 40 cm.'],
                        ['Keliling segi lima beraturan adalah 60 cm. Panjang tiap sisinya adalah...', ['10 cm', '12 cm', '15 cm'], 1, '60 ÷ 5 = 12 cm.'],
                        ['Segi enam beraturan kelilingnya 54 cm. Panjang tiap sisinya adalah...', ['8 cm', '9 cm', '6 cm'], 1, '54 ÷ 6 = 9 cm.']
                    ]
                },
                {
                    code: 'E', title: 'Keliling Bangun Gabungan', icon: '🏆',
                    questions: [
                        ['Saat menghitung keliling bangun gabungan, sisi yang berimpit di bagian dalam...', ['Tidak dihitung', 'Dihitung dua kali', 'Dikalikan 2'], 0, 'Keliling hanya menjumlahkan sisi bagian terluar!'],
                        ['Dua persegi bersisi 5 cm ditempel bersebelahan membentuk persegi panjang 10 cm × 5 cm. Kelilingnya adalah...', ['40 cm', '30 cm', '50 cm'], 1, 'K = 2 × (10 + 5) = 30 cm.'],
                        ['Persegi bersisi 6 cm ditempeli segitiga sama sisi bersisi 6 cm di sisi atasnya. Keliling luar gabungannya adalah...', ['30 cm', '36 cm', '24 cm'], 0, 'Ada 5 sisi luar masing-masing 6 cm: 5 × 6 = 30 cm.'],
                        ['Tiga persegi bersisi 4 cm disusun sejajar membentuk persegi panjang 12 cm × 4 cm. Kelilingnya adalah...', ['32 cm', '48 cm', '28 cm'], 0, 'K = 2 × (12 + 4) = 32 cm.'],
                        ['Bangun huruf L memiliki sisi-sisi terluar 10 cm, 8 cm, 4 cm, 4 cm, 6 cm, 4 cm. Kelilingnya adalah...', ['36 cm', '32 cm', '40 cm'], 0, '10 + 8 + 4 + 4 + 6 + 4 = 36 cm.']
                    ]
                }
            ]
        },
        {
            id: 'k5_b5',
            bab: 'Bab 5',
            title: 'Luas Daerah Bangun Datar',
            icon: '🟦',
            desc: 'Konsep luas, luas daerah bangun datar, luas gabungan, dan hubungan keliling dengan luas.',
            guide: '<h4>Ringkasan Bab 5: Luas Daerah Bangun Datar</h4><ul><li><strong>A. Konsep Luas:</strong> Banyaknya persegi satuan yang menutupi permukaan bangun (satuan cm², m²).</li><li><strong>B. Rumus Luas:</strong> Persegi = s×s; Persegi Panjang = p×l; Segitiga = ½×a×t; Jajargenjang = a×t; Trapesium = ½×(a+b)×t.</li><li><strong>C. Luas Gabungan:</strong> Bagi menjadi beberapa bangun sederhana lalu jumlahkan luasnya.</li><li><strong>D. Hubungan Keliling &amp; Luas:</strong> Bangun dengan keliling sama bisa memiliki luas berbeda!</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Konsep Luas Daerah Bangun Datar', icon: '⭐',
                    questions: [
                        ['Satuan yang digunakan untuk menyatakan luas daerah adalah...', ['cm² atau m²', 'cm atau m', 'kg atau gram'], 0, 'Luas dinyatakan dalam satuan persegi (cm², m²).'],
                        ['Sebuah bidang ditutupi tepat oleh 12 persegi satuan. Luas bidang tersebut adalah...', ['12 persegi satuan', '6 persegi satuan', '24 persegi satuan'], 0, 'Luas sama dengan banyaknya persegi satuan yang menutupi bidang.'],
                        ['Untuk memasang keramik di lantai kamar, kita harus menghitung...', ['Keliling lantai', 'Luas lantai', 'Tinggi dinding'], 1, 'Keramik menutupi seluruh permukaan lantai, jadi yang dihitung adalah luas.'],
                        ['Persegi panjang terdiri dari 4 baris dan 6 kolom persegi satuan. Luasnya adalah...', ['10 persegi satuan', '24 persegi satuan', '20 persegi satuan'], 1, '4 × 6 = 24 persegi satuan.'],
                        ['1 meter persegi (1 m²) sama dengan berapa cm²?', ['100 cm²', '1.000 cm²', '10.000 cm²'], 2, '1 m = 100 cm, maka 1 m² = 100 × 100 = 10.000 cm².']
                    ]
                },
                {
                    code: 'B', title: 'Luas Daerah Bangun Datar', icon: '📖',
                    questions: [
                        ['Luas persegi dengan panjang sisi 9 cm adalah...', ['36 cm²', '81 cm²', '18 cm²'], 1, 'L = 9 × 9 = 81 cm².'],
                        ['Luas persegi panjang dengan panjang 12 cm dan lebar 5 cm adalah...', ['60 cm²', '34 cm²', '30 cm²'], 0, 'L = 12 × 5 = 60 cm².'],
                        ['Luas segitiga dengan alas 14 cm dan tinggi 6 cm adalah...', ['84 cm²', '42 cm²', '20 cm²'], 1, 'L = ½ × 14 × 6 = 42 cm².'],
                        ['Luas jajargenjang dengan alas 10 cm dan tinggi 7 cm adalah...', ['35 cm²', '70 cm²', '34 cm²'], 1, 'L = 10 × 7 = 70 cm².'],
                        ['Luas trapesium dengan sisi sejajar 8 cm & 12 cm dan tinggi 5 cm adalah...', ['50 cm²', '100 cm²', '40 cm²'], 0, 'L = ½ × (8 + 12) × 5 = 10 × 5 = 50 cm².']
                    ]
                },
                {
                    code: 'C', title: 'Luas Daerah Bangun Gabungan', icon: '⚡',
                    questions: [
                        ['Cara termudah menghitung luas bangun gabungan adalah...', ['Memecahnya menjadi bangun sederhana lalu menjumlahkan luasnya', 'Mengalikan semua sisinya', 'Mengukur kelilingnya saja'], 0, 'Pecah menjadi persegi/segitiga lalu jumlahkan luas masing-masing.'],
                        ['Gabungan persegi bersisi 6 cm dan persegi panjang 8 cm × 4 cm memiliki luas total...', ['68 cm²', '56 cm²', '48 cm²'], 0, '36 + 32 = 68 cm².'],
                        ['Persegi bersisi 10 cm digabung dengan segitiga alas 10 cm & tinggi 4 cm. Luas totalnya adalah...', ['120 cm²', '140 cm²', '110 cm²'], 0, '100 + (½ × 10 × 4) = 100 + 20 = 120 cm².'],
                        ['Kertas 10 cm × 8 cm dipotong bagian tengahnya seluas 15 cm². Sisa luas kertas adalah...', ['65 cm²', '95 cm²', '75 cm²'], 0, '80 - 15 = 65 cm².'],
                        ['Dua persegi identik bersisi 5 cm digabung. Total luasnya adalah...', ['25 cm²', '50 cm²', '40 cm²'], 1, '2 × (5 × 5) = 50 cm².']
                    ]
                },
                {
                    code: 'D', title: 'Hubungan Keliling dan Luas Daerah', icon: '🏆',
                    questions: [
                        ['Persegi bersisi 4 cm (K=16 cm) dan persegi panjang 6 cm × 2 cm (K=16 cm). Manakah yang luasnya lebih besar?', ['Persegi (16 cm²)', 'Persegi panjang (12 cm²)', 'Sama luasnya'], 0, 'Persegi 4×4=16 cm² lebih luas daripada 6×2=12 cm² meski kelilingnya sama!'],
                        ['Jika luas persegi adalah 49 cm², berapakah kelilingnya?', ['28 cm', '14 cm', '24 cm'], 0, 'sisi = √49 = 7 cm, maka keliling = 4 × 7 = 28 cm.'],
                        ['Jika keliling persegi adalah 24 cm, berapakah luasnya?', ['36 cm²', '24 cm²', '48 cm²'], 0, 'sisi = 24 ÷ 4 = 6 cm, maka luas = 6 × 6 = 36 cm².'],
                        ['Apakah dua bangun dengan keliling sama PASTI memiliki luas yang sama?', ['Ya, selalu sama', 'Tidak selalu sama', 'Selalu lebih kecil'], 1, 'Bangun dengan keliling sama dapat memiliki luas yang berbeda.'],
                        ['Persegi panjang luasnya 30 cm² dan panjangnya 6 cm. Kelilingnya adalah...', ['22 cm', '11 cm', '24 cm'], 0, 'lebar = 30 ÷ 6 = 5 cm, maka keliling = 2 × (6 + 5) = 22 cm.']
                    ]
                }
            ]
        },
        {
            id: 'k5_b6',
            bab: 'Bab 6',
            title: 'Sudut',
            icon: '📐',
            desc: 'Sudut siku-siku, pengertian sudut, mengukur & membandingkan sudut, dan melukis sudut.',
            guide: '<h4>Ringkasan Bab 6: Sudut</h4><ul><li><strong>A. Sudut Siku-Siku:</strong> Tepat 90°, seperti pojok buku atau meja.</li><li><strong>B. Pengertian Sudut:</strong> Daerah yang dibentuk oleh dua sinar garis yang bertemu pada satu titik sudut.</li><li><strong>C. Mengukur &amp; Membandingkan:</strong> Menggunakan busur derajat (Lancip &lt;90°, Siku-siku 90°, Tumpul &gt;90°, Lurus 180°).</li><li><strong>D. Melukis Sudut:</strong> Letakkan titik pusat busur di titik sudut, sejajarkan garis 0°, tandai derajat yang diinginkan, lalu tarik garis!</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Sudut Siku-Siku', icon: '⭐',
                    questions: [
                        ['Besar sudut siku-siku adalah tepat...', ['90°', '45°', '180°'], 0, 'Sudut siku-siku berukuran tepat 90°.'],
                        ['Benda berikut yang pojoknya membentuk sudut siku-siku adalah...', ['Papan tulis persegi panjang', 'Bola basket', 'Topi kerucut'], 0, 'Keempat sudut persegi panjang adalah sudut siku-siku 90°.'],
                        ['Berapa jumlah sudut siku-siku pada sebuah persegi?', ['2 sudut', '4 sudut', '3 sudut'], 1, 'Keempat sudut persegi adalah siku-siku.'],
                        ['Jarum jam menunjukkan pukul 09.00. Sudut terkecil yang terbentuk adalah...', ['Sudut lancip', 'Sudut siku-siku', 'Sudut tumpul'], 1, 'Pukul 09.00 membentuk sudut tegak lurus 90° (siku-siku).'],
                        ['Dua garis yang saling berpotongan tegak lurus membentuk sudut...', ['60°', '90°', '120°'], 1, 'Tegak lurus selalu membentuk sudut 90°.']
                    ]
                },
                {
                    code: 'B', title: 'Pengertian Sudut', icon: '📖',
                    questions: [
                        ['Sudut dibentuk oleh dua sinar garis yang bertemu di satu...', ['Titik sudut', 'Garis sejajar', 'Diagonal'], 0, 'Titik pertemuan dua kaki sudut disebut titik sudut.'],
                        ['Dua sinar garis yang membentuk sebuah sudut disebut...', ['Kaki sudut', 'Keliling sudut', 'Sisi sejajar'], 0, 'Dua sinar garis pembentuk sudut disebut kaki sudut.'],
                        ['Pada sudut ∠ABC, huruf yang menunjukkan titik sudutnya adalah...', ['A', 'B', 'C'], 1, 'Huruf yang berada di tengah (B) selalu merupakan titik sudut.'],
                        ['Satuan baku untuk menyatakan besar sudut adalah...', ['Sentimeter', 'Derajat (°)', 'Kilogram'], 1, 'Besar sudut diukur dalam derajat (°).'],
                        ['Sudut yang besarnya tepat 180° disebut sudut...', ['Siku-siku', 'Lurus', 'Lancip'], 1, 'Sudut 180° membentuk garis lurus.']
                    ]
                },
                {
                    code: 'C', title: 'Mengukur dan Membandingkan Sudut', icon: '⚡',
                    questions: [
                        ['Sudut yang besarnya 75° termasuk sudut...', ['Lancip', 'Siku-siku', 'Tumpul'], 0, 'Karena 75° < 90°, maka termasuk sudut lancip.'],
                        ['Sudut yang besarnya 135° termasuk sudut...', ['Lancip', 'Tumpul', 'Lurus'], 1, 'Karena antara 90° dan 180°, termasuk sudut tumpul.'],
                        ['Urutan jenis sudut dari yang paling kecil adalah...', ['Lancip, Siku-siku, Tumpul', 'Siku-siku, Lancip, Tumpul', 'Tumpul, Siku-siku, Lancip'], 0, 'Lancip (<90°) < Siku-siku (90°) < Tumpul (>90°).'],
                        ['Besar sudut yang dibentuk jarum jam pukul 02.00 adalah...', ['30°', '60°', '90°'], 1, 'Setiap 1 jam = 30°, maka pukul 02.00 = 2 × 30° = 60°.'],
                        ['Jumlah ketiga sudut dalam sebuah segitiga selalu...', ['90°', '180°', '360°'], 1, 'Total ketiga sudut dalam segitiga selalu tepat 180°.']
                    ]
                },
                {
                    code: 'D', title: 'Melukis Sudut', icon: '🏆',
                    questions: [
                        ['Alat utama untuk melukis sudut 60° dengan tepat adalah...', ['Busur derajat dan penggaris', 'Termometer', 'Timbangan'], 0, 'Gunakan busur derajat untuk menandai 60° dan penggaris untuk menarik kaki sudut.'],
                        ['Langkah pertama saat melukis sudut menggunakan busur derajat adalah...', ['Membuat satu garis kaki sudut dan titik sudut', 'Langsung mewarnai kertas', 'Mengukur berat busur'], 0, 'Buat garis kaki sudut awal sebagai acuan skala 0°.'],
                        ['Saat meletakkan busur derajat, titik pusat busur harus tepat berada di...', ['Titik sudut', 'Ujung kanan garis', 'Luar garis'], 0, 'Pusat busur harus berimpit dengan titik sudut agar akurat.'],
                        ['Jika kamu melukis sudut 90° lalu membaginya tepat dua sama besar, hasilnya sudut...', ['30°', '45°', '60°'], 1, '90° ÷ 2 = 45°.'],
                        ['Untuk melukis sudut tumpul, angka derajat yang harus kamu tandai pada busur adalah...', ['Antara 91° sampai 179°', 'Antara 1° sampai 89°', 'Tepat 90°'], 0, 'Sudut tumpul memiliki ukuran lebih dari 90° dan kurang dari 180°.']
                    ]
                }
            ]
        },
        {
            id: 'k5_b7',
            bab: 'Bab 7',
            title: 'Membandingkan Ciri-Ciri Bangun Datar',
            icon: '🔷',
            desc: 'Membandingkan ciri-ciri berbagai jenis segitiga serta ciri-ciri berbagai bangun segi empat.',
            guide: '<h4>Ringkasan Bab 7: Ciri-Ciri Bangun Datar</h4><ul><li><strong>A. Segitiga:</strong> Berdasarkan sisi (Sama Sisi, Sama Kaki, Sembarang) dan berdasarkan sudut (Lancip, Siku-siku, Tumpul).</li><li><strong>B. Segi Empat:</strong> Persegi, Persegi Panjang, Jajargenjang, Belah Ketupat, Layang-Layang, dan Trapesium.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Membandingkan Ciri-Ciri Segitiga', icon: '⭐',
                    questions: [
                        ['Segitiga yang ketiga sisinya sama panjang dan ketiga sudutnya 60° adalah...', ['Segitiga sama sisi', 'Segitiga sama kaki', 'Segitiga sembarang'], 0, 'Segitiga sama sisi memiliki 3 sisi sama panjang dan 3 sudut 60°.'],
                        ['Segitiga yang memiliki tepat dua sisi sama panjang disebut...', ['Segitiga sama sisi', 'Segitiga sama kaki', 'Segitiga tumpul'], 1, 'Segitiga sama kaki punya 2 sisi kaki sama panjang dan 2 sudut alas sama besar.'],
                        ['Segitiga yang salah satu sudutnya tepat 90° disebut...', ['Segitiga lancip', 'Segitiga siku-siku', 'Segitiga sama sisi'], 1, 'Adanya satu sudut 90° menjadikannya segitiga siku-siku.'],
                        ['Segitiga yang ketiga sisinya berbeda panjang disebut...', ['Segitiga sembarang', 'Segitiga sama kaki', 'Segitiga sama sisi'], 0, 'Ketiga sisi tidak sama panjang = segitiga sembarang.'],
                        ['Banyaknya sumbu simetri pada segitiga sama kaki adalah...', ['1 sumbu', '2 sumbu', '3 sumbu'], 0, 'Segitiga sama kaki hanya memiliki 1 sumbu simetri lipat.']
                    ]
                },
                {
                    code: 'B', title: 'Membandingkan Ciri-Ciri Segi Empat', icon: '🏆',
                    questions: [
                        ['Segi empat yang keempat sisinya sama panjang dan keempat sudutnya 90° adalah...', ['Persegi', 'Jajargenjang', 'Trapesium'], 0, 'Hanya persegi yang keempat sisinya sama panjang DAN semua sudutnya siku-siku.'],
                        ['Bangun segi empat yang hanya memiliki SEPASANG sisi sejajar adalah...', ['Trapesium', 'Persegi panjang', 'Belah ketupat'], 0, 'Trapesium dicirikan oleh tepat 1 pasang sisi yang sejajar.'],
                        ['Segi empat yang keempat sisinya sama panjang tetapi sudutnya TIDAK harus 90° adalah...', ['Belah ketupat', 'Persegi panjang', 'Trapesium'], 0, 'Belah ketupat memiliki 4 sisi sama panjang dan diagonal berpotongan tegak lurus.'],
                        ['Segi empat yang memiliki dua pasang sisi berdekatan sama panjang adalah...', ['Layang-layang', 'Jajargenjang', 'Persegi panjang'], 0, 'Layang-layang punya 2 pasang sisi berdekatan sama panjang.'],
                        ['Jumlah keempat sudut dalam setiap bangun segi empat selalu...', ['180°', '360°', '270°'], 1, 'Total sudut dalam semua bangun segi empat adalah 360°.']
                    ]
                }
            ]
        },
        {
            id: 'k5_b8',
            bab: 'Bab 8',
            title: 'Data',
            icon: '📊',
            desc: 'Mengumpulkan data, membaca & membuat piktogram, serta membaca & membuat diagram batang.',
            guide: '<h4>Ringkasan Bab 8: Data</h4><ul><li><strong>A. Mengumpulkan Data:</strong> Melalui wawancara, kuesioner, pencatatan langsung, atau turus (tally).</li><li><strong>B. Piktogram:</strong> Diagram gambar di mana 1 simbol gambar mewakili jumlah tertentu (misal 1 gambar = 5 siswa).</li><li><strong>C. Diagram Batang:</strong> Menyajikan frekuensi data menggunakan batang vertikal atau horizontal sesuai skala sumbu.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Mengumpulkan Data', icon: '⭐',
                    questions: [
                        ['Tanda garis tegak berkelompok lima (|||| dengan garis miring) saat menghitung data disebut...', ['Turus', 'Skala', 'Piktogram'], 0, 'Turus memudahkan pencacahan data dalam kelompok 5.'],
                        ['Cara mengumpulkan data dengan menanyakan langsung ke teman sekelas disebut...', ['Wawancara', 'Mengukur berat', 'Menggambar'], 0, 'Tanya jawab langsung adalah metode wawancara.'],
                        ['Dari data nilai 8, 9, 8, 7, 8, 10, frekuensi (banyaknya) nilai 8 adalah...', ['2 kali', '3 kali', '4 kali'], 1, 'Nilai 8 muncul sebanyak 3 kali.'],
                        ['Data: Apel 6, Jeruk 9, Mangga 5. Buah yang paling banyak disukai adalah...', ['Apel', 'Jeruk', 'Mangga'], 1, 'Jeruk memiliki jumlah terbanyak (9).'],
                        ['Total seluruh siswa dari data hobi: Membaca 8, Melukis 7, Olahraga 10 adalah...', ['25 siswa', '20 siswa', '24 siswa'], 0, '8 + 7 + 10 = 25 siswa.']
                    ]
                },
                {
                    code: 'B', title: 'Piktogram', icon: '⚡',
                    questions: [
                        ['Diagram yang menyajikan data menggunakan simbol gambar disebut...', ['Piktogram', 'Diagram garis', 'Histogram'], 0, 'Piktogram (diagram gambar) memakai ikon gambar untuk mewakili jumlah data.'],
                        ['Jika 1 gambar buku mewakili 5 buku, maka 4 gambar buku artinya...', ['9 buku', '20 buku', '25 buku'], 1, '4 × 5 = 20 buku.'],
                        ['Jika 1 gambar bintang mewakili 10 siswa, untuk menyatakan 30 siswa dibutuhkan...', ['3 gambar bintang', '4 gambar bintang', '30 gambar bintang'], 0, '30 ÷ 10 = 3 gambar bintang.'],
                        ['Jika 1 gambar apel mewakili 4 buah, maka setengah gambar apel mewakili...', ['1 buah', '2 buah', '3 buah'], 1, '½ × 4 = 2 buah apel.'],
                        ['Kelas 5A punya 5 ikon anak (1 ikon = 6 siswa). Jumlah siswa Kelas 5A adalah...', ['30 siswa', '11 siswa', '25 siswa'], 0, '5 × 6 = 30 siswa.']
                    ]
                },
                {
                    code: 'C', title: 'Diagram Batang', icon: '🏆',
                    questions: [
                        ['Pada diagram batang vertikal, tinggi batang menunjukkan...', ['Banyaknya data (frekuensi)', 'Warna kesukaan', 'Nama hari'], 0, 'Semakin tinggi batang, semakin banyak jumlah datanya.'],
                        ['Batang Senin = 12, Selasa = 18, Rabu = 15. Hari dengan pengunjung terbanyak adalah...', ['Senin', 'Selasa', 'Rabu'], 1, 'Selasa paling tinggi (18).'],
                        ['Selisih antara batang tertinggi (20) dan terendah (8) adalah...', ['12', '28', '10'], 0, 'Selisih = 20 - 8 = 12.'],
                        ['Jika skala sumbu tegak lompat 5 (0, 5, 10, 15, 20), titik tengah antara 10 dan 15 menunjukkan...', ['12 atau 12,5', '18', '5'], 0, 'Tepat di tengah antara 10 dan 15 adalah 12,5.'],
                        ['Data ekstrakurikuler: Pramuka 15, Futsal 10, Tari 5. Total seluruh peserta adalah...', ['30 siswa', '25 siswa', '35 siswa'], 0, '15 + 10 + 5 = 30 siswa.']
                    ]
                }
            ]
        },
        {
            id: 'k5_b9',
            bab: 'Bab 9',
            title: 'Bilangan Cacah Sampai 1.000.000',
            icon: '🚀',
            desc: 'Membaca, menulis & nilai tempat, mengurutkan & membandingkan, serta komposisi & dekomposisi sampai 1.000.000.',
            guide: '<h4>Ringkasan Bab 9: Bilangan Cacah Sampai 1.000.000</h4><ul><li><strong>A. Nilai Tempat:</strong> Jutaan, ratus ribuan, puluh ribuan, ribuan, ratusan, puluhan, satuan.</li><li><strong>B. Membandingkan &amp; Mengurutkan:</strong> Cek mulai dari ratus ribuan, lalu puluh ribuan, dst.</li><li><strong>C. Komposisi &amp; Dekomposisi:</strong> Menyusun &amp; menguraikan bilangan 6 digit hingga 1.000.000.</li></ul>',
            subChapters: [
                {
                    code: 'A', title: 'Membaca, Menulis & Nilai Tempat Sampai 1.000.000', icon: '⭐',
                    questions: [
                        ['Lambang bilangan dari "tiga ratus lima puluh ribu" adalah...', ['350.000', '35.000', '3.500.000'], 0, 'Tiga ratus lima puluh ribu memiliki 6 angka: 350.000.'],
                        ['Angka 4 pada bilangan 475.200 menempati nilai tempat...', ['Puluh ribuan', 'Ratus ribuan', 'Jutaan'], 1, 'Digit ke-6 dari kanan adalah ratus ribuan (400.000).'],
                        ['Bilangan 1.000.000 memiliki berapa banyak angka nol?', ['5 nol', '6 nol', '7 nol'], 1, 'Satu juta ditulis 1 diikuti 6 angka nol: 1.000.000.'],
                        ['Nilai angka 8 pada bilangan 682.500 adalah...', ['8.000', '80.000', '800.000'], 1, 'Angka 8 di puluh ribuan nilainya 80.000.'],
                        ['Bilangan 504.300 dibaca...', ['Lima ratus empat ribu tiga ratus', 'Lima puluh empat ribu tiga ratus', 'Lima ratus empat puluh ribu tiga ratus'], 0, '504.300 = lima ratus empat ribu tiga ratus.']
                    ]
                },
                {
                    code: 'B', title: 'Mengurutkan & Membandingkan Sampai 1.000.000', icon: '⚡',
                    questions: [
                        ['Tanda perbandingan yang tepat untuk 625.000 ... 652.000 adalah...', ['>', '<', '='], 1, 'Puluh ribuan 2 < 5, sehingga 625.000 < 652.000.'],
                        ['Manakah bilangan yang PALING BESAR?', ['899.000', '901.000', '890.999'], 1, 'Ratus ribuan 9 paling besar -> 901.000.'],
                        ['Urutan dari terbesar ke terkecil: 250.000, 520.000, 205.000 adalah...', ['520.000, 250.000, 205.000', '205.000, 250.000, 520.000', '520.000, 205.000, 250.000'], 0, '520 ribu > 250 ribu > 205 ribu.'],
                        ['Bilangan tepat sebelum 1.000.000 adalah...', ['999.999', '999.000', '900.000'], 0, '1.000.000 - 1 = 999.999.'],
                        ['Tanda yang tepat untuk 410.500 ... 410.050 adalah...', ['>', '<', '='], 0, 'Ratusannya 5 > 0, maka 410.500 > 410.050.']
                    ]
                },
                {
                    code: 'C', title: 'Komposisi & Dekomposisi Sampai 1.000.000', icon: '🏆',
                    questions: [
                        ['Hasil komposisi dari 400.000 + 50.000 + 6.000 + 200 adalah...', ['456.200', '450.620', '465.200'], 0, '400.000 + 50.000 + 6.000 + 200 = 456.200.'],
                        ['Dekomposisi dari 708.500 adalah...', ['700.000 + 8.000 + 500', '700.000 + 80.000 + 500', '70.000 + 8.000 + 500'], 0, '7 ratus ribuan + 8 ribuan + 5 ratusan = 708.500.'],
                        ['5 lembar Rp100.000 + 4 lembar Rp50.000 sama dengan...', ['Rp700.000', 'Rp650.000', 'Rp540.000'], 0, '500.000 + 200.000 = Rp700.000.'],
                        ['Jika 850.000 diuraikan menjadi 800.000 + n, maka nilai n adalah...', ['5.000', '50.000', '500'], 1, '850.000 - 800.000 = 50.000.'],
                        ['9 ratus ribuan + 9 puluh ribuan + 10 ribuan sama dengan...', ['1.000.000', '990.000', '910.000'], 0, '900.000 + 90.000 + 10.000 = 1.000.000!']
                    ]
                }
            ]
        }
    ]
};
