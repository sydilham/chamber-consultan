import { useState, useEffect } from 'react';

// ==========================================
// 1. DATA PROFIL BRAND, LAYANAN & PORTOFOLIO
// ==========================================
const PROFIL = {
  brand: "CHAMBER CONSULTAN",
  inisial: "SYD",
  fotoUrl: "/CHAMBER.jpeg",
  cvUrl: "",
  founderLabel: "Syd — Founder & Lead Consultant",
  peran: "IT Specialist • Web Developer • Olah Data & Konsultan Tugas",
  daftarPeranKetik: [
    "Web Developer (React JS & Laravel)",
    "Olah Data Statistik (SPSS, SmartPLS & EViews)",
    "Otomasi Google Sheets & Apps Script",
    "Pendampingan Tugas IT, Manajemen & Akuntansi",
  ],
  ringkasan:
    "Membantu mahasiswa, peneliti, maupun pelaku usaha membangun website modern, mengolah data statistik penelitian (SPSS, SmartPLS, EViews), otomasi administrasi, serta penyelesaian tugas Manajemen, Akuntansi, dan IT secara rapi dan terpercaya.",
  tentang:
    "Dipimpin oleh Syd (Lead Consultant berlatar belakang Sarjana Komputer & analisis kuantitatif bisnis), Chamber Consultan menghadirkan layanan terpadu mulai dari pengembangan web dan otomasi sistem hingga pendampingan olah data penelitian Manajemen & Akuntansi. Setiap pekerjaan disusun sistematis disertai penjelasan hasil agar mudah dipahami dan kerahasiaan data klien terjaga 100%.",
  lokasi: "Tangerang, Indonesia",
  email: "ilhamsinga46@gmail.com",
  whatsappTampil: "+62 881-0819-09230",
  whatsappNomor: "62881081909230",
  web3formsKey: "3ef6b790-0548-469b-bd5c-116c99c3df44",
};

const STATISTIK = [
  { angka: "S.Kom", label: "Lead Consultant IT & Data" },
  { angka: "30+", label: "Proyek Web, Data & Riset Selesai" },
  { angka: "100%", label: "Privasi & Kerahasiaan Terjamin" },
];

const DAFTAR_LAYANAN = [
  {
    id: 1,
    ikon: "💻",
    label: "Web & Coding",
    judul: "Pembuatan Website & Bantuan Tugas IT",
    hargaMulai: "Mulai Rp 150.000",
    deskripsi:
      "Solusi pembuatan website modern untuk profil usaha maupun bantuan pengerjaan tugas pemrograman web dengan kode bersih dan terstruktur.",
    poin: [
      "Pembuatan Sistem Web CRUD, Company Profile, Portofolio, hingga Aplikasi Kustom",
      "Pendampingan & pengerjaan tugas coding (HTML, CSS, JS, React JS & Laravel)",
      "Tampilan responsif di semua layar & siap deploy online (Vercel / GitHub)",
      "Disertai penjelasan alur logika kode agar percaya diri saat presentasi atau sidang",
    ],
  },
  {
    id: 2,
    ikon: "📊",
    label: "Statistik & Bisnis",
    judul: "Olah Data SPSS, SmartPLS, EViews & Manajemen/Akuntansi",
    hargaMulai: "Mulai Rp 100.000",
    deskripsi:
      "Bantuan pengolahan data penelitian kuantitatif serta penyelesaian tugas/studi kasus Manajemen dan Akuntansi secara akurat dan sistematis.",
    poin: [
      "Olah data statistik menggunakan SPSS, SmartPLS, & EViews",
      "Uji validitas, reliabilitas, asumsi klasik, regresi, & data panel",
      "Bantuan tugas Manajemen (Keuangan, SDM, Pemasaran) & Akuntansi",
      "Disertai interpretasi hasil output & penjelasan cara membacanya",
    ],
  },
  {
    id: 3,
    ikon: "⚡",
    label: "Otomasi Data",
    judul: "Jasa Google Sheets & Apps Script",
    hargaMulai: "Mulai Rp 100.000",
    deskripsi:
      "Ubah pekerjaan input dan rekapitulasi manual menjadi sistem otomatis yang menghemat waktu kerja maupun administrasi harian Anda.",
    poin: [
      "Otomasi formulir ke PDF / Google Docs massal",
      "Integrasi Google Sheets dengan Web / REST API",
      "Dashboard rekap, rumus kompleks, & validasi data",
      "Pembuatan sistem administrasi digital siap pakai",
    ],
  },
  {
    id: 4,
    ikon: "📑",
    label: "Bantuan Cepat",
    judul: "Jasa Dokumen, Laporan & Presentasi",
    hargaMulai: "Mulai Rp 50.000",
    deskripsi:
      "Bantuan cepat saat dikejar tenggat waktu untuk merapikan format laporan, mengolah tabel Excel, maupun menyusun slide presentasi.",
    poin: [
      "Perapian format makalah, laporan Word, Excel, & PDF",
      "Olah data tabel, grafik, & rekap laporan keuangan",
      "Desain slide presentasi (PPT) rapi & profesional",
      "Kerahasiaan dokumen & privasi klien terjamin 100%",
    ],
  },
];

