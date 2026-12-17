export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  slug: string;
  title: string;
  category: 'Tips Outbound' | 'Rekomendasi Lokasi' | 'HRD & Team Building' | 'Keselamatan';
  publishedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  excerpt: string;
  callout: string;
  sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'gathering-sekolah-di-coban-rondo',
    title: 'Konsep, Fasilitas, dan Persiapan Gathering Sekolah di Coban Rondo',
    category: 'Rekomendasi Lokasi',
    publishedAt: '14 Desember 2026',
    readTime: '7 Menit Baca',
    author: 'Tim Redaksi Edukasi Wisata Nusantara',
    authorRole: 'Konsultan Manajemen Kegiatan Luar Ruang Pendidikan',
    image: '/images/pkg-ldks.jpg',
    excerpt:
      'Konsep gathering sekolah di Coban Rondo Malang, perbandingan penyelenggaraan mandiri vs provider outbound profesional, serta langkah teknis persiapannya.',
    callout:
      'Kawasan wisata alam Coban Rondo di Pujon, Kabupaten Malang menawarkan udara pegunungan sejuk, lapangan rumput luas hingga 500 siswa, serta zona hutan pinus yang aman untuk kegiatan edukasi.',
    sections: [
      {
        heading: '1. Mengapa Coban Rondo Ideal untuk Gathering Sekolah?',
        paragraphs: [
          'Gathering sekolah merupakan kegiatan luar ruang yang menggabungkan rekreasi alam, pembentukan karakter, dan penguatan kebersamaan antar-siswa maupun guru. Kawasan wisata alam Coban Rondo di Pujon, Kabupaten Malang menjadi salah satu destinasi paling strategis karena memiliki akses jalan memadai untuk bus pariwisata besar serta area terbuka yang tertata rapi.',
          'Udara sejuk pegunungan membuat siswa tetap bersemangat mengikuti rangkaian acara dari pagi hingga sore tanpa cepat merasa lelah. Selain itu, tersedianya zona terpisah antara lapangan utama, hutan pinus, labirin, dan area air terjun memudahkan guru dalam mengatur pembagian pos kegiatan.',
        ],
      },
      {
        heading: '2. Perbandingan Gathering Mandiri vs Provider Outbound Profesional',
        paragraphs: [
          'Sekolah dapat memilih menyelenggarakan acara secara mandiri oleh panitia guru dan OSIS, atau bekerja sama dengan provider outbound profesional. Pilihan terbaik bergantung pada jumlah peserta, kompleksitas permainan, dan ketersediaan tenaga pendamping.',
        ],
        bullets: [
          'Kendali Susunan Acara: Mandiri diatur penuh oleh guru dan OSIS; dengan provider disusun bersama tim kurikulum sekolah dan koordinator lapangan.',
          'Peralatan Permainan: Mandiri memakai alat sederhana dari sekolah; dengan provider seluruh perlengkapan game dan safety gear disiapkan lengkap.',
          'Beban Kerja Guru: Mandiri menuntut guru menjadi pemandu sekaligus pengawas; dengan provider guru dapat fokus penuh pada pengawasan dan pendampingan siswa.',
          'Manajemen Risiko: Provider menyediakan pemandu lapangan terlatih dan prosedur standar penanganan cedera.',
        ],
      },
      {
        heading: '3. Langkah Teknis Persiapan Gathering Sekolah',
        paragraphs: [
          'Agar pelaksanaan berjalan tertib dari keberangkatan hingga kepulangan, panitia sekolah perlu menyusun persiapan sejak 3–4 minggu sebelumnya.',
        ],
        bullets: [
          'Lakukan survei lokasi untuk memastikan akses parkir bus, ketersediaan toilet bersih, dan kapasitas aula cadangan saat hujan.',
          'Kirimkan surat izin resmi beserta rincian kegiatan dan perlengkapan wajib kepada orang tua siswa.',
          'Data kondisi kesehatan siswa (riwayat asma, alergi, atau mabuk perjalanan) untuk tim UKS/medis pendamping.',
        ],
      },
    ],
  },
  {
    slug: 'paket-outbound-edukasi-siswa-di-coban-rondo',
    title: 'Pilihan Paket Outbound Edukasi Siswa di Coban Rondo Berdasarkan Jenjang',
    category: 'Tips Outbound',
    publishedAt: '14 Desember 2026',
    readTime: '6 Menit Baca',
    author: 'Tim Redaksi Edukasi Wisata Nusantara',
    authorRole: 'Praktisi Kepanduan & Edukasi Luar Ruang',
    image: '/images/pkg-fun-gathering.jpg',
    excerpt:
      'Penyesuaian modul outbound edukasi siswa di Coban Rondo untuk jenjang SD, SMP, dan SMA/SMK agar tepat sasaran sesuai usia dan karakter peserta.',
    callout:
      'Modul permainan edukasi yang baik selalu menyesuaikan tingkat tantangan fisik dan psikologis peserta—mulai dari motorik ceria untuk SD hingga simulasi kepemimpinan strategis untuk SMA/SMK.',
    sections: [
      {
        heading: '1. Penyesuaian Modul Berdasarkan Jenjang Pendidikan',
        paragraphs: [
          'Setiap jenjang usia siswa memiliki kebutuhan perkembangan yang berbeda. Memaksakan permainan strategi yang terlalu rumit bagi siswa sekolah dasar akan membuat mereka kehilangan fokus, sedangkan permainan yang terlalu sederhana bagi siswa SMA akan terasa membosankan.',
        ],
        bullets: [
          'Jenjang SD (Usia 7–12 Tahun): Fokus pada motorik, keceriaan, rasa percaya diri, dan cinta alam. Contoh permainan: estafet air, jembatan titian rendah, dan tebak jejak satwa.',
          'Jenjang SMP (Usia 13–15 Tahun): Fokus pada kekompakan tim, disiplin, dan komunikasi antar-anggota. Contoh permainan: transfer bola pipa bocor, jaring laba-laba rendah, dan misi labirin.',
          'Jenjang SMA & SMK (Usia 16–18 Tahun): Fokus pada kepemimpinan, pemecahan masalah kompleks, dan manajemen strategi. Contoh permainan: simulasi menara bambu, navigasi peta buta, dan studi kasus kelompok.',
        ],
      },
      {
        heading: '2. Rasio Fasilitator & Standar Pendampingan',
        paragraphs: [
          'Untuk menjaga keterlibatan aktif setiap siswa, rasio ideal adalah 1 fasilitator mendampingi 12–15 siswa dalam satu kelompok kecil. Setiap pos permainan juga wajib diawasi oleh guru pendamping agar nilai-nilai karakter yang dibangun selaras dengan visi pendidikan sekolah.',
        ],
      },
    ],
  },
  {
    slug: 'rundown-acara-gathering-sekolah-di-coban-rondo',
    title: 'Susunan Rundown Acara Gathering Sekolah di Coban Rondo Sehari Penuh',
    category: 'Tips Outbound',
    publishedAt: '14 Desember 2026',
    readTime: '6 Menit Baca',
    author: 'Tim Redaksi Edukasi Wisata Nusantara',
    authorRole: 'Koordinator Manajemen Perjalanan Wisata Edukasi',
    image: '/images/hero-outbound.jpg',
    excerpt:
      'Contoh susunan jadwal acara (rundown) gathering sekolah sehari penuh di Coban Rondo mulai dari keberangkatan, sesi outbound, ISHOMA, hingga kepulangan.',
    callout:
      'Rundown yang realistis selalu menyisakan jeda transisi 10–15 menit antar-sesi untuk mobilisasi rombongan besar agar jadwal makan siang dan sholat tetap tepat waktu.',
    sections: [
      {
        heading: '1. Jadwal Keberangkatan & Kedatangan (06.30 – 09.00 WIB)',
        paragraphs: [
          'Ketepatan waktu pada pagi hari menentukan kelancaran seluruh rangkaian acara. Wali kelas dan tim medis melakukan pengecekan kehadiran siswa, doa bersama, serta pemeriksaan tas P3K sebelum bus berangkat menuju kawasan wisata Coban Rondo, Pujon.',
        ],
        bullets: [
          '06.30 – 07.00: Kumpul di sekolah, presensi siswa, dan pemuatan logistik ke bagasi bus.',
          '07.00 – 08.30: Perjalanan menuju kawasan Coban Rondo oleh koordinator transportasi.',
          '08.30 – 09.00: Kedatangan di area parkir, proses tiket masuk, dan mobilisasi menuju lapangan utama.',
        ],
      },
      {
        heading: '2. Sesi Pembukaan, Outbound & ISHOMA (09.00 – 13.30 WIB)',
        paragraphs: [
          'Setelah pembukaan singkat dan senam peregangan bersama, siswa dibagi ke dalam kelompok-kelompok kecil untuk mengikuti sirkuit permainan kekompakan dan pos edukasi di area lapangan serta hutan pinus.',
        ],
        bullets: [
          '09.00 – 09.45: Upacara pembukaan singkat, senam peregangan, dan sesi pencair suasana (ice breaking).',
          '09.45 – 12.00: Permainan kekompakan tim dan tantangan pos edukasi antar-kelompok.',
          '12.00 – 13.30: Istirahat, sholat berjamaah di musala, makan siang bersama, dan pembersihan area.',
        ],
      },
      {
        heading: '3. Sesi Penutup & Perjalanan Pulang (13.30 – 16.00 WIB)',
        paragraphs: [
          'Sore hari diisi dengan permainan final kolaborasi seluruh angkatan, refleksi nilai kebersamaan, pembagian hadiah kelompok terkompak, serta sesi foto bersama sebelum rombongan kembali ke sekolah dengan tertib.',
        ],
      },
    ],
  },
  {
    slug: 'aturan-keselamatan-perlengkapan-gathering-sekolah-di-coban-rondo',
    title: 'Aturan Keselamatan dan Perlengkapan Wajib Gathering Sekolah di Coban Rondo',
    category: 'Keselamatan',
    publishedAt: '15 Desember 2026',
    readTime: '7 Menit Baca',
    author: 'Tim Redaksi Edukasi Wisata Nusantara',
    authorRole: 'Praktisi Keselamatan Perjalanan & Kesehatan Lingkungan Sekolah',
    image: '/images/pkg-camping.jpg',
    excerpt:
      'Daftar perlengkapan wajib siswa, aturan keselamatan di zona hutan pinus dan air terjun, serta catatan penyiapan logistik pribadi untuk orang tua.',
    callout:
      'Pastikan setiap siswa mengenakan sepatu olahraga bertapak karet dan membawa jas hujan lipat—hindari sandal jepit atau pakaian berbahan denim tebal.',
    sections: [
      {
        heading: '1. Daftar Perlengkapan Wajib Siswa',
        paragraphs: [
          'Beraktivitas di kawasan pegunungan Coban Rondo membutuhkan persiapan pakaian dan perlengkapan yang tepat agar siswa tetap nyaman bergerak sekaligus terlindungi dari udara dingin atau gerimis.',
        ],
        bullets: [
          'Pakaian Lapangan: Kaos olahraga sekolah, celana panjang training, dan jaket hangat (hindari bahan denim tebal yang sulit kering).',
          'Alas Kaki: Sepatu olahraga atau sepatu lapangan bertapak karet dan kaus kaki cadangan; dilarang memakai sandal jepit.',
          'Antisipasi Cuaca: Jas hujan lipat atau ponco plastik dan topi lapangan di kantong luar tas ransel.',
          'Logistik & Kesehatan Pribadi: Botol minum 600 ml, tisu basah/kering, kantong plastik pakaian basah, serta obat pribadi (asma/alergi/anti-mabuk) berlabel nama.',
        ],
      },
      {
        heading: '2. Aturan Pengawasan di Zona Kegiatan',
        paragraphs: [
          'Setiap zona di Coban Rondo memiliki karakter kontur tanah yang berbeda. Di lapangan rumput utama, pasang pembatas pita agar siswa tidak berpencar. Di area hutan pinus, pastikan alas duduk terpal terpasang rapi dan sampah terkumpul.',
          'Khusus di area sekitar air terjun yang lembap dan berbatu licin, siswa wajib berada di belakang pagar pembatas kolam jatuhan air dan selalu dalam pengawasan langsung guru pendamping.',
        ],
      },
    ],
  },
  {
    slug: 'kriteria-memilih-tempat-outbound-keluarga',
    title: 'Kriteria Memilih Tempat Outbound yang Aman dan Nyaman bagi Peserta Keluarga',
    category: 'Rekomendasi Lokasi',
    publishedAt: '17 Desember 2026',
    readTime: '7 Menit Baca',
    author: 'Tim Editorial Wisata dan Outbound',
    authorRole: 'Praktisi Fasilitasi Kegiatan Luar Ruang',
    image: '/images/pkg-fun-gathering.jpg',
    excerpt:
      'Kriteria memilih tempat outbound ramah keluarga mencakup kontur lahan datar, akses kendaraan mudah, sanitasi bersih, ruang berteduh luas, serta fasilitas medis memadai.',
    callout:
      'Lebih dari 68 persen wisatawan keluarga memprioritaskan kebersihan sanitasi dan kesiapan fasilitas kesehatan saat memilih lokasi acara luar ruang.',
    sections: [
      {
        heading: '1. Kriteria Utama Tempat Outbound Ramah Keluarga',
        paragraphs: [
          'Peserta keluarga terdiri dari rentang usia beragam mulai dari balita, remaja, orang dewasa, hingga lanjut usia sehingga standar keselamatan lokasi wajib menjadi prioritas utama. Anak-anak cenderung aktif berlari tanpa memperhatikan kondisi permukaan tanah, sementara peserta lanjut usia membutuhkan jalur pejalan kaki yang stabil dan tidak menanjak tajam.',
          'Selain aspek fisik bangunan, faktor lingkungan mikro seperti suhu udara dan kecepatan angin juga perlu diperhatikan. Lokasi outbound yang terlalu panas tanpa pepohonan rindang berisiko memicu kelelahan pada anak-anak, sedangkan kawasan dataran tinggi yang dingin membutuhkan ruang tertutup agar peserta tetap nyaman.',
        ],
        bullets: [
          'Kontur permukaan tanah rata, bebas jurang curam tanpa pagar, serta bebas batu tajam atau akar pohon mencuat.',
          'Akses jalan aspal mulus untuk kendaraan pribadi, kereta dorong bayi, kursi roda, serta akses cepat ambulans darurat.',
          'Toilet bersih dalam jumlah memadai, tempat cuci tangan, ruang menyusui, mushola nyaman, dan ruang makan teduh.',
          'Pos kesehatan darurat dengan kotak P3K standar, oksigen portabel, tandu, serta petugas pertolongan pertama.',
        ],
      },
      {
        heading: '2. Menilai Standar Keamanan Area Permainan & Aksesibilitas',
        paragraphs: [
          'Untuk wahana permainan ketinggian seperti jembatan tali atau flying fox, panitia wajib memastikan sabuk pengaman tubuh, helm, dan tali karmantel diperiksa rutin serta memiliki batas usia dan tinggi badan minimum. Pencahayaan lampu taman di area parkir dan jalur menuju ruang makan juga penting jika acara berlangsung hingga sore hari.',
          'Jarak antara area parkir kendaraan dan lokasi acara utama sebaiknya dapat ditempuh dengan berjalan kaki santai kurang dari lima menit, atau tersedia kendaraan antar-jemput internal yang terawat.',
        ],
      },
      {
        heading: '3. Kesalahan Umum Saat Memilih Tempat Outbound Keluarga',
        paragraphs: [
          'Banyak panitia tergiur potongan harga sewa atau foto estetik di media sosial tanpa survei fisik 4–6 minggu sebelum acara. Akibatnya, saat hari pelaksanaan tiba, tangga menuju ruang makan terlalu curam bagi lansia atau pasokan air bersih kamar mandi terputus. Selalu tanyakan juga kebijakan privasi area agar lokasi tidak terlalu padat oleh rombongan lain pada tanggal yang sama.',
        ],
      },
    ],
  },
  {
    slug: 'checklist-keamanan-lokasi-outbound-keluarga',
    title: 'Cara Menyusun Checklist Keamanan Lokasi Outbound Keluarga Sebelum Acara',
    category: 'Keselamatan',
    publishedAt: '17 Desember 2026',
    readTime: '6 Menit Baca',
    author: 'Tim Editorial Wisata dan Outbound',
    authorRole: 'Praktisi Fasilitasi Kegiatan Luar Ruang',
    image: '/images/pkg-ldks.jpg',
    excerpt:
      'Gunakan checklist keamanan lokasi outbound keluarga sebelum acara untuk memastikan jalur aman, sanitasi bersih, peralatan layak, dan kesiapan medis terpenuhi.',
    callout:
      'Pengecekan akhir wajib dilakukan ulang satu hingga dua jam sebelum peserta keluarga tiba untuk memastikan area bersih dari genangan air maupun ranting jatuh.',
    sections: [
      {
        heading: '1. Mengapa Checklist Keamanan Tertulis Penting bagi Panitia?',
        paragraphs: [
          'Tanpa daftar periksa tertulis, keputusan memilih tempat acara sering didominasi kesan sesaat seperti udara sejuk atau harga sewa murah. Dengan lembar checklist keamanan, panitia memiliki acuan standar yang objektif saat menanyakan prosedur darurat kepada pengelola lokasi maupun vendor permainan.',
        ],
      },
      {
        heading: '2. Poin Pemeriksaan Fisik Area dan Fasilitas Umum',
        paragraphs: [
          'Berikut urutan pemeriksaan yang dapat dijalankan panitia secara sistematis saat berjalan mengelilingi area outbound keluarga:',
        ],
        bullets: [
          'Kondisi permukaan lapangan: rumput rata, tidak tergenang air, bebas pecahan kaca, dan jauh dari sarang serangga.',
          'Keamanan batas lahan & sumber air: pagar pengaman kuat di dekat kolam, aliran sungai, atau tepi jurang.',
          'Kelayakan sanitasi & air bersih: kran lancar, kunci pintu toilet berfungsi, keset anti selip, dan jarak toilet dekat.',
          'Kekuatan jaringan komunikasi seluler: sinyal telepon dan internet tersedia di titik kumpul utama untuk panggilan darurat.',
        ],
      },
      {
        heading: '3. Memverifikasi Kesiapan Medis dan Peralatan Permainan',
        paragraphs: [
          'Periksa kelengkapan kotak P3K, catat nama serta jarak rumah sakit atau puskesmas dengan layanan gawat darurat 24 jam (idealnya maksimal 15–20 menit perjalanan). Untuk permainan yang melibatkan tali, helm, atau pelampung, lakukan pengamatan visual terhadap jahitan sabuk pengaman, pengait besi bebas karat, dan helm bebas retakan.',
        ],
      },
    ],
  },
  {
    slug: 'perbedaan-tempat-outbound-perusahaan-dan-keluarga',
    title: 'Perbedaan Kebutuhan Tempat Outbound Perusahaan dan Gathering Keluarga',
    category: 'Tips Outbound',
    publishedAt: '17 Desember 2026',
    readTime: '6 Menit Baca',
    author: 'Tim Editorial Wisata dan Outbound',
    authorRole: 'Praktisi Fasilitasi Kegiatan Luar Ruang',
    image: '/images/hero-outbound.jpg',
    excerpt:
      'Pahami perbedaan kebutuhan tempat outbound perusahaan dan gathering keluarga dari sisi kontur lahan, fasilitas, serta ritme acara agar pilihan lokasi tepat sasaran.',
    callout:
      'Lebih dari 60 persen panitia family day perusahaan menyesuaikan ulang konsep lokasi agar peserta pasangan dan anak-anak dapat berinteraksi dengan nyaman.',
    sections: [
      {
        heading: '1. Mengapa Lokasi Outbound Perusahaan Belum Tentu Cocok untuk Keluarga?',
        paragraphs: [
          'Kegiatan team building korporat biasanya dirancang untuk melatih ketangkasan, kepemimpinan, dan pemecahan masalah di bawah tekanan waktu, sehingga lokasi yang dipilih terkadang berupa kawasan hutan alami atau bantaran sungai berbatu. Bagi peserta dewasa yang sehat, kondisi ini menambah keseruan.',
          'Sebaliknya, ketika peserta membawa pasangan, anak di bawah sepuluh tahun, dan orang tua lanjut usia, jalur licin serta ketiadaan tempat duduk permanen langsung menghambat kenyamanan kebersamaan keluarga.',
        ],
      },
      {
        heading: '2. Perbandingan Aspek Utama Kedua Jenis Lokasi',
        paragraphs: [
          'Panitia perlu membedakan empat aspek utama sebelum memesan tempat:',
        ],
        bullets: [
          'Kontur Lahan: Perusahaan boleh menantang/berbukit; keluarga wajib datar, aman dari jurang, dan ramah kursi roda.',
          'Fokus Fasilitas: Perusahaan butuh lapangan luas & sound system bertenaga; keluarga butuh toilet bersih dekat arena, ruang menyusui, dan area bermain anak.',
          'Tempo Aktivitas: Perusahaan padat dan terstruktur; keluarga santai (40% kegiatan terpandu, 60% waktu bebas).',
          'Menu Konsumsi: Perusahaan standar porsi dewasa; keluarga wajib menyediakan opsi menu tidak pedas dan ramah anak.',
        ],
      },
      {
        heading: '3. Merancang Area untuk Acara Gabungan Karyawan dan Keluarga',
        paragraphs: [
          'Gunakan pola tata letak terpusat dengan membagi lapangan menjadi zona permainan aktif dewasa di tengah dan zona kreativitas anak di pendopo samping yang terlindung dari panas matahari, sehingga orang tua tetap dapat memantau buah hati dari kejauhan.',
        ],
      },
    ],
  },
  {
    slug: 'antisipasi-cuaca-hujan-outbound-alam-terbuka',
    title: 'Antisipasi Cuaca Hujan saat Kegiatan Outbound di Alam Terbuka',
    category: 'Keselamatan',
    publishedAt: '17 Desember 2026',
    readTime: '6 Menit Baca',
    author: 'Tim Editorial Wisata dan Outbound',
    authorRole: 'Praktisi Fasilitasi Kegiatan Luar Ruang',
    image: '/images/pkg-camping.jpg',
    excerpt:
      'Strategi antisipasi cuaca hujan saat kegiatan outbound di alam terbuka melalui aula cadangan tertutup, jadwal pagi, serta ide permainan indoor alternatif.',
    callout:
      'Kegiatan lapangan terbuka wajib langsung dihentikan apabila hujan disertai kilat, petir, atau angin kencang demi keselamatan jiwa seluruh peserta.',
    sections: [
      {
        heading: '1. Mengapa Rencana Cadangan Cuaca Wajib Dimiliki Panitia?',
        paragraphs: [
          'Perubahan cuaca di kawasan pegunungan dan dataran tinggi Indonesia terjadi sangat cepat, dengan potensi hujan lokal pada siang menuju sore hari. Banyak kegiatan gagal bukan karena hujan itu sendiri, melainkan karena ketidaksiapan panitia mengatur perpindahan peserta menuju ruang berteduh yang memadai.',
        ],
      },
      {
        heading: '2. Strategi Mengatur Jadwal dan Lokasi Saat Potensi Hujan Tinggi',
        paragraphs: [
          'Penyesuaian jadwal dan fasilitas sejak tahap pemesanan tempat membuat acara tetap berjalan hangat tanpa rasa panik:',
        ],
        bullets: [
          'Pindahkan sesi permainan fisik luar ruang ke jam pagi antara pukul 08.00 hingga 11.30 WIB saat cuaca cenderung lebih cerah.',
          'Pastikan lokasi memiliki aula tertutup atau pendopo besar berkapasitas setara seluruh peserta dengan lantai tidak licin.',
          'Siapkan cadangan payung besar dan jas hujan ringan di meja panitia untuk membantu lansia dan ibu dengan balita.',
          'Pantau prakiraan cuaca BMKG mulai H-3 keberangkatan agar peserta dapat membawa jaket hangat dan pakaian ganti.',
        ],
      },
      {
        heading: '3. Ide Permainan Dalam Ruangan Pengganti Saat Hujan Turun',
        paragraphs: [
          'Perpindahan ke dalam aula tidak mengurangi keseruan acara. Fasilitator cukup mengganti permainan berbasis lari dengan tebak kata keluarga, kuis ringan, lomba menyusun menara gelas, atau sesi bernyanyi bersama. Kegiatan lapangan baru boleh dilanjutkan kembali setelah hujan benar-benar reda dan tidak ada guruh selama minimal 30 menit.',
        ],
      },
    ],
  },
  {
    slug: 'perlengkapan-darurat-panitia-outbound-musim-hujan',
    title: 'Daftar Perlengkapan Darurat Panitia Outbound untuk Menghadapi Musim Hujan',
    category: 'Keselamatan',
    publishedAt: '17 Desember 2026',
    readTime: '6 Menit Baca',
    author: 'Tim Editorial Wisata dan Outbound',
    authorRole: 'Praktisi Fasilitasi Kegiatan Luar Ruang',
    image: '/images/pkg-corporate.jpg',
    excerpt:
      'Daftar perlengkapan darurat panitia outbound musim hujan mencakup jas hujan ringan, payung besar, kotak kedap air, penutup kabel listrik, handuk kering, serta minuman hangat.',
    callout:
      'Sekitar 45 persen kerusakan properti teknis acara outdoor terjadi akibat minimnya penutup tahan air untuk perangkat suara dan kabel listrik.',
    sections: [
      {
        heading: '1. Perlengkapan Pelindung Peserta yang Wajib Disediakan Panitia',
        paragraphs: [
          'Meskipun setiap peserta umumnya diminta membawa perlengkapan pribadi, panitia tetap perlu menyediakan stok cadangan minimal 20 hingga 30 persen dari total rombongan untuk mengantisipasi peserta yang lupa membawa pelindung hujan.',
        ],
        bullets: [
          'Payung besar berkerangka kuat (minimal 5–10 buah) untuk kru penjemput mendampingi lansia dan ibu membawa bayi.',
          'Jas hujan ponco sekali pakai di meja registrasi agar mudah dibagikan dalam hitungan detik saat gerimis turun.',
          'Handuk kecil kering dan selimut darurat tipis di pos kesehatan untuk mencegah penurunan suhu tubuh.',
          'Kantong plastik serbaguna berukuran besar untuk membungkus sepatu atau pakaian basah peserta.',
        ],
      },
      {
        heading: '2. Melindungi Peralatan Teknis dan Dokumen Acara dari Hujan',
        paragraphs: [
          'Simpan semua colokan listrik dan kabel ekstensi di atas meja atau kotak plastik berlubang kecil agar tidak bersentuhan langsung dengan rumput basah. Siapkan terpal plastik tebal di dekat meja operator audio untuk menutup speaker dan mixer seketika, serta masukkan daftar hadir dan kartu permainan ke dalam kotak kontainer kedap air.',
        ],
      },
      {
        heading: '3. Imbauan Perlengkapan Pribadi & Minuman Hangat',
        paragraphs: [
          'Kirimkan pengingat melalui grup koordinasi minimal H-2 keberangkatan agar peserta membawa pakaian ganti dalam plastik terpisah, jaket tahan angin, sandal anti selip, dan obat pribadi. Sediakan pula teh manis, jahe hangat, atau kopi seduh lebih awal saat langit mendung.',
        ],
      },
    ],
  },
  {
    slug: 'ide-permainan-indoor-pengganti-outbound-hujan',
    title: 'Ide Permainan Indoor Pengganti saat Acara Outbound Terkendala Hujan',
    category: 'Tips Outbound',
    publishedAt: '17 Desember 2026',
    readTime: '6 Menit Baca',
    author: 'Tim Editorial Wisata dan Outbound',
    authorRole: 'Praktisi Fasilitasi Kegiatan Luar Ruang',
    image: '/images/pkg-fun-gathering.jpg',
    excerpt:
      'Temukan beragam ide permainan indoor pengganti saat acara outbound terkendala hujan agar kebersamaan tim tetap seru, kompak, dan meriah di dalam aula.',
    callout:
      'Lebih dari 64 persen aktivitas pemecahan masalah dan komunikasi tim terbukti sama efektifnya saat dilakukan di dalam ruangan dengan panduan fasilitator yang tepat.',
    sections: [
      {
        heading: '1. Permainan Indoor Team Building yang Mudah Diterapkan',
        paragraphs: [
          'Perubahan lokasi dari lapangan ke dalam aula tidak mengurangi nilai kerja sama tim apabila permainan pengganti disiapkan dengan energi yang sama. Berikut empat ide permainan berdurasi 15–20 menit yang aman dimainkan di ruang terbatas:',
        ],
        bullets: [
          'Menara Sedotan & Selotip: Setiap kelompok diberi 30 sedotan dan 1 selotip untuk membangun menara tertinggi yang berdiri sendiri selama 1 menit.',
          'Pesan Berantai dengan Gaya: Peserta meneruskan satu kata tugas hanya melalui gerakan tubuh tanpa suara untuk melatih kejelasan komunikasi.',
          'Estafet Bola Pingpong dengan Gelas: Dua tim berlomba memindahkan bola pingpong dari ujung meja ke ujung lain tanpa berlari.',
          'Tebak Kata & Yel-Yel Kelompok: Setiap tim membuat yel-yel penyemangat 10 menit lalu tampil bersama di depan panggung aula.',
        ],
      },
      {
        heading: '2. Menata Ruang Aula & Menghindari Kesalahan Umum',
        paragraphs: [
          'Geser meja kursi ke sisi dinding, gunakan mikrofon dan pengeras suara yang jelas karena suara hujan di atap cukup bising, serta hindari permainan berlari cepat di lantai aula yang licin akibat sol sepatu basah. Mulailah pemanasan ringan dalam lima menit pertama agar peserta tidak sibuk bermain ponsel.',
        ],
      },
    ],
  },
  {
    slug: 'prosedur-keselamatan-petir-evakuasi-outbound',
    title: 'Prosedur Keselamatan Petir dan Evakuasi saat Kegiatan Outbound di Alam',
    category: 'Keselamatan',
    publishedAt: '17 Desember 2026',
    readTime: '6 Menit Baca',
    author: 'Tim Editorial Wisata dan Outbound',
    authorRole: 'Praktisi Fasilitasi Kegiatan Luar Ruang',
    image: '/images/pkg-adventure.jpg',
    excerpt:
      'Pahami prosedur keselamatan petir dengan aturan 30-30 dan langkah evakuasi menuju bangunan permanen tertutup saat cuaca ekstrem melanda area outbound.',
    callout:
      'Aturan 30-30: wajib evakuasi bila jeda kilat dan guruh kurang dari 30 detik, serta tunggu minimal 30 menit setelah guruh terakhir sebelum kembali ke lapangan.',
    sections: [
      {
        heading: '1. Memahami Aturan 30-30 dalam Keselamatan Petir',
        paragraphs: [
          'Ketika melihat kilatan cahaya petir, hitung detik hingga suara guruh terdengar. Jeda kurang dari 30 detik menandakan badai petir berada dalam radius dekat yang mampu menyambar area kegiatan. Koordinator lapangan wajib membunyikan peluit tanda berhenti dan mengarahkan evakuasi segera.',
        ],
      },
      {
        heading: '2. Urutan Prosedur Evakuasi Menuju Tempat Aman',
        paragraphs: [
          'Keselamatan jiwa peserta berada di atas jadwal acara. Lakukan langkah evakuasi berikut secara tertib:',
        ],
        bullets: [
          'Hentikan seluruh permainan, matikan sumber listrik luar ruang, dan kosongkan wahana tali baja atau tiang tinggi.',
          'Arahkan rombongan masuk ke bangunan beton permanen tertutup (gedung pertemuan/lobby resort) atau mobil beratap logam tertutup.',
          'Jauhi pohon tinggi yang berdiri sendiri, gazebo kayu terbuka tanpa dinding, tenda terpal tipis, aliran sungai, dan pagar kawat.',
          'Hitung ulang jumlah peserta berdasarkan daftar hadir di titik perlindungan untuk memastikan tidak ada yang tertinggal.',
        ],
      },
    ],
  },
];
