export type SlideLayoutType =
  | 'cover'
  | 'objectives'
  | 'concept-map'
  | 'straw-bridge-challenge'
  | 'straw-bridge-game'
  | 'straw-bridge-meaning'
  | 'asset-mindset'
  | 'digital-literacy'
  | 'mpi-development'
  | 'ai-utilization'
  | 'workshop-practice'
  | 'stem-integration'
  | 'publication-followup'
  | 'reflection-closing'
  | 'references';

export interface SlideDefinition {
  id: number;
  slug: string;
  sectionLabel: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  layout: SlideLayoutType;
  imagePath?: string;
  imageCaption?: string;
  keyPoints: string[];
  speakerNotes: string;
  isAdditionalNote?: string;
}

export const PRESENTER_INFO = {
  author: 'oleh Tifa Wisanti S.Pd, M.Pd',
  school: 'SMP IBU Pakusari - Jember',
  logoPath: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_20.06.26_891466b4.jpeg',
} as const;

export const GENERATED_IMAGES = {
  cover: '/src/assets/images/cover_teacher_training_1796608218653.jpg',
  sevenAssets: '/src/assets/images/seven_school_assets_1796608219875.jpg',
  digitalLiteracy: '/src/assets/images/digital_literacy_safety_1796608220232.jpg',
  mpiDevices: '/src/assets/images/mpi_devices_showcase_1796608220427.jpg',
  aiWorkshop: '/src/assets/images/ai_prompt_workshop_1796608220245.jpg',
  stemScene: '/src/assets/images/stem_integration_scene_1796608220894.jpg',
} as const;

export const STRAW_BRIDGE_GAME = {
  materials: [
    '10 batang sedotan plastik/kertas per kelompok',
    'Selotip secukupnya untuk penyambung',
    'Gunting (opsional) dan penggaris',
    'Benda uji beban (mis. botol air kecil / buku tipis)',
  ],
  steps: [
    {
      step: '01',
      title: 'Bentuk Tim & Terima 10 Sedotan',
      detail: 'Setiap kelompok hanya dibekali tepat 10 sedotan dan selotip.',
    },
    {
      step: '02',
      title: 'Rancang Struktur (3 Menit)',
      detail: 'Diskusikan bentuk segitiga/penopang agar jembatan kuat dan stabil.',
    },
    {
      step: '03',
      title: 'Rakit Jembatan (7 Menit)',
      detail: 'Susun dan rekatkan 10 sedotan hingga membentang di antara dua tumpuan.',
    },
    {
      step: '04',
      title: 'Uji Beban & Refleksi Makna',
      detail: 'Uji kekuatan jembatan di bagian tengah dan bahas strategi terbaiknya.',
    },
  ],
  reflection:
    'Sebagaimana 10 sedotan yang terbatas mampu menjadi jembatan kokoh lewat kreativitas, keterbatasan sarana di sekolah dapat diatasi dengan pola pikir berbasis aset dan kolaborasi.',
};

export const MPI_CYCLE_PHASES = [
  {
    step: '1. Siswa Mencoba',
    shortDesc: 'Siswa klik tombol, geser ukuran, atau pilih jawaban langsung.',
    visualTitle: 'Aksi Awal di Layar',
    visualDetail:
      'Siswa tidak hanya membaca, tetapi langsung menyentuh tombol sakelar, menggeser slider, atau memilih opsi pada layar laptop/HP.',
    visualBadge: 'Tahap 1 · Aktivitas Siswa',
    imagePath: GENERATED_IMAGES.mpiDevices,
    imageCaption: 'Siswa menggeser kontrol geometri atau memilih jawaban kuis langsung pada perangkat.',
  },
  {
    step: '2. Media Menanggapi',
    shortDesc: 'Media langsung mengolah pilihan siswa secara otomatis.',
    visualTitle: 'Respon Cepat dari Media',
    visualDetail:
      'Tanpa menunggu lama, media belajar langsung membaca input siswa dan menyiapkan perubahan tampilan yang sesuai.',
    visualBadge: 'Tahap 2 · Proses di Layar',
    imagePath: GENERATED_IMAGES.aiWorkshop,
    imageCaption: 'Alur media bekerja di balik layar untuk menyesuaikan hasil dengan pilihan siswa.',
  },
  {
    step: '3. Muncul Hasil Nyata',
    shortDesc: 'Gambar berubah dan muncul penjelasan singkat yang mudah dipahami.',
    visualTitle: 'Umpan Balik Visual & Ramah',
    visualDetail:
      'Lampu menyala lebih terang, grafik bergerak, atau muncul petunjuk ringan yang membantu siswa memahami sebab-akibat.',
    visualBadge: 'Tahap 3 · Umpan Balik Langsung',
    imagePath: GENERATED_IMAGES.mpiDevices,
    imageCaption: 'Layar menampilkan perubahan grafik, nyala simulasi, atau skor kuis secara seketika.',
  },
  {
    step: '4. Belajar & Mengulang',
    shortDesc: 'Siswa tahu bagian mana yang tepat dan bebas mencoba lagi sampai paham.',
    visualTitle: 'Pemahaman Mandiri',
    visualDetail:
      'Siswa tidak takut salah karena bisa langsung memperbaiki percobaannya hingga menemukan konsep yang benar.',
    visualBadge: 'Tahap 4 · Penguatan Konsep',
    imagePath: GENERATED_IMAGES.digitalLiteracy,
    imageCaption: 'Siswa berdiskusi bersama guru dan teman setelah melihat hasil uji coba di layar.',
  },
] as const;

