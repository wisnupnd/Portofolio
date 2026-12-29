// =====================================================================
// FILE KONFIGURASI UTAMA
// Semua isi website diatur dari sini: menu, foto, bio, statistik,
// pengalaman, project, keahlian, sertifikat, dan kontak.
// Cukup ubah teks/link di bawah ini — tampilan akan ikut berubah.
// =====================================================================

// Nama rumah sakit pada project LAN. Ganti jika ingin menyebut namanya,
// contoh: "RS Contoh Sehat".
const hospitalName = "Siloam Hospital Mampang";

window.CONFIG = {
  // Teks brand di pojok kiri atas navbar
  brand: "My Portfolio",

  // Menu navbar. `id` harus sama dengan id section di halaman.
  nav: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "achievements", label: "Project Achievement" },
    { id: "skills", label: "Skills" },
    { id: "certifications", label: "Certifications" },
  ],
  navCta: { id: "contact", label: "Contact Me!" },

  // Foto profil: isi dengan link/URL foto (mis. "https://.../foto.jpg").
  // Jika kosong atau gagal dimuat, tampil placeholder inisial.
  profilePhotoUrl: "",
  initials: "WP",

  hero: {
    status: "Open to IT Support Opportunities • Bekasi, Indonesia",
    name: "Wisnu Pandu Wiweko",
    role: "IT Support Specialist",
    summary:
      "Undergraduate Computer Science student at University of Bhayangkara Jakarta Raya with 1 year of internship and hands-on IT experience. Disciplined, problem-solving, and a quick learner committed to continuous professional development in IT.",
    primaryCta: { label: "View Experience", target: "experience" },
    secondaryCta: { label: "Contact Me", target: "contact" },
  },

  // Statistik singkat (4 kartu)
  stats: [
    { value: "1 Year", label: "IT Support Experience" },
    { value: "3 Certificates", label: "Cisco Networking Academy" },
    { value: "4 Roles", label: "Internships, Freelance & Project-Based" },
    { value: "300+", label: "Monthly Email Distribution" },
  ],

  about: {
    title: "About Me",
    text: "Undergraduate Computer Science student at University of Bhayangkara Jakarta Raya with 1 year of internship and hands-on IT experience. Disciplined, problem-solving, and a quick learner committed to continuous professional development in IT.",
    education: {
      school: "University of Bhayangkara Jakarta Raya",
      degree: "Bachelor of Computer Science",
      period: "2020 - Present",
    },
  },

  // Pengalaman (urutan teratas = terbaru)
  experienceTitle: "Internship and Freelance Experience",
  experience: [
    {
      role: "Assistant Project Leader",
      company: "PT. Millenium Mitra Talenta",
      type: "Project-Based",
      period: "September 2026",
      points: [
        "Assisted the Project Leader in coordinating a Ground Water Tank (GWT) cleaning project",
        "Documented daily project activities and reported progress to the Project Leader",
        "Managed overall project reporting and documentation to keep records accurate and well organized",
      ],
    },
    {
      role: "Freelance IT Support",
      company: "S&S Luxe Salon, Cikarang",
      type: "Freelance",
      period: "July 2026",
      points: [
        "Installed a Point of Sale (POS) application to support the salon's cashier operations",
        "Performed hardware installation of the PC and receipt printer for the POS system",
      ],
    },
    {
      role: "IT Support & Marketing",
      company: "PT. Millenium Mitra Talenta",
      type: "Internship",
      period: "June 2025 - December 2025",
      points: [
        "Delivered technical support to end-users, diagnosing and resolving hardware and software issues to ensure operational efficiency",
        "Executed regular software updates and patch management to maintain system security and performance",
        "Assisted in IT asset management, maintaining accurate records and audits of hardware and software inventory",
        `Supported the deployment of LAN infrastructure for ${hospitalName}, actively participating in the direct installation and cabling process`,
        "Executed the monthly distribution of 300+ emails and managed email marketing campaigns",
      ],
    },
    {
      role: "IT Support",
      company: "PT. Wahana Duta Jaya Rucika",
      type: "Internship",
      period: "April 2023 - June 2023",
      points: [
        "Assisted in IT asset management, ensuring accurate tracking and managing of hardware and software inventory",
        "Provided technical support to end-users, diagnosing and resolving hardware and software issues to ensure smooth operations",
        "Executed scheduled server health checks, monitoring infrastructure and software performance to prevent downtime",
      ],
    },
  ],

  // Project & pencapaian (grid 2x2)
  achievementsTitle: "Featured IT Projects & Achievements",
  achievements: [
    {
      title: "Hospital LAN Infrastructure",
      tag: "Networking & Cabling",
      text: `Supported the deployment of LAN infrastructure for ${hospitalName}, actively participating in the direct installation and cabling process.`,
    },
    {
      title: "POS System Implementation",
      tag: "Hardware & Installation",
      text: "End-to-end installation of POS software, PC unit, and receipt printer for S&S Luxe Salon cashier operations.",
    },
    {
      title: "Server Health Check & Asset Audit",
      tag: "IT Infrastructure",
      text: "Executed scheduled server health checks to prevent downtime alongside structured hardware and software inventory tracking.",
    },
    {
      title: "Patch Management & Email Operations",
      tag: "Security & Operations",
      text: "Executed routine software updates and patch management to maintain device security, plus managing the monthly distribution of 300+ emails.",
    },
  ],

  // Keahlian
  skillsTitle: "Technical & Soft Skills",
  hardSkills: [
    {
      group: "Infrastructure & IT Support",
      items: [
        "Software & Hardware Management",
        "End-User Support",
        "IT Asset Management",
        "Patch Management",
        "Server Health Check",
        "LAN Cabling",
        "POS Installation",
      ],
    },
    { group: "Operating System", items: ["Windows"] },
    { group: "Programming Languages", items: ["JavaScript", "PHP", "Python"] },
    { group: "Tools", items: ["Microsoft Office", "Visual Studio Code", "Canva"] },
  ],
  softSkills: [
    "Teamwork",
    "Communication",
    "Problem Solving",
    "Time Management",
    "Adaptability",
    "Critical Thinking",
  ],

  // Sertifikat.
  // imageUrl = link gambar sertifikat (kosong = tampil placeholder).
  // fileUrl  = link PDF Google Drive / verify link Credly (kosong = tombol disembunyikan).
  certifications: [
    {
      title: "CCNP Enterprise: Core Networking",
      issuer: "Cisco Networking Academy",
      imageUrl: "",
      fileUrl: "https://drive.google.com/file/d/1XhwgwH6yhFTuU6aP8Juq7vKHtneX2G6y/view?usp=sharing",
    },
    {
      title: "Cybersecurity Essentials",
      issuer: "Cisco Networking Academy",
      imageUrl: "",
      fileUrl: "https://drive.google.com/file/d/18xK-MjkmkHSe-vDicbIJFVzWGZWAPxRI/view?usp=sharing",
    },
    {
      title: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy",
      imageUrl: "",
      fileUrl: "https://drive.google.com/file/d/1zYvDnMdazdoZBAubd4YRBgd23PCJIxrR/view?usp=sharing",
    },
  ],

  // Kontak
  contact: {
    // Form kontak: isi SALAH SATU. Keduanya kosong = membuka aplikasi email pengunjung.
    web3formsKey: "", // access key gratis dari web3forms.com
    formspreeId: "", // atau ID form dari formspree.io, mis. "abcdwxyz"
    title: "Let's Connect!",
    text: "Open to career opportunities in IT Support, Helpdesk, or Technical Operations across Bekasi, Jabodetabek, as well as hybrid or remote roles.",
    email: "wisnupandu36@gmail.com",
    whatsappLabel: "+62 813 1606 2869",
    whatsappUrl: "https://wa.me/6281316062869",
    linkedinLabel: "linkedin.com/in/wisnupanduwiweko",
    linkedinUrl: "https://www.linkedin.com/in/wisnupanduwiweko",
    location: "Bekasi, West Java, Indonesia",
  },

  footer: "© 2026 Wisnu Pandu Wiweko • IT Support Specialist",
};
