export type SlideLayoutType =
  | 'cover'
  | 'objectives'
  | 'concept-map'
  | 'schedule'
  | 'asset-mindset'
  | 'digital-literacy'
  | 'mpi-development'
  | 'ai-utilization'
  | 'workshop-practice'
  | 'stem-integration'
  | 'publication-followup'
  | 'reflection-closing'
  | 'references';

export interface ScheduleBlock {
  timeRange: string;
  durationMinutes: number;
  title: string;
  focus: string;
  category: 'pembukaan' | 'materi' | 'praktik' | 'penutup';
}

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

export const GENERATED_IMAGES = {
  cover: '/src/assets/images/cover_teacher_training_1796608218653.jpg',
  sevenAssets: '/src/assets/images/seven_school_assets_1796608219875.jpg',
  digitalLiteracy: '/src/assets/images/digital_literacy_safety_1796608220232.jpg',
  mpiDevices: '/src/assets/images/mpi_devices_showcase_1796608220427.jpg',
  aiWorkshop: '/src/assets/images/ai_prompt_workshop_1796608220245.jpg',
  stemScene: '/src/assets/images/stem_integration_scene_1796608220894.jpg',
} as const;

export const SCHEDULE_240_MINUTES: ScheduleBlock[] = [
  {
    timeRange: '00:00 – 00:15',
    durationMinutes: 15,
    title: 'Pembukaan & Tujuan Pengimbasan',
    focus: 'Konteks pelatihan 3 hari (21 JP) dan peta alur 5 materi utama',
    category: 'pembukaan',
  },
  {
    timeRange: '00:15 – 00:45',
    durationMinutes: 30,
    title: 'Materi 1 · Pola Pikir Berbasis Aset',
    focus: 'Pergeseran pola pikir dan pemetaan 7 aset/modal sekolah',
    category: 'materi',
  },
  {
    timeRange: '00:45 – 01:15',
    durationMinutes: 30,
    title: 'Materi 2 · Penguatan Literasi Digital',
    focus: 'Empat pilar literasi digital (Skills, Culture, Ethics, Safety)',
    category: 'materi',
  },
  {
    timeRange: '01:15 – 01:45',
    durationMinutes: 30,
    title: 'Materi 3 · Pengembangan MPI',
    focus: 'Komponen, kategori, dan siklus interaksi pengguna-sistem',
    category: 'materi',
  },
  {
    timeRange: '01:45 – 02:10',
    durationMinutes: 25,
    title: 'Materi 4 · Pemanfaatan AI untuk MPI',
    focus: 'Demonstrasi Gemini AI & Canva AI serta anatomi prompting',
    category: 'materi',
  },
  {
    timeRange: '02:10 – 03:15',
    durationMinutes: 65,
    title: 'Sesi Praktik · Membuat MPI Berbasis AI',
    focus: 'Workshop 7 langkah hingga menghasilkan prototipe MPI siap uji',
    category: 'praktik',
  },
  {
    timeRange: '03:15 – 03:40',
    durationMinutes: 25,
    title: 'Materi 5 · Integrasi MPI & STEM',
    focus: 'Keterpaduan Science, Technology, Engineering, Mathematics',
    category: 'materi',
  },
  {
    timeRange: '03:40 – 04:00',
    durationMinutes: 20,
    title: 'Publikasi, Tindak Lanjut & Refleksi',
    focus: 'Strategi berbagi di komunitas belajar dan komitmen kelas',
    category: 'penutup',
  },
];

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
    title: 'Simulasi & Lab Virtual',
    desc: 'Memodelkan fenomena abstrak atau eksperimen berisiko tinggi agar siswa dapat mengubah variabel secara langsung.',
    example: 'Simulasi rangkaian listrik, reaksi asam-basa, atau gerak parabola.',
  },
  {
    title: 'Game Edukasi',
    desc: 'Mengemas tantangan konsep ke dalam mekanik skor, level, dan misi untuk meningkatkan motivasi belajar.',
    example: 'Misi pemecahan teka-teki pecahan atau petualangan ekosistem.',
  },
  {
    title: 'Kuis & Asesmen Adaptif',
    desc: 'Menyajikan pertanyaan dengan umpan balik langsung dan penjelasan konseptual pada setiap pilihan jawaban.',
    example: 'Diagnostik cepat dengan jalur pengayaan atau remedial otomatis.',
  },
  {
    title: 'Modul Eksploratif',
    desc: 'Bahan ajar multimedia non-linear yang memadukan teks ringkas, diagram interaktif, audio, dan cek pemahaman.',
    example: 'Peta konsep interaktif sistem tata surya atau anatomi tumbuhan.',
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
    detail: 'Susun instruksi terstruktur memuat peran, jenjang, komponen interaksi, dan desain visual.',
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
    sectionLabel: 'Sampul Presentasi',
    title: 'PENGUATAN DIGITALISASI PEMBELAJARAN',
    subtitle:
      'Dari Optimalisasi Aset Sekolah hingga Pengembangan Media Pembelajaran Interaktif Berbasis AI dan STEM',
    durationLabel: '240 Menit · 4 Jam Pengimbasan',
    layout: 'cover',
    imagePath: GENERATED_IMAGES.cover,
    imageCaption: 'Kolaborasi guru dalam lokakarya digitalisasi pembelajaran menggunakan laptop dan tablet.',
    keyPoints: [
      'Program pengimbasan hasil pelatihan intensif 3 hari (21 JP) kepada rekan sejawat guru.',
      'Dirancang terpadu untuk sesi pengimbasan berdurasi 4 jam (240 menit).',
      'Menghubungkan pola pikir aset, literasi digital, MPI, AI, dan pendekatan STEM.',
    ],
    speakerNotes:
      'Mulai sesi dengan menyapa peserta, menjelaskan latar belakang pelatihan 3 hari (21 JP), serta menyampaikan bahwa dalam 4 jam ke depan peserta tidak hanya menyimak teori tetapi langsung mempraktikkan pembuatan prototipe MPI berbasis AI.',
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
    slug: 'jadwal',
    sectionLabel: 'Manajemen Waktu',
    title: 'Jadwal Kegiatan Pengimbasan 4 Jam',
    subtitle: 'Alokasi terstruktur 240 menit dengan fokus sesi praktik membuat MPI selama 65 menit',
    durationLabel: 'Total 240 Menit',
    layout: 'schedule',
    keyPoints: [
      'Total waktu pengimbasan adalah 240 menit (4 jam pelatihan efektif).',
      'Sesi pemaparan konsep dan demonstrasi disusun ringkas agar memberi ruang praktik.',
      'Alokasi terbesar (65 menit) difokuskan pada praktik langsung membuat MPI dengan AI.',
      'Ditutup dengan integrasi STEM, rencana publikasi, dan refleksi komitmen guru.',
    ],
    speakerNotes:
      'Jaga disiplin waktu di setiap segmen. Pastikan transisi menuju sesi praktik menit ke-130 berjalan lancar dengan tautan atau contoh prompt yang sudah siap digunakan peserta.',
    isAdditionalNote:
      'Catatan transparansi: Rincian distribusi menit antarsegmen disusun sebagai panduan fasilitasi agar genap 240 menit dengan porsi sesi praktik 65 menit sesuai ketentuan pengimbasan.',
  },
  {
    id: 5,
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
    id: 6,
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
    id: 7,
    slug: 'pengembangan-mpi',
    sectionLabel: 'Materi 3 · 30 Menit',
    title: 'Pengembangan Media Pembelajaran Interaktif',
    subtitle: 'Mengubah penyampaian satu arah menjadi siklus interaksi aktif antara siswa dan sistem',
    durationLabel: 'Menit 75–105',
    layout: 'mpi-development',
    imagePath: GENERATED_IMAGES.mpiDevices,
    imageCaption: 'Mockup MPI pada laptop, tablet, dan smartphone: lab virtual, eksplorasi geometri, dan kuis adaptif.',
    keyPoints: [
      'MPI memadukan multimedia dengan kontrol navigasi dan respons timbal balik bagi siswa.',
      'Siklus interaksi meliputi: Aksi/Input Siswa → Pemrosesan Sistem → Umpan Balik → Refleksi.',
      'Empat kategori utama: Simulasi/Lab Virtual, Game Edukasi, Kuis Adaptif, dan Modul Eksploratif.',
      'Desain MPI harus responsif agar dapat diakses melalui laptop, tablet, maupun smartphone.',
    ],
    speakerNotes:
      'Bedakan media pasif (seperti PDF atau video statis) dengan MPI yang benar-benar memberi kesempatan siswa mengubah parameter, mencoba, mendapat umpan balik instan, dan menyimpulkan sendiri.',
  },
  {
    id: 8,
    slug: 'pemanfaatan-ai',
    sectionLabel: 'Materi 4 · 25 Menit',
    title: 'Pemanfaatan AI untuk Membuat MPI',
    subtitle: 'Kolaborasi kecerdasan pedagogis guru dengan Gemini AI dan Canva AI melalui prompting efektif',
    durationLabel: 'Menit 105–130',
    layout: 'ai-utilization',
    imagePath: GENERATED_IMAGES.aiWorkshop,
    imageCaption: 'Proses transformasi prompt terstruktur menjadi storyboard, kuis, dan modul interaktif.',
    keyPoints: [
      'Guru berperan sebagai perancang tujuan belajar dan kurator akurasi materi.',
      'Gemini AI membantu merumuskan skenario, bank soal adaptif, serta prototipe interaktif.',
      'Canva AI membantu menyiapkan ilustrasi, infografis, dan elemen tata letak visual.',
      'Kualitas keluaran AI sangat bergantung pada kejelasan struktur prompt yang ditulis guru.',
    ],
    speakerNotes:
      'Lakukan demonstrasi singkat langsung di layar: tunjukkan bagaimana prompt yang terlalu umum menghasilkan materi dangkal, dibandingkan prompt terstruktur yang menghasilkan storyboard & simulasi siap pakai.',
  },
  {
    id: 9,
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
      'Alokasikan 65 menit penuh: 10 menit menentukan tujuan & storyboard, 15 menit menyusun prompt, 25 menit membangun & memodifikasi prototipe dengan AI, dan 15 menit uji coba antarteman serta perbaikan.',
    isAdditionalNote:
      'Catatan transparansi: Contoh prompt siap salin dan simulator mini di layar mockup merupakan perangkat bantu demonstrasi workshop untuk mempermudah praktik guru.',
  },
  {
    id: 10,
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
    id: 11,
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
    id: 12,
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
    id: 13,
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