export const AI_ASSISTANTS = [
  {
    name: 'ChatGPT',
    role: 'Asisten Pembuat Prompt',
    accent: 'navy',
    desc: 'Membantu guru menyusun, merapikan, dan memperjelas kalimat prompt agar instruksi lebih terstruktur sebelum dipakai membuat media.',
  },
  {
    name: 'Gemini AI',
    role: 'Asisten Konsep & Prototipe',
    accent: 'teal',
    desc: 'Membantu merumuskan tujuan belajar, alur storyboard, bank soal adaptif, hingga draf kode simulasi interaktif berbasis web.',
  },
  {
    name: 'Canva AI',
    role: 'Asisten Visual & Tata Letak',
    accent: 'orange',
    desc: 'Membantu membuat ilustrasi pendukung, ikonografi, infografis, dan elemen tata letak visual agar media semakin menarik.',
  },
] as const;

export const SEVEN_SCHOOL_ASSETS = [
  {
    index: '01',
    name: 'Modal Manusia',
    detail: 'Kompetensi guru, tenaga kependidikan, minat siswa, serta dukungan orang tua.',
  },
  {
    index: '02',
    name: 'Modal Sosial',
    detail: 'Komunitas belajar sekolah, MGMP/KKG, norma kolaborasi, dan jejaring kemitraan.',
  },
  {
    index: '03',
    name: 'Modal Politik',
    detail: 'Kebijakan kepala sekolah, tim pengembang kurikulum, dan dukungan tata kelola.',
  },
  {
    index: '04',
    name: 'Modal Agama & Budaya',
    detail: 'Nilai karakter, kearifan lokal, budaya gotong royong, dan praktik baik sekolah.',
  },
  {
    index: '05',
    name: 'Modal Fisik',
    detail: 'Ruang belajar, proyektor, laptop/Chromebook, laboratorium, dan jaringan internet.',
  },
  {
    index: '06',
    name: 'Modal Alam / Lingkungan',
    detail: 'Lingkungan sekitar sekolah sebagai objek observasi kontekstual dan proyek STEM.',
  },
  {
    index: '07',
    name: 'Modal Finansial',
    detail: 'Alokasi dana operasional sekolah dan dukungan sumber daya untuk inovasi belajar.',
  },
];

export const FOUR_LITERACY_PILLARS = [
  {
    code: '01',
    title: 'Digital Skills',
    indonesian: 'Kecakapan Digital',
    summary: 'Kemampuan mengoperasikan perangkat keras, perangkat lunak, LMS, dan aplikasi pembuat media belajar.',
    practice: 'Guru mampu memilih dan mengoperasikan platform digital yang tepat sesuai karakteristik siswa.',
    accent: 'navy',
  },
  {
    code: '02',
    title: 'Digital Culture',
    indonesian: 'Budaya Digital',
    summary: 'Membangun kebiasaan belajar kolaboratif, kritis, inklusif, dan berkarakter di ruang belajar digital.',
    practice: 'Menumbuhkan budaya berbagi karya dan diskusi konstruktif antarwarga sekolah.',
    accent: 'teal',
  },
  {
    code: '03',
    title: 'Digital Ethics',
    indonesian: 'Etika Digital',
    summary: 'Kesadaran hak cipta, sitasi sumber terbuka, kejujuran akademik, dan penggunaan AI secara bertanggung jawab.',
    practice: 'Guru memverifikasi akurasi materi AI serta mencantumkan atribusi sumber referensi dengan jujur.',
    accent: 'orange',
  },
  {
    code: '04',
    title: 'Digital Safety',
    indonesian: 'Keamanan Digital',
    summary: 'Perlindungan privasi data siswa, keamanan akun belajar, literasi anti-hoaks, dan jejak digital aman.',
    practice: 'Tidak memasukkan data pribadi sensitif siswa ke dalam prompt AI publik dan mengamankan tautan kelas.',
    accent: 'navy',
  },
] as const;

