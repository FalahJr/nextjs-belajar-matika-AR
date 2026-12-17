import type { PracticeShortQuestion } from '../../types/quiz'

/**
 * Soal isian Level 1 versi lama (sebelum revisi klien Des 2026 mengubahnya jadi pilihan ganda).
 * Hanya dipakai tes untuk menjaga pemeriksa jawaban isian (shortAnswer.ts) tetap teruji.
 */
export const SHORT_QUESTIONS: PracticeShortQuestion[] = [
  {
    id: 'latihan-1-1',
    kind: 'short',
    level: 'LOTS',
    question:
      'Rafa dan teman-temannya memesan sebuah pizza yang dipotong menjadi 8 bagian sama besar. Rafa makan 1 potong pizza. Tulislah bagian pizza yang dimakan Rafa dalam bentuk pecahan biasa!',
    hint: 'Contoh penulisan pecahan: 3/4',
    answer: '1/8',
    accept: { numbers: [{ value: '1/8', form: 'fraction' }] },
    explanation:
      'Pizza dibagi 8 bagian sama besar, jadi penyebutnya 8. Rafa makan 1 bagian, jadi pembilangnya 1. Jadi, bagian pizza yang dimakan Rafa adalah 1/8.',
  },
  {
    id: 'latihan-1-2',
    kind: 'short',
    level: 'LOTS',
    question:
      'Ibu Guru punya 2 batang cokelat yang sama besar. Cokelat pertama dibagi menjadi 6 bagian sama besar. Cokelat kedua dibagi menjadi 3 bagian sama besar. Putu mendapat 2 potong cokelat pertama. Karel mendapat 1 potong cokelat kedua. Putu berkata, “Bagianku lebih banyak karena aku mendapat 2 potong.” Benarkah pendapat Putu? Jelaskan dengan pecahan biasa!',
    hint: 'Tulis jawabanmu dalam satu kalimat singkat, misalnya: “Pendapat Putu …”',
    answer: 'Pendapat Putu salah. Bagian Putu dan Karel sama banyak.',
    accept: {
      keywords: [['salah'], ['tidak', 'benar'], ['sama', 'banyak']],
      reject: ['tidak sama', 'tidak salah', 'bukan salah'],
    },
    explanation:
      'Bagian Putu adalah 2/6. Bagian Karel adalah 1/3. Bagi pembilang dan penyebut 2/6 dengan 2, hasilnya 1/3. Jadi, 2/6 = 1/3. Bagian cokelat Putu dan Karel sama banyak.',
  },
  {
    id: 'latihan-1-3',
    kind: 'short',
    level: 'LOTS',
    question:
      'Ibu membuat satu loyang kue. Sebanyak 2/8 bagian diberikan kepada tetangga. Sebanyak 3/8 bagian diberikan kepada saudara. Berapa bagian kue yang sudah diberikan Ibu?',
    answer: '5/8 bagian',
    accept: { numbers: [{ value: '5/8' }] },
    explanation:
      'Penyebutnya sama (8), jadi jumlahkan pembilangnya saja. 2/8 + 3/8 = 5/8. Penyebut tetap 8.',
  },
  {
    id: 'latihan-1-4',
    kind: 'short',
    level: 'LOTS',
    question:
      'Raka membeli donat untuk dibagikan di kelas. Donat yang dibawa ada 5 donat utuh dan tiga per empat bagian donat. Tulislah banyak donat yang dibawa Raka dalam bentuk pecahan campuran!',
    hint: 'Contoh penulisan pecahan campuran: 2 1/3',
    answer: '5 3/4',
    accept: { numbers: [{ value: '5 3/4', form: 'mixed' }] },
    explanation:
      'Donat utuh ada 5, ini adalah bilangan bulatnya. Sisanya tiga per empat, ditulis 3/4. Gabungkan: 5 3/4.',
  },
  {
    id: 'latihan-1-5',
    kind: 'short',
    level: 'LOTS',
    question:
      'Yohana adalah atlet lompat jauh. Hasil 3 kali lompatannya adalah 2 3/4 m, 3 1/2 m, dan 2 7/8 m. Dina berkata, “Lompatan terjauh Yohana adalah lompatan ketiga karena 7/8 lebih besar daripada 3/4 dan 1/2.” Lompatan mana yang paling jauh?',
    hint: 'Boleh ditulis panjang lompatannya atau lompatan ke berapa.',
    answer: '3 1/2 m (lompatan kedua)',
    accept: {
      numbers: [{ value: '3 1/2' }],
      keywords: [['kedua'], ['ke 2']],
    },
    explanation:
      'Lihat bilangan bulatnya dulu: 2, 3, dan 2. Bilangan bulat 3 paling besar, jadi 3 1/2 m paling jauh. Pendapat Dina kurang tepat karena ia hanya melihat pecahannya, tidak melihat bilangan bulatnya.',
  },
  {
    id: 'latihan-1-6',
    kind: 'short',
    level: 'LOTS',
    question: 'Ibu punya 2 1/2 kg tepung. Ibu membeli lagi 1 1/4 kg tepung. Berapa kg jumlah tepung Ibu sekarang?',
    answer: '3 3/4 kg',
    accept: { numbers: [{ value: '3 3/4' }] },
    explanation:
      'Tulis soalnya: 2 1/2 + 1 1/4. Samakan penyebut menjadi 4: 2 1/2 = 2 2/4. Jumlahkan: 2 2/4 + 1 1/4 = 3 3/4.',
  },
  {
    id: 'latihan-1-7',
    kind: 'short',
    level: 'LOTS',
    question:
      'Ibu membeli sebatang cokelat yang terbagi menjadi 10 bagian sama besar. Adik makan 3 bagian. Di dalam toples ada 100 biskuit, dan 25 biskuit di antaranya diberi selai cokelat. Tulislah dalam bentuk desimal:\na. Bagian cokelat yang dimakan Adik (3/10)\nb. Bagian biskuit yang diberi selai cokelat (25/100)',
    hint: 'Tulis kedua jawaban, misalnya: a. … b. …',
    answer: 'a. 0,3  b. 0,25',
    accept: {
      numbers: [
        { value: '0,3', form: 'decimal' },
        { value: '0,25', form: 'decimal' },
      ],
    },
    explanation:
      'a. 3/10: penyebutnya 10, jadi ada 1 angka di belakang koma. 3/10 = 0,3. b. 25/100: penyebutnya 100, jadi ada 2 angka di belakang koma. 25/100 = 0,25.',
  },
  {
    id: 'latihan-1-8',
    kind: 'short',
    level: 'LOTS',
    question:
      'Ibu membuat kue dan memerlukan 0,5 kg tepung terigu. Ibu juga memerlukan 0,25 kg gula pasir. Berapa kilogram jumlah tepung dan gula yang Ibu perlukan seluruhnya?',
    answer: '0,75 kg',
    accept: { numbers: [{ value: '0,75' }] },
    explanation:
      'Diketahui: tepung 0,5 kg dan gula 0,25 kg. Jumlah = 0,50 + 0,25 = 0,75 kg. Jadi, tepung dan gula seluruhnya 0,75 kg.',
  },
  {
    id: 'latihan-1-9',
    kind: 'short',
    level: 'LOTS',
    question:
      'Pak Budi punya 6,5 kg pupuk. Sebanyak 2,25 kg dipakai untuk tanaman bayam dan 1,5 kg dipakai untuk tanaman cabai. Berapa kilogram pupuk Pak Budi yang tersisa?',
    answer: '2,75 kg',
    accept: { numbers: [{ value: '2,75' }] },
    explanation:
      'Pupuk yang dipakai = 2,25 + 1,5 = 3,75 kg. Pupuk yang tersisa = 6,5 − 3,75 = 2,75 kg. Jadi, pupuk yang tersisa 2,75 kg.',
  },
  {
    id: 'latihan-1-10',
    kind: 'short',
    level: 'LOTS',
    question:
      'Di sebuah sekolah, ada 100 siswa yang menyukai pelajaran Bahasa Indonesia. Sebanyak 40 siswa di antaranya sedang mengikuti pelajaran olahraga. Tulislah banyak siswa yang mengikuti olahraga dalam bentuk persen!',
    hint: 'Contoh penulisan persen: 25%',
    answer: '40%',
    accept: { numbers: [{ value: '40' }] },
    explanation: '40 dari 100 siswa sama dengan 40/100. Per seratus ditulis persen, jadi 40/100 = 40%.',
  },
]
