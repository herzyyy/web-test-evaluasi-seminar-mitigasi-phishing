// ID jawaban dibuat stabil agar pengacakan pilihan tidak memengaruhi penilaian.
window.PHISHING_QUESTIONS = {
  pretest: [
    {
      id: "pre1",
      question: 'Seorang staf administrasi menerima email mengatasnamakan "Bagian Keuangan Pusat" yang menyebutkan nama lengkap, jabatan, serta divisi kerjanya dengan tepat, lalu meminta transfer pembayaran vendor segera. Mengapa email tersebut tetap berpotensi sebagai serangan phishing meskipun data penerimanya akurat?',
      options: [
        { id: "pre1a", text: "Karena sistem email kantor tidak memiliki fitur filter spam otomatis" },
        { id: "pre1b", text: "Karena pelaku menggunakan domain resmi perusahaan untuk mengirim tagihan" },
        { id: "pre1c", text: "Karena dalam spear phishing, pelaku mengumpulkan data target terlebih dahulu untuk membangun kepercayaan palsu" },
        { id: "pre1d", text: "Karena setiap email yang berkaitan dengan transaksi keuangan pasti merupakan penipuan" }
      ],
      correctId: "pre1c"
    },
    {
      id: "pre2",
      question: "Kamu menerima email dari admin@kemdikbud-bantuan.id yang mengabarkan bahwa akun belajar siswa akan diblokir permanen dalam waktu 2 jam apabila tidak segera memperbarui kata sandi melalui tautan terlampir. Tindakan paling logis yang harus dilakukan adalah...",
      options: [
        { id: "pre2a", text: "Segera mengeklik tautan tersebut sebelum batas waktu 2 jam berakhir agar akun aman" },
        { id: "pre2b", text: "Menghubungi operator atau admin resmi sekolah melalui kontak terpisah untuk memverifikasi kebenaran informasi" },
        { id: "pre2c", text: "Membalas email tersebut untuk menanyakan alasan pemblokiran akun" },
        { id: "pre2d", text: "Meneruskan email ke grup kelas agar teman-teman lain ikut memperbarui akunnya" }
      ],
      correctId: "pre2b"
    },
    {
      id: "pre3",
      question: "Sebuah email undangan rapat dari hrd@perusahaan-mitra.co memiliki logo instansi yang rapi dan tanda tangan jabatan lengkap, tetapi tautan lampiran rapat mengarah ke bit.ly/rapat-q4-login dan meminta pengguna memasukkan akun email kantor. Indikator utama yang membuktikan pesan ini berbahaya adalah...",
      options: [
        { id: "pre3a", text: "Penggunaan format undangan rapat yang dikirim di luar jam kerja" },
        { id: "pre3b", text: "Adanya logo perusahaan dan tanda tangan jabatan pada bagian bawah pesan" },
        { id: "pre3c", text: "Tidak adanya nomor telepon pribadi pengirim di dalam isi email" },
        { id: "pre3d", text: "Ketidaksesuaian identitas pengirim dengan penggunaan pemendek tautan yang menyembunyikan domain asli serta permintaan kredensial" }
      ],
      correctId: "pre3d"
    },
    {
      id: "pre4",
      question: "Di dalam isi email tertera tulisan tautan https://portal.sekolah.sch.id/nilai, namun saat kursor diarahkan (hover) ke atas tulisan tersebut tanpa diklik, muncul alamat tujuan https://portal-sekolah-sch.id.login-auth.xyz. Apa arti teknis dari perbedaan tersebut?",
      options: [
        { id: "pre4a", text: "Teks yang ditampilkan hanya kamuflase, sedangkan alamat tujuan sebenarnya mengarah ke domain asing yang mencurigakan" },
        { id: "pre4b", text: "Situs sekolah sedang dialihkan sementara ke server cadangan karena perawatan sistem" },
        { id: "pre4c", text: "Tautan tersebut aman dibuka karena menyertakan nama sekolah di bagian depan alamatnya" },
        { id: "pre4d", text: "Peramban mengalami gangguan tampilan sehingga mengubah akhiran domain secara otomatis" }
      ],
      correctId: "pre4a"
    },
    {
      id: "pre5",
      question: "Sebelum membuka tautan dokumen lampiran yang mencurigakan, seorang staf memeriksa alamat URL tersebut melalui layanan VirusTotal. Apa sebenarnya yang dilakukan oleh sistem VirusTotal?",
      options: [
        { id: "pre5a", text: "Menghapus virus secara otomatis dari komputer pengirim email" },
        { id: "pre5b", text: "Memblokir alamat email pelaku agar tidak bisa mengirim pesan lagi" },
        { id: "pre5c", text: "Memeriksa reputasi URL menggunakan puluhan mesin pemindai keamanan dan basis data antivirus secara bersamaan" },
        { id: "pre5d", text: "Mengenkripsi tautan tersebut agar aman dibuka di peramban mana pun" }
      ],
      correctId: "pre5c"
    },
    {
      id: "pre6",
      question: "Hasil pemindaian sebuah tautan baru di VirusTotal menunjukkan status 0/94 security vendors flagged this URL as malicious (tidak ada deteksi ancaman). Namun, saat halaman dibuka, situs langsung meminta username dan password email kantor. Kesimpulan paling tepat adalah...",
      options: [
        { id: "pre6a", text: "Halaman tersebut dijamin aman untuk login karena lolos dari 94 mesin keamanan" },
        { id: "pre6b", text: "Tautan tetap berpotensi berbahaya karena situs phishing yang baru dibuat sering kali belum terdeteksi oleh basis data pemindai" },
        { id: "pre6c", text: "Pengguna boleh memasukkan kata sandi selama menggunakan mode penyamaran (Incognito)" },
        { id: "pre6d", text: "Hasil VirusTotal keliru sehingga tautan harus dipindai ulang sebanyak tiga kali" }
      ],
      correctId: "pre6b"
    },
    {
      id: "pre7",
      question: "Mengapa tautan pemulihan kata sandi pribadi seperti https://mail.kantor.com/reset?token=89a7f6d5e4c3 tidak boleh dimasukkan ke pemindai publik seperti VirusTotal?",
      options: [
        { id: "pre7a", text: "Karena pemindai publik hanya menerima alamat situs yang berakhiran .com atau .id" },
        { id: "pre7b", text: "Karena tautan dengan tanda tanya (?) akan menyebabkan kesalahan sistem pada server" },
        { id: "pre7c", text: "Karena pemeriksaan tautan resmi kantor memerlukan izin tertulis dari penyedia internet" },
        { id: "pre7d", text: "Karena URL yang dikirim ke versi publik VirusTotal dapat diakses oleh komunitas keamanan global, sehingga token reset bisa disalahgunakan" }
      ],
      correctId: "pre7d"
    },
    {
      id: "pre8",
      question: "Kamu tidak sengaja mengeklik tautan dari email mencurigakan, halaman web sempat terbuka kosong selama 2 detik, lalu kamu sadar itu jebakan sebelum sempat mengetik data apa pun. Tindakan awal yang paling tepat adalah...",
      options: [
        { id: "pre8a", text: "Segera menutup tab halaman tersebut, menghentikan interaksi, dan memeriksa riwayat unduhan di peramban" },
        { id: "pre8b", text: "Mencoba memasukkan email cadangan untuk mengecek apakah situs tersebut asli atau palsu" },
        { id: "pre8c", text: "Membiarkan tab tetap terbuka sambil menjalankan pemindaian internet" },
        { id: "pre8d", text: "Menghapus seluruh riwayat penjelajahan (browsing history) agar tidak terlacak" }
      ],
      correctId: "pre8a"
    },
    {
      id: "pre9",
      question: "Seorang teman panik karena baru saja memasukkan email dan password akun sekolahnya di halaman login palsu. Urutan tindakan pemulihan yang paling tepat adalah...",
      options: [
        { id: "pre9a", text: "Menunggu notifikasi dari pihak sekolah terlebih dahulu sebelum mengubah pengaturan apa pun" },
        { id: "pre9b", text: "Mengganti kata sandi melalui situs palsu tadi menggunakan kombinasi huruf dan angka yang lebih rumit" },
        { id: "pre9c", text: "Mengganti kata sandi lewat situs resmi dari perangkat aman, mengeluarkan semua sesi aktif, dan melaporkan kejadian" },
        { id: "pre9d", text: "Menonaktifkan koneksi Wi-Fi selama 24 jam agar akun tidak bisa diakses oleh pelaku" }
      ],
      correctId: "pre9c"
    },
    {
      id: "pre10",
      question: "Staf administrasi mengunduh lampiran Invoice_Tagihan.pdf.exe dari email asing dan langsung mengekliknya dua kali, lalu muncul jendela hitam berkedip sebentar di layar. Langkah darurat pertama yang wajib dilakukan adalah...",
      options: [
        { id: "pre10a", text: "Mengeklik ulang berkas tersebut untuk memastikan apakah dokumen tagihan bisa terbuka" },
        { id: "pre10b", text: "Segera memutus koneksi internet/jaringan perangkat agar program berbahaya tidak terhubung ke server pelaku atau menyebar ke komputer lain" },
        { id: "pre10c", text: "Mengirimkan berkas tersebut ke rekan kerja untuk dicoba dibuka di komputer lain" },
        { id: "pre10d", text: "Mengubah nama ekstensi berkas dari .exe menjadi .pdf agar aman dibaca" }
      ],
      correctId: "pre10b"
    }
  ],
  posttest: [
    {
      id: "post1",
      question: "Pelaku mengirimkan pemberitahuan bahwa kapasitas penyimpanan Google Drive hampir penuh dengan tampilan antarmuka yang dibuat persis seperti notifikasi resmi Google, lalu mengarahkan pengguna ke halaman login tiruan. Tujuan utama dari skenario serangan ini adalah...",
      options: [
        { id: "post1a", text: "Membantu pengguna membersihkan berkas lama yang memenuhi ruang penyimpanan" },
        { id: "post1b", text: "Mencuri kredensial login akun korban melalui tampilan halaman palsu yang menyerupai layanan asli" },
        { id: "post1c", text: "Menguji kecepatan respons pengguna dalam membaca pemberitahuan sistem" },
        { id: "post1d", text: "Memindahkan seluruh dokumen korban ke server penyimpanan publik secara otomatis" }
      ],
      correctId: "post1b"
    },
    {
      id: "post2",
      question: "Saat jam sibuk, bagian tata usaha menerima email mengatasnamakan kepala sekolah yang meminta dikirimkan salinan daftar gaji guru segera karena sedang rapat mendadak di dinas pendidikan. Respons paling aman sebelum mengirim dokumen adalah...",
      options: [
        { id: "post2a", text: "Langsung membalas email dengan melampirkan dokumen agar tidak menghambat rapat pimpinan" },
        { id: "post2b", text: "Mengirimkan dokumen tanpa kata sandi supaya lebih mudah dibuka oleh kepala sekolah" },
        { id: "post2c", text: "Membalas email tersebut untuk menanyakan nama ruangan tempat rapat berlangsung" },
        { id: "post2d", text: "Melakukan konfirmasi langsung ke kepala sekolah melalui nomor telepon atau kontak resmi yang sudah dikenal" }
      ],
      correctId: "post2d"
    },
    {
      id: "post3",
      question: "Perhatikan detail email berikut: Pengirim tertulis Support Bank <cs@bankmandirl.co.id> (menggunakan huruf 'l' kecil menggantikan huruf 'i'), isi pesan ditulis dengan bahasa baku tanpa salah ketik, dan tombol mengarah ke situs informasi umum. Di mana letak manipulasi phishing pada email tersebut?",
      options: [
        { id: "post3a", text: "Penggunaan teknik typosquatting pada domain pengirim yang meniru nama instansi asli dengan karakter yang sekilas mirip" },
        { id: "post3b", text: "Penggunaan bahasa baku yang terlalu formal pada isi pemberitahuan" },
        { id: "post3c", text: "Penempatan tombol informasi umum di bagian tengah paragraf email" },
        { id: "post3d", text: "Tidak adanya lampiran berkas PDF di dalam pesan elektronik tersebut" }
      ],
      correctId: "post3a"
    },
    {
      id: "post4",
      question: "Mengapa mengecek keamanan tautan hanya dengan melihat adanya ikon gembok (HTTPS) di bilah alamat peramban tidak cukup untuk memastikan sebuah halaman login bebas dari phishing?",
      options: [
        { id: "post4a", text: "Karena protokol HTTPS hanya berfungsi pada perangkat komputer dan tidak berlaku di ponsel" },
        { id: "post4b", text: "Karena ikon gembok menandakan bahwa situs tersebut dikelola langsung oleh pemerintah" },
        { id: "post4c", text: "Karena ikon gembok hanya menandakan koneksi terenkripsi antara peramban dan server, bukan jaminan bahwa pemilik situs adalah pihak resmi" },
        { id: "post4d", text: "Karena situs phishing tidak pernah bisa menggunakan sertifikat keamanan HTTPS" }
      ],
      correctId: "post4c"
    },
    {
      id: "post5",
      question: "Dalam alur penanganan email mencurigakan di lingkungan kerja perkantoran, posisi pemanfaatan VirusTotal yang paling tepat adalah sebagai...",
      options: [
        { id: "post5a", text: "Pengganti sepenuhnya proses verifikasi manual terhadap identitas pengirim email" },
        { id: "post5b", text: "Jaminan mutlak bahwa sebuah dokumen lampiran bebas dari segala jenis ancaman siber" },
        { id: "post5c", text: "Aplikasi utama untuk memulihkan akun yang sudah terlanjur diretas oleh pihak lain" },
        { id: "post5d", text: "Alat bantu pendukung untuk melihat indikasi ancaman dari berbagai mesin keamanan, yang keputusannya tetap digabungkan dengan analisis konteks pesan" }
      ],
      correctId: "post5d"
    },
    {
      id: "post6",
      question: "Seorang siswa menguji tautan undian berhadiah di VirusTotal dan hanya 1 dari 90 vendor keamanan yang menandainya sebagai phishing, sedangkan 89 lainnya menyatakan clean. Bagaimana seharusnya hasil tersebut ditafsirkan?",
      options: [
        { id: "post6a", text: "Tautan aman dibuka karena mayoritas vendor keamanan menyatakan bersih" },
        { id: "post6b", text: "Tautan tersebut sudah terindikasi berbahaya oleh salah satu mesin keamanan dan tetap harus diperlakukan sebagai ancaman" },
        { id: "post6c", text: "Satu deteksi tersebut dapat diabaikan karena dianggap sebagai kesalahan teknis ringan" },
        { id: "post6d", text: "Tautan baru dianggap berbahaya apabila minimal 50 vendor memberikan tanda peringatan" }
      ],
      correctId: "post6b"
    },
    {
      id: "post7",
      question: "Dari daftar tautan berikut, manakah yang berisiko membocorkan privasi atau akses akun jika dimasukkan ke layanan pemindai gratis VirusTotal?",
      options: [
        { id: "post7a", text: "Tautan halaman berita utama pada portal media nasional" },
        { id: "post7b", text: "Tautan halaman beranda situs resmi kementerian pendidikan" },
        { id: "post7c", text: "Tautan undangan rapat internal atau dokumen tertutup yang memuat kode akses/token unik di dalam alamat URL-nya" },
        { id: "post7d", text: "Tautan simulasi latihan keamanan siber yang disediakan oleh panitia seminar" }
      ],
      correctId: "post7c"
    },
    {
      id: "post8",
      question: "Kamu membuka tautan dari email pemberitahuan pengiriman paket, lalu peramban otomatis mengunduh sebuah berkas bernama Resi_Pengiriman.zip ke folder Downloads tanpa kamu buka atau jalankan. Langkah yang harus diambil adalah...",
      options: [
        { id: "post8a", text: "Tidak membuka atau mengekstrak berkas tersebut, langsung menghapusnya secara permanen, dan menutup halaman web terkait" },
        { id: "post8b", text: "Mengekstrak berkas .zip tersebut terlebih dahulu untuk melihat apakah isinya berupa gambar atau aplikasi" },
        { id: "post8c", text: "Mengganti nama folder Downloads agar berkas tidak terbaca oleh sistem operasi" },
        { id: "post8d", text: "Membiarkan berkas tersebut di folder Downloads selama tidak dipindahkan ke desktop" }
      ],
      correctId: "post8a"
    },
    {
      id: "post9",
      question: 'Setelah menyadari bahwa kamu baru saja mengisi kata sandi di situs tiruan, kamu segera mengganti kata sandi melalui perangkat lain yang aman. Langkah lanjutan berikutnya yang wajib dilakukan adalah memeriksa bagian "Perangkat/Sesi Aktif" (Active Sessions) pada pengaturan akun?',
      options: [
        { id: "post9a", text: "Untuk melihat spesifikasi jenis ponsel atau komputer yang digunakan oleh pelaku" },
        { id: "post9b", text: "Untuk menghapus seluruh riwayat penjelajahan yang pernah dikirim oleh pelaku" },
        { id: "post9c", text: "Untuk mempercepat proses sinkronisasi kata sandi baru ke seluruh aplikasi" },
        { id: "post9d", text: "Untuk memastikan pelaku yang mungkin sudah sempat masuk menggunakan kata sandi lama langsung terputus aksesnya dari akun" }
      ],
      correctId: "post9d"
    },
    {
      id: "post10",
      question: "Ketika sebuah aplikasi mencurigakan dari lampiran email terlanjur dijalankan di komputer lab sekolah, mengapa memutus koneksi internet (Wi-Fi/kabel LAN) menjadi tindakan prioritas sebelum melapor ke pengelola TI?",
      options: [
        { id: "post10a", text: "Agar layar komputer tidak menampilkan iklan pop-up secara terus-menerus" },
        { id: "post10b", text: "Agar kapasitas penyimpanan hardisk tidak penuh akibat proses unduhan latar belakang" },
        { id: "post10c", text: "Mencegah pencurian data keluar dari komputer maupun penularan malware ke jaringan lokal sekolah sebelum ditangani teknisi" },
        { id: "post10d", text: "Supaya aplikasi berbahaya tersebut otomatis terhapus saat komputer kehilangan sinyal jaringan" }
      ],
      correctId: "post10c"
    }
  ]
};