export const MPI_CATEGORIES = [
  {
    title: 'Simulasi dan Lab Virtual',
    desc: 'Memodelkan fenomena abstrak atau eksperimen agar siswa dapat mencoba mengubah ukuran secara aman.',
    example: 'Simulasi rangkaian listrik, reaksi asam-basa, atau gerak parabola.',
    sampleTitle: 'Contoh: Lab Virtual Rangkaian Listrik & Geometri',
    sampleFlow:
      'Siswa menggeser besar tegangan atau panjang sisi segitiga di layar, lalu melihat nyala lampu dan luas bangun berubah seketika.',
    imagePath: GENERATED_IMAGES.mpiDevices,
    imageCaption: 'Tampilan lab virtual dan eksplorasi geometri yang merespons geseran siswa.',
  },
  {
    title: 'Game Edukasi',
    desc: 'Mengemas tantangan konsep ke dalam permainan skor, level, dan misi agar siswa semakin antusias.',
    example: 'Misi teka-teki pecahan atau petualangan ekosistem.',
    sampleTitle: 'Contoh: Misi Petualangan Ekosistem & Pecahan',
    sampleFlow:
      'Siswa menyelesaikan tantangan tiap level untuk membuka lencana, mengumpulkan poin kelompok, dan berdiskusi mencari strategi.',
    imagePath: GENERATED_IMAGES.cover,
    imageCaption: 'Siswa atau guru berkolaborasi memecahkan misi pembelajaran berbasis tantangan.',
  },
  {
    title: 'Kuis dan Asesmen Adaptif',
    desc: 'Menyajikan pertanyaan seperti Kahoot! dengan skor langsung dan penjelasan di tiap jawaban.',
    example: 'Kuis diagnostik cepat dengan pembahasan otomatis.',
    sampleTitle: 'Contoh: Kuis Interaktif ala Kahoot! & Diagnostik',
    sampleFlow:
      'Setelah siswa memilih jawaban di HP/laptop, layar langsung menampilkan benar/salah beserta pembahasan singkat untuk memperkuat pemahaman.',
    imagePath: GENERATED_IMAGES.aiWorkshop,
    imageCaption: 'Kartu kuis interaktif dengan umpan balik langsung dan progres belajar siswa.',
  },
  {
    title: 'Modul Eksplorasi',
    desc: 'Bahan ajar multimedia yang memadukan teks ringkas, gambar interaktif, audio, dan cek pemahaman.',
    example: 'Peta konsep interaktif tata surya atau anatomi tumbuhan.',
    sampleTitle: 'Contoh: Modul Eksplorasi Sistem Tata Surya & STEM',
    sampleFlow:
      'Siswa bebas mengeklik bagian gambar atau komponen STEM untuk membaca penjelasan singkat, mendengar narasi, lalu mengerjakan cek pemahaman.',
    imagePath: GENERATED_IMAGES.stemScene,
    imageCaption: 'Visual interaktif yang bisa diklik siswa untuk mengeksplorasi konsep per bagian.',
  },
];

export const WORKSHOP_SEVEN_STEPS = [
  {
    step: 1,
    title: 'Menentukan Tujuan Pembelajaran',
    detail: 'Pilih 1 kompetensi inti yang membutuhkan visualisasi atau interaksi aktif siswa.',
  },
  {
    step: 2,
    title: 'Menentukan Jenis MPI',
    detail: 'Tentukan format paling sesuai: simulasi, lab virtual, game edukasi, atau kuis interaktif.',
  },
  {
    step: 3,
    title: 'Membuat Storyboard',
    detail: 'Rancang alur layar pembuka, area eksplorasi/kontrol siswa, umpan balik, dan evaluasi.',
  },
  {
    step: 4,
    title: 'Menyusun Prompt',
    detail: 'Susun instruksi terstruktur dengan bantuan ChatGPT agar peran, interaksi, dan tampilan jelas.',
  },
  {
    step: 5,
    title: 'Mengembangkan Media dengan AI',
    detail: 'Hasilkan kode/prototipe melalui Gemini AI dan lengkapi aset visual melalui Canva AI.',
  },
  {
    step: 6,
    title: 'Menguji Interaksi & Umpan Balik',
    detail: 'Uji tombol, slider, akurasi materi, dan kejelasan umpan balik dari sudut pandang siswa.',
  },
  {
    step: 7,
    title: 'Memperbaiki & Membagikan Hasil',
    detail: 'Lakukan iterasi perbaikan prompt lalu publikasikan prototipe untuk diujicobakan.',
  },
];