const DAFTAR_KEAHLIAN = [
  { nama: "Olah Data (SPSS, SmartPLS & EViews)", tingkat: "Mahir" },
  { nama: "React JS & Laravel", tingkat: "Menengah" },
  { nama: "Analisis Manajemen & Akuntansi", tingkat: "Mahir" },
  { nama: "Google Apps Script & Spreadsheet", tingkat: "Mahir" },
  { nama: "HTML5, CSS3 & JavaScript", tingkat: "Mahir" },
  { nama: "Perancangan UI & Dokumentasi Digital", tingkat: "Mahir" },
];

const DAFTAR_PROYEK = [
  {
    id: 1,
    judul: "Website Portofolio & Katalog Layanan",
    kategori: "Web",
    gambarUrl: "",
    deskripsiSingkat:
      "Website interaktif berbasis React JS dengan desain ramah mata, dark mode, dan sistem pemesanan jasa otomatis.",
    detailLengkap:
      "Dikembangkan menggunakan React JS dan Vite dengan latar animasi ringan, filter kategori karya, modal detail interaktif, serta formulir pemesanan layanan yang terhubung langsung ke Email & WhatsApp.",
    teknologi: ["React JS", "CSS3 Animation", "Vite"],
  },
  {
    id: 2,
    judul: "Olah Data Panel & SEM-PLS Kinerja Keuangan",
    kategori: "Statistik",
    gambarUrl: "",
    deskripsiSingkat:
      "Pengujian hipotesis penelitian Manajemen Keuangan & Akuntansi menggunakan EViews dan SmartPLS lengkap dengan interpretasi.",
    detailLengkap:
      "Mencakup pemilihan model estimasi terbaik (CEM, FEM, REM), uji asumsi klasik, evaluasi outer & inner model pada SEM-PLS, hingga penyusunan tabel dan narasi pembahasan siap pakai.",
    teknologi: ["EViews", "SmartPLS", "SPSS"],
  },
  {
    id: 3,
    judul: "Sistem Otomasi Dokumen & Rekap Data",
    kategori: "Otomasi",
    gambarUrl: "/bku.png",
    deskripsiSingkat:
      "Otomasi pembuatan surat/laporan massal dan rekapitulasi database menggunakan Google Apps Script.",
    detailLengkap:
      "Memangkas waktu pekerjaan administrasi berulang hingga 80% dengan menghubungkan Google Sheets langsung ke template Google Docs dan ekspor PDF otomatis.",
    teknologi: ["Google Apps Script", "Google Sheets", "Automation"],
  },
  {
    id: 4,
    judul: "Portal Informasi & Layanan Digital",
    kategori: "Web",
    gambarUrl: "/portal.png",
    deskripsiSingkat:
      "Halaman informasi terpusat yang ringan, responsif di ponsel, dan memudahkan akses dokumen publik.",
    detailLengkap:
      "Dirancang dengan struktur navigasi bersih agar pengunjung dapat menemukan informasi penting maupun mengunduh berkas dengan cepat dari perangkat apa pun.",
    teknologi: ["HTML5", "CSS Grid", "JavaScript"],
  },
];

