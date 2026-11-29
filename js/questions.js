// ID jawaban dibuat stabil agar pengacakan pilihan tidak memengaruhi penilaian.
window.PHISHING_QUESTIONS = [
  {
    id: "q1",
    question: "Apa yang dimaksud dengan phishing melalui email?",
    options: [
      { id: "q1a", text: "Pengarsipan pesan secara otomatis" },
      { id: "q1b", text: "Penipuan yang menyamar sebagai pihak tepercaya untuk memperoleh data atau mendorong tindakan berisiko" },
      { id: "q1c", text: "Pembaruan aplikasi email" },
      { id: "q1d", text: "Pengiriman dokumen yang sudah diverifikasi" }
    ],
    correctId: "q1b"
  },
  {
    id: "q2",
    question: "Email mengaku dari sekolah dan mendesak Anda mengisi kata sandi. Tindakan yang tepat adalah ...",
    options: [
      { id: "q2a", text: "Segera mengisi agar akun tetap aktif" },
      { id: "q2b", text: "Meneruskan pesan ke semua teman" },
      { id: "q2c", text: "Menghubungi pihak sekolah melalui kontak resmi yang sudah diketahui" },
      { id: "q2d", text: "Membalas dengan kode OTP" }
    ],
    correctId: "q2c"
  },
  {
    id: "q3",
    question: "Saat memeriksa email, bagian yang perlu diperiksa bersama-sama adalah ...",
    options: [
      { id: "q3a", text: "Alamat pengirim, isi permintaan, dan alamat tujuan tautan" },
      { id: "q3b", text: "Warna latar belakang saja" },
      { id: "q3c", text: "Ukuran logo saja" },
      { id: "q3d", text: "Panjang tanda tangan saja" }
    ],
    correctId: "q3a"
  },
  {
    id: "q4",
    question: "Cara memeriksa tautan sebelum mengunjunginya adalah ...",
    options: [
      { id: "q4a", text: "Langsung membuka dan mencoba login" },
      { id: "q4b", text: "Mengirimkannya ke semua teman" },
      { id: "q4c", text: "Menilai dari tulisan tombol saja" },
      { id: "q4d", text: "Melihat alamat tujuan tanpa membukanya dan mencocokkannya dengan sumber resmi" }
    ],
    correctId: "q4d"
  },
  {
    id: "q5",
    question: "Fungsi VirusTotal dalam kegiatan ini adalah ...",
    options: [
      { id: "q5a", text: "Menjamin semua tautan aman" },
      { id: "q5b", text: "Menggantikan semua pemeriksaan pengirim" },
      { id: "q5c", text: "Membantu melihat indikasi ancaman dari hasil analisis berbagai penyedia keamanan" },
      { id: "q5d", text: "Memulihkan seluruh akun yang diambil alih" }
    ],
    correctId: "q5c"
  },
  {
    id: "q6",
    question: "Jika VirusTotal tidak menunjukkan deteksi ancaman, Anda sebaiknya ...",
    options: [
      { id: "q6a", text: "Menganggap tautan pasti aman" },
      { id: "q6b", text: "Tetap memverifikasi pengirim, alamat tujuan, dan konteks pesan" },
      { id: "q6c", text: "Langsung memasukkan kata sandi" },
      { id: "q6d", text: "Mengabaikan semua tanda mencurigakan" }
    ],
    correctId: "q6b"
  },
  {
    id: "q7",
    question: "Tautan mana yang perlu dihindari untuk dikirim ke pemindai URL publik?",
    options: [
      { id: "q7a", text: "Halaman informasi publik" },
      { id: "q7b", text: "Halaman utama situs yang disiapkan panitia" },
      { id: "q7c", text: "URL latihan publik tanpa data pribadi" },
      { id: "q7d", text: "Tautan pemulihan kata sandi yang berisi token pribadi" }
    ],
    correctId: "q7d"
  },
  {
    id: "q8",
    question: "Jika baru membuka tautan mencurigakan dan belum mengisi data atau menjalankan berkas, langkah awal adalah ...",
    options: [
      { id: "q8a", text: "Menutup halaman, menghentikan interaksi, dan memeriksa apakah ada unduhan" },
      { id: "q8b", text: "Mencoba login untuk memastikan" },
      { id: "q8c", text: "Memasukkan OTP" },
      { id: "q8d", text: "Membagikan tautan agar orang lain mencoba" }
    ],
    correctId: "q8a"
  },
  {
    id: "q9",
    question: "Jika kata sandi sudah dimasukkan pada situs yang diduga palsu, Anda sebaiknya ...",
    options: [
      { id: "q9a", text: "Menunggu tanpa tindakan" },
      { id: "q9b", text: "Mengirim kata sandi kepada teman" },
      { id: "q9c", text: "Mengganti kata sandi melalui layanan resmi dari perangkat tepercaya, memeriksa sesi, dan melaporkan kejadian" },
      { id: "q9d", text: "Membalas email pengirim" }
    ],
    correctId: "q9c"
  },
  {
    id: "q10",
    question: "Jika berkas mencurigakan sudah dijalankan, langkah awal yang tepat adalah ...",
    options: [
      { id: "q10a", text: "Meneruskan pekerjaan seperti biasa" },
      { id: "q10b", text: "Menghentikan penggunaan, memutus koneksi jaringan, dan meminta bantuan guru atau pengelola TI" },
      { id: "q10c", text: "Membagikan berkas ke teman" },
      { id: "q10d", text: "Menghapus bukti pesan sebelum melapor" }
    ],
    correctId: "q10b"
  }
];