export interface PromptTemplateItem {
  id: string;
  label: string;
  subject: string;
  mediaType: string;
  promptText: string;
}

export const WORKSHOP_PROMPT_TEMPLATES: PromptTemplateItem[] = [
  {
    id: 'ipa-listrik',
    label: 'Simulasi IPA · Rangkaian Listrik',
    subject: 'IPA SMP',
    mediaType: 'Laboratorium Virtual',
    promptText:
      'Bertindaklah sebagai pengembang media pembelajaran interaktif dan guru IPA SMP. Buatkan prototipe Media Pembelajaran Interaktif (MPI) berbasis web satu halaman tentang Hukum Ohm dan Rangkaian Listrik Sederhana. Sertakan: (1) slider pengatur Tegangan (1–12 V) dan Hambatan (2–20 Ohm), (2) visualisasi lampu yang tingkat terangnya berubah otomatis dan perhitungan arus (I = V/R) secara real-time, (3) tombol sakelar buka/tutup, serta (4) 3 soal cek pemahaman dengan umpan balik penjelasan instan. Gunakan warna biru navy, turquoise, dan putih yang bersih serta mudah dibaca siswa.',
  },
  {
    id: 'mat-geometri',
    label: 'Eksplorasi Matematika · Luas & Sudut',
    subject: 'Matematika',
    mediaType: 'Modul Eksploratif',
    promptText:
      'Bertindaklah sebagai desainer instruksional Matematika. Buatkan Media Pembelajaran Interaktif untuk mengeksplorasi hubungan alas, tinggi, dan sudut pada segitiga terhadap luasnya. Sediakan slider interaktif untuk panjang alas (2–12 cm) dan tinggi (2–10 cm), diagram segitiga dinamis dengan grid berlabel, rumus perhitungan bertahap, serta tantangan latihan cepat dengan petunjuk bertingkat saat jawaban siswa belum tepat.',
  },
  {
    id: 'stem-energi',
    label: 'Proyek STEM · Efisiensi Energi',
    subject: 'Proyek STEM Lintas Mapel',
    mediaType: 'Game & Simulasi Desain',
    promptText:
      'Rancang prototipe MPI berbasis pendekatan STEM untuk topik Energi Terbarukan (Panel Surya Mini). Siswa dapat mengatur sudut kemiringan panel (0°–90°) dan intensitas cahaya, lalu mengamati grafik daya listrik yang dihasilkan (Science & Math) untuk merancang posisi paling efisien guna menyalakan pompa air sekolah (Engineering & Technology). Tambahkan refleksi singkat di akhir sesi.',
  },
];

export const STEM_COMPONENTS = [
  {
    letter: 'S',
    name: 'Science',
    role: 'Penyelidikan Fenomena',
    desc: 'Memahami konsep, hukum alam, dan proses ilmiah melalui observasi serta simulasi di dalam MPI.',
  },
  {
    letter: 'T',
    name: 'Technology',
    role: 'Pemanfaatan Perangkat & AI',
    desc: 'Menggunakan MPI, perangkat digital, dan AI secara aman dan etis sebagai sarana belajar.',
  },
  {
    letter: 'E',
    name: 'Engineering',
    role: 'Perancangan Solusi',
    desc: 'Mengajak siswa merancang, menguji, dan menyempurnakan prototipe solusi atas masalah nyata.',
  },
  {
    letter: 'M',
    name: 'Mathematics',
    role: 'Pemodelan & Analisis Data',
    desc: 'Mengukur variabel, membaca grafik, menghitung pola, dan mengevaluasi efisiensi rancangan.',
  },
];