const DAFTAR_TESTIMONI = [
  {
    id: 1,
    inisial: "AN",
    nama: "A.N. — Mahasiswa Manajemen",
    layanan: "Olah Data SmartPLS & EViews",
    ulasan:
      "Output EViews dan SmartPLS dijelaskan step-by-step cara membacanya, jadi pas bimbingan dan sidang sangat paham dengan hasil datanya. Fast respon banget!",
  },
  {
    id: 2,
    inisial: "RA",
    nama: "R.A. — Mahasiswa Informatika",
    layanan: "Bantuan Tugas Web & Laravel",
    ulasan:
      "Pengerjaan cepat dan kodenya rapi banget. Dijelaskan juga alur programnya dari awal sampai akhir jadi paham pas ditanya dosen.",
  },
  {
    id: 3,
    inisial: "DS",
    nama: "D.S. — Staf Administrasi & Keuangan",
    layanan: "Otomasi Google Sheets & Apps Script",
    ulasan:
      "Rekap laporan yang tadinya makan waktu berjam-jam sekarang tinggal sekali klik langsung jadi PDF otomatis. Sangat membantu!",
  },
];

const ALUR_PEMESANAN = [
  {
    nomor: "1",
    judul: "Konsultasi Kebutuhan",
    deskripsi:
      "Kirim detail proyek, data penelitian, atau tugas Anda beserta batas waktu (deadline) untuk diskusi awal gratis.",
  },
  {
    nomor: "2",
    judul: "Kesepakatan & Pengerjaan",
    deskripsi:
      "Setelah rincian dan biaya disepakati, pengerjaan langsung diproses secara sistematis dengan update berkala.",
  },
  {
    nomor: "3",
    judul: "Penjelasan & Serah Terima",
    deskripsi:
      "Hasil dicek bersama hingga sesuai permintaan, disertai penjelasan singkat cara membaca hasil/kode sebelum selesai.",
  },
];

const DAFTAR_FAQ = [
  {
    tanya: "Apakah hasil olah data SPSS, SmartPLS, atau EViews disertai penjelasan?",
    jawab:
      "Ya, setiap hasil olah data tidak hanya dikirimkan file output mentahnya, tetapi juga disertai narasi interpretasi per uji serta penjelasan singkat agar Anda mudah memahaminya.",
  },
  {
    tanya: "Apakah kerahasiaan data penelitian dan dokumen tugas dijamin aman?",
    jawab:
      "100% aman. Seluruh dataset, file skripsi/tugas, maupun identitas pemesan dijaga kerahasiaannya dan tidak pernah dibagikan atau dipublikasikan.",
  },
  {
    tanya: "Bagaimana sistem pembayaran dan garansi revisinya?",
    jawab:
      "Untuk pekerjaan ringan bisa dibayar setelah pratinjau hasil selesai. Untuk proyek menengah/besar cukup DP 30–50% di awal, dan sudah termasuk gratis revisi minor sesuai kesepakatan awal.",
  },
  {
    tanya: "Bisa membantu tugas Manajemen, Akuntansi, atau coding dengan deadline mepet?",
    jawab:
      "Bisa, silakan langsung klik tombol Chat WhatsApp dengan menyertakan detail kebutuhan dan tenggat waktunya agar segera dicek slot jadwal pengerjaan.",
  },
];

