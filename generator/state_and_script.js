// generator/state_and_script.js
// STATE OBJECT & LOGIKA JAVASCRIPT VANILLA LENGKAP UNTUK MATHVERSE
module.exports = `
<script>
/* =========================================================================
   MATHVERSE STATE OBJECT (DATABASE SIMULASI IN-MEMORY)
   ========================================================================= */
const state = {
    currentView: 'landing',
    currentMaterialId: 2, // 1: Pecahan, 2: KPK & FPB, 3: Bangun Ruang

    // 1. Data Siswa Aktif
    student: {
        name: 'Alya Putri',
        username: 'alya_math',
        grade: 'Kelas 5 SD',
        world: 'Dunia 2 · Zona Petualang',
        gender: 'Perempuan',
        parentEmail: 'sinta.dewi@gmail.com',
        plan: 'free', // 'free' atau 'premium'
        streak: 5,
        xp: 1500,
        coins: 140,
        avatar: '🦉',
        ownedAvatars: ['🦉']
    },

    // 2. Data Materi Pembelajaran (Masing-masing memiliki Cerita/Materi, Video, Latihan, dan Kuis)
    materials: {
        1: {
            id: 1,
            grade: 'Kelas 4 SD',
            name: 'Materi 1 · Pecahan Senilai & Desimal',
            world: 'Dunia 1 · Zona Penjelajah',
            desc: 'Belajar pecahan dengan potongan kue & pizza. 15 menit.',
            videoTitle: 'Video Pembahasan: Konsep Dasar Pecahan Senilai',
            host: 'Kak Mourin Aulia Renata',
            illustration: '🍕 🍰 🥧',
            heading: 'Petualangan Potongan Pizza: Konsep Pecahan Senilai',
            story: 'Bunda memotong pizza menjadi 4 bagian sama besar. Alya memakan 2 potong (2/4). Apakah porsi pizza yang dimakan Alya sama nilainya dengan 1/2 bagian pizza?',
            conceptNotes: [
                'Pecahan senilai memiliki nilai yang sama meski angka pembilang dan penyebut berbeda.',
                '1/2 = 2/4 = 3/6 = 4/8.',
                'Kalikan atau bagikan pembilang dan penyebut dengan angka yang sama.'
            ],
            exerciseQuestion: 'Pecahan berapakah yang senilai dengan 2/3 jika pembilang dan penyebut sama-sama dikalikan 3?',
            exerciseAnswer: '6/9',
            exerciseHint: 'Kalikan pembilang (2x3) dan penyebut (3x3).',
            quizQuestion: 'Manakah pecahan berikut yang senilai dengan 2/3?',
            quizOptions: ['4/9', '6/9', '5/6', '8/15'],
            quizCorrect: 1
        },
        2: {
            id: 2,
            grade: 'Kelas 5 SD',
            name: 'Materi 2 · KPK & FPB Soal Cerita',
            world: 'Dunia 2 · Zona Petualang',
            desc: 'Belajar KPK lewat lampu mercusuar & jadwal piket. 15 menit.',
            videoTitle: 'Video Pembahasan: Trik Cepat Soal Cerita KPK & FPB',
            host: 'Kak Farhana Wahidiyah',
            illustration: '💡 🏮 ⏱️',
            heading: 'Petualangan Lampu Mercusuar: Konsep KPK',
            story: 'Di sebuah pulau karang, Lampu Merah menyala tiap 6 detik sekali, sedangkan Lampu Biru menyala tiap 8 detik sekali. Pada detik keberapakah kedua lampu akan menyala bersamaan?',
            conceptNotes: [
                'Kelipatan 6: 6, 12, 18, 24, 30, 36, ...',
                'Kelipatan 8: 8, 16, 24, 32, 40, ...',
                'KPK(6, 8) = 24. Kedua lampu menyala bersamaan pada detik ke-24!'
            ],
            exerciseQuestion: 'Bima berlatih renang tiap 4 hari, Doni tiap 6 hari. Jika mereka berenang bersama hari ini, berapa hari lagi mereka berenang bersama kembali?',
            exerciseAnswer: '12',
            exerciseHint: 'Cari KPK dari 4 dan 6 (kelipatan terkecil yang sama).',
            quizQuestion: 'Lampu merah menyala tiap 6 detik, lampu biru tiap 8 detik. Pada detik keberapakah kedua lampu akan menyala bersamaan untuk pertama kali?',
            quizOptions: ['Detik ke-14', 'Detik ke-24', 'Detik ke-48', 'Detik ke-12'],
            quizCorrect: 1
        },
        3: {
            id: 3,
            grade: 'Kelas 6 SD',
            name: 'Materi 3 · Bangun Ruang Kubus & Balok',
            world: 'Dunia 3 · Zona Master',
            desc: 'Visualisasi 3D kubus, balok, dan jaring-jaring. 15 menit.',
            videoTitle: 'Video Pembahasan: Menghitung Volume & Jaring-jaring Kubus',
            host: 'Kak Rifalsya Dwi Putra S',
            illustration: '🎲 📦 📐',
            heading: 'Petualangan Kotak Misteri: Volume Kubus & Balok',
            story: 'Sebuah kotak harta karun berbentuk kubus memiliki panjang rusuk 5 cm. Berapakah volume ruang di dalam kotak harta tersebut?',
            conceptNotes: [
                'Rumus Volume Kubus = rusuk x rusuk x rusuk (s³).',
                'Volume = 5 x 5 x 5 = 125 cm³.',
                'Kubus memiliki 6 sisi persegi yang kongruen dan 12 rusuk sama panjang.'
            ],
            exerciseQuestion: 'Jika sebuah kubus memiliki panjang rusuk 4 cm, berapakah volumenya (dalam cm³)?',
            exerciseAnswer: '64',
            exerciseHint: 'Gunakan rumus Volume = s x s x s = 4 x 4 x 4.',
            quizQuestion: 'Berapakah jumlah sisi datar pada sebuah kubus?',
            quizOptions: ['4 sisi', '6 sisi', '8 sisi', '12 sisi'],
            quizCorrect: 1
        }
    },

    // 3. Toko Kostum / Avatar
    costumes: [
        { id: 'owl', icon: '🦉', name: 'Burung Hantu Juara', price: 0, desc: 'Avatar resmi petualang' },
        { id: 'astro', icon: '🚀', name: 'Astronot Cilik', price: 50, desc: 'Penjelajah galaksi angka' },
        { id: 'wizard', icon: '🧙‍♂️', name: 'Penyihir Angka', price: 100, desc: 'Master trik matematika' },
        { id: 'crown', icon: '👑', name: 'Mahkota Emas', price: 120, desc: 'Raja/Ratu ranking 1' },
        { id: 'cat', icon: '🐱', name: 'Kucing Pintar', price: 75, desc: 'Cerdik dan gesit berhitung' }
    ],

    // 4. Tiga Fasilitator Resmi (Pendiri Pengajar)
    facilitators: {
        mourin: {
            id: 'mourin',
            name: 'Kak Mourin Aulia Renata',
            nim: '20240803028',
            grade: 'Kelas 4 SD',
            email: 'mourin@mathverse.id',
            roleName: 'Fasilitator Kelas 4 SD'
        },
        farhana: {
            id: 'farhana',
            name: 'Kak Farhana Wahidiyah',
            nim: '20240803091',
            grade: 'Kelas 5 SD',
            email: 'farhana@mathverse.id',
            roleName: 'Fasilitator Kelas 5 SD'
        },
        rifalsya: {
            id: 'rifalsya',
            name: 'Kak Rifalsya Dwi Putra S',
            nim: '20240803101',
            grade: 'Kelas 6 SD',
            email: 'rifalsya@mathverse.id',
            roleName: 'Fasilitator Kelas 6 SD'
        }
    },
    currentFacilitatorKey: 'mourin',

    // 5. Jadwal Live Class Mingguan (2x Seminggu per Kelas — Dibuat & Diatur Link Zoom oleh Admin)
    // Link Zoom bersifat Read-Only bagi Fasilitator; Fasilitator hanya mengisi Link Video YouTube.
    liveSessions: [
        {
            id: 1,
            grade: 'Kelas 4 SD',
            sessionSlot: 'Sesi 1 / Minggu',
            day: 'Setiap Rabu',
            time: '15:30 - 16:45 WIB',
            topic: 'Kupas Tuntas Operasi Hitung & Kelipatan Bilangan',
            host: 'Kak Mourin Aulia Renata',
            zoomLink: 'https://zoom.us/j/88392019484',
            youtubeLink: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+operasi+hitung+bilangan'
        },
        {
            id: 2,
            grade: 'Kelas 4 SD',
            sessionSlot: 'Sesi 2 / Minggu',
            day: 'Setiap Sabtu',
            time: '09:00 - 10:15 WIB',
            topic: 'Trik Cepat Pengukuran, Pecahan & Bilangan Romawi',
            host: 'Kak Mourin Aulia Renata',
            zoomLink: 'https://zoom.us/j/88392019485',
            youtubeLink: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+pecahan+senilai'
        },
        {
            id: 3,
            grade: 'Kelas 5 SD',
            sessionSlot: 'Sesi 1 / Minggu',
            day: 'Setiap Kamis',
            time: '16:00 - 17:15 WIB',
            topic: 'Kupas Tuntas Soal Cerita KPK & FPB',
            host: 'Kak Farhana Wahidiyah',
            zoomLink: 'https://zoom.us/j/88392019501',
            youtubeLink: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+kpk+dan+fpb'
        },
        {
            id: 4,
            grade: 'Kelas 5 SD',
            sessionSlot: 'Sesi 2 / Minggu',
            day: 'Setiap Sabtu',
            time: '10:30 - 11:45 WIB',
            topic: 'Bedah Keliling, Luas Bangun Datar & Pengolahan Data',
            host: 'Kak Farhana Wahidiyah',
            zoomLink: 'https://zoom.us/j/88392019502',
            youtubeLink: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+keliling+bangun+datar'
        },
        {
            id: 5,
            grade: 'Kelas 6 SD',
            sessionSlot: 'Sesi 1 / Minggu',
            day: 'Setiap Jumat',
            time: '16:00 - 17:15 WIB',
            topic: 'Tuntas Bilangan Bulat, Akar Pangkat Tiga & Debit',
            host: 'Kak Rifalsya Dwi Putra S',
            zoomLink: 'https://zoom.us/j/88392019601',
            youtubeLink: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+bilangan+bulat'
        },
        {
            id: 6,
            grade: 'Kelas 6 SD',
            sessionSlot: 'Sesi 2 / Minggu',
            day: 'Setiap Minggu',
            time: '13:30 - 14:45 WIB',
            topic: 'Visualisasi Bangun Ruang, Sistem Koordinat & Rata-Rata',
            host: 'Kak Rifalsya Dwi Putra S',
            zoomLink: 'https://zoom.us/j/88392019602',
            youtubeLink: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+bangun+ruang'
        }
    ],

    // 5B. SIMULASI DATABASE LINK YOUTUBE MATERI (ARRAY OF OBJECTS)
    // Diinput & diperbarui oleh Fasilitator di Panel Fasilitator -> langsung dibaca oleh
    // tombol "🎬 Video" di Dashboard Siswa untuk redirect langsung (window.open) ke YouTube!
    materiVideos: [
        // --- KELAS 4 SD (Kak Mourin Aulia Renata) ---
        { chapterId: 'k4_b1', grade: 'Kelas 4 SD', bab: 'Bab 1', title: 'Operasi Hitung Bilangan', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+operasi+hitung+bilangan' },
        { chapterId: 'k4_b2', grade: 'Kelas 4 SD', bab: 'Bab 2', title: 'Kelipatan dan Faktor Bilangan', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+kelipatan+dan+faktor+bilangan' },
        { chapterId: 'k4_b3', grade: 'Kelas 4 SD', bab: 'Bab 3', title: 'Pengukuran', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+pengukuran+sudut+waktu+panjang+berat' },
        { chapterId: 'k4_b4', grade: 'Kelas 4 SD', bab: 'Bab 4', title: 'Segitiga dan Jajargenjang', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+segitiga+dan+jajargenjang' },
        { chapterId: 'k4_b5', grade: 'Kelas 4 SD', bab: 'Bab 5', title: 'Bilangan Bulat', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+bilangan+bulat' },
        { chapterId: 'k4_b6', grade: 'Kelas 4 SD', bab: 'Bab 6', title: 'Bilangan Pecahan', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+bilangan+pecahan' },
        { chapterId: 'k4_b7', grade: 'Kelas 4 SD', bab: 'Bab 7', title: 'Bilangan Romawi', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+bilangan+romawi' },
        { chapterId: 'k4_b8', grade: 'Kelas 4 SD', bab: 'Bab 8', title: 'Bangun Ruang dan Bangun Datar', host: 'Kak Mourin Aulia Renata', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+bangun+ruang+dan+bangun+datar' },

        // --- KELAS 5 SD (Kak Farhana Wahidiyah) ---
        { chapterId: 'k5_b1', grade: 'Kelas 5 SD', bab: 'Bab 1', title: 'Bilangan Cacah Sampai 100.000', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+bilangan+cacah+sampai+100000' },
        { chapterId: 'k5_b2', grade: 'Kelas 5 SD', bab: 'Bab 2', title: 'KPK dan FPB', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+kpk+dan+fpb' },
        { chapterId: 'k5_b3', grade: 'Kelas 5 SD', bab: 'Bab 3', title: 'Bilangan Pecahan', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+penjumlahan+pengurangan+pecahan' },
        { chapterId: 'k5_b4', grade: 'Kelas 5 SD', bab: 'Bab 4', title: 'Keliling Bangun Datar', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+keliling+bangun+datar' },
        { chapterId: 'k5_b5', grade: 'Kelas 5 SD', bab: 'Bab 5', title: 'Luas Daerah Bangun Datar', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+luas+daerah+bangun+datar' },
        { chapterId: 'k5_b6', grade: 'Kelas 5 SD', bab: 'Bab 6', title: 'Sudut', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+sudut' },
        { chapterId: 'k5_b7', grade: 'Kelas 5 SD', bab: 'Bab 7', title: 'Membandingkan Ciri-Ciri Bangun Datar', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+ciri+ciri+bangun+datar' },
        { chapterId: 'k5_b8', grade: 'Kelas 5 SD', bab: 'Bab 8', title: 'Data', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+penyajian+data+diagram' },
        { chapterId: 'k5_b9', grade: 'Kelas 5 SD', bab: 'Bab 9', title: 'Bilangan Cacah Sampai 1.000.000', host: 'Kak Farhana Wahidiyah', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+bilangan+cacah+sampai+1000000' },

        // --- KELAS 6 SD (Kak Rifalsya Dwi Putra S) ---
        { chapterId: 'k6_b1', grade: 'Kelas 6 SD', bab: 'Bab 1', title: 'Bilangan Bulat', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+bilangan+bulat' },
        { chapterId: 'k6_b2', grade: 'Kelas 6 SD', bab: 'Bab 2', title: 'Satuan Volume dan Debit', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+satuan+volume+dan+debit' },
        { chapterId: 'k6_b3', grade: 'Kelas 6 SD', bab: 'Bab 3', title: 'Bangun Datar dan Bangun Ruang', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+bangun+datar+dan+bangun+ruang' },
        { chapterId: 'k6_b4', grade: 'Kelas 6 SD', bab: 'Bab 4', title: 'Pengumpulan dan Penyajian Data', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+pengumpulan+dan+penyajian+data' },
        { chapterId: 'k6_b5', grade: 'Kelas 6 SD', bab: 'Bab 5', title: 'Pecahan', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+pecahan' },
        { chapterId: 'k6_b6', grade: 'Kelas 6 SD', bab: 'Bab 6', title: 'Sistem Koordinat', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+sistem+koordinat+kartesius' },
        { chapterId: 'k6_b7', grade: 'Kelas 6 SD', bab: 'Bab 7', title: 'Pengolahan Data', host: 'Kak Rifalsya Dwi Putra S', youtubeUrl: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+pengolahan+data+mean+median+modus' }
    ],

    // 6. Tabel Video YouTube (Untuk Review & ACC di Panel Admin)
    videoList: [
        {
            id: 1,
            title: 'Kelas 5 SD · Bab 2: KPK dan FPB',
            grade: 'Kelas 5 SD',
            host: 'Kak Farhana Wahidiyah',
            url: 'https://www.youtube.com/results?search_query=matematika+kelas+5+sd+kpk+dan+fpb',
            verified: true
        },
        {
            id: 2,
            title: 'Kelas 6 SD · Bab 3: Bangun Datar dan Bangun Ruang',
            grade: 'Kelas 6 SD',
            host: 'Kak Rifalsya Dwi Putra S',
            url: 'https://www.youtube.com/results?search_query=matematika+kelas+6+sd+bangun+datar+dan+bangun+ruang',
            verified: true
        },
        {
            id: 3,
            title: 'Kelas 4 SD · Bab 1: Operasi Hitung Bilangan',
            grade: 'Kelas 4 SD',
            host: 'Kak Mourin Aulia Renata',
            url: 'https://www.youtube.com/results?search_query=matematika+kelas+4+sd+operasi+hitung+bilangan',
            verified: true
        }
    ],

    // 7. Tabel User Pengguna
    users: [
        {
            name: 'Alya Putri',
            username: 'alya_math',
            grade: 'Kelas 5 SD',
            parentEmail: 'sinta.dewi@gmail.com',
            plan: 'free',
            xp: 1500,
            streak: 5
        },
        {
            name: 'Bima Satria',
            username: 'bima_sd4',
            grade: 'Kelas 4 SD',
            parentEmail: 'hendra.satria@yahoo.com',
            plan: 'premium',
            xp: 2200,
            streak: 8
        },
        {
            name: 'Citra Kirana',
            username: 'citra_k6',
            grade: 'Kelas 6 SD',
            parentEmail: 'rina.kirana@gmail.com',
            plan: 'free',
            xp: 980,
            streak: 3
        }
    ],

    // 8. Data Progress Siswa Per Kelas (Tampil di Tab "Progress Siswa" Panel Fasilitator)
    // Mencakup skor kuis (untuk progress bar) & status kehadiran Live Class (Hadir / Tidak Hadir)
    studentProgress: [
        {
            name: 'Bima Satria',
            grade: 'Kelas 4 SD',
            username: 'bima_sd4',
            plan: 'premium',
            completedQuizzes: 12,
            totalQuizzes: 15,
            avg: 92,
            attendanceStatus: 'Hadir',
            liveAttendance: 'Hadir 4/4 Sesi'
        },
        {
            name: 'Nadia Azzahra',
            grade: 'Kelas 4 SD',
            username: 'nadia_sd4',
            plan: 'premium',
            completedQuizzes: 10,
            totalQuizzes: 15,
            avg: 84,
            attendanceStatus: 'Hadir',
            liveAttendance: 'Hadir 3/4 Sesi'
        },
        {
            name: 'Dewi Lestari',
            grade: 'Kelas 4 SD',
            username: 'dewi_sd4',
            plan: 'free',
            completedQuizzes: 6,
            totalQuizzes: 15,
            avg: 72,
            attendanceStatus: 'Tidak Hadir',
            liveAttendance: 'Belum Ikut (Free)'
        },
        {
            name: 'Doni Pratama',
            grade: 'Kelas 5 SD',
            username: 'doni_sd5',
            plan: 'premium',
            completedQuizzes: 14,
            totalQuizzes: 15,
            avg: 95,
            attendanceStatus: 'Hadir',
            liveAttendance: 'Hadir 4/4 Sesi'
        },
        {
            name: 'Alya Putri',
            grade: 'Kelas 5 SD',
            username: 'alya_math',
            plan: 'premium',
            completedQuizzes: 11,
            totalQuizzes: 15,
            avg: 86,
            attendanceStatus: 'Hadir',
            liveAttendance: 'Hadir 3/4 Sesi'
        },
        {
            name: 'Raka Mahendra',
            grade: 'Kelas 5 SD',
            username: 'raka_sd5',
            plan: 'free',
            completedQuizzes: 5,
            totalQuizzes: 15,
            avg: 65,
            attendanceStatus: 'Tidak Hadir',
            liveAttendance: 'Absen Sesi Terakhir'
        },
        {
            name: 'Fajar Ramadhan',
            grade: 'Kelas 6 SD',
            username: 'fajar_k6',
            plan: 'premium',
            completedQuizzes: 13,
            totalQuizzes: 15,
            avg: 90,
            attendanceStatus: 'Hadir',
            liveAttendance: 'Hadir 4/4 Sesi'
        },
        {
            name: 'Citra Kirana',
            grade: 'Kelas 6 SD',
            username: 'citra_k6',
            plan: 'free',
            completedQuizzes: 8,
            totalQuizzes: 15,
            avg: 78,
            attendanceStatus: 'Tidak Hadir',
            liveAttendance: 'Belum Ikut (Free)'
        },
        {
            name: 'Bagas Permana',
            grade: 'Kelas 6 SD',
            username: 'bagas_k6',
            plan: 'premium',
            completedQuizzes: 11,
            totalQuizzes: 15,
            avg: 85,
            attendanceStatus: 'Hadir',
            liveAttendance: 'Hadir 3/4 Sesi'
        }
    ],

    // 9. Riwayat Transaksi Xendit (Live dari Supabase & Webhook Xendit)
    transactions: [],
    myTransactions: [],

    // Kuis Aktif
    currentQuiz: {
        materialId: 2,
        selectedIndex: null,
        correctIndex: 1
    }
};


/* =========================================================================
   ROUTING & SWITCH VIEW (MANIPULASI DOM DENGAN CLASS .HIDDEN / DISPLAY)
   ========================================================================= */
const allViews = [
    'landing',
    'register',
    'login',
    'onboard-1',
    'onboard-2',
    'student',
    'quiz-game',
    'profile',
    'guru-login',
    'guru',
    'admin-login',
    'admin-dashboard'
];

// Helper animasi halus Fade-In + Slide-Up (CSS murni .mv-animate-in, 0.3s)
function triggerFadeSlideUp(el) {
    if (!el) return;
    el.classList.remove('mv-animate-in');
    void el.offsetWidth; // Force reflow agar animasi selalu berulang dengan mulus
    el.classList.add('mv-animate-in');
}

function switchView(viewName, skipHashUpdate) {
    state.currentView = viewName;

    allViews.forEach(v => {
        const el = document.getElementById('view-' + v);
        if (el) {
            if (v === viewName) {
                el.classList.remove('hidden');
                el.style.display = 'block';
                triggerFadeSlideUp(el);
            } else {
                el.classList.add('hidden');
                el.style.display = 'none';
                el.classList.remove('mv-animate-in');
            }
        }
    });

    try {
        const rawHash = window.location.hash || '';
        const isOAuthHash = rawHash.includes('access_token=') || rawHash.includes('refresh_token=') || rawHash.includes('error_description=');
        if (!skipHashUpdate && !isOAuthHash) {
            window.location.hash = '#/' + viewName;
        }
    } catch(e) {}

    window.scrollTo({ top: 0, behavior: 'smooth' });
    refreshAllUI();
    if (viewName === 'profile' && typeof fetchMyTransactions === 'function') {
        fetchMyTransactions(false);
    }
}

function setLandingNavActive(navKey) {
    const keys = ['beranda', 'kurikulum', 'tentang', 'paket'];
    keys.forEach(k => {
        const btn = document.getElementById('landing-nav-' + k);
        if (btn) {
            if (k === navKey) btn.classList.add('active');
            else btn.classList.remove('active');
        }
    });
}

let landingScrollLockUntil = 0;
function scrollToElement(elemId, navKey) {
    if (navKey) {
        setLandingNavActive(navKey);
        landingScrollLockUntil = Date.now() + 800;
    }
    const el = document.getElementById(elemId);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Otomatis ubah warna menu navbar (Beranda / Kurikulum & Sumber / Tentang Kami / Paket Belajar) saat user scroll
window.addEventListener('scroll', () => {
    if (state.currentView !== 'landing' || Date.now() < landingScrollLockUntil) return;
    const secKurikulum = document.getElementById('sec-kurikulum');
    const secTentang = document.getElementById('sec-tentang');
    const secPaket = document.getElementById('sec-paket');
    if (!secTentang || !secPaket) return;

    const scrollPos = window.scrollY + 180;
    if (scrollPos >= secPaket.offsetTop) {
        setLandingNavActive('paket');
    } else if (scrollPos >= secTentang.offsetTop) {
        setLandingNavActive('tentang');
    } else if (secKurikulum && scrollPos >= secKurikulum.offsetTop) {
        setLandingNavActive('kurikulum');
    } else {
        setLandingNavActive('beranda');
    }
});


/* =========================================================================
   REFRESH ALL UI (SYNCHRONIZE STATE KE SELURUH ELEMEN DOM)
   ========================================================================= */
function refreshAllUI() {
    // 1. Topbar & Header Gamifikasi Siswa
    const stdHeaderGrade = document.getElementById('student-header-grade');
    if (stdHeaderGrade) stdHeaderGrade.textContent = state.student.grade;

    const stdStreak = document.getElementById('student-header-streak');
    if (stdStreak) stdStreak.textContent = state.student.streak;

    const stdXp = document.getElementById('student-header-xp');
    if (stdXp) stdXp.textContent = state.student.xp + ' XP';

    const stdCoins = document.getElementById('student-header-coins');
    if (stdCoins) stdCoins.textContent = state.student.coins;

    const topAvatar = document.getElementById('student-topbar-avatar');
    if (topAvatar) topAvatar.textContent = state.student.avatar;

    const sidebarAvatar = document.getElementById('student-sidebar-avatar');
    if (sidebarAvatar) sidebarAvatar.textContent = state.student.avatar;

    const sidebarName = document.getElementById('student-sidebar-name');
    if (sidebarName) sidebarName.textContent = state.student.name;

    const sidebarGrade = document.getElementById('student-sidebar-grade');
    if (sidebarGrade) sidebarGrade.textContent = state.student.grade;

    const stdWelcomeName = document.getElementById('student-welcome-name');
    if (stdWelcomeName) stdWelcomeName.textContent = state.student.name;

    const planTag = document.getElementById('student-plan-badge-tag');
    if (planTag) {
        if (state.student.plan === 'premium') {
            planTag.className = 'badge-pill badge-purple-soft';
            planTag.textContent = 'Paket: Premium ⭐ (Aktif)';
        } else {
            planTag.className = 'badge-pill badge-yellow';
            planTag.textContent = 'Paket: Free (Gratis)';
        }
    }

    const btnSidebarUpgrade = document.getElementById('btn-sidebar-upgrade');
    if (btnSidebarUpgrade) {
        if (state.student.plan === 'premium') {
            btnSidebarUpgrade.className = 'btn btn-outline lms-sidebar-btn';
            btnSidebarUpgrade.style.color = '#059669';
            btnSidebarUpgrade.style.borderColor = '#A7F3D0';
            btnSidebarUpgrade.style.background = '#ECFDF5';
            btnSidebarUpgrade.textContent = '✓ Premium Aktif ⭐ (Kwitansi)';
        } else {
            btnSidebarUpgrade.className = 'btn btn-yellow lms-sidebar-btn';
            btnSidebarUpgrade.style.color = '';
            btnSidebarUpgrade.style.borderColor = '';
            btnSidebarUpgrade.style.background = '';
            btnSidebarUpgrade.textContent = '⭐ Langganan Premium';
        }
    }

    const duniaSubWorld = document.getElementById('dunia-sub-world');
    if (duniaSubWorld) duniaSubWorld.textContent = state.student.world;

    // 2. Refresh Materi Aktif, Grid Kurikulum & Jalur Bulat Duolingo di Dashboard Siswa
    selectActiveMaterial(state.currentMaterialId, false);
    if (typeof renderMateriGrid === 'function') renderMateriGrid();
    if (typeof renderDuolingoPath === 'function') renderDuolingoPath();

    // 3. Halaman Profil
    const profAvatar = document.getElementById('profile-avatar-display');
    if (profAvatar) profAvatar.textContent = state.student.avatar;

    const profName = document.getElementById('profile-display-name');
    if (profName) profName.textContent = state.student.name;

    const profUsername = document.getElementById('profile-display-username');
    if (profUsername) profUsername.textContent = '@' + (state.student.username || 'petualang');

    const profEmail = document.getElementById('profile-display-email');
    if (profEmail) profEmail.textContent = state.student.parentEmail || '-';

    const profBtnCoins = document.getElementById('profile-btn-coins');
    if (profBtnCoins) profBtnCoins.textContent = state.student.coins;

    const profGrade = document.getElementById('profile-display-grade');
    if (profGrade) profGrade.textContent = state.student.grade;

    const profPlan = document.getElementById('profile-display-plan');
    if (profPlan) {
        if (state.student.plan === 'premium') {
            profPlan.className = 'badge-pill badge-purple-soft';
            profPlan.textContent = 'Paket Premium ⭐';
        } else {
            profPlan.className = 'badge-pill badge-yellow';
            profPlan.textContent = 'Paket Free';
        }
    }

    const profStreak = document.getElementById('profile-stat-streak');
    if (profStreak) profStreak.textContent = state.student.streak + ' Hari';

    const profXp = document.getElementById('profile-stat-xp');
    if (profXp) profXp.textContent = state.student.xp + ' XP';

    const profCoins = document.getElementById('profile-stat-coins');
    if (profCoins) profCoins.textContent = state.student.coins + ' Koin';

    // 4. Toko Kostum Modal
    const modalCoins = document.getElementById('modal-costume-coins');
    if (modalCoins) modalCoins.textContent = state.student.coins;
    renderCostumes();

    // 5. Portal Fasilitator
    renderFacilitatorPortal();

    // 6. Portal Admin
    renderAdminPortal();
}


/* =========================================================================
   ONBOARDING LOGIC (03 PILIH KELAS & 04 SIAP BELAJAR)
   ========================================================================= */
function selectOnboardGrade(grade) {
    state.student.grade = grade;
    if (typeof syncCurriculumWithStudentGrade === 'function') syncCurriculumWithStudentGrade(true);
    if (grade === 'Kelas 4 SD') {
        state.student.world = 'Dunia 1 · Zona Penjelajah';
        state.currentMaterialId = 1;
        document.getElementById('gcard-4').classList.add('selected');
        document.getElementById('gcard-5').classList.remove('selected');
        document.getElementById('gcard-6').classList.remove('selected');
        document.getElementById('radio-dot-4').textContent = '✓';
        document.getElementById('radio-dot-5').textContent = '';
        document.getElementById('radio-dot-6').textContent = '';
    } else if (grade === 'Kelas 5 SD') {
        state.student.world = 'Dunia 2 · Zona Petualang';
        state.currentMaterialId = 2;
        document.getElementById('gcard-4').classList.remove('selected');
        document.getElementById('gcard-5').classList.add('selected');
        document.getElementById('gcard-6').classList.remove('selected');
        document.getElementById('radio-dot-4').textContent = '';
        document.getElementById('radio-dot-5').textContent = '✓';
        document.getElementById('radio-dot-6').textContent = '';
    } else {
        state.student.world = 'Dunia 3 · Zona Master';
        state.currentMaterialId = 3;
        document.getElementById('gcard-4').classList.remove('selected');
        document.getElementById('gcard-5').classList.remove('selected');
        document.getElementById('gcard-6').classList.add('selected');
        document.getElementById('radio-dot-4').textContent = '';
        document.getElementById('radio-dot-5').textContent = '';
        document.getElementById('radio-dot-6').textContent = '✓';
    }
}

function goOnboardStep2() {
    const ob2Grade = document.getElementById('ob2-grade-title');
    const ob2World = document.getElementById('ob2-world-title');
    const ob2Icon = document.getElementById('ob2-icon');

    if (ob2Grade) ob2Grade.textContent = state.student.grade;
    if (ob2World) ob2World.textContent = state.student.world;
    if (ob2Icon) {
        if (state.student.grade === 'Kelas 4 SD') ob2Icon.textContent = '🧭';
        else if (state.student.grade === 'Kelas 5 SD') ob2Icon.textContent = '🚩';
        else ob2Icon.textContent = '👑';
    }

    switchView('onboard-2');
}

async function finishOnboardingAndGoStudent() {
    state.student.onboarded = true;
    saveToStorage();
    await syncProfileToSupabase();
    switchView('student');
    showToast('🎉 Selamat datang di ' + state.student.world + '! Ayo mulai misi pertamamu!');

    if (sessionStorage.getItem('mv_pending_upgrade') === '1') {
        sessionStorage.removeItem('mv_pending_upgrade');
        setTimeout(() => openPaymentGatewayModal(), 500);
    }
}


/* =========================================================================
   REAL BACKEND: SUPABASE AUTH (EMAIL + GOOGLE OAUTH) & DATABASE SYNC
   ========================================================================= */
let supabaseClient = null;
let currentSession = null;
let currentAuthUser = null;
let appConfig = {
    supabaseUrl: '',
    supabaseAnonKey: '',
    supabaseConfigured: false,
    xenditConfigured: false,
    xenditMode: 'unconfigured'
};

function showAuthBoxMessage(elId, message, type) {
    const el = document.getElementById(elId);
    if (!el) return;
    if (!message) {
        el.style.display = 'none';
        el.textContent = '';
        return;
    }
    el.style.display = 'block';
    el.textContent = message;
    if (type === 'success') {
        el.style.background = '#ECFDF5';
        el.style.color = '#065F46';
        el.style.border = '1px solid #A7F3D0';
    } else if (type === 'info') {
        el.style.background = '#EFF6FF';
        el.style.color = '#1E40AF';
        el.style.border = '1px solid #BFDBFE';
    } else {
        el.style.background = '#FEF2F2';
        el.style.color = '#991B1B';
        el.style.border = '1px solid #FECACA';
    }
}

function translateAuthError(err) {
    const msg = (err && err.message ? err.message : String(err || '')).toLowerCase();
    if (msg.includes('invalid login credentials')) return 'Email atau kata sandi salah. Periksa kembali lalu coba lagi.';
    if (msg.includes('email not confirmed')) return 'Email kamu belum diverifikasi. Silakan cek kotak masuk (atau folder Spam) email kamu dan klik link konfirmasi.';
    if (msg.includes('user already registered') || msg.includes('already been registered')) return 'Email ini sudah terdaftar. Silakan masuk di halaman Login.';
    if (msg.includes('password should be at least')) return 'Kata sandi minimal harus 8 karakter.';
    if (msg.includes('unable to validate email')) return 'Format email tidak valid. Pastikan email ditulis dengan benar.';
    if (msg.includes('rate limit')) return 'Terlalu banyak percobaan dalam waktu singkat. Tunggu 1 menit lalu coba lagi.';
    return (err && err.message) ? err.message : 'Terjadi kesalahan autentikasi. Silakan coba lagi.';
}

function mapGradeToMaterialId(grade) {
    if (grade === 'Kelas 4 SD') return 1;
    if (grade === 'Kelas 6 SD') return 3;
    return 2;
}

async function initBackend() {
    try {
        const resp = await fetch('/api/config', { cache: 'no-store' });
        if (resp.ok) {
            appConfig = await resp.json();
            if (typeof renderAdminReportsTab === 'function') renderAdminReportsTab();
        }
    } catch (e) {
        console.warn('Config endpoint unavailable (offline/local file mode).');
    }

    if (appConfig.supabaseConfigured && window.supabase && typeof window.supabase.createClient === 'function') {
        supabaseClient = window.supabase.createClient(appConfig.supabaseUrl, appConfig.supabaseAnonKey, {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: true
            }
        });

let paymentReturnHandled = false;

        supabaseClient.auth.onAuthStateChange(async (event, session) => {
            currentSession = session || null;
            currentAuthUser = session ? session.user : null;

            if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION') && session && session.user) {
                await loadUserProfileFromSupabase(session.user);

                // Bersihkan token OAuth dari URL hash agar rapi
                if ((window.location.hash || '').includes('access_token=') || (window.location.search || '').includes('code=')) {
                    try {
                        window.history.replaceState({}, document.title, window.location.pathname);
                    } catch (e) {}
                }

                const params = new URLSearchParams(window.location.search);
                const payStatus = params.get('payment');
                const extId = params.get('external_id') || sessionStorage.getItem('mv_last_external_id');

                if (payStatus && !paymentReturnHandled) {
                    paymentReturnHandled = true;
                    handlePaymentReturnUrl(payStatus, extId);
                } else if (!payStatus && (state.currentView === 'login' || state.currentView === 'register' || state.currentView === 'landing')) {
                    if (!state.student.onboarded) {
                        switchView('onboard-1');
                    } else {
                        switchView('student');
                        if (sessionStorage.getItem('mv_pending_upgrade') === '1') {
                            sessionStorage.removeItem('mv_pending_upgrade');
                            setTimeout(() => openPaymentGatewayModal(), 400);
                        }
                    }
                }
            } else if (event === 'SIGNED_OUT') {
                currentSession = null;
                currentAuthUser = null;
            }
        });

        const { data } = await supabaseClient.auth.getSession();
        if (data && data.session && data.session.user) {
            currentSession = data.session;
            currentAuthUser = data.session.user;
            await loadUserProfileFromSupabase(data.session.user);

            const params = new URLSearchParams(window.location.search);
            const payStatus = params.get('payment');
            const extId = params.get('external_id') || sessionStorage.getItem('mv_last_external_id');
            if (payStatus && !paymentReturnHandled) {
                paymentReturnHandled = true;
                handlePaymentReturnUrl(payStatus, extId);
            } else if (!payStatus && (state.currentView === 'landing' || state.currentView === 'login' || state.currentView === 'register')) {
                if (!state.student.onboarded) {
                    switchView('onboard-1');
                } else {
                    switchView('student');
                }
            }
        }
    }
}

async function loadUserProfileFromSupabase(user) {
    if (!supabaseClient || !user) return;
    try {
        const { data: profile, error } = await supabaseClient
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .maybeSingle();

        const metaName = (user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name)) || (user.email ? user.email.split('@')[0] : 'Petualang');

        if (!profile && !error) {
            const cleanUsername = metaName.toLowerCase().replace(/[^a-z0-9]+/g, '_');
            const newProfile = {
                id: user.id,
                email: user.email,
                name: metaName,
                username: cleanUsername,
                grade: 'Kelas 5 SD',
                world: 'Dunia 2 · Zona Petualang',
                plan: 'free',
                xp: 100,
                coins: 50,
                streak: 1,
                avatar: '🦉',
                owned_avatars: ['🦉', '🦊'],
                onboarded: false
            };
            await supabaseClient.from('profiles').upsert(newProfile);
            applyProfileToState(newProfile);
        } else if (profile) {
            applyProfileToState(profile);
        }
        saveToStorage();
        refreshAllUI();
    } catch (e) {
        console.error('Error loading profile from Supabase:', e);
    }
}

function applyProfileToState(profile) {
    state.student.id = profile.id;
    state.student.name = profile.name || 'Petualang Mathverse';
    state.student.username = profile.username || state.student.name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    state.student.parentEmail = profile.email || '';
    state.student.grade = profile.grade || 'Kelas 5 SD';
    state.student.world = profile.world || 'Dunia 2 · Zona Petualang';
    state.student.plan = profile.plan || 'free';
    state.student.xp = typeof profile.xp === 'number' ? profile.xp : 100;
    state.student.coins = typeof profile.coins === 'number' ? profile.coins : 50;
    state.student.streak = typeof profile.streak === 'number' ? profile.streak : 1;
    state.student.avatar = profile.avatar || '🦉';
    state.student.ownedAvatars = Array.isArray(profile.owned_avatars) && profile.owned_avatars.length > 0 ? profile.owned_avatars : ['🦉', '🦊'];
    state.student.onboarded = Boolean(profile.onboarded);
    state.currentMaterialId = mapGradeToMaterialId(state.student.grade);
    if (typeof syncCurriculumWithStudentGrade === 'function') syncCurriculumWithStudentGrade(true);
}

async function syncProfileToSupabase() {
    if (!supabaseClient || !currentAuthUser) return;
    try {
        await supabaseClient
            .from('profiles')
            .update({
                name: state.student.name,
                username: state.student.username,
                grade: state.student.grade,
                world: state.student.world,
                xp: state.student.xp,
                coins: state.student.coins,
                streak: state.student.streak,
                avatar: state.student.avatar,
                owned_avatars: state.student.ownedAvatars,
                onboarded: Boolean(state.student.onboarded)
            })
            .eq('id', currentAuthUser.id);
    } catch (e) {
        console.warn('Sync profile warning:', e);
    }
}

function loadFromStorage() {
    try {
        const savedStudent = localStorage.getItem('mv_student');
        if (savedStudent) {
            const parsed = JSON.parse(savedStudent);
            Object.assign(state.student, parsed);
        }
        const savedUsers = localStorage.getItem('mv_users');
        if (savedUsers) {
            state.users = JSON.parse(savedUsers);
        }
        // Muat database Link YouTube Materi yang sudah diinput Fasilitator (Array of Objects)
        const savedVideos = localStorage.getItem('mv_materi_videos_v1');
        if (savedVideos) {
            const parsedVideos = JSON.parse(savedVideos);
            if (Array.isArray(parsedVideos) && parsedVideos.length > 0) {
                parsedVideos.forEach(sv => {
                    const target = state.materiVideos.find(v => v.chapterId === sv.chapterId);
                    if (target && sv.youtubeUrl) {
                        target.youtubeUrl = sv.youtubeUrl;
                    }
                });
            }
        }
        // Muat jadwal Live Class Zoom mingguan (2x seminggu) yang diatur oleh Admin
        const savedSessions = localStorage.getItem('mv_live_sessions_v1');
        if (savedSessions) {
            const parsedSessions = JSON.parse(savedSessions);
            if (Array.isArray(parsedSessions) && parsedSessions.length > 0) {
                state.liveSessions = parsedSessions.map(s => ({
                    ...s,
                    topic: typeof s.topic === 'string' ? s.topic.replace(/&amp;/g, '&') : s.topic
                }));
            }
        }
        // Muat tabel daftar verifikasi video YouTube di Panel Admin
        const savedVideoList = localStorage.getItem('mv_video_list_v1');
        if (savedVideoList) {
            const parsedList = JSON.parse(savedVideoList);
            if (Array.isArray(parsedList) && parsedList.length > 0) {
                state.videoList = parsedList;
            }
        }
    } catch(e) {}
}

function saveToStorage() {
    try {
        localStorage.setItem('mv_student', JSON.stringify(state.student));
        localStorage.setItem('mv_users', JSON.stringify(state.users));
        localStorage.setItem('mv_materi_videos_v1', JSON.stringify(state.materiVideos));
        localStorage.setItem('mv_live_sessions_v1', JSON.stringify(state.liveSessions));
        localStorage.setItem('mv_video_list_v1', JSON.stringify(state.videoList));
    } catch(e) {}
}

function selectPlanAndRegister(plan) {
    if (plan === 'premium') {
        if (currentSession && currentAuthUser) {
            openPaymentGatewayModal();
        } else {
            sessionStorage.setItem('mv_pending_upgrade', '1');
            switchView('register');
            showToast('Silakan buat akun dulu (Email atau Google), lalu lanjut pembayaran Premium via Xendit!');
        }
    } else {
        sessionStorage.removeItem('mv_pending_upgrade');
        if (currentSession && currentAuthUser) {
            switchView('student');
        } else {
            switchView('register');
            showToast('Paket Free dipilih! Silakan daftar akun.');
        }
    }
}

async function handleGoogleOAuth() {
    if (!supabaseClient) {
        showAuthBoxMessage('login-auth-msg', '⚠️ Koneksi Supabase belum aktif. Pastikan SUPABASE_URL dan SUPABASE_ANON_KEY sudah diisi di Vercel Environment Variables.', 'error');
        showAuthBoxMessage('reg-auth-msg', '⚠️ Koneksi Supabase belum aktif. Pastikan SUPABASE_URL dan SUPABASE_ANON_KEY sudah diisi di Vercel Environment Variables.', 'error');
        showToast('⚠️ Konfigurasi Supabase belum diisi di Vercel.');
        return;
    }

    showToast('🔄 Mengarahkan ke halaman login Google...');
    const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: 'google',
        options: {
            redirectTo: window.location.origin,
            queryParams: {
                access_type: 'offline',
                prompt: 'select_account'
            }
        }
    });

    if (error) {
        const msg = translateAuthError(error);
        showAuthBoxMessage('login-auth-msg', '❌ ' + msg, 'error');
        showAuthBoxMessage('reg-auth-msg', '❌ ' + msg, 'error');
        showToast('❌ Gagal login Google: ' + msg);
    }
}

// Alias agar tombol lama tetap kompatibel
function handleGoogleRegisterMock() {
    return handleGoogleOAuth();
}

async function handleRegisterSubmit(event) {
    if (event) event.preventDefault();
    showAuthBoxMessage('reg-auth-msg', '', '');

    const name = document.getElementById('reg-child-name').value.trim();
    const email = document.getElementById('reg-parent-email').value.trim().toLowerCase();
    const password = document.getElementById('reg-password').value;
    const passwordConfirm = document.getElementById('reg-password-confirm').value;

    if (!name || !email || !password) {
        showAuthBoxMessage('reg-auth-msg', '⚠️ Mohon lengkapi nama lengkap, email, dan kata sandi.', 'error');
        return;
    }
    if (password.length < 8) {
        showAuthBoxMessage('reg-auth-msg', '⚠️ Kata sandi minimal harus 8 karakter.', 'error');
        return;
    }
    if (password !== passwordConfirm) {
        showAuthBoxMessage('reg-auth-msg', '⚠️ Konfirmasi kata sandi tidak cocok.', 'error');
        return;
    }

    if (!supabaseClient) {
        showAuthBoxMessage('reg-auth-msg', '⚠️ Database Supabase belum terhubung. Tambahkan SUPABASE_URL dan SUPABASE_ANON_KEY di Vercel Settings → Environment Variables.', 'error');
        return;
    }

    const btn = document.getElementById('btn-reg-submit');
    const origText = btn ? btn.innerHTML : '';
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '⏳ Mendaftarkan akun...';
    }

    try {
        const { data, error } = await supabaseClient.auth.signUp({
            email: email,
            password: password,
            options: {
                data: { full_name: name },
                emailRedirectTo: window.location.origin
            }
        });

        if (error) {
            showAuthBoxMessage('reg-auth-msg', '❌ ' + translateAuthError(error), 'error');
            return;
        }

        if (data && data.session && data.user) {
            currentSession = data.session;
            currentAuthUser = data.user;
            await loadUserProfileFromSupabase(data.user);
            state.student.name = name;
            state.student.parentEmail = email;
            state.student.username = name.toLowerCase().replace(/[^a-z0-9]+/g, '_');
            await syncProfileToSupabase();
            showToast('🎉 Akun berhasil dibuat! Lanjutkan pilih kelasmu.');
            switchView('onboard-1');
        } else {
            showAuthBoxMessage('reg-auth-msg', '✉️ Pendaftaran berhasil! Kami telah mengirim link verifikasi ke email ' + email + '. Silakan cek kotak masuk (atau folder Spam), klik link tersebut, lalu login.', 'success');
            showToast('✉️ Cek email kamu untuk verifikasi akun!');
        }
    } catch (err) {
        showAuthBoxMessage('reg-auth-msg', '❌ ' + translateAuthError(err), 'error');
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = origText;
        }
    }
}

async function handleLoginSubmit(event) {
    if (event) event.preventDefault();
    showAuthBoxMessage('login-auth-msg', '', '');

    const email = document.getElementById('login-identifier').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
        showAuthBoxMessage('login-auth-msg', '⚠️ Masukkan email dan kata sandi kamu.', 'error');
        return;
    }

    if (!supabaseClient) {
        showAuthBoxMessage('login-auth-msg', '⚠️ Database Supabase belum terhubung. Tambahkan SUPABASE_URL dan SUPABASE_ANON_KEY di Vercel Settings → Environment Variables.', 'error');
        return;
    }

    const btn = document.getElementById('btn-login-submit');
    const origText = btn ? btn.innerHTML : '';
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '⏳ Memverifikasi akun...';
    }

    try {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            showAuthBoxMessage('login-auth-msg', '❌ ' + translateAuthError(error), 'error');
            return;
        }

        if (data && data.session && data.user) {
            currentSession = data.session;
            currentAuthUser = data.user;
            await loadUserProfileFromSupabase(data.user);
            showToast('👋 Selamat datang kembali, ' + state.student.name + '!');
            if (!state.student.onboarded) {
                switchView('onboard-1');
            } else {
                switchView('student');
                if (sessionStorage.getItem('mv_pending_upgrade') === '1') {
                    sessionStorage.removeItem('mv_pending_upgrade');
                    setTimeout(() => openPaymentGatewayModal(), 400);
                }
            }
        }
    } catch (err) {
        showAuthBoxMessage('login-auth-msg', '❌ ' + translateAuthError(err), 'error');
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = origText;
        }
    }
}

async function handleLogout() {
    try {
        if (supabaseClient) {
            await supabaseClient.auth.signOut();
        }
    } catch (e) {}
    currentSession = null;
    currentAuthUser = null;
    try {
        localStorage.removeItem('mv_student');
    } catch (e) {}
    showToast('Anda telah keluar dari akun. Sampai jumpa lagi!');
    switchView('landing');
}

function togglePassVisibility(inputId, btnId) {
    const input = document.getElementById(inputId);
    const btn = document.getElementById(btnId);
    if (input && btn) {
        if (input.type === 'password') {
            input.type = 'text';
            btn.textContent = 'Sembunyikan';
        } else {
            input.type = 'password';
            btn.textContent = 'Tampilkan';
        }
    }
}


/* =========================================================================
   ALUR DUOLINGO PER-MATERI: MATERI, VIDEO, LATIHAN, KUIS
   ========================================================================= */
function selectActiveMaterial(id, doToast) {
    state.currentMaterialId = id;
    const mat = state.materials[id] || state.materials[2];

    const activeMateriName = document.getElementById('active-materi-name');
    if (activeMateriName) activeMateriName.textContent = mat.name;

    const cardMateriDesc = document.getElementById('card-materi-desc');
    if (cardMateriDesc) cardMateriDesc.textContent = mat.desc;

    const materiVideoTitle = document.getElementById('materi-video-card-title');
    if (materiVideoTitle) materiVideoTitle.textContent = mat.videoTitle;

    const materiVideoHost = document.getElementById('materi-video-host-name');
    if (materiVideoHost) materiVideoHost.textContent = mat.host;

    const timelineTitle = document.getElementById('timeline-materi-title');
    if (timelineTitle) timelineTitle.textContent = mat.name;

    // Update Tab Buttons
    for (let i = 1; i <= 3; i++) {
        const btn = document.getElementById('mat-tab-btn-' + i);
        if (btn) {
            if (i === id) btn.classList.add('active');
            else btn.classList.remove('active');
        }
    }

    if (doToast) {
        showToast('Beralih ke ' + mat.name);
    }
}

function openReadingModal() {
    const mat = state.materials[state.currentMaterialId];
    if (!mat) return;

    document.getElementById('modal-reading-tag-title').textContent = mat.name;
    document.getElementById('modal-reading-illustration').innerHTML = '<div style="font-size:54px;">' + mat.illustration + '</div>';
    document.getElementById('modal-reading-heading').textContent = mat.heading;
    document.getElementById('modal-reading-story').innerHTML = mat.story;

    const modal = document.getElementById('modal-reading');
    if (modal) modal.style.display = 'flex';
}

function openExerciseModal() {
    const mat = state.materials[state.currentMaterialId];
    if (!mat) return;

    document.getElementById('exercise-question-title').textContent = mat.exerciseQuestion;
    document.getElementById('inp-exercise-answer').value = '';
    const fb = document.getElementById('exercise-feedback-box');
    fb.style.display = 'none';

    const modal = document.getElementById('modal-exercise');
    if (modal) modal.style.display = 'flex';
}

function checkExerciseAnswer() {
    const mat = state.materials[state.currentMaterialId];
    const val = document.getElementById('inp-exercise-answer').value.trim();
    const fb = document.getElementById('exercise-feedback-box');

    if (!val) {
        fb.style.display = 'block';
        fb.style.background = '#FEF2F2';
        fb.style.color = '#991B1B';
        fb.innerHTML = 'Ketik jawabanmu terlebih dahulu!';
        return;
    }

    if (val === mat.exerciseAnswer || (mat.id === 1 && (val === '6/9' || val === '2/3'))) {
        fb.style.display = 'block';
        fb.style.background = '#ECFDF5';
        fb.style.color = '#065F46';
        fb.innerHTML = '🎉 Benar sekali! Langkah penyelesaianmu tepat. Kamu siap untuk Kuis Harian!';
        showToast('Jawaban benar! +10 XP');
        state.student.xp += 10;
        refreshAllUI();
    } else {
        fb.style.display = 'block';
        fb.style.background = '#FEF2F2';
        fb.style.color = '#991B1B';
        fb.innerHTML = 'Jawaban belum tepat. ' + mat.exerciseHint;
    }
}


/* =========================================================================
   KUIS EVALUASI INTERAKTIF (+50 XP, +20 KOIN)
   ========================================================================= */
function openQuizModal(materialId) {
    if (materialId) state.currentMaterialId = materialId;
    const mat = state.materials[state.currentMaterialId];

    state.currentQuiz.materialId = state.currentMaterialId;
    state.currentQuiz.selectedIndex = null;
    state.currentQuiz.correctIndex = mat.quizCorrect;

    const modal = document.getElementById('modal-quiz');
    if (modal) modal.style.display = 'flex';

    document.getElementById('quiz-step-reading').style.display = 'block';
    document.getElementById('quiz-step-questions').style.display = 'none';
    document.getElementById('quiz-step-result').style.display = 'none';

    document.getElementById('quiz-modal-level-title').textContent = mat.name;
    document.getElementById('quiz-material-title').textContent = mat.heading;
    document.getElementById('quiz-material-desc').innerHTML = mat.story;
}

function startQuizQuestions() {
    const mat = state.materials[state.currentMaterialId];

    document.getElementById('quiz-step-reading').style.display = 'none';
    document.getElementById('quiz-step-questions').style.display = 'block';

    const questionText = document.getElementById('quiz-question-text');
    const optionsContainer = document.getElementById('quiz-options-container');
    const feedbackBox = document.getElementById('quiz-feedback-box');
    feedbackBox.style.display = 'none';

    questionText.textContent = mat.quizQuestion;
    state.currentQuiz.correctIndex = mat.quizCorrect;

    optionsContainer.innerHTML = mat.quizOptions.map((opt, idx) => \`
        <button type="button" onclick="selectQuizAnswer(\${idx})" id="quiz-opt-btn-\${idx}" class="btn btn-outline" style="text-align:left; padding:12px 18px; font-size:13.5px; font-weight:700; border-radius:12px; display:flex; align-items:center; justify-content:space-between;">
            <span>\${String.fromCharCode(65 + idx)}. \${opt}</span>
        </button>
    \`).join('');
}

function selectQuizAnswer(idx) {
    state.currentQuiz.selectedIndex = idx;
    const isCorrect = idx === state.currentQuiz.correctIndex;
    const feedbackBox = document.getElementById('quiz-feedback-box');

    for (let i = 0; i < 4; i++) {
        const btn = document.getElementById('quiz-opt-btn-' + i);
        if (btn) {
            btn.style.borderColor = 'var(--border-light)';
            btn.style.background = '#FFFFFF';
        }
    }

    const clickedBtn = document.getElementById('quiz-opt-btn-' + idx);
    if (isCorrect) {
        if (clickedBtn) {
            clickedBtn.style.borderColor = '#10B981';
            clickedBtn.style.background = '#ECFDF5';
        }
        feedbackBox.style.display = 'block';
        feedbackBox.style.background = '#ECFDF5';
        feedbackBox.style.color = '#065F46';
        feedbackBox.style.border = '1px solid #A7F3D0';
        feedbackBox.innerHTML = '🎉 Jawaban Benar! Pemahaman konsepmu sangat baik.';

        setTimeout(() => {
            document.getElementById('quiz-step-questions').style.display = 'none';
            document.getElementById('quiz-step-result').style.display = 'block';
        }, 900);
    } else {
        if (clickedBtn) {
            clickedBtn.style.borderColor = '#EF4444';
            clickedBtn.style.background = '#FEF2F2';
        }
        feedbackBox.style.display = 'block';
        feedbackBox.style.background = '#FEF2F2';
        feedbackBox.style.color = '#991B1B';
        feedbackBox.style.border = '1px solid #FECACA';
        feedbackBox.innerHTML = 'Jawaban kurang tepat. Periksa kembali kelipatan atau perhitungannya!';
    }
}

async function claimQuizRewardAndClose() {
    state.student.xp += 50;
    state.student.coins += 20;
    saveToStorage();
    await syncProfileToSupabase();
    closeModal('modal-quiz');
    refreshAllUI();
    showToast('✨ Hadiah +50 XP & +20 Koin berhasil ditambahkan & disimpan!');
}


/* =========================================================================
   ALUR 1: NAVIGASI SIDEBAR DASHBOARD SISWA (GAYA CEREBRUM / LMS)
   Berfungsi untuk berpindah antar tab di kanan (Beranda, Materi, Quiz, Live Class)
   menggunakan toggle class .hidden + animasi Fade-In & Slide-Up (0.3s)
   ========================================================================= */
function switchStudentLmsTab(tabName) {
    const normalizedTab = tabName === 'latsol' ? 'quiz' : tabName;
    const tabs = ['beranda', 'materi', 'quiz', 'live'];

    tabs.forEach(t => {
        const panel = document.getElementById('student-lms-' + t);
        const navBtn = document.getElementById('lms-nav-' + t);

        if (t === normalizedTab) {
            // Tampilkan konten tab yang dipilih + jalankan animasi Fade-In & Slide-Up
            if (panel) {
                panel.classList.remove('hidden');
                panel.style.display = 'block';
                triggerFadeSlideUp(panel);
            }
            // Highlight tombol menu aktif di Sidebar kiri menjadi ungu (.btn-primary)
            if (navBtn) {
                navBtn.classList.remove('btn-outline');
                navBtn.classList.add('btn-primary');
                navBtn.style.fontWeight = '800';
            }
        } else {
            // Sembunyikan tab lainnya (tambah class .hidden)
            if (panel) {
                panel.classList.add('hidden');
                panel.style.display = 'none';
                panel.classList.remove('mv-animate-in');
            }
            // Kembalikan tombol menu lain menjadi .btn-outline
            if (navBtn) {
                navBtn.classList.remove('btn-primary');
                navBtn.classList.add('btn-outline');
                navBtn.style.fontWeight = '700';
            }
        }
    });

    if (normalizedTab === 'materi' && typeof renderMateriGrid === 'function') {
        renderMateriGrid();
    }
    if (normalizedTab === 'quiz' && typeof renderDuolingoPath === 'function') {
        renderDuolingoPath();
    }
    if (normalizedTab === 'live' && typeof renderLiveClassesByGrade === 'function') {
        renderLiveClassesByGrade();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Shortcut membuka Modal Baca Materi dari Dashboard + update progres Misi Harian
function openMaterialById(materialId) {
    selectActiveMaterial(materialId, false);
    openReadingModal();

    const readBar = document.getElementById('mission-read-bar');
    const readStatus = document.getElementById('mission-read-status');
    const readBadge = document.getElementById('mission-read-badge');
    if (readBar) readBar.style.width = '100%';
    if (readStatus) readStatus.textContent = '✓ Misi tercapai! Kamu sudah membaca rangkuman materi hari ini.';
    if (readBadge) {
        readBadge.className = 'badge-pill badge-success';
        readBadge.textContent = '✓ Selesai';
    }
}

// Shortcut membuka Video Pembahasan (terhubung dengan cek Premium & Xendit)
function openVideoById(materialId) {
    selectActiveMaterial(materialId, false);
    handleStudentVideoClick();
}


// (Engine Kurikulum Kelas 4-6 SD & Quiz Duolingo dimuat dari generator/duolingo_engine.js)


/* =========================================================================
   PAYMENT GATEWAY: XENDIT RESMI (SANDBOX / LIVE) + SIMULASI LOKAL INSTAN
   - Mendukung pembayaran asli via Xendit (auto-polling verifikasi lunas + auto-aktif Premium)
   - Mendukung Simulasi Bayar Lunas Instan untuk presentasi / demo tanpa redirect
   - Kwitansi pembayaran lengkap + bisa dicetak / dilihat kembali kapan saja
   ========================================================================= */
let selectedPaymentMethodLabel = 'QRIS · All E-Wallet & M-Banking';
let lastSavedReceipt = null;

function formatReceiptDateWIB(isoStr) {
    try {
        const d = isoStr ? new Date(isoStr) : new Date();
        return d.toLocaleString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }) + ' WIB';
    } catch (e) {
        return new Date().toLocaleDateString('id-ID');
    }
}

function selectPaymentMethod(label, key) {
    selectedPaymentMethodLabel = label;
    const keys = ['qris', 'ewallet', 'va'];
    const defaultBorders = { qris: '#E9D5FF', ewallet: '#BBF7D0', va: '#BFDBFE' };
    keys.forEach(k => {
        const el = document.getElementById('pg-method-' + k);
        if (!el) return;
        if (k === key) {
            el.style.border = '2px solid #6344E8';
            el.style.boxShadow = '0 4px 12px rgba(99,68,232,0.16)';
        } else {
            el.style.border = '1.5px solid ' + defaultBorders[k];
            el.style.boxShadow = 'none';
        }
    });
}

function handleSidebarPremiumClick() {
    if (state.student.plan === 'premium') {
        let saved = lastSavedReceipt;
        if (!saved) {
            try {
                const raw = localStorage.getItem('mv_last_receipt_v1');
                if (raw) saved = JSON.parse(raw);
            } catch (e) {}
        }
        if (!saved) {
            saved = {
                external_id: 'MV-PREM-' + (state.student.username || 'USER').toUpperCase(),
                student_name: state.student.name || 'Siswa Mathverse',
                email: (currentAuthUser && currentAuthUser.email) || state.student.parentEmail || '-',
                method: 'Mathverse Premium Aktif',
                paid_at: new Date().toISOString(),
                mode: 'premium'
            };
        }
        const modal = document.getElementById('modal-payment-gateway');
        if (modal) {
            modal.style.display = 'flex';
            renderPaymentSuccessReceipt(saved);
        }
        return;
    }
    openUpgradeModal();
}

function openUpgradeModal() {
    const modal = document.getElementById('modal-upgrade');
    if (modal) modal.style.display = 'flex';
}

function showPaymentError(msg) {
    const errEl = document.getElementById('pg-error-box');
    if (!errEl) return;
    if (!msg) {
        errEl.style.display = 'none';
        errEl.innerHTML = '';
        return;
    }
    errEl.style.display = 'block';
    errEl.innerHTML = msg;
}

function openPaymentGatewayModal() {
    if (!currentSession || !currentAuthUser) {
        sessionStorage.setItem('mv_pending_upgrade', '1');
        closeModal('modal-upgrade');
        showToast('🔐 Silakan daftar atau masuk akun terlebih dahulu untuk melanjutkan pembayaran via Xendit!');
        switchView('register');
        return;
    }

    const modal = document.getElementById('modal-payment-gateway');
    if (!modal) return;

    modal.style.display = 'flex';
    document.getElementById('pg-checkout-view').style.display = 'block';
    document.getElementById('pg-loading-view').style.display = 'none';
    document.getElementById('pg-success-view').style.display = 'none';
    showPaymentError('');

    const buyerName = document.getElementById('pg-buyer-name');
    const buyerEmail = document.getElementById('pg-buyer-email');
    const modeBadge = document.getElementById('pg-mode-badge');

    if (buyerName) buyerName.textContent = state.student.name || 'Siswa Mathverse';
    if (buyerEmail) buyerEmail.textContent = currentAuthUser.email || state.student.parentEmail || '-';
    if (modeBadge) {
        if (appConfig.xenditMode === 'production') {
            modeBadge.textContent = 'Xendit Live · Pembayaran Asli';
        } else if (appConfig.xenditMode === 'sandbox') {
            modeBadge.textContent = 'Xendit Official Checkout (Sandbox)';
        } else {
            modeBadge.textContent = 'Xendit Official Checkout';
        }
    }
}

function renderPaymentSuccessReceipt(receipt) {
    lastSavedReceipt = receipt;
    try {
        localStorage.setItem('mv_last_receipt_v1', JSON.stringify(receipt));
    } catch (e) {}

    document.getElementById('pg-checkout-view').style.display = 'none';
    document.getElementById('pg-loading-view').style.display = 'none';
    document.getElementById('pg-success-view').style.display = 'block';

    const badgeEl = document.getElementById('pg-receipt-badge');
    const trxEl = document.getElementById('pg-receipt-trx');
    const nameEl = document.getElementById('pg-receipt-name');
    const emailEl = document.getElementById('pg-receipt-email');
    const methodEl = document.getElementById('pg-receipt-method');
    const dateEl = document.getElementById('pg-receipt-date');

    if (badgeEl) {
        badgeEl.textContent = receipt.mode === 'simulation'
            ? 'Simulasi Pembayaran Berhasil · LUNAS'
            : 'Transaksi Xendit Berhasil · LUNAS';
    }
    if (trxEl) trxEl.textContent = receipt.external_id || '-';
    if (nameEl) nameEl.textContent = receipt.student_name || state.student.name || '-';
    if (emailEl) emailEl.textContent = receipt.email || state.student.parentEmail || '-';
    if (methodEl) methodEl.textContent = receipt.method || 'QRIS / Xendit';
    if (dateEl) dateEl.textContent = formatReceiptDateWIB(receipt.paid_at);
}

function printPaymentReceipt() {
    const r = lastSavedReceipt || {
        external_id: document.getElementById('pg-receipt-trx') ? document.getElementById('pg-receipt-trx').textContent : '-',
        student_name: document.getElementById('pg-receipt-name') ? document.getElementById('pg-receipt-name').textContent : state.student.name,
        email: document.getElementById('pg-receipt-email') ? document.getElementById('pg-receipt-email').textContent : state.student.parentEmail,
        method: document.getElementById('pg-receipt-method') ? document.getElementById('pg-receipt-method').textContent : selectedPaymentMethodLabel,
        paid_at: new Date().toISOString()
    };

    const win = window.open('', '_blank', 'width=520,height=640');
    if (!win) {
        window.print();
        return;
    }
    win.document.write(
        '<!DOCTYPE html><html><head><title>Kwitansi Pembayaran Mathverse - ' + r.external_id + '</title>'
        + '<style>body{font-family:Arial,sans-serif;padding:28px;color:#18181B;} .box{max-width:440px;margin:0 auto;border:2px dashed #CBD5E1;border-radius:14px;padding:22px;} h2{color:#6344E8;margin:0 0 6px 0;} .row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #F1F5F9;font-size:13px;} .lunas{display:inline-block;background:#ECFDF5;color:#059669;padding:4px 12px;border-radius:99px;font-weight:800;font-size:12px;margin:10px 0;}</style>'
        + '</head><body><div class="box">'
        + '<h2>Mathverse EdTech</h2><div style="font-size:12px;color:#64748B;">Kwitansi Resmi Langganan Paket Premium</div>'
        + '<div class="lunas">✓ LUNAS · PREMIUM AKTIF (30 HARI)</div>'
        + '<div class="row"><span>No. Invoice</span><strong>' + r.external_id + '</strong></div>'
        + '<div class="row"><span>Nama Siswa</span><strong>' + (r.student_name || '-') + '</strong></div>'
        + '<div class="row"><span>Email Akun</span><strong>' + (r.email || '-') + '</strong></div>'
        + '<div class="row"><span>Paket</span><strong>Mathverse Premium (30 Hari)</strong></div>'
        + '<div class="row"><span>Metode Bayar</span><strong>' + (r.method || 'Xendit') + '</strong></div>'
        + '<div class="row"><span>Waktu Lunas</span><strong>' + formatReceiptDateWIB(r.paid_at) + '</strong></div>'
        + '<div class="row" style="border:none;font-size:15px;"><span>Total Bayar</span><strong style="color:#6344E8;">Rp 50.000</strong></div>'
        + '<p style="font-size:11px;color:#94A3B8;margin-top:16px;text-align:center;">Terima kasih telah belajar bersama Mathverse!</p>'
        + '</div><' + 'script>window.onload=function(){window.print();};<' + '/script></body></html>'
    );
    win.document.close();
}

// =========================================================================
// OPSI 1: CHECKOUT RESMI XENDIT (SANDBOX / LIVE)
// =========================================================================
async function startXenditCheckout() {
    showPaymentError('');

    if (!currentSession || !currentAuthUser) {
        sessionStorage.setItem('mv_pending_upgrade', '1');
        closeModal('modal-payment-gateway');
        closeModal('modal-upgrade');
        showToast('🔐 Untuk checkout resmi Xendit, silakan daftar/masuk akun dulu (atau pakai tombol Simulasi Instan).');
        switchView('register');
        return;
    }

    if (!supabaseClient) {
        showPaymentError('⚠️ Supabase belum terhubung. Gunakan tombol <strong>Simulasi Bayar Lunas Instan</strong> di bawah untuk demo lokal.');
        return;
    }

    const { data: sessionData } = await supabaseClient.auth.getSession();
    const session = sessionData && sessionData.session;
    if (!session || !session.access_token) {
        showPaymentError('⚠️ Sesi login kamu sudah habis. Silakan login kembali terlebih dahulu.');
        return;
    }

    document.getElementById('pg-checkout-view').style.display = 'none';
    document.getElementById('pg-loading-view').style.display = 'block';
    const titleEl = document.getElementById('pg-loading-title');
    const descEl = document.getElementById('pg-loading-desc');
    if (titleEl) titleEl.textContent = 'Membuat Tagihan Resmi Xendit...';
    if (descEl) descEl.textContent = 'Menghubungkan ke server Xendit untuk membuka QRIS, E-Wallet & Transfer Bank VA.';

    try {
        const resp = await fetch('/api/create-xendit-invoice', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + session.access_token
            },
            body: JSON.stringify({
                studentName: state.student.name
            })
        });

        const result = await resp.json();
        if (!resp.ok || !result.invoice_url) {
            document.getElementById('pg-loading-view').style.display = 'none';
            document.getElementById('pg-checkout-view').style.display = 'block';
            const errMsg = result && result.error === 'XENDIT_NOT_CONFIGURED'
                ? '⚠️ <strong>XENDIT_SECRET_KEY</strong> belum ditambahkan di Vercel. Kamu tetap bisa menggunakan tombol <strong>Simulasi Bayar Lunas Instan</strong> di bawah!'
                : '❌ ' + (result.message || result.error || 'Gagal membuat tagihan Xendit.');
            showPaymentError(errMsg);
            return;
        }

        // Simpan external_id sebelum redirect agar verifikasi pasca-bayar selalu akurat
        if (result.external_id) {
            try { sessionStorage.setItem('mv_last_external_id', result.external_id); } catch (e) {}
        }

        if (titleEl) titleEl.textContent = 'Mengarahkan ke Xendit Checkout...';
        if (descEl) descEl.textContent = 'Silakan selesaikan pembayaran via QRIS, E-Wallet, atau Transfer Bank di halaman Xendit.';

        window.location.href = result.invoice_url;
    } catch (err) {
        document.getElementById('pg-loading-view').style.display = 'none';
        document.getElementById('pg-checkout-view').style.display = 'block';
        showPaymentError('❌ Gagal menghubungi server pembayaran: ' + (err.message || err));
    }
}

// =========================================================================
// OPSI 2: SIMULASI BAYAR LUNAS INSTAN (LOKAL / PRESENTASI TANPA REDIRECT)
// =========================================================================
async function startSimulatedInstantPayment() {
    showPaymentError('');
    document.getElementById('pg-checkout-view').style.display = 'none';
    document.getElementById('pg-loading-view').style.display = 'block';
    document.getElementById('pg-success-view').style.display = 'none';

    const titleEl = document.getElementById('pg-loading-title');
    const descEl = document.getElementById('pg-loading-desc');
    if (titleEl) titleEl.textContent = 'Memverifikasi Pembayaran (' + selectedPaymentMethodLabel.split('·')[0].trim() + ')...';
    if (descEl) descEl.textContent = 'Mengonfirmasi status lunas dan mengaktifkan paket Mathverse Premium ⭐ secara otomatis.';

    // Simulasi proses verifikasi gateway 1.2 detik agar realistis saat presentasi
    await new Promise(resolve => setTimeout(resolve, 1200));

    // 1. Aktifkan status Premium di state aplikasi & localStorage
    state.student.plan = 'premium';
    const matchedUser = state.users.find(u => u.username === state.student.username || (state.student.id && u.id === state.student.id));
    if (matchedUser) matchedUser.plan = 'premium';
    saveToStorage();

    // 2. Sinkronkan juga ke database Supabase (jika user sedang login akun Supabase)
    if (currentAuthUser && currentAuthUser.id) {
        try {
            await fetch('/api/admin-users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: currentAuthUser.id, plan: 'premium' })
            });
        } catch (e) {
            console.warn('Simulasi lokal: skip sync Supabase offline', e);
        }
    }

    // 3. Perbarui seluruh UI (sidebar, profil, tombol Video & Zoom langsung terbuka!)
    refreshAllUI();

    // 4. Tampilkan Kwitansi Pembayaran Lunas
    const simInvoiceId = 'MV-SIM-' + Date.now().toString().slice(-8);
    renderPaymentSuccessReceipt({
        external_id: simInvoiceId,
        student_name: state.student.name || 'Siswa Mathverse',
        email: (currentAuthUser && currentAuthUser.email) || state.student.parentEmail || 'siswa@mathverse.id',
        method: selectedPaymentMethodLabel + ' (Simulasi)',
        paid_at: new Date().toISOString(),
        mode: 'simulation'
    });
    showToast('🎉 Pembayaran berhasil! Akun kamu otomatis menjadi Premium ⭐!');
}

async function handlePaymentReturnUrl(payStatus, externalId) {
    // Bersihkan query parameter di address bar agar tidak berulang saat refresh
    try {
        window.history.replaceState({}, document.title, window.location.pathname);
    } catch (e) {}

    if (payStatus === 'failed') {
        try { sessionStorage.removeItem('mv_last_external_id'); } catch (e) {}
        switchView('student');
        showToast('⚠️ Pembayaran belum selesai atau dibatalkan. Kamu bisa mencoba lagi kapan saja.');
        return;
    }

    if (payStatus === 'success' && externalId) {
        switchView('student');
        await verifyXenditPayment(externalId);
    }
}

// Verifikasi pasca-bayar Xendit dengan Auto-Retry Polling (maks 4x tiap 2 detik)
// agar status PAID/SETTLED yang baru diproses Xendit langsung mengaktifkan Premium otomatis!
async function verifyXenditPayment(externalId) {
    const modal = document.getElementById('modal-payment-gateway');
    if (modal) modal.style.display = 'flex';
    document.getElementById('pg-checkout-view').style.display = 'none';
    document.getElementById('pg-loading-view').style.display = 'block';
    document.getElementById('pg-success-view').style.display = 'none';

    const titleEl = document.getElementById('pg-loading-title');
    const descEl = document.getElementById('pg-loading-desc');

    try {
        const { data: sessionData } = await supabaseClient.auth.getSession();
        const session = sessionData && sessionData.session;
        if (!session || !session.access_token) {
            closeModal('modal-payment-gateway');
            showToast('Silakan masuk kembali untuk melihat status Premium kamu.');
            return;
        }

        const maxAttempts = 4;
        let lastData = null;

        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            if (titleEl) {
                titleEl.textContent = attempt === 1
                    ? 'Memverifikasi Pembayaran Xendit...'
                    : 'Menunggu Konfirmasi Lunas Xendit (' + attempt + '/' + maxAttempts + ')...';
            }
            if (descEl) {
                descEl.textContent = 'Mengecek status lunas resmi dari server Xendit & mengaktifkan paket Premium kamu secara otomatis.';
            }

            const resp = await fetch('/api/check-payment?external_id=' + encodeURIComponent(externalId), {
                method: 'GET',
                cache: 'no-store',
                headers: {
                    'Authorization': 'Bearer ' + session.access_token
                }
            });

            const data = await resp.json();
            lastData = data;

            if (resp.ok && (data.status === 'PAID' || data.status === 'SETTLED')) {
                try { sessionStorage.removeItem('mv_last_external_id'); } catch (e) {}

                // Pastikan status Premium langsung aktif di state, localStorage, & UI
                await loadUserProfileFromSupabase(session.user);
                state.student.plan = 'premium';
                const matchedUser = state.users.find(u => u.username === state.student.username || (state.student.id && u.id === state.student.id));
                if (matchedUser) matchedUser.plan = 'premium';
                saveToStorage();
                refreshAllUI();

                const methodLabel = [data.payment_method, data.payment_channel].filter(Boolean).join(' · ') || 'Xendit Official Payment';
                renderPaymentSuccessReceipt({
                    external_id: data.external_id || externalId,
                    student_name: state.student.name || 'Siswa Mathverse',
                    email: session.user.email || state.student.parentEmail || '-',
                    method: methodLabel,
                    paid_at: data.paid_at || new Date().toISOString(),
                    mode: 'xendit'
                });
                if (typeof fetchMyTransactions === 'function') fetchMyTransactions(false);
                showToast('🎉 Pembayaran Xendit PAID (LUNAS)! Akun kamu otomatis aktif menjadi Premium ⭐!');
                return;
            }

            // Jika Xendit masih memproses status PENDING, tunggu 2 detik lalu cek ulang otomatis
            if (attempt < maxAttempts) {
                await new Promise(resolve => setTimeout(resolve, 2000));
            }
        }

        // Jika setelah 4x pengecekan masih PENDING, tampilkan tombol Cek Ulang 1-klik
        document.getElementById('pg-loading-view').style.display = 'none';
        document.getElementById('pg-checkout-view').style.display = 'block';
        const statusText = (lastData && lastData.status) ? lastData.status : 'PENDING';
        showPaymentError(
            'ℹ️ Status pembayaran <strong>' + externalId + '</strong> saat ini masih <strong>' + statusText + '</strong>. '
            + 'Jika kamu sudah menyelesaikan pembayaran, klik tombol di bawah untuk cek ulang status:<br>'
            + '<button type="button" onclick="verifyXenditPayment(\\'' + externalId + '\\')" class="btn btn-primary" style="margin-top:8px; padding:7px 14px; font-size:12px;">🔄 Cek Status Pembayaran Lagi</button>'
        );
    } catch (err) {
        document.getElementById('pg-loading-view').style.display = 'none';
        document.getElementById('pg-checkout-view').style.display = 'block';
        showPaymentError('❌ Gagal memverifikasi pembayaran: ' + (err.message || err));
    }
}

function finishPaymentAndEnjoy() {
    closeModal('modal-payment-gateway');
    refreshAllUI();
    showToast('🎉 Selamat! Paket Premium Aktif! Akses Zoom dan Video YouTube sudah terbuka!');
    if (state.currentView !== 'student') {
        switchView('student');
    }
}

function handleConfirmUpgrade() {
    openPaymentGatewayModal();
}

// =========================================================================
// RIWAYAT TRANSAKSI XENDIT MILIK SISWA (REAL-TIME PENDING -> PAID)
// Mengambil langsung dari Supabase /api/my-transactions untuk ditampilkan di Profil Siswa
// =========================================================================
async function fetchMyTransactions(showMsg) {
    if (!supabaseClient) return;
    try {
        const { data: sessionData } = await supabaseClient.auth.getSession();
        const session = sessionData && sessionData.session;
        if (!session || !session.access_token) return;

        const resp = await fetch('/api/my-transactions', {
            method: 'GET',
            cache: 'no-store',
            headers: {
                'Authorization': 'Bearer ' + session.access_token
            }
        });
        if (!resp.ok) return;
        const data = await resp.json();
        if (data && Array.isArray(data.transactions)) {
            state.myTransactions = data.transactions;
            renderMyTransactions();
            if (showMsg) {
                showToast('🔄 Status transaksi terbaru berhasil dimuat dari server!');
            }
        }
    } catch (e) {
        console.warn('Could not fetch student transactions:', e);
    }
}

function renderMyTransactions() {
    const tbody = document.getElementById('profile-transactions-tbody');
    if (!tbody) return;

    if (!Array.isArray(state.myTransactions) || state.myTransactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-muted); padding:16px;">Belum ada transaksi Xendit. Klik "Tingkatkan ke Premium" untuk memulai pembayaran.</td></tr>';
        return;
    }

    tbody.innerHTML = state.myTransactions.map(tx => {
        const statusUpper = (tx.status || 'PENDING').toUpperCase();
        const isPaid = statusUpper === 'PAID' || statusUpper === 'SETTLED';
        const badgeStyle = isPaid
            ? 'background:#ECFDF5; color:#059669; border:1px solid #A7F3D0;'
            : (statusUpper === 'EXPIRED'
                ? 'background:#FEF2F2; color:#DC2626; border:1px solid #FECACA;'
                : 'background:#FFFBEB; color:#B45309; border:1px solid #FDE68A;');
        const statusLabel = isPaid ? '✓ PAID (LUNAS)' : (statusUpper === 'EXPIRED' ? '✕ EXPIRED' : '⏳ PENDING');
        const methodText = [tx.payment_method, tx.payment_channel].filter(Boolean).join(' · ') || 'Menunggu Pilihan';
        const amountText = 'Rp ' + Number(tx.amount || 50000).toLocaleString('id-ID');

        let actionHtml = '';
        if (isPaid) {
            actionHtml = '<span style="font-size:11.5px; color:#059669; font-weight:700;">✓ Terverifikasi</span>';
        } else {
            actionHtml = '<div style="display:flex; gap:6px; flex-wrap:wrap;">'
                + (tx.invoice_url ? '<a href="' + tx.invoice_url + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding:4px 10px; font-size:11px; text-decoration:none;">Bayar ↗</a>' : '')
                + '<button type="button" onclick="verifyXenditPayment(\\'' + tx.external_id + '\\')" class="btn btn-outline" style="padding:4px 10px; font-size:11px;">Cek Status 🔄</button>'
                + '</div>';
        }

        return \`
            <tr>
                <td>
                    <code style="font-size:11.5px; font-weight:700; color:#18181B;">\${tx.external_id}</code>
                    <div style="font-size:10.5px; color:var(--text-muted);">\${formatReceiptDateWIB(tx.paid_at || tx.created_at)}</div>
                </td>
                <td><strong style="color:var(--primary);">\${amountText}</strong></td>
                <td style="font-size:12px;">\${methodText}</td>
                <td><span class="badge-pill" style="font-size:10.5px; font-weight:800; \${badgeStyle}">\${statusLabel}</span></td>
                <td>\${actionHtml}</td>
            </tr>
        \`;
    }).join('');
}

// =========================================================================
// HELPER PEMBACA LINK YOUTUBE DARI SIMULASI DATABASE (ARRAY OF OBJECTS)
// Mencari URL YouTube berdasarkan ID Bab materi yang diinput Fasilitator
// =========================================================================
function getYoutubeLinkForChapter(chapterId) {
    if (!Array.isArray(state.materiVideos)) return '';
    const item = state.materiVideos.find(v => v.chapterId === chapterId);
    if (item && item.youtubeUrl) {
        return item.youtubeUrl.trim();
    }
    return '';
}

// =========================================================================
// REDIRECT LANGSUNG KE LINK ZOOM DARI ADMIN (TANPA POP-UP SIMULASI!)
// Cara kerja:
// 1. Saat siswa mengklik "Gabung Live Zoom ↗", sistem mengecek paket Premium.
// 2. Sistem mencari objek sesi yang cocok di state.liveSessions (yang dikelola Admin).
// 3. Browser langsung membuka URL Zoom tersebut di tab baru via window.open(linkZoom, '_blank').
// =========================================================================
function handleStudentZoomClick(sessionId) {
    if (state.student.plan !== 'premium') {
        showToast('⚠️ Sesi Live Class Zoom hanya untuk paket Premium. Silakan upgrade!');
        openUpgradeModal();
        return;
    }

    // Ambil jadwal Live Class sesuai ID yang diklik atau jadwal pertama di kelas siswa
    const gradeSessions = state.liveSessions.filter(s => s.grade === state.student.grade);
    const session = (sessionId ? state.liveSessions.find(s => s.id === sessionId) : null) || gradeSessions[0] || state.liveSessions[0];

    let linkZoom = (session && session.zoomLink) ? session.zoomLink.trim() : '';
    if (!linkZoom) {
        showToast('⚠️ Link Zoom untuk sesi ini belum diatur oleh Admin.');
        return;
    }
    // Pastikan format URL memiliki protokol https:// agar terbuka dengan benar
    if (!/^https?:\\/\\//i.test(linkZoom)) {
        linkZoom = 'https://' + linkZoom;
    }

    // Langsung redirect ke Link Zoom yang dikelola Admin di tab baru!
    window.open(linkZoom, '_blank', 'noopener,noreferrer');
    showToast('📹 Mengarahkan langsung ke Zoom: "' + (session ? session.topic : 'Live Class') + '"!');
}

// Handler tombol Video (tanpa pop-up TV — langsung redirect ke YouTube via window.open)
function handleStudentVideoClick() {
    // Jika siswa berada di materi kurikulum, gunakan ID bab aktif untuk membaca link YouTube dari Fasilitator
    const activeChapterId = (typeof duolingoQuizState !== 'undefined' && duolingoQuizState.activeChapterId)
        ? duolingoQuizState.activeChapterId
        : (state.student.grade === 'Kelas 4 SD' ? 'k4_b1' : (state.student.grade === 'Kelas 6 SD' ? 'k6_b1' : 'k5_b2'));

    if (typeof openChapterVideo === 'function') {
        openChapterVideo(activeChapterId);
        return;
    }

    if (state.student.plan === 'premium') {
        let linkYoutube = getYoutubeLinkForChapter(activeChapterId);
        if (!linkYoutube) {
            linkYoutube = 'https://www.youtube.com/results?search_query=' + encodeURIComponent('Matematika ' + state.student.grade);
        }
        // Redirect langsung ke URL YouTube di tab baru
        window.open(linkYoutube, '_blank', 'noopener,noreferrer');
        showToast('▶️ Membuka Video YouTube pembahasan di tab baru!');
    } else {
        showToast('⚠️ Video pembahasan eksklusif hanya untuk paket Premium. Silakan upgrade!');
        openUpgradeModal();
    }
}


/* =========================================================================
   TOKO KOSTUM / AVATAR
   ========================================================================= */
function openCostumeModal() {
    const modal = document.getElementById('modal-costume');
    if (modal) {
        modal.style.display = 'flex';
        renderCostumes();
    }
}

function renderCostumes() {
    const container = document.getElementById('costume-items-container');
    if (!container) return;

    container.innerHTML = state.costumes.map(item => {
        const isEquipped = state.student.avatar === item.icon;
        const isOwned = state.student.ownedAvatars.includes(item.icon) || item.price === 0;

        let actionButton = '';
        if (isEquipped) {
            actionButton = '<span class="badge-pill badge-purple-soft" style="font-size:11px;">✓ Terpasang</span>';
        } else if (isOwned) {
            actionButton = '<button type="button" onclick="equipCostume(\\'' + item.icon + '\\')" class="btn btn-primary" style="padding: 6px 14px; font-size:11.5px;">Pakai</button>';
        } else {
            actionButton = '<button type="button" onclick="buyCostume(\\'' + item.id + '\\')" class="btn btn-yellow" style="padding: 6px 14px; font-size:11.5px;">Beli (' + item.price + ' 🪙)</button>';
        }

        return \`
            <div class="mv-card" style="padding: 14px; display:flex; align-items:center; gap: 12px; border: 1.5px solid var(--border-light);">
                <div style="font-size: 36px; width: 50px; height: 50px; display:flex; align-items:center; justify-content:center; background:#FAF5FF; border-radius:50%; border:2px solid var(--primary-border);">
                    \${item.icon}
                </div>
                <div style="flex:1;">
                    <strong style="font-size: 13px; display:block; color:var(--text-dark);">\${item.name}</strong>
                    <span style="font-size: 11px; color:var(--text-muted); display:block; margin-bottom:4px;">\${item.desc}</span>
                    <div>\${actionButton}</div>
                </div>
            </div>
        \`;
    }).join('');
}

async function equipCostume(icon) {
    state.student.avatar = icon;
    saveToStorage();
    await syncProfileToSupabase();
    refreshAllUI();
    showToast('Avatar berhasil diganti menjadi ' + icon + '!');
}

async function buyCostume(id) {
    const item = state.costumes.find(c => c.id === id);
    if (!item) return;

    if (state.student.coins < item.price) {
        showToast('Koin tidak cukup! Selesaikan kuis untuk mengumpulkan koin.');
        return;
    }

    state.student.coins -= item.price;
    state.student.ownedAvatars.push(item.icon);
    state.student.avatar = item.icon;
    saveToStorage();
    await syncProfileToSupabase();
    refreshAllUI();
    showToast('🎉 Berhasil membeli ' + item.name + ' seharga ' + item.price + ' Koin!');
}


/* =========================================================================
   PORTAL FASILITATOR (PENDIRI SEBAGAI PENGAJAR)
   ========================================================================= */
function handleGuruSelectChange() {
    const sel = document.getElementById('guru-login-select');
    const emailInput = document.getElementById('guru-login-email');
    if (sel && emailInput) {
        const key = sel.value;
        const fac = state.facilitators[key];
        if (fac) {
            emailInput.value = fac.email;
        }
    }
}

function handleGuruLoginSubmit(event) {
    if (event) event.preventDefault();
    const sel = document.getElementById('guru-login-select');
    const key = sel ? sel.value : 'mourin';
    state.currentFacilitatorKey = key;
    switchView('guru');
    showToast('Selamat datang, ' + state.facilitators[key].name + '!');
}

function switchGuruSubTab(tab) {
    const tabJadwal = document.getElementById('guru-subpage-jadwal');
    const tabProgress = document.getElementById('guru-subpage-progress');
    const btnJadwal = document.getElementById('guru-tab-btn-jadwal');
    const btnProgress = document.getElementById('guru-tab-btn-progress');

    if (tab === 'jadwal') {
        if (tabJadwal) tabJadwal.style.display = 'block';
        if (tabProgress) tabProgress.style.display = 'none';
        if (btnJadwal) btnJadwal.classList.add('active');
        if (btnProgress) btnProgress.classList.remove('active');
    } else {
        if (tabJadwal) tabJadwal.style.display = 'none';
        if (tabProgress) tabProgress.style.display = 'block';
        if (btnJadwal) btnJadwal.classList.remove('active');
        if (btnProgress) btnProgress.classList.add('active');
    }
}

function renderFacilitatorPortal() {
    const fac = state.facilitators[state.currentFacilitatorKey] || state.facilitators.mourin;

    const nameDisplay = document.getElementById('guru-name-display');
    if (nameDisplay) nameDisplay.textContent = fac.name;

    const gradeDisplay = document.getElementById('guru-grade-display');
    if (gradeDisplay) gradeDisplay.textContent = 'Pengajar ' + fac.grade;

    const greeting = document.getElementById('guru-banner-greeting');
    if (greeting) greeting.innerHTML = 'Halo, ' + fac.name.split(' ')[0] + ' ' + fac.name.split(' ')[1] + '! Anda mengampu ' + fac.grade;

    const materiClassTag = document.getElementById('guru-materi-class-tag');
    if (materiClassTag) materiClassTag.textContent = fac.grade;

    const progressTag = document.getElementById('guru-progress-class-tag');
    if (progressTag) progressTag.textContent = fac.grade;

    // 1. RENDER DAFTAR INPUT LINK YOUTUBE PER BAB MATERI (SESUAI KELAS AMPUAN FASILITATOR)
    // Link YouTube yang disimpan di sini masuk ke Array of Objects state.materiVideos
    // dan langsung dibaca saat siswa mengklik tombol "🎬 Video" di kartu materi!
    const materiYtContainer = document.getElementById('guru-materi-youtube-container');
    if (materiYtContainer) {
        const myMateriVideos = state.materiVideos.filter(v => v.grade === fac.grade);
        materiYtContainer.innerHTML = myMateriVideos.map(v => \`
            <div class="mv-card" style="padding: 14px 16px; border: 1.5px solid #E4E4E7; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                <div style="min-width: 210px; flex: 1;">
                    <span class="badge-pill badge-purple-soft" style="font-size:10px; margin-bottom:4px;">\${v.bab} · \${v.grade}</span>
                    <div style="font-size:14px; font-weight:800; color:#18181B;">\${v.title}</div>
                </div>
                <div style="display:flex; align-items:center; gap:8px; flex: 2; min-width: 260px; flex-wrap:wrap;">
                    <input type="url" id="guru-materi-yt-\${v.chapterId}" class="form-input" value="\${v.youtubeUrl}" placeholder="https://www.youtube.com/watch?v=..." style="flex:1; min-width: 200px; font-size:12.5px;">
                    <button type="button" onclick="handleSaveMateriYoutube('\${v.chapterId}')" class="btn btn-primary" style="padding: 8px 14px; font-size:12px; font-weight:800; white-space:nowrap;">
                        💾 Simpan Link
                    </button>
                </div>
            </div>
        \`).join('');
    }

    // 2. RENDER JADWAL LIVE CLASS DARI ADMIN (LINK ZOOM BERSIFAT READ-ONLY, FASILITATOR FOKUS LINK YOUTUBE)
    const schedContainer = document.getElementById('guru-schedules-cards-container');
    if (schedContainer) {
        const mySessions = state.liveSessions.filter(s => s.grade === fac.grade || s.host.includes(fac.name.split(' ')[1]));
        if (mySessions.length === 0) {
            schedContainer.innerHTML = '<div style="padding:20px; text-align:center; color:var(--text-muted);">Belum ada jadwal live dari Admin untuk kelas Anda.</div>';
        } else {
            schedContainer.innerHTML = mySessions.map(s => \`
                <div class="mv-card" style="padding: 20px; border: 1.5px solid #E4E4E7;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px; flex-wrap:wrap; gap:8px;">
                        <div>
                            <span class="badge-pill badge-yellow" style="font-size:10.5px;">\${s.grade}\${s.sessionSlot ? ' · ' + s.sessionSlot : ''}</span>
                            <h3 style="font-size:16px; font-weight:800; margin: 4px 0 2px 0; color:#18181B;">\${s.topic}</h3>
                            <span style="font-size:12px; color:var(--text-muted);">🗓️ \${s.day} · ⏰ \${s.time}</span>
                        </div>
                        <span class="badge-pill badge-purple-soft" style="font-size:11px;">🔒 Link Zoom Diatur Admin</span>
                    </div>

                    <div class="grid-2" style="gap:12px; margin-bottom:14px;">
                        <div>
                            <label class="form-label" style="font-size:11.5px;">Tautan Zoom Meeting <span style="color:#6344E8; font-weight:700;">(Read-Only · Diatur Admin)</span></label>
                            <input type="url" id="guru-sched-zoom-\${s.id}" class="form-input" value="\${s.zoomLink}" readonly disabled style="background:#F1F5F9; color:#64748B; cursor:not-allowed;">
                        </div>
                        <div>
                            <label class="form-label" style="font-size:11.5px;">Link Video YouTube Pembahasan Sesi</label>
                            <input type="url" id="guru-sched-yt-\${s.id}" class="form-input" value="\${s.youtubeLink || ''}" placeholder="https://www.youtube.com/watch?v=...">
                        </div>
                    </div>

                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                        <a href="\${s.zoomLink}" target="_blank" rel="noopener noreferrer" style="font-size:12px; font-weight:700; color:#6344E8; text-decoration:none;">
                            🔗 Buka Ruang Zoom (Admin) ↗
                        </a>
                        <button type="button" onclick="handleSaveGuruSchedule(\${s.id})" class="btn btn-primary" style="padding: 8px 18px; font-size:12px; font-weight:800;">
                            💾 Simpan Link YouTube
                        </button>
                    </div>
                </div>
            \`).join('');
        }
    }

    // 3. RENDER TAB "PROGRESS SISWA" (FILTER SESUAI KELAS AMPUAN + PROGRESS BAR NILAI KUIS + STATUS HADIR/TIDAK HADIR)
    const tbody = document.getElementById('guru-students-tbody');
    if (tbody) {
        const classStudents = state.studentProgress.filter(st => st.grade === fac.grade).slice();

        // Sertakan juga akun siswa yang sedang login jika kelasnya sama dengan kelas Fasilitator
        if (state.student && state.student.grade === fac.grade && state.student.name) {
            const alreadyListed = classStudents.some(st => st.username === state.student.username || st.name === state.student.name);
            if (!alreadyListed) {
                const completedCount = (typeof duolingoQuizState !== 'undefined' && duolingoQuizState.completedNodes)
                    ? Object.keys(duolingoQuizState.completedNodes).filter(k => k.startsWith(fac.grade === 'Kelas 4 SD' ? 'k4_' : (fac.grade === 'Kelas 6 SD' ? 'k6_' : 'k5_'))).length
                    : 1;
                const estScore = Math.min(100, Math.max(60, 70 + (completedCount * 5)));
                classStudents.unshift({
                    name: state.student.name + ' (Siswa Aktif)',
                    grade: state.student.grade,
                    username: state.student.username || 'siswa',
                    plan: state.student.plan || 'free',
                    completedQuizzes: completedCount,
                    totalQuizzes: 15,
                    avg: estScore,
                    attendanceStatus: state.student.plan === 'premium' ? 'Hadir' : 'Tidak Hadir',
                    liveAttendance: state.student.plan === 'premium' ? 'Hadir Sesi Terbaru' : 'Belum Ikut (Free)'
                });
            }
        }

        tbody.innerHTML = classStudents.map(st => {
            const scorePct = Math.max(0, Math.min(100, Math.round(st.avg)));
            const barColor = scorePct >= 85 ? '#10B981' : (scorePct >= 70 ? '#6344E8' : '#F59E0B');
            const isHadir = st.attendanceStatus === 'Hadir';
            const attendBadgeStyle = isHadir
                ? 'background:#ECFDF5; color:#059669; border:1px solid #A7F3D0;'
                : 'background:#FEF2F2; color:#DC2626; border:1px solid #FECACA;';
            const attendText = isHadir ? '✓ Hadir' : '✕ Tidak Hadir';

            return \`
                <tr>
                    <td>
                        <strong style="color:#18181B; display:block;">\${st.name}</strong>
                        <code style="font-size:11px; color:var(--text-muted);">@\${st.username}</code>
                    </td>
                    <td>
                        <span class="badge-pill \${st.plan === 'premium' ? 'badge-purple-soft' : 'badge-yellow'}" style="font-size:10px;">
                            \${st.plan.toUpperCase()}
                        </span>
                    </td>
                    <td>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <div style="flex:1; height:10px; background:#F1F5F9; border-radius:999px; overflow:hidden; min-width:120px;">
                                <div style="width:\${scorePct}%; height:100%; background:\${barColor}; border-radius:999px; transition: width 0.3s ease;"></div>
                            </div>
                            <span style="font-size:12px; font-weight:800; color:#18181B; min-width:36px;">\${scorePct}%</span>
                        </div>
                        <div style="font-size:11px; color:var(--text-muted); margin-top:4px;">
                            \${st.completedQuizzes || 0} / \${st.totalQuizzes || 15} modul kuis selesai
                        </div>
                    </td>
                    <td><strong style="font-size:14px; color:\${barColor};">\${scorePct}</strong></td>
                    <td>
                        <span class="badge-pill" style="font-size:11px; font-weight:800; \${attendBadgeStyle}">
                            \${attendText}
                        </span>
                        <div style="font-size:11px; color:var(--text-muted); margin-top:4px;">\${st.liveAttendance || ''}</div>
                    </td>
                </tr>
            \`;
        }).join('');
    }
}

// Simpan Link YouTube untuk Bab Materi tertentu (dari Panel Fasilitator -> langsung aktif di Dashboard Siswa!)
function handleSaveMateriYoutube(chapterId) {
    const inp = document.getElementById('guru-materi-yt-' + chapterId);
    const target = state.materiVideos.find(v => v.chapterId === chapterId);
    if (!inp || !target) return;

    let url = inp.value.trim();
    if (!url) {
        showToast('⚠️ Mohon masukkan URL YouTube yang valid terlebih dahulu.');
        return;
    }
    if (!/^https?:\\/\\//i.test(url)) {
        url = 'https://' + url;
        inp.value = url;
    }

    // Simpan ke variabel JS (Array of Objects state.materiVideos) & localStorage
    target.youtubeUrl = url;

    // Sinkronkan juga ke tabel verifikasi video di Panel Admin
    const labelTitle = target.grade + ' · ' + target.bab + ': ' + target.title;
    const existingVid = state.videoList.find(v => v.title === labelTitle);
    if (existingVid) {
        existingVid.url = url;
    } else {
        const nextId = state.videoList.length > 0 ? Math.max(...state.videoList.map(v => v.id)) + 1 : 1;
        state.videoList.unshift({
            id: nextId,
            title: labelTitle,
            grade: target.grade,
            host: target.host,
            url: url,
            verified: false
        });
    }

    saveToStorage();
    renderAdminPortal();
    showToast('✓ Link YouTube "' + target.title + '" disimpan! Tombol Video siswa kini langsung menuju link ini.');
}

// Simpan Link YouTube sesi Live Class (Link Zoom TIDAK diubah karena Read-Only / milik Admin)
function handleSaveGuruSchedule(schedId) {
    const ytInp = document.getElementById('guru-sched-yt-' + schedId);
    const s = state.liveSessions.find(x => x.id === schedId);
    if (s && ytInp) {
        let url = ytInp.value.trim();
        if (url && !/^https?:\\/\\//i.test(url)) {
            url = 'https://' + url;
            ytInp.value = url;
        }
        s.youtubeLink = url;
        saveToStorage();
        showToast('✓ Link Video YouTube untuk sesi #' + schedId + ' berhasil disimpan! (Link Zoom tetap diatur Admin)');
    }
}


/* =========================================================================
   PORTAL ADMIN (SUPER ADMINISTRATOR: 3 TABEL KENDALI)
   ========================================================================= */
function handleAdminLoginSubmit(event) {
    if (event) event.preventDefault();
    const email = document.getElementById('inp-admin-login-email').value.trim();
    if (email) {
        switchView('admin-dashboard');
        fetchAdminUsersFromSupabase();
        showToast('Selamat datang di Super Admin Mathverse!');
    }
}

function switchAdminSubTab(tab) {
    const pages = ['jadwal', 'video', 'users', 'laporan', 'banksoal'];
    pages.forEach(p => {
        const pageEl = document.getElementById('adm-subpage-' + p);
        const btnEl = document.getElementById('adm-tab-btn-' + p);
        if (p === tab) {
            if (pageEl) pageEl.style.display = 'block';
            if (btnEl) btnEl.classList.add('active');
        } else {
            if (pageEl) pageEl.style.display = 'none';
            if (btnEl) btnEl.classList.remove('active');
        }
    });
    if (tab === 'users' || tab === 'laporan') {
        fetchAdminUsersFromSupabase();
    }
    if (tab === 'laporan' && typeof renderAdminReportsTab === 'function') {
        renderAdminReportsTab();
    }
    if (tab === 'banksoal' && typeof handleAdminBankSoalGradeChange === 'function') {
        handleAdminBankSoalGradeChange();
    }
}

function handleAdminGradeSelectChange() {
    const gradeSel = document.getElementById('adm-input-grade');
    const hostSel = document.getElementById('adm-input-host');
    if (gradeSel && hostSel) {
        if (gradeSel.value === 'Kelas 4 SD') hostSel.value = 'Kak Mourin Aulia Renata';
        else if (gradeSel.value === 'Kelas 5 SD') hostSel.value = 'Kak Farhana Wahidiyah';
        else if (gradeSel.value === 'Kelas 6 SD') hostSel.value = 'Kak Rifalsya Dwi Putra S';
    }
}

function handleAdminCreateSchedule(event) {
    if (event) event.preventDefault();

    const grade = document.getElementById('adm-input-grade').value;
    const host = document.getElementById('adm-input-host').value;
    const sessionSlotEl = document.getElementById('adm-input-session-slot');
    const sessionSlot = sessionSlotEl ? sessionSlotEl.value : 'Sesi 1 / Minggu';
    const day = document.getElementById('adm-input-day').value.trim();
    const time = document.getElementById('adm-input-time').value.trim();
    const topic = document.getElementById('adm-input-topic').value.trim();
    const zoomEl = document.getElementById('adm-input-zoom');
    let zoomLink = zoomEl ? zoomEl.value.trim() : '';

    if (zoomLink && !/^https?:\\/\\//i.test(zoomLink)) {
        zoomLink = 'https://' + zoomLink;
    }
    if (!zoomLink) {
        zoomLink = 'https://zoom.us/j/mathverse-' + Date.now().toString().slice(-6);
    }

    const newId = state.liveSessions.length > 0 ? Math.max(...state.liveSessions.map(s => s.id)) + 1 : 1;
    state.liveSessions.push({
        id: newId,
        grade: grade,
        sessionSlot: sessionSlot,
        host: host,
        day: day,
        time: time,
        topic: topic,
        zoomLink: zoomLink,
        youtubeLink: ''
    });

    saveToStorage();
    renderAdminPortal();
    renderFacilitatorPortal();
    if (typeof renderLiveClassesByGrade === 'function') renderLiveClassesByGrade();
    showToast('✓ Jadwal Live Class (' + sessionSlot + ') & Link Zoom berhasil diterbitkan untuk ' + host + '!');
}

function handleAdminUpdateZoomLink(id) {
    const inp = document.getElementById('adm-edit-zoom-' + id);
    const s = state.liveSessions.find(x => x.id === id);
    if (!inp || !s) return;
    let url = inp.value.trim();
    if (!url) {
        showToast('⚠️ Link Zoom tidak boleh kosong.');
        return;
    }
    if (!/^https?:\\/\\//i.test(url)) {
        url = 'https://' + url;
        inp.value = url;
    }
    s.zoomLink = url;
    saveToStorage();
    renderAdminPortal();
    renderFacilitatorPortal();
    if (typeof renderLiveClassesByGrade === 'function') renderLiveClassesByGrade();
    showToast('✓ Link Zoom sesi "' + s.topic + '" berhasil diperbarui! Siswa kini langsung diarahkan ke link baru ini.');
}

function handleAdminDeleteSchedule(id) {
    if (confirm('Apakah Anda yakin ingin menghapus jadwal live ini?')) {
        state.liveSessions = state.liveSessions.filter(s => s.id !== id);
        saveToStorage();
        renderAdminPortal();
        renderFacilitatorPortal();
        if (typeof renderLiveClassesByGrade === 'function') renderLiveClassesByGrade();
        showToast('Jadwal berhasil dihapus!');
    }
}

function handleAdminVerifyVideo(id) {
    const v = state.videoList.find(x => x.id === id);
    if (v) {
        v.verified = !v.verified;
        saveToStorage();
        renderAdminPortal();
        showToast(v.verified ? '✓ Video ' + v.title + ' telah disetujui (ACC)!' : 'Status verifikasi video dibatalkan.');
    }
}

async function fetchAdminUsersFromSupabase() {
    try {
        const resp = await fetch('/api/admin-users', { cache: 'no-store' });
        if (!resp.ok) return;
        const data = await resp.json();
        if (data && data.configured && Array.isArray(data.users)) {
            state.users = data.users.map(p => ({
                id: p.id,
                name: p.name || 'Siswa',
                username: p.username || 'siswa',
                grade: p.grade || 'Kelas 5 SD',
                parentEmail: p.email || '-',
                plan: p.plan || 'free',
                xp: typeof p.xp === 'number' ? p.xp : 0,
                streak: typeof p.streak === 'number' ? p.streak : 1
            }));
            if (Array.isArray(data.transactions)) {
                state.transactions = data.transactions;
            }
            renderAdminPortal();
        }
    } catch (e) {
        console.warn('Could not load admin users from Supabase:', e);
    }
}

async function handleAdminToggleUserPremium(username) {
    const u = state.users.find(x => x.username === username);
    if (!u) return;

    const nextPlan = u.plan === 'premium' ? 'free' : 'premium';
    if (u.id) {
        try {
            const resp = await fetch('/api/admin-users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: u.id, plan: nextPlan })
            });
            if (!resp.ok) {
                showToast('❌ Gagal mengubah status paket di database Supabase.');
                return;
            }
        } catch (e) {
            showToast('❌ Error koneksi ke server Admin.');
            return;
        }
    }

    u.plan = nextPlan;
    if (username === state.student.username || (u.id && u.id === state.student.id)) {
        state.student.plan = u.plan;
    }
    renderAdminPortal();
    refreshAllUI();
    showToast('Status paket user ' + u.name + ' diubah menjadi ' + u.plan.toUpperCase() + '!');
}

/* =========================================================================
   LAPORAN PROGRES BULANAN KE EMAIL PESERTA (TAB 4 PORTAL ADMIN)
   - Mengirim laporan bulanan (XP, Streak, Paket, Catatan Fasilitator) ke email peserta
   - Mendukung kirim otomatis via /api/send-monthly-report (Brevo / Resend) + fallback Gmail
   ========================================================================= */
let adminReportLogs = [];
let currentPreviewStudentIdx = 0;

try {
    const savedLogs = localStorage.getItem('mv_report_logs_v1');
    if (savedLogs) {
        const parsed = JSON.parse(savedLogs);
        if (Array.isArray(parsed)) adminReportLogs = parsed;
    }
} catch (e) {}

function saveAdminReportLogs() {
    try {
        localStorage.setItem('mv_report_logs_v1', JSON.stringify(adminReportLogs.slice(0, 50)));
    } catch (e) {}
}

function getFacilitatorNameForGrade(grade) {
    if (grade === 'Kelas 4 SD') return 'Kak Mourin Aulia Renata (Fasilitator Kelas 4 SD)';
    if (grade === 'Kelas 6 SD') return 'Kak Rifalsya Dwi Putra S (Fasilitator Kelas 6 SD)';
    return 'Kak Farhana Wahidiyah (Fasilitator Kelas 5 SD)';
}

function getReportPeriodValue() {
    const el = document.getElementById('adm-report-period');
    return el ? el.value : 'Desember 2026';
}

function getReportCustomNote() {
    const el = document.getElementById('adm-report-note');
    return el ? el.value.trim() : '';
}

function buildReportNoteText(student, period) {
    const custom = getReportCustomNote();
    if (custom) return custom;
    return 'Ananda ' + (student.name || 'Siswa') + ' menunjukkan perkembangan belajar yang sangat baik pada periode ' + period + ' dengan capaian ' + (student.xp || 0) + ' XP dan streak ' + (student.streak || 1) + ' hari. Terus semangat berlatih kuis di Mathverse!';
}

function buildMailtoReportLink(student, period) {
    const email = student.parentEmail || student.email || '';
    const subject = 'Laporan Progres Belajar Mathverse - ' + (student.name || 'Siswa') + ' (' + period + ')';
    const note = buildReportNoteText(student, period);
    const fac = getFacilitatorNameForGrade(student.grade);
    const bodyText =
        'Yth. Orang Tua / Wali dari ' + (student.name || 'Siswa') + ',\\n\\n'
        + 'Berikut laporan progres belajar bulanan Mathverse periode ' + period + ':\\n'
        + '- Nama Peserta: ' + (student.name || '-') + '\\n'
        + '- Tingkat Kelas: ' + (student.grade || '-') + '\\n'
        + '- Paket Langganan: ' + ((student.plan || 'free').toUpperCase()) + '\\n'
        + '- Total XP Belajar: ' + (student.xp || 0) + ' XP\\n'
        + '- Streak Belajar: ' + (student.streak || 1) + ' Hari\\n\\n'
        + 'Catatan Fasilitator (' + fac + '):\\n'
        + note + '\\n\\n'
        + 'Salam hangat,\\nTim Super Admin Mathverse (https://mathverse-src.vercel.app)';
    // Langsung buka halaman Compose Gmail Web di Chrome (bukan Outlook!)
    return 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(email)
        + '&su=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(bodyText);
}

function buildBulkGmailReportLink(studentList, period) {
    const emails = studentList.map(u => u.parentEmail || u.email).filter(e => e && e.includes('@'));
    const subject = 'Laporan Progres Belajar Bulanan Mathverse (' + period + ')';
    const customNote = getReportCustomNote() || 'Terima kasih atas semangat belajar ananda bulan ini. Terus lanjutkan latihan soal dan Live Class di Mathverse agar makin mahir matematika!';
    const bodyText =
        'Yth. Bapak/Ibu Orang Tua & Peserta Mathverse,\\n\\n'
        + 'Berikut pemberitahuan laporan progres belajar bulanan Mathverse untuk periode ' + period + '.\\n\\n'
        + 'Catatan Tim Fasilitator Mathverse:\\n'
        + customNote + '\\n\\n'
        + 'Silakan pantau statistik XP, Streak, dan progres Quiz ananda secara langsung di dashboard:\\n'
        + 'https://mathverse-src.vercel.app\\n\\n'
        + 'Salam hangat,\\nTim Super Admin Mathverse';
    return 'https://mail.google.com/mail/?view=cm&fs=1&bcc=' + encodeURIComponent(emails.join(','))
        + '&su=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(bodyText);
}

function getFilteredReportStudents() {
    const filterEl = document.getElementById('adm-report-filter');
    const filterVal = filterEl ? filterEl.value : 'all';
    return state.users
        .map((u, idx) => ({ ...u, _idx: idx }))
        .filter(u => {
            if (!u.parentEmail || !u.parentEmail.includes('@')) return false;
            if (filterVal === 'premium') return u.plan === 'premium';
            if (filterVal === 'Kelas 4 SD' || filterVal === 'Kelas 5 SD' || filterVal === 'Kelas 6 SD') {
                return u.grade === filterVal;
            }
            return true;
        });
}

function hasSentReportFor(email, period) {
    return adminReportLogs.some(l => l.email === email && l.period === period && l.ok);
}

function showAdminReportBanner(htmlMsg, type) {
    const el = document.getElementById('adm-report-status-banner');
    if (!el) return;
    if (!htmlMsg) {
        el.style.display = 'none';
        el.innerHTML = '';
        return;
    }
    el.style.display = 'block';
    el.innerHTML = htmlMsg;
    if (type === 'success') {
        el.style.background = '#ECFDF5';
        el.style.color = '#065F46';
        el.style.border = '1px solid #A7F3D0';
    } else if (type === 'error') {
        el.style.background = '#FEF2F2';
        el.style.color = '#991B1B';
        el.style.border = '1px solid #FECACA';
    } else {
        el.style.background = '#FFFBEB';
        el.style.color = '#92400E';
        el.style.border = '1px solid #FDE68A';
    }
}

function renderAdminReportsTab() {
    const period = getReportPeriodValue();
    const periodBadge = document.getElementById('adm-report-period-badge');
    if (periodBadge) periodBadge.textContent = 'Periode: ' + period;

    const providerBadge = document.getElementById('adm-email-provider-badge');
    if (providerBadge) {
        if (appConfig.emailConfigured) {
            providerBadge.className = 'badge-pill badge-success';
            providerBadge.textContent = '✓ Email Server Aktif (' + (appConfig.emailProvider || 'API').toUpperCase() + ')';
        } else {
            providerBadge.className = 'badge-pill badge-purple-soft';
            providerBadge.textContent = '📧 Kirim Langsung via Gmail Web';
        }
    }

    const targets = getFilteredReportStudents();
    const countEl = document.getElementById('adm-report-target-count');
    if (countEl) countEl.textContent = targets.length + ' peserta dengan email valid siap dikirimi laporan (' + period + ')';

    const tbody = document.getElementById('table-admin-reports');
    if (tbody) {
        if (targets.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-muted); padding:16px;">Tidak ada peserta yang cocok dengan filter ini.</td></tr>';
        } else {
            tbody.innerHTML = targets.map(u => {
                const alreadySent = hasSentReportFor(u.parentEmail, period);
                const statusBadge = alreadySent
                    ? '<span class="badge-pill" style="background:#ECFDF5; color:#059669; border:1px solid #A7F3D0; font-size:10.5px; font-weight:800;">✓ Terkirim</span>'
                    : '<span class="badge-pill badge-yellow" style="font-size:10.5px;">Belum Dikirim</span>';

                return \`
                    <tr>
                        <td>
                            <strong style="color:#18181B; display:block;">\${u.name}</strong>
                            <span style="font-size:11px; color:var(--primary); font-weight:700;">\${u.grade}</span>
                        </td>
                        <td><code style="font-size:11.5px;">\${u.parentEmail}</code></td>
                        <td>
                            <div style="font-size:12px; font-weight:700; color:#18181B;">⚡ \${u.xp} XP · 🔥 \${u.streak} Hari</div>
                            <span class="badge-pill \${u.plan === 'premium' ? 'badge-purple-soft' : 'badge-yellow'}" style="font-size:9.5px; margin-top:2px;">\${(u.plan || 'free').toUpperCase()}</span>
                        </td>
                        <td>\${statusBadge}</td>
                        <td>
                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                <button type="button" onclick="openStudentReportPreview(\${u._idx})" class="btn btn-outline" style="padding:5px 10px; font-size:11px; font-weight:700;">
                                    👁️ Preview
                                </button>
                                <button type="button" onclick="sendSingleMonthlyReport(\${u._idx})" class="btn btn-primary" style="padding:5px 10px; font-size:11px; font-weight:800;">
                                    ✉️ Kirim
                                </button>
                            </div>
                        </td>
                    </tr>
                \`;
            }).join('');
        }
    }

    const histEl = document.getElementById('admin-report-history');
    const histCount = document.getElementById('adm-report-log-count');
    if (histCount) histCount.textContent = adminReportLogs.length + ' pengiriman tercatat';
    if (histEl) {
        if (adminReportLogs.length === 0) {
            histEl.innerHTML = 'Belum ada laporan bulanan yang dikirim. Klik "Preview" atau "Kirim" pada salah satu peserta di atas.';
        } else {
            histEl.innerHTML = adminReportLogs.slice(0, 10).map(l => \`
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding:10px 14px; background:#F8FAFC; border:1px solid #E4E4E7; border-radius:10px;">
                    <div>
                        <strong style="color:#18181B;">\${l.name}</strong> (<code style="font-size:11px;">\${l.email}</code>)
                        <span style="color:var(--text-muted);"> · Periode \${l.period}</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:8px;">
                        <span class="badge-pill" style="font-size:10px; font-weight:800; \${l.ok ? 'background:#ECFDF5; color:#059669; border:1px solid #A7F3D0;' : 'background:#FEF2F2; color:#DC2626; border:1px solid #FECACA;'}">
                            \${l.ok ? '✓ Terkirim (' + l.channel + ')' : '✕ Gagal'}
                        </span>
                        <span style="font-size:11px; color:var(--text-muted);">\${l.time}</span>
                    </div>
                </div>
            \`).join('');
        }
    }
}

function openStudentReportPreview(userIdx) {
    const u = state.users[userIdx] || state.users[0];
    if (!u) return;
    currentPreviewStudentIdx = userIdx;

    const period = getReportPeriodValue();
    const note = buildReportNoteText(u, period);
    const fac = getFacilitatorNameForGrade(u.grade);

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('email-preview-target', u.parentEmail || '-');
    setTxt('email-preview-subject-name', u.name || 'Peserta');
    setTxt('email-preview-period', period);
    setTxt('email-preview-period-2', period);
    setTxt('email-preview-student-name', u.name || 'Siswa');
    setTxt('email-preview-student-name-2', u.name || 'Siswa');
    setTxt('email-preview-grade', u.grade || 'Kelas 5 SD');
    setTxt('email-preview-xp-val', (u.xp || 0) + ' XP');
    setTxt('email-preview-streak-val', (u.streak || 1) + ' Hari 🔥');
    setTxt('email-preview-facilitator', fac);
    setTxt('email-preview-note', note);

    const planEl = document.getElementById('email-preview-plan-val');
    if (planEl) {
        planEl.className = 'badge-pill ' + (u.plan === 'premium' ? 'badge-purple-soft' : 'badge-yellow');
        planEl.textContent = u.plan === 'premium' ? 'PREMIUM ⭐' : 'FREE';
    }

    const gmailBtn = document.getElementById('email-preview-gmail-btn');
    if (gmailBtn) gmailBtn.href = buildMailtoReportLink(u, period);

    const modal = document.getElementById('modal-email-report');
    if (modal) modal.style.display = 'flex';
}

async function sendPreviewedMonthlyReport() {
    closeModal('modal-email-report');
    await sendSingleMonthlyReport(currentPreviewStudentIdx);
}

async function sendSingleMonthlyReport(userIdx) {
    const u = state.users[userIdx];
    if (!u || !u.parentEmail || !u.parentEmail.includes('@')) {
        showToast('⚠️ Alamat email peserta tidak valid.');
        return;
    }
    await executeSendMonthlyReports([u], false);
}

async function handleAdminSendBulkReports() {
    const targets = getFilteredReportStudents();
    if (targets.length === 0) {
        showToast('⚠️ Tidak ada peserta target untuk dikirimi laporan.');
        return;
    }
    await executeSendMonthlyReports(targets, true);
}

async function executeSendMonthlyReports(studentList, isBulk) {
    const period = getReportPeriodValue();
    const customNote = getReportCustomNote();
    const nowStr = formatReceiptDateWIB(new Date().toISOString());

    // Jika server email otomatis (Brevo/Resend) belum dipasang di Vercel,
    // langsung buka Gmail Web Compose di tab baru Chrome dengan tujuan, subjek & isi laporan sudah terisi otomatis!
    if (!appConfig.emailConfigured) {
        const gmailUrl = isBulk
            ? buildBulkGmailReportLink(studentList, period)
            : buildMailtoReportLink(studentList[0], period);

        window.open(gmailUrl, '_blank', 'noopener,noreferrer');

        studentList.forEach(u => {
            adminReportLogs.unshift({
                name: u.name,
                email: u.parentEmail,
                period: period,
                ok: true,
                channel: 'Gmail Web',
                time: nowStr
            });
        });
        saveAdminReportLogs();
        renderAdminReportsTab();
        showAdminReportBanner(
            '✓ <strong>Gmail Web dibuka di tab baru!</strong> '
            + (isBulk
                ? 'Semua ' + studentList.length + ' email peserta sudah terisi otomatis di kolom BCC — tinggal klik <strong>Kirim (Send)</strong> di Gmail!'
                : 'Email laporan untuk <strong>' + studentList[0].name + '</strong> (' + studentList[0].parentEmail + ') sudah terisi otomatis — tinggal klik <strong>Kirim (Send)</strong> di Gmail!'),
            'success'
        );
        showToast('📧 Membuka Gmail Web di tab baru — tinggal klik Send!');
        return;
    }

    const bulkBtn = document.getElementById('btn-adm-send-bulk');
    const origText = bulkBtn ? bulkBtn.innerHTML : '';
    if (bulkBtn) {
        bulkBtn.disabled = true;
        bulkBtn.innerHTML = '⏳ Mengirim Laporan Bulanan...';
    }

    try {
        const resp = await fetch('/api/send-monthly-report', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                period: period,
                customNote: customNote,
                students: studentList.map(u => ({
                    name: u.name,
                    email: u.parentEmail,
                    grade: u.grade,
                    plan: u.plan,
                    xp: u.xp,
                    streak: u.streak
                }))
            })
        });

        const data = await resp.json();

        if (resp.ok && data.configured) {
            (data.results || []).forEach(r => {
                adminReportLogs.unshift({
                    name: r.name,
                    email: r.email,
                    period: period,
                    ok: Boolean(r.ok),
                    channel: (data.provider || 'EMAIL').toUpperCase(),
                    time: nowStr
                });
            });
            saveAdminReportLogs();
            renderAdminReportsTab();
            showAdminReportBanner(
                '✓ <strong>' + data.sentCount + ' dari ' + data.totalCount + ' email laporan bulanan (' + period + ')</strong> berhasil dikirim langsung ke kotak masuk peserta via <strong>' + (data.provider || 'Email').toUpperCase() + '</strong>!',
                data.sentCount > 0 ? 'success' : 'error'
            );
            showToast('✉️ ' + data.sentCount + ' email laporan progres bulanan berhasil terkirim!');
        } else {
            const gmailUrl = isBulk
                ? buildBulkGmailReportLink(studentList, period)
                : buildMailtoReportLink(studentList[0], period);
            window.open(gmailUrl, '_blank', 'noopener,noreferrer');
            showToast('📧 Membuka Gmail Web di tab baru!');
        }
    } catch (err) {
        const gmailUrl = isBulk
            ? buildBulkGmailReportLink(studentList, period)
            : buildMailtoReportLink(studentList[0], period);
        window.open(gmailUrl, '_blank', 'noopener,noreferrer');
        showToast('📧 Membuka Gmail Web di tab baru!');
    } finally {
        if (bulkBtn) {
            bulkBtn.disabled = false;
            bulkBtn.innerHTML = origText;
        }
    }
}

function handleAdminSendAllMonthlyEmails() {
    switchAdminSubTab('laporan');
}

/* =========================================================================
   TAB 5 PORTAL ADMIN: BANK SOAL & SUMBER KURIKULUM MERDEKA (465 SOAL RESMI)
   Menampilkan seluruh bank soal dari window.MATHVERSE_CURRICULUM beserta link PDF resmi .go.id
   ========================================================================= */
function handleAdminBankSoalGradeChange() {
    const gradeEl = document.getElementById('adm-banksoal-grade');
    const chSel = document.getElementById('adm-banksoal-chapter');
    if (!gradeEl || !chSel) return;

    const grade = gradeEl.value;
    const all = window.MATHVERSE_CURRICULUM || {};
    const gradeData = all[grade];

    let opts = '<option value="all">Semua Bab (' + (gradeData ? gradeData.chapters.length : 0) + ' Bab)</option>';
    if (gradeData && Array.isArray(gradeData.chapters)) {
        gradeData.chapters.forEach(ch => {
            const qCount = ch.subChapters.reduce((sum, sc) => sum + sc.questions.length, 0);
            opts += '<option value="' + ch.id + '">' + ch.bab + ': ' + ch.title + ' (' + qCount + ' Soal)</option>';
        });
    }
    chSel.innerHTML = opts;
    renderAdminBankSoalTab();
}

function renderAdminBankSoalTab() {
    const gradeEl = document.getElementById('adm-banksoal-grade');
    const chSel = document.getElementById('adm-banksoal-chapter');
    const tbody = document.getElementById('table-admin-banksoal');
    if (!gradeEl || !tbody) return;

    const grade = gradeEl.value;
    const selectedCh = chSel ? chSel.value : 'all';
    const all = window.MATHVERSE_CURRICULUM || {};
    const gradeData = all[grade];

    // Update kartu sumber PDF resmi Kementerian Pendidikan sesuai kelas yang dipilih
    const srcMap = window.OFFICIAL_CURRICULUM_SOURCES || {};
    const srcInfo = srcMap[grade];
    if (srcInfo) {
        const titleEl = document.getElementById('adm-banksoal-source-title');
        const domEl = document.getElementById('adm-banksoal-source-domain');
        const linkEl = document.getElementById('adm-banksoal-source-link');
        if (titleEl) titleEl.textContent = srcInfo.bookTitle;
        if (domEl) domEl.textContent = srcInfo.publisher + ' · ' + srcInfo.domain;
        if (linkEl) linkEl.href = srcInfo.url;
    }

    if (!gradeData || !Array.isArray(gradeData.chapters)) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-muted); padding:16px;">Data bank soal tidak ditemukan.</td></tr>';
        return;
    }

    const chapters = selectedCh === 'all'
        ? gradeData.chapters
        : gradeData.chapters.filter(c => c.id === selectedCh);

    const rows = [];
    const letters = ['A', 'B', 'C', 'D'];
    let num = 1;

    chapters.forEach(ch => {
        ch.subChapters.forEach(sub => {
            sub.questions.forEach(raw => {
                const qText = Array.isArray(raw) ? raw[0] : raw.question;
                const opts = Array.isArray(raw) ? raw[1] : raw.options;
                const ansIdx = Array.isArray(raw) ? raw[2] : raw.correctIndex;
                const expText = Array.isArray(raw) ? raw[3] : raw.explanation;
                const optSummary = opts.map((o, i) => '<span style="display:inline-block; margin-right:8px; font-size:11.5px; color:' + (i === ansIdx ? '#059669; font-weight:800;' : '#52525B;') + '">' + letters[i] + '. ' + o + '</span>').join('');

                rows.push(
                    '<tr>'
                    + '<td style="font-weight:800; color:var(--text-muted);">' + (num++) + '</td>'
                    + '<td><span class="badge-pill badge-yellow" style="font-size:10px; margin-bottom:3px;">' + ch.bab + '</span><div style="font-size:12px; font-weight:800; color:#18181B;">' + ch.title + '</div><div style="font-size:11px; color:var(--primary); font-weight:700;">' + sub.code + '. ' + sub.title + '</div></td>'
                    + '<td><div style="font-size:12.5px; font-weight:700; color:#18181B; margin-bottom:4px;">' + qText + '</div><div>' + optSummary + '</div></td>'
                    + '<td><span class="badge-pill" style="background:#ECFDF5; color:#059669; border:1px solid #A7F3D0; font-size:11px; font-weight:800;">✓ ' + letters[ansIdx] + '. ' + opts[ansIdx] + '</span></td>'
                    + '<td style="font-size:11.5px; color:#52525B; line-height:1.45;">' + expText + '</td>'
                    + '</tr>'
                );
            });
        });
    });

    const showingEl = document.getElementById('adm-banksoal-showing-badge');
    if (showingEl) showingEl.textContent = 'Menampilkan ' + rows.length + ' soal (' + grade + ')';

    tbody.innerHTML = rows.join('');
}

function renderAdminPortal() {
    const countTag = document.getElementById('adm-count-schedules');
    if (countTag) countTag.textContent = state.liveSessions.length + ' Jadwal Aktif';

    const tbodySched = document.getElementById('table-admin-schedules');
    if (tbodySched) {
        tbodySched.innerHTML = state.liveSessions.map(s => \`
            <tr>
                <td><span class="badge-pill badge-yellow" style="font-size:10px;">\${s.grade}</span></td>
                <td>
                    <strong>\${s.day}</strong>
                    \${s.sessionSlot ? '<div style="font-size:11px; color:var(--primary); font-weight:700;">' + s.sessionSlot + '</div>' : ''}
                </td>
                <td><code>\${s.time}</code></td>
                <td>\${s.topic}</td>
                <td><strong>\${s.host}</strong></td>
                <td>
                    <div style="display:flex; align-items:center; gap:6px; min-width:210px;">
                        <input type="url" id="adm-edit-zoom-\${s.id}" class="form-input" value="\${s.zoomLink}" style="padding:5px 8px; font-size:11.5px; min-width:150px;">
                        <button type="button" onclick="handleAdminUpdateZoomLink(\${s.id})" class="btn btn-primary" style="padding:5px 10px; font-size:11px; white-space:nowrap;">Simpan</button>
                    </div>
                </td>
                <td>
                    <button type="button" onclick="handleAdminDeleteSchedule(\${s.id})" class="btn btn-outline" style="padding:4px 10px; font-size:11px; color:#DC2626; border-color:#FECACA;">
                        Hapus
                    </button>
                </td>
            </tr>
        \`).join('');
    }

    const tbodyVideo = document.getElementById('table-admin-videos');
    if (tbodyVideo) {
        tbodyVideo.innerHTML = state.videoList.map(v => \`
            <tr>
                <td><strong>\${v.title}</strong></td>
                <td><span class="badge-pill badge-yellow" style="font-size:10px;">\${v.grade}</span></td>
                <td>\${v.host}</td>
                <td><a href="\${v.url}" target="_blank" style="color:var(--primary); font-size:11.5px; text-decoration:none;">Buka YouTube ↗</a></td>
                <td>
                    <span class="badge-pill \${v.verified ? 'badge-success' : 'badge-yellow'}" style="font-size:10.5px;">
                        \${v.verified ? '✓ Terverifikasi (ACC)' : 'Menunggu Review'}
                    </span>
                </td>
                <td>
                    <button type="button" onclick="handleAdminVerifyVideo(\${v.id})" class="btn \${v.verified ? 'btn-outline' : 'btn-primary'}" style="padding:5px 12px; font-size:11px;">
                        \${v.verified ? 'Batalkan ACC' : 'ACC Video ✓'}
                    </button>
                </td>
            </tr>
        \`).join('');
    }

    const tbodyUsers = document.getElementById('table-admin-users');
    if (tbodyUsers) {
        tbodyUsers.innerHTML = state.users.map(u => \`
            <tr>
                <td><strong>\${u.name}</strong></td>
                <td><code>@\${u.username}</code></td>
                <td>\${u.grade}</td>
                <td>\${u.parentEmail}</td>
                <td>
                    <span class="badge-pill \${u.plan === 'premium' ? 'badge-purple-soft' : 'badge-yellow'}" style="font-size:10.5px;">
                        \${u.plan === 'premium' ? 'PREMIUM ⭐' : 'FREE'}
                    </span>
                </td>
                <td><strong>\${u.xp} XP</strong></td>
                <td>
                    <button type="button" onclick="handleAdminToggleUserPremium('\${u.username}')" class="btn \${u.plan === 'premium' ? 'btn-outline' : 'btn-yellow'}" style="padding:5px 12px; font-size:11px; font-weight:800;">
                        \${u.plan === 'premium' ? 'Turunkan ke Free' : 'ACC Jadi Premium ⭐'}
                    </button>
                </td>
            </tr>
        \`).join('');
    }

    // Render Tabel Riwayat Transaksi Payment Gateway Xendit (PENDING -> PAID via Webhook)
    const tbodyTx = document.getElementById('table-admin-transactions');
    if (tbodyTx) {
        if (!Array.isArray(state.transactions) || state.transactions.length === 0) {
            tbodyTx.innerHTML = '<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:16px;">Belum ada transaksi Xendit tercatat.</td></tr>';
        } else {
            tbodyTx.innerHTML = state.transactions.map(tx => {
                const st = (tx.status || 'PENDING').toUpperCase();
                const isPaid = st === 'PAID' || st === 'SETTLED';
                const badgeStyle = isPaid
                    ? 'background:#ECFDF5; color:#059669; border:1px solid #A7F3D0;'
                    : (st === 'EXPIRED'
                        ? 'background:#FEF2F2; color:#DC2626; border:1px solid #FECACA;'
                        : 'background:#FFFBEB; color:#B45309; border:1px solid #FDE68A;');
                const statusText = isPaid ? '✓ PAID' : (st === 'EXPIRED' ? '✕ EXPIRED' : '⏳ PENDING');
                const methodLabel = [tx.payment_method, tx.payment_channel].filter(Boolean).join(' · ') || '-';
                const nominal = 'Rp ' + Number(tx.amount || 50000).toLocaleString('id-ID');
                return \`
                    <tr>
                        <td><code style="font-size:11px; font-weight:700;">\${tx.external_id}</code></td>
                        <td>
                            <strong>\${tx.student_name || 'Siswa'}</strong>
                            <div style="font-size:11px; color:var(--text-muted);">\${tx.email || '-'}</div>
                        </td>
                        <td><strong style="color:var(--primary);">\${nominal}</strong></td>
                        <td style="font-size:12px;">\${methodLabel}</td>
                        <td><span class="badge-pill" style="font-size:10.5px; font-weight:800; \${badgeStyle}">\${statusText}</span></td>
                        <td style="font-size:11.5px; color:var(--text-muted);">\${formatReceiptDateWIB(tx.paid_at || tx.created_at)}</td>
                    </tr>
                \`;
            }).join('');
        }
    }

    if (typeof renderAdminReportsTab === 'function') {
        renderAdminReportsTab();
    }
}


/* =========================================================================
   MODAL UTILITIES & TOAST BANNER
   ========================================================================= */
function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.style.display = 'none';
}

function openForgotModal() {
    const el = document.getElementById('modal-forgot');
    if (el) el.style.display = 'flex';
}

async function handleForgotSubmit() {
    const ident = document.getElementById('inp-forgot-ident');
    const email = ident ? ident.value.trim().toLowerCase() : '';
    if (!email) return;

    if (!supabaseClient) {
        showToast('⚠️ Supabase belum dikonfigurasi di Vercel.');
        return;
    }

    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin
    });
    closeModal('modal-forgot');
    if (error) {
        showToast('❌ Gagal mengirim email reset: ' + translateAuthError(error));
    } else {
        showToast('✉️ Link reset kata sandi sungguhan telah dikirim ke ' + email + '. Cek Inbox / Spam!');
    }
}

let toastTimer = null;
function showToast(msg, icon) {
    const banner = document.getElementById('toast-banner');
    const msgEl = document.getElementById('toast-message');
    const iconEl = document.getElementById('toast-icon');
    if (!banner || !msgEl) return;

    if (icon && iconEl) iconEl.textContent = icon;
    msgEl.innerHTML = msg;
    banner.style.display = 'flex';

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        banner.style.display = 'none';
    }, 4500);
}


/* =========================================================================
   INITIALIZATION UPON DOM LOAD
   ========================================================================= */
document.addEventListener('DOMContentLoaded', async () => {
    loadFromStorage();
    let initialView = 'landing';
    const rawHash = window.location.hash || '';
    const isOAuthCallback = rawHash.includes('access_token=') || rawHash.includes('refresh_token=') || (window.location.search || '').includes('code=');
    const hash = isOAuthCallback ? '' : rawHash.replace('#/', '').replace('#', '');
    const pathname = window.location.pathname.toLowerCase();

    if (pathname.includes('admin') || hash === 'admin' || hash === 'admin-dashboard') {
        initialView = 'admin-login';
    } else if (hash && allViews.includes(hash)) {
        initialView = hash;
    }

    // Jangan ubah URL hash sebelum Supabase selesai membaca token Google OAuth!
    switchView(initialView, true);
    refreshAllUI();

    if (isOAuthCallback) {
        showToast('🔄 Menyelesaikan masuk dengan akun Google...');
    }

    await initBackend();
    if (pathname.includes('admin') || hash === 'admin' || hash === 'admin-dashboard') {
        fetchAdminUsersFromSupabase();
    }
});
</script>
`;