export const SLIDES: SlideDefinition[] = [
  {
    id: 1,
    slug: 'cover',
    sectionLabel: 'Sampul',
    title: 'PENGUATAN DIGITALISASI PEMBELAJARAN',
    subtitle:
      'Dari Optimalisasi Aset Sekolah hingga Pengembangan Media Pembelajaran Interaktif Berbasis AI dan STEM',
    durationLabel: '',
    layout: 'cover',
    imagePath: GENERATED_IMAGES.cover,
    imageCaption: 'Kolaborasi guru dalam lokakarya digitalisasi pembelajaran menggunakan laptop dan tablet.',
    keyPoints: [
      'Disusun oleh Tifa Wisanti S.Pd, M.Pd · SMP IBU Pakusari - Jember.',
      'Program pengimbasan hasil pelatihan intensif 3 hari (21 JP) kepada rekan sejawat guru.',
      'Menghubungkan pola pikir aset, literasi digital, MPI, AI, dan pendekatan STEM.',
    ],
    speakerNotes:
      'Mulai sesi dengan menyapa peserta, memperkenalkan pengimbasan dari SMP IBU oleh Tifa Wisanti S.Pd, M.Pd, serta menjelaskan bahwa peserta akan berlatih langsung membuat prototipe MPI berbasis AI.',
  },
  {
    id: 2,
    slug: 'tujuan',
    sectionLabel: 'Orientasi Kegiatan',
    title: 'Tujuan Pengimbasan Pelatihan',
    subtitle: 'Lima capaian utama peserta selama 4 jam kegiatan pengimbasan',
    durationLabel: 'Menit 00–15',
    layout: 'objectives',
    keyPoints: [
      'Memahami konsep utama dari kelima materi penguatan digitalisasi pembelajaran.',
      'Melihat contoh konkret penerapan digitalisasi dan MPI dalam pembelajaran di kelas.',
      'Memahami keterkaitan antarmateri secara utuh dan sistematis.',
      'Mengikuti demonstrasi serta praktik terbimbing pemanfaatan AI secara langsung.',
      'Menghasilkan rancangan atau prototipe awal Media Pembelajaran Interaktif (MPI).',
    ],
    speakerNotes:
      'Tekankan bahwa target akhir sesi 4 jam ini bersifat praktis: setiap guru membawa pulang minimal satu rancangan atau prototipe MPI yang kontekstual dengan mata pelajaran masing-masing.',
  },
  {
    id: 3,
    slug: 'peta-materi',
    sectionLabel: 'Arsitektur Kurikulum',
    title: 'Hubungan Lima Materi Utama',
    subtitle: 'Alur transformasi pembelajaran dari pemetaan potensi hingga inovasi kelas',
    durationLabel: 'Peta Konsep Terpadu',
    layout: 'concept-map',
    keyPoints: [
      '1. Pola Pikir Berbasis Aset menjadi fondasi mengenali potensi sebelum berinovasi.',
      '2. Penguatan Literasi Digital menyiapkan kecakapan, etika, budaya, dan keamanan.',
      '3. Pengembangan MPI menerjemahkan materi menjadi pengalaman belajar interaktif.',
      '4. Pemanfaatan AI mengakselerasi pembuatan konsep, visual, dan prototipe MPI.',
      '5. Integrasi STEM mengontekstualisasikan MPI ke pemecahan masalah dunia nyata.',
    ],
    speakerNotes:
      'Jelaskan bahwa kelima materi bukan bagian yang terpisah. Tanpa pola pikir aset, guru mudah terkendala fasilitas. Tanpa literasi digital, penggunaan AI berisiko mengabaikan etika dan keamanan data.',
  },
  {
    id: 4,
    slug: 'tantangan-10-sedotan',
    sectionLabel: 'Aktivitas Pemantik · 10 Menit',
    title: 'Tantangan Jembatan 10 Sedotan',
    subtitle: 'Merakit jembatan penghubung menggunakan 10 sedotan dalam batas waktu 10 menit',
    durationLabel: 'Menit 05–15 · 10 Menit',
    layout: 'straw-bridge-challenge',
    keyPoints: [
      'Bentuk kelompok kecil dan terima tepat 10 batang sedotan serta selotip.',
      'Rancang struktur penyangga berbentuk segitiga selama 3 menit pertama.',
      'Rakit jembatan selama 7 menit hingga mampu membentang di antara dua tumpuan.',
      'Gunakan penghitung waktu 10 menit sebelum masuk ke simulasi dan uji beban.',
    ],
    speakerNotes:
      'Putar penghitung waktu 10 menit sebagai pengatur tempo permainan. Setelah waktu perakitan selesai atau bersamaan dengan praktik kelompok, lanjutkan ke game interaktif di Slide 5 dan refleksi maknanya di Slide 6.',
  },
  {
    id: 5,
    slug: 'misi-jembatan-sedotan',
    sectionLabel: 'Game Edukatif Interaktif · Ice Breaking',
    title: 'MISI JEMBATAN SEDOTAN: TANTANGAN 10 SEDOTAN',
    subtitle: 'Berperan sebagai insinyur muda membangun jembatan penghubung dua tepi sungai dengan tepat 10 sedotan',
    durationLabel: 'Permainan Interaktif',
    layout: 'straw-bridge-game',
    keyPoints: [
      'Gunakan tepat maksimal 10 sedotan berwarna melalui drag and drop atau klik titik penyangga.',
      'Putar posisi sedotan secara horizontal, vertikal, atau diagonal membentuk struktur terkuat.',
      'Jalankan tombol Uji Kekuatan untuk melihat reaksi animasi jembatan saat diberi beban.',
      'Amati, evaluasi umpan balik, perbaiki rancangan, lalu lihat skor serta refleksi di halaman hasil.',
    ],
    speakerNotes:
      'Ajak peserta mencoba langsung game interaktif Misi Jembatan Sedotan: mulai dari halaman judul, baca petunjuk struktur segitiga, susun maksimal 10 sedotan di atas sungai, lalu uji kekuatan beban untuk mengevaluasi hasilnya.',
  },
  {
    id: 6,
    slug: 'makna-permainan-sedotan',
    sectionLabel: 'Refleksi Aktivitas Pemantik',
    title: 'Makna Permainan Jembatan 10 Sedotan',
    subtitle: 'Menghubungkan pengalaman tantangan 10 sedotan ke pola pikir berbasis aset dan pembelajaran STEM',
    durationLabel: 'Refleksi Sebelum Materi 1',
    layout: 'straw-bridge-meaning',
    keyPoints: [
      '10 sedotan melambangkan sumber daya yang terbatas namun tetap bisa dioptimalkan secara kreatif.',
      'Bentuk segitiga penyangga mengajarkan pentingnya struktur kokoh (Engineering & Mathematics STEM).',
      'Proses uji coba dan memperbaiki rancangan menumbuhkan kebiasaan belajar aktif melalui eksperimen.',
      'Kerja sama tim mencerminkan modal sosial sekolah dalam mendorong inovasi pembelajaran.',
    ],
    speakerNotes:
      'Ajak peserta merefleksikan makna permainan setelah mencoba merakit jembatan 10 sedotan: keterbatasan alat bukan penghalang inovasi jika kita mampu berkolaborasi dan memaksimalkan potensi yang ada sebelum masuk ke Materi 1 (Pola Pikir Berbasis Aset).',
  },
  {
    id: 7,
    slug: 'pola-pikir-aset',
    sectionLabel: 'Materi 1 · 30 Menit',
    title: 'Pola Pikir Berbasis Aset Sekolah',
    subtitle: 'Menggeser fokus dari keterbatasan menuju optimalisasi tujuh modal kekuatan sekolah',
    durationLabel: 'Menit 15–45',
    layout: 'asset-mindset',
    imagePath: GENERATED_IMAGES.sevenAssets,
    imageCaption: 'Ilustrasi ekosistem tujuh modal atau aset sekolah yang saling mendukung digitalisasi.',
    keyPoints: [
      'Berbasis Masalah (Deficit-Based) terpaku pada kekurangan perangkat, anggaran, atau hambatan.',
      'Berbasis Aset (Asset-Based) berfokus pada potensi yang sudah dimiliki untuk menggerakkan inovasi.',
      'Tujuh aset sekolah meliputi modal manusia, sosial, politik, agama-budaya, fisik, alam, dan finansial.',
      'Digitalisasi tidak menunggu fasilitas sempurna, tetapi dimulai dari aset terdekat yang ada.',
    ],
    speakerNotes:
      'Ajak guru berdiskusi 5 menit: aset apa yang sudah ada di sekolah masing-masing (misal gawai siswa/guru, komunitas belajar, atau lingkungan sekitar) yang bisa langsung dipakai menjalankan MPI.',
  },
  {
    id: 8,
    slug: 'literasi-digital',
    sectionLabel: 'Materi 2 · 30 Menit',
    title: 'Penguatan Empat Pilar Literasi Digital',
    subtitle: 'Membangun ekosistem belajar teknologi yang cakap, berbudaya, etis, dan aman',
    durationLabel: 'Menit 45–75',
    layout: 'digital-literacy',
    imagePath: GENERATED_IMAGES.digitalLiteracy,
    imageCaption: 'Guru mendampingi siswa menggunakan teknologi secara aman, beretika, dan kolaboratif.',
    keyPoints: [
      'Digital Skills: kecakapan teknis mengoperasikan perangkat dan aplikasi pembelajaran.',
      'Digital Culture: budaya belajar kolaboratif dan kritis di ruang digital.',
      'Digital Ethics: penghormatan hak cipta, kejujuran akademik, dan verifikasi konten AI.',
      'Digital Safety: perlindungan data pribadi siswa, keamanan akun, dan jejak digital.',
    ],
    speakerNotes:
      'Berikan penekanan pada Digital Ethics dan Safety saat menggunakan AI: guru wajib memeriksa kembali kebenaran ilmiah konten dan tidak pernah mengunggah identitas pribadi siswa ke layanan AI publik.',
  },
  {
    id: 9,
    slug: 'pengembangan-mpi',
    sectionLabel: 'Materi 3 · 30 Menit',
    title: 'Pengembangan Media Pembelajaran Interaktif',
    subtitle: 'Diawali bermain game Kahoot!, lalu memahami alur belajar aktif antara siswa dan media',
    durationLabel: 'Menit 75–105',
    layout: 'mpi-development',
    imagePath: GENERATED_IMAGES.mpiDevices,
    imageCaption: 'Mockup MPI pada laptop, tablet, dan smartphone: lab virtual, eksplorasi geometri, dan kuis adaptif.',
    keyPoints: [
      'Aktivitas Pembuka: Peserta bermain game Kahoot! untuk merasakan langsung interaksi dan umpan balik cepat.',
      'Siklus ringan MPI: Siswa Mencoba → Media Menanggapi → Muncul Hasil Nyata → Belajar & Mengulang.',
      'Empat bentuk pengembangan: Simulasi dan Lab Virtual, Game Edukasi, Kuis dan Asesmen Adaptif, serta Modul Eksplorasi.',
      'Desain MPI dibuat ramah layar laptop, tablet, maupun smartphone siswa.',
    ],
    speakerNotes:
      'Ajak peserta bermain Kahoot! singkat terlebih dahulu (5 menit) sebelum menjelaskan teori MPI. Setelah selesai bermain, tanyakan apa yang membuat Kahoot! seru, lalu klik tiap tahap siklus dan bentuk MPI di slide ini.',
  },
  {
    id: 10,
    slug: 'pemanfaatan-ai',
    sectionLabel: 'Materi 4 · 25 Menit',
    title: 'Pemanfaatan AI untuk Membuat MPI',
    subtitle: 'Kolaborasi guru bersama ChatGPT, Gemini AI, dan Canva AI melalui prompting terstruktur',
    durationLabel: 'Menit 105–130',
    layout: 'ai-utilization',
    imagePath: GENERATED_IMAGES.aiWorkshop,
    imageCaption: 'Proses transformasi prompt terstruktur menjadi storyboard, kuis, dan modul interaktif.',
    keyPoints: [
      'ChatGPT berperan sebagai asisten pembuat prompt untuk merumuskan instruksi yang rapi dan jelas.',
      'Gemini AI membantu menyusun skenario, bank soal adaptif, serta prototipe simulasi interaktif.',
      'Canva AI membantu menyiapkan ilustrasi, infografis, dan elemen tata letak visual.',
      'Guru tetap menjadi perancang tujuan belajar dan kurator kebenaran materi.',
    ],
    speakerNotes:
      'Tunjukkan contoh alur praktis: mulai dengan meminta bantuan ChatGPT merapikan kalimat prompt MPI, lalu jalankan prompt tersebut di Gemini AI untuk membuat prototipenya dan Canva AI untuk mempercantik visualnya.',
  },
  {
    id: 11,
    slug: 'praktik-workshop',
    sectionLabel: 'Sesi Praktik · 65 Menit',
    title: 'Workshop Membuat MPI Menggunakan AI',
    subtitle: 'Panduan tujuh langkah praktik terbimbing dari tujuan belajar hingga prototipe siap uji',
    durationLabel: 'Menit 130–195 · 65 Menit',
    layout: 'workshop-practice',
    keyPoints: [
      'Ikuti 7 langkah sistematis: Tujuan → Jenis MPI → Storyboard → Prompt → Pengembangan → Uji Interaksi → Revisi.',
      'Gunakan kotak prompt terstruktur agar AI menghasilkan fitur interaksi dan umpan balik yang jelas.',
      'Uji langsung prototipe pada ukuran layar laptop maupun smartphone siswa.',
    ],
    speakerNotes:
      'Alokasikan 65 menit penuh: 10 menit menentukan tujuan & storyboard, 15 menit menyusun prompt (bisa dibantu ChatGPT), 25 menit membangun & memodifikasi prototipe dengan Gemini AI & Canva AI, dan 15 menit uji coba antarteman serta perbaikan.',
    isAdditionalNote:
      'Catatan transparansi: Contoh prompt siap salin dan simulator mini di layar mockup merupakan perangkat bantu demonstrasi workshop untuk mempermudah praktik guru.',
  },
  {
    id: 12,
    slug: 'integrasi-stem',
    sectionLabel: 'Materi 5 · 25 Menit',
    title: 'Integrasi MPI dengan Pendekatan STEM',
    subtitle: 'Menghubungkan Science, Technology, Engineering, dan Mathematics dalam satu proyek bermakna',
    durationLabel: 'Menit 195–220',
    layout: 'stem-integration',
    imagePath: GENERATED_IMAGES.stemScene,
    imageCaption: 'Keterpaduan Science, Technology, Engineering, dan Mathematics dalam pembelajaran kontekstual.',
    keyPoints: [
      'Science: menyelidiki konsep dan hukum alam melalui simulasi di dalam MPI.',
      'Technology: memanfaatkan MPI dan AI sebagai alat bantu eksplorasi dan desain.',
      'Engineering: merancang, menguji, dan menyempurnakan solusi atas masalah nyata.',
      'Mathematics: memodelkan hubungan variabel, membaca grafik, dan mengevaluasi data.',
    ],
    speakerNotes:
      'Tunjukkan bahwa integrasi STEM tidak hanya untuk guru IPA atau Matematika; guru lintas mapel dapat berkolaborasi merancang tantangan proyek nyata dengan MPI sebagai jembatan eksplorasi.',
  },
  {
    id: 13,
    slug: 'publikasi-tindak-lanjut',
    sectionLabel: 'Implementasi Berkelanjutan',
    title: 'Publikasi dan Rencana Tindak Lanjut',
    subtitle: 'Alur penyempurnaan prototipe MPI hingga berbagi praktik baik di komunitas belajar',
    durationLabel: 'Menit 220–230',
    layout: 'publication-followup',
    keyPoints: [
      'Uji coba terbatas di kelas untuk mengamati kemudahan navigasi dan pemahaman siswa.',
      'Perbaiki kekurangan teknis atau kejelasan instruksi berdasarkan umpan balik siswa.',
      'Kemas tautan akses MPI agar mudah dibuka melalui Google Classroom, LMS, atau QR Code.',
      'Bagikan hasil dan refleksi penerapan kepada rekan guru di Komunitas Belajar sekolah.',
    ],
    speakerNotes:
      'Dorong peserta menetapkan tenggat realistis dalam 2 minggu ke depan: satu kali uji coba di kelas dan satu sesi berbagi singkat pada pertemuan komunitas belajar sekolah.',
  },
  {
    id: 14,
    slug: 'refleksi-penutup',
    sectionLabel: 'Refleksi & Komitmen',
    title: 'Refleksi dan Penutup',
    subtitle: 'Teknologi adalah penguat pedagogi; guru tetap menjadi penggerak utama makna belajar',
    durationLabel: 'Menit 230–240',
    layout: 'reflection-closing',
    keyPoints: [
      'Aset sekolah mana yang paling siap saya optimalkan untuk pembelajaran digital minggu ini?',
      'Kebiasaan literasi digital apa yang akan saya biasakan bersama siswa saat memakai teknologi?',
      'Prototipe MPI berbasis AI dan STEM apa yang siap saya uji cobakan di kelas?',
    ],
    speakerNotes:
      'Minta 2–3 guru membacakan komitmen refleksi singkatnya secara sukarela. Tutup sesi dengan apresiasi atas karya prototipe yang telah dihasilkan selama workshop 65 menit.',
  },
  {
    id: 15,
    slug: 'referensi',
    sectionLabel: 'Rujukan & Transparansi',
    title: 'Referensi Sumber Materi',
    subtitle: 'Rujukan utama modul pelatihan serta penandaan transparansi perangkat bantu workshop',
    durationLabel: 'Lampiran Sumber',
    layout: 'references',
    keyPoints: [
      'Materi Pelatihan Penguatan Digitalisasi Pembelajaran (3 Hari / 21 Jam Pelatihan).',
      'Dokumen dan presentasi sumber pengimbasan yang diunggah oleh fasilitator/peserta.',
      'Lima pilar substansi tetap dipertahankan utuh: Pola Pikir Berbasis Aset, Literasi Digital, MPI, AI, dan STEM.',
      'Fitur Impor PPTX Sumber tersedia untuk menautkan teks asli dokumen sumber Anda secara langsung.',
    ],
    speakerNotes:
      'Slide ini memastikan akuntabilitas materi pengimbasan. Jika Anda mengunggah file PPT sumber melalui tombol Impor PPTX di panel atas, ringkasan teks slide sumber akan tampil terpisah untuk verifikasi substansi.',
  },
];