// ==========================================
// 2. KOMPONEN UTAMA
// ==========================================
function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("chamber_theme") === "dark";
  });
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const [fotoGagal, setFotoGagal] = useState(false);
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [proyekDipilih, setProyekDipilih] = useState(null);
  const [faqAktif, setFaqAktif] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedField, setCopiedField] = useState("");

  // State Efek Ketik Otomatis (Typing Text)
  const [teksKetik, setTeksKetik] = useState("");
  const [indeksPeran, setIndeksPeran] = useState(0);
  const [sedangHapus, setSedangHapus] = useState(false);

  // State Form Kontak
  const [formData, setFormData] = useState({ nama: "", kontak: "", pesan: "" });
  const [sedangMengirim, setSedangMengirim] = useState(false);
  const [statusKirim, setStatusKirim] = useState("");

  // Simpan preferensi tema
  useEffect(() => {
    localStorage.setItem("chamber_theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Efek Ketik Otomatis di Hero
  useEffect(() => {
    const kalimatPenuh = PROFIL.daftarPeranKetik[indeksPeran];
    const kecepatan = sedangHapus ? 32 : 60;

    const timer = setTimeout(() => {
      if (!sedangHapus && teksKetik.length < kalimatPenuh.length) {
        setTeksKetik(kalimatPenuh.slice(0, teksKetik.length + 1));
      } else if (!sedangHapus && teksKetik.length === kalimatPenuh.length) {
        setTimeout(() => setSedangHapus(true), 1700);
      } else if (sedangHapus && teksKetik.length > 0) {
        setTeksKetik(kalimatPenuh.slice(0, teksKetik.length - 1));
      } else if (sedangHapus && teksKetik.length === 0) {
        setSedangHapus(false);
        setIndeksPeran((prev) => (prev + 1) % PROFIL.daftarPeranKetik.length);
      }
    }, kecepatan);

    return () => clearTimeout(timer);
  }, [teksKetik, sedangHapus, indeksPeran]);

  // Deteksi Scroll untuk Progress Bar & Tombol Kembali ke Atas
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      setScrollProgress(progress);
      setShowScrollTop(scrollTop > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animasi Reveal-on-Scroll menggunakan IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const elemenReveal = document.querySelectorAll(".reveal");
    elemenReveal.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [kategoriAktif]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSalinTeks = (nilai, label) => {
    navigator.clipboard.writeText(nilai);
    setCopiedField(label);
    setTimeout(() => setCopiedField(""), 2000);
  };

  const kategoriList = ["Semua", "Web", "Statistik", "Otomasi"];

  const proyekTersaring =
    kategoriAktif === "Semua"
      ? DAFTAR_PROYEK
      : DAFTAR_PROYEK.filter((item) => item.kategori === kategoriAktif);

  const handlePilihLayanan = (judulLayanan) => {
    setFormData((prev) => ({
      ...prev,
      pesan: `Halo Syd (Chamber Consultan), saya tertarik menggunakan layanan "${judulLayanan}". Berikut detail kebutuhan & deadline saya: `,
    }));
    const elemenKontak = document.getElementById("kontak");
    if (elemenKontak) {
      elemenKontak.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleKirimPesan = async (e) => {
    e.preventDefault();
    setSedangMengirim(true);
    setStatusKirim("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: PROFIL.web3formsKey.trim(),
          subject: `Pesan / Order Baru dari ${formData.nama}`,
          from_name: "CHAMBER CONSULTAN — Portofolio",
          Nama_Pengirim: formData.nama,
          Kontak_WA_atau_Email: formData.kontak,
          Detail_Kebutuhan: formData.pesan,
        }),
      });

      const hasil = await response.json();
      if (hasil.success) {
        setStatusKirim("sukses");
        setFormData({ nama: "", kontak: "", pesan: "" });
      } else {
        setStatusKirim("gagal");
      }
    } catch {
      setStatusKirim("gagal");
    } finally {
      setSedangMengirim(false);
      setTimeout(() => setStatusKirim(""), 5000);
    }
  };

  const linkWhatsApp = `https://wa.me/${PROFIL.whatsappNomor}?text=${encodeURIComponent(
    formData.pesan ||
      "Halo Syd (Chamber Consultan), saya ingin konsultasi mengenai pembuatan web / olah data (SPSS, SmartPLS, EViews) / pendampingan tugas."
  )}`;

  return (
    <div className="app" data-theme={darkMode ? "dark" : "light"}>
      {/* Background Animasi (Aurora + Tech Grid + Partikel) */}
      <div className="bg-canvas" aria-hidden="true">
        <div className="bg-aurora"></div>
        <div className="bg-grid"></div>
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>
        <div className="bg-particles">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Navbar Fixed + Progress Bar */}
      <nav className="navbar">
        <div className="logo" onClick={scrollToTop}>
          {PROFIL.brand}.
        </div>

        <div className="nav-right">
          <div className="nav-links">
            <a href="#tentang">Tentang</a>
            <a href="#layanan">Layanan & Jasa</a>
            <a href="#proyek">Karya</a>
            <a href="#testimoni">Testimoni</a>
            <a href="#faq">FAQ</a>
            <a href="#kontak">Kontak</a>
          </div>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
            title="Ganti tema nyaman di mata"
          >
            {darkMode ? "☀️ Terang" : "🌙 Gelap"}
          </button>

          <button
            className="mobile-menu-btn"
            aria-label="Menu Navigasi"
            onClick={() => setMenuTerbuka(!menuTerbuka)}
          >
            {menuTerbuka ? "✕" : "☰"}
          </button>
        </div>

        <div className="scroll-progress-track">
          <div
            className="scroll-progress-bar"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </nav>

      {/* Dropdown Menu Khusus HP */}
      {menuTerbuka && (
        <div className="mobile-dropdown">
          <a href="#tentang" onClick={() => setMenuTerbuka(false)}>Tentang Kami</a>
          <a href="#layanan" onClick={() => setMenuTerbuka(false)}>Layanan & Jasa</a>
          <a href="#keahlian" onClick={() => setMenuTerbuka(false)}>Keahlian</a>
          <a href="#proyek" onClick={() => setMenuTerbuka(false)}>Portofolio Karya</a>
          <a href="#testimoni" onClick={() => setMenuTerbuka(false)}>Testimoni Klien</a>
          <a href="#faq" onClick={() => setMenuTerbuka(false)}>FAQ</a>
          <a href="#kontak" onClick={() => setMenuTerbuka(false)}>Konsultasi & Kontak</a>
        </div>
      )}

      <main className="container">
        {/* Hero Section */}
        <section className="hero reveal visible">
          <div>
            <span className="badge">
              <span className="status-dot"></span>
              {PROFIL.peran}
            </span>
            <h1>
              Solusi Digital & Data <br />
              <span className="gradient-text">{PROFIL.brand}</span>
            </h1>

            {/* Efek Ketik Otomatis */}
            <div className="typing-box">
              <span>{teksKetik}</span>
              <span className="typing-cursor"></span>
            </div>

            <p>{PROFIL.ringkasan}</p>
            <div className="hero-actions">
              <a href="#layanan" className="btn-primary">
                Lihat Layanan & Jasa →
              </a>
              <a href="#proyek" className="btn-secondary">
                Portofolio Karya
              </a>
              {PROFIL.cvUrl && (
                <a
                  href={PROFIL.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  📄 Unduh Profil / CV
                </a>
              )}
            </div>
          </div>

          <div className="profile-card">
            <div className="avatar-circle">
              {PROFIL.fotoUrl && !fotoGagal ? (
                <img
                  src={PROFIL.fotoUrl}
                  alt={PROFIL.brand}
                  className="avatar-img"
                  onError={() => setFotoGagal(true)}
                />
              ) : (
                PROFIL.inisial
              )}
            </div>
            <h3>{PROFIL.brand}</h3>
            <span className="profile-role">{PROFIL.founderLabel}</span>
            <span className="profile-location">{PROFIL.lokasi}</span>
            <span className="profile-pill">✓ Siap Terima Proyek & Olah Data</span>
            <span className="response-tag">⚡ Respon Cepat & Privasi Terjaga</span>
          </div>
        </section>

        {/* Tentang Kami */}
        <section id="tentang" className="section reveal">
          <div className="section-header">
            <span className="section-tag">Profil Konsultan</span>
            <h2>Tentang Chamber Consultan</h2>
            <p>{PROFIL.tentang}</p>
          </div>
          <div className="stats-grid">
            {STATISTIK.map((stat, i) => (
              <div key={i} className="stat-box">
                <h3>{stat.angka}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Layanan & Jasa (4 Kartu Simetris 2x2) */}
        <section id="layanan" className="section reveal">
          <div className="section-header">
            <span className="section-tag">Katalog Jasa</span>
            <h2>Layanan & Pendampingan Digital</h2>
            <p>
              Pilih layanan yang sesuai dengan kebutuhan Anda—mulai dari
              pembuatan website, olah data SPSS/SmartPLS/EViews, otomasi sistem,
              hingga bantuan tugas Manajemen & Akuntansi.
            </p>
          </div>

          <div className="services-grid">
            {DAFTAR_LAYANAN.map((layanan) => (
              <div key={layanan.id} className="service-card">
                <div>
                  <div className="service-top">
                    <div className="service-icon">{layanan.ikon}</div>
                    <span className="service-badge">{layanan.label}</span>
                  </div>
                  <h3>{layanan.judul}</h3>
                  <span className="service-price">{layanan.hargaMulai}</span>
                  <p>{layanan.deskripsi}</p>
                  <ul className="service-list">
                    {layanan.poin.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                <button
                  className="btn-primary"
                  style={{ width: "100%" }}
                  onClick={() => handlePilihLayanan(layanan.judul)}
                >
                  Pesan Layanan Ini →
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Keahlian */}
        <section id="keahlian" className="section reveal">
          <div className="section-header">
            <span className="section-tag">Kompetensi</span>
            <h2>Keahlian & Perangkat Analisis</h2>
            <p>
              Perangkat pengembangan web, analisis statistik, dan otomasi yang
              kami kuasai.
            </p>
          </div>
          <div className="skills-grid">
            {DAFTAR_KEAHLIAN.map((skill, index) => (
              <div key={index} className="skill-card">
                <strong>{skill.nama}</strong>
                <span className="skill-level">{skill.tingkat}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Karya & Proyek */}
        <section id="proyek" className="section reveal">
          <div className="section-header">
            <span className="section-tag">Portofolio</span>
            <h2>Bukti Karya & Studi Kasus</h2>
            <p>
              Filter berdasarkan bidang atau klik kartu untuk melihat rincian
              pengerjaan.
            </p>
          </div>

          <div className="filter-bar">
            {kategoriList.map((kategori) => {
              const jumlah =
                kategori === "Semua"
                  ? DAFTAR_PROYEK.length
                  : DAFTAR_PROYEK.filter((p) => p.kategori === kategori).length;
              return (
                <button
                  key={kategori}
                  className={`filter-btn ${
                    kategoriAktif === kategori ? "active" : ""
                  }`}
                  onClick={() => setKategoriAktif(kategori)}
                >
                  {kategori} ({jumlah})
                </button>
              );
            })}
          </div>

          <div className="projects-grid">
            {proyekTersaring.map((proyek) => (
              <div key={proyek.id} className="card">
                <div className="project-thumb">
                  {proyek.gambarUrl ? (
                    <img src={proyek.gambarUrl} alt={proyek.judul} />
                  ) : (
                    <div className="mockup-window">
                      <div className="mockup-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                      <div className="mockup-body">
                        <div className="mockup-line" style={{ width: "65%" }}></div>
                        <div className="mockup-line" style={{ width: "90%" }}></div>
                        <div className="mockup-line" style={{ width: "45%" }}></div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="card-body">
                  <div>
                    <span className="card-category">{proyek.kategori}</span>
                    <h3>{proyek.judul}</h3>
                    <p>{proyek.deskripsiSingkat}</p>
                  </div>
                  <div>
                    <div className="tech-tags">
                      {proyek.teknologi.map((tech, idx) => (
                        <span key={idx} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <button
                      className="card-link"
                      onClick={() => setProyekDipilih(proyek)}
                    >
                      Lihat Detail Karya <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimoni Klien */}
        <section id="testimoni" className="section reveal">
          <div className="section-header">
            <span className="section-tag">Kepercayaan Klien</span>
            <h2>Apa Kata Mereka?</h2>
            <p>
              Pengalaman pengguna jasa yang telah mempercayakan proyek web, olah
              data penelitian, dan kebutuhan digitalnya.
            </p>
          </div>

          <div className="testimonials-grid">
            {DAFTAR_TESTIMONI.map((item) => (
              <div key={item.id} className="testimonial-card">
                <div>
                  <div className="stars">★★★★★</div>
                  <p className="testimonial-quote">"{item.ulasan}"</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-badge">{item.inisial}</div>
                  <div>
                    <strong>{item.nama}</strong>
                    <span>{item.layanan}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Alur Pemesanan */}
        <section className="section reveal">
          <div className="section-header">
            <span className="section-tag">Cara Kerja</span>
            <h2>Alur Pemesanan Mudah & Transparan</h2>
            <p>Tiga langkah ringkas dari diskusi awal hingga hasil siap digunakan.</p>
          </div>
          <div className="steps-grid">
            {ALUR_PEMESANAN.map((step) => (
              <div key={step.nomor} className="step-card">
                <div className="step-number">{step.nomor}</div>
                <h3>{step.judul}</h3>
                <p>{step.deskripsi}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Interaktif */}
        <section id="faq" className="section reveal">
          <div className="section-header">
            <span className="section-tag">Tanya Jawab</span>
            <h2>Pertanyaan yang Sering Diajukan</h2>
            <p>Klik pertanyaan di bawah untuk melihat jawabannya.</p>
          </div>

          <div className="faq-list">
            {DAFTAR_FAQ.map((faq, index) => {
              const terbuka = faqAktif === index;
              return (
                <div key={index} className={`faq-item ${terbuka ? "open" : ""}`}>
                  <button
                    className="faq-question"
                    onClick={() => setFaqAktif(terbuka ? null : index)}
                  >
                    <span>{faq.tanya}</span>
                    <span className="faq-icon">+</span>
                  </button>
                  {terbuka && <div className="faq-answer">{faq.jawab}</div>}
                </div>
              );
            })}
          </div>
        </section>

        {/* Kontak dengan Salin Sekali Klik */}
        <section id="kontak" className="section reveal">
          <div className="section-header">
            <span className="section-tag">Hubungi Kami</span>
            <h2>Konsultasi & Pemesanan</h2>
            <p>
              Ceritakan detail proyek, data penelitian, atau tugas Anda.
              Konsultasi awal gratis sebelum mulai pengerjaan.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info-box">
              <div className="contact-item">
                <span>Email</span>
                <div className="contact-row">
                  <strong>{PROFIL.email}</strong>
                  <button
                    type="button"
                    className={`copy-btn ${copiedField === "email" ? "copied" : ""}`}
                    onClick={() => handleSalinTeks(PROFIL.email, "email")}
                  >
                    {copiedField === "email" ? "✓ Tersalin!" : "📋 Salin"}
                  </button>
                </div>
              </div>

              <div className="contact-item">
                <span>WhatsApp</span>
                <div className="contact-row">
                  <strong>{PROFIL.whatsappTampil}</strong>
                  <button
                    type="button"
                    className={`copy-btn ${copiedField === "wa" ? "copied" : ""}`}
                    onClick={() => handleSalinTeks(PROFIL.whatsappTampil, "wa")}
                  >
                    {copiedField === "wa" ? "✓ Tersalin!" : "📋 Salin"}
                  </button>
                </div>
              </div>

              <div className="contact-item">
                <span>Domisili</span>
                <strong>{PROFIL.lokasi}</strong>
              </div>

              <div className="contact-item">
                <span>Akses Cepat</span>
                <div className="social-links">
                  <a
                    href={linkWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-chip"
                  >
                    💬 WhatsApp Langsung
                  </a>
                  <a href={`mailto:${PROFIL.email}`} className="social-chip">
                    ✉️ Kirim Email
                  </a>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleKirimPesan}>
              <input
                type="text"
                placeholder="Nama Anda"
                required
                value={formData.nama}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              />
              <input
                type="text"
                placeholder="No. WhatsApp / Alamat Email"
                required
                value={formData.kontak}
                onChange={(e) => setFormData({ ...formData, kontak: e.target.value })}
              />
              <textarea
                rows="4"
                placeholder="Jelaskan kebutuhan website, olah data (SPSS/SmartPLS/EViews), atau tugas Anda..."
                required
                value={formData.pesan}
                onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
              />
              <div className="form-actions">
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={sedangMengirim}
                >
                  {sedangMengirim ? "Mengirim..." : "Kirim ke Email →"}
                </button>
                <a
                  href={linkWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa"
                >
                  💬 Lanjut ke WhatsApp
                </a>
              </div>

              {statusKirim === "sukses" && (
                <div className="alert-success">
                  ✓ Pesan berhasil terkirim ke tim Chamber Consultan! Terima kasih telah menghubungi.
                </div>
              )}

              {statusKirim === "gagal" && (
                <div
                  style={{
                    background: "rgba(239, 68, 68, 0.14)",
                    border: "1px solid rgba(239, 68, 68, 0.4)",
                    color: "#ef4444",
                    padding: "13px",
                    borderRadius: "12px",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                  }}
                >
                  ✕ Gagal mengirim pesan. Pastikan koneksi lancar atau langsung hubungi via WhatsApp.
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* Tombol Mengambang: Scroll to Top + Chat WhatsApp */}
      <div className="floating-actions">
        {showScrollTop && (
          <button
            className="scroll-top-btn"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            title="Kembali ke atas"
          >
            ↑
          </button>
        )}
        <a
          href={linkWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="wa-float"
        >
          💬 Chat WhatsApp
        </a>
      </div>

      {/* Pop-up Modal Detail Proyek */}
      {proyekDipilih && (
        <div className="modal-backdrop" onClick={() => setProyekDipilih(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {proyekDipilih.gambarUrl && (
              <img
                src={proyekDipilih.gambarUrl}
                alt={proyekDipilih.judul}
                style={{
                  width: "100%",
                  borderRadius: "12px",
                  marginBottom: "16px",
                  border: "1px solid var(--border)",
                }}
              />
            )}
            <span className="card-category">{proyekDipilih.kategori}</span>
            <h3>{proyekDipilih.judul}</h3>
            <p>{proyekDipilih.detailLengkap}</p>
            <div className="tech-tags" style={{ marginBottom: "24px" }}>
              {proyekDipilih.teknologi.map((tech, idx) => (
                <span key={idx} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
            <button
              className="btn-primary"
              onClick={() => setProyekDipilih(null)}
            >
              Tutup Detail
            </button>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-ticker">
          © {new Date().getFullYear()} SydCode || CHAMBER CONSULTAN — All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;