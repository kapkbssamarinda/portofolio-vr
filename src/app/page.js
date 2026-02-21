import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Briefcase, GraduationCap, Code, Download, ChevronRight } from 'lucide-react';

// =========================================================
// DATA DIRI VIANY RAMADHANY
// =========================================================
const data = {
  personal: {
    name: "Viany Ramadhany",
    role: "IT Support & Junior Web Programmer",
    description: "Lulusan Sistem Informasi dengan pengalaman praktis di bidang IT Support dan Web Development. Memiliki sertifikasi BNSP sebagai Junior Web Programmer dan pengalaman dalam audit sistem logistik serta keuangan.",
    contact: {
      email: "ramadhany.viany04@proton.me", // Ganti dengan email asli
      phone: "+62 878-8133-1743",      // Ganti dengan no hp asli
      location: "Samarinda, Kalimantan Timur",
      github: "https://github.com/dzramax04", // Ganti jika ada
      linkedin: "https://linkedin.com/in/vianyrama28", // Ganti jika ada
    }
  },
  experience: [
    {
      company: "Kantor Akuntan Publik Kuncara Budi Santosa dan Rekan",
      branch: "Cabang Samarinda",
      role: "IT Support",
      period: "2025 - Sekarang",
      description: "Bertanggung jawab atas pemeliharaan infrastruktur IT, troubleshooting hardware/software, dan mendukung teknis operasional audit.",
      logo: "/logos/kap.png" // Nanti ganti path ini dengan gambar logomu
    },
    {
      company: "Rumah Ulin Arya",
      branch: "",
      role: "Logistik",
      period: "2024 - 2025",
      description: "Mengelola manajemen stok barang, pendataan keluar-masuk logistik, dan memastikan ketersediaan barang operasional.",
      logo: "/logos/ulin.jpg"
    }
  ],
  education: [
    {
      school: "Balai Pelatihan Vokasi dan Produktivitas (BPVP)",
      major: "Junior Web Programmer",
      period: "2024",
      note: "Sertifikasi Kompetensi BNSP",
      logo: "/logos/bpvp.png"
    },
    {
      school: "Universitas Mulia Samarinda",
      major: "S1 Sistem Informasi",
      period: "2018 - 2023",
      note: "Fokus pada pengembangan sistem informasi perusahaan.",
      logo: "/logos/umulia.png"
    },
    {
      school: "SMK Negeri 5 Samarinda",
      major: "Teknik Komputer dan Jaringan (TKJ)",
      period: "2015 - 2018",
      note: "Dasar jaringan dan troubleshooting komputer.",
      logo: "/logos/smk5.png"
    }
  ],
  projects: [
    {
      title: "Sistem Monetary Unit Sampling (MUS)",
      category: "Web App for Audit",
      tech: ["HTML", "JavaScript", "CSS"],
      description: "Aplikasi berbasis web untuk membantu auditor dalam melakukan sampling unit moneter secara otomatis dan akurat.",
      link: "#",
      image: "/projects/mus.png"
    },
    {
      title: "Sistem Clean Data Buku Besar",
      category: "Data Processing Tool",
      tech: ["Python", "Accurate", "MYOB", "CSS", "HTML"],
      description: "Sistem berbasis web untuk membersihkan dan memvalidasi data buku besar dari software akuntansi Accurate dan MYOB.",
      link: "#",
      image: "/projects/clean-data.png"
    }
  ]
};

// =========================================================
// KOMPONEN PORTFOLIO
// =========================================================

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-teal-100 selection:text-teal-900">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="container mx-auto px-6 h-16 flex justify-between items-center">
          <span className="text-xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
            VIANY RAMADHANY
          </span>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-teal-600 transition">Tentang</a>
            <a href="#experience" className="hover:text-teal-600 transition">Pengalaman</a>
            <a href="#projects" className="hover:text-teal-600 transition">Project</a>
            <a href="#education" className="hover:text-teal-600 transition">Pendidikan</a>
          </div>
          <a href="#contact" className="px-5 py-2 bg-slate-900 text-white text-sm font-medium rounded-full hover:bg-slate-800 transition">
            Kontak
          </a>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="about" className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-5xl text-center md:text-left md:flex items-center gap-12">
          {/* Foto Profil Area */}
          <div className="md:w-1/3 flex justify-center mb-8 md:mb-0 relative">
             <div className="absolute inset-0 bg-gradient-to-tr from-teal-200 to-blue-200 rounded-full blur-2xl opacity-50 animate-pulse"></div>
             <div className="w-64 h-64 relative bg-white p-2 rounded-full shadow-xl">
                <div className="w-full h-full bg-slate-200 rounded-full overflow-hidden flex items-center justify-center text-slate-400">
                  <img src="/profile/foto_profil.png" alt={`${data.personal.name} - Foto Profil`} className="w-auto h-full max-w-full object-contain" loading="lazy" />
                </div>
             </div>
          </div>
          
          {/* Text Area */}
          <div className="md:w-2/3">

            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-slate-900 leading-tight">
              Hi, Saya <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">{data.personal.name}</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-2xl">
              {data.personal.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#contact" className="flex items-center justify-center gap-2 px-7 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition shadow-lg shadow-teal-600/20">
                <Mail size={18} /> Hubungi Saya
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- EXPERIENCE SECTION (DENGAN LOGO) --- */}
      <section id="experience" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="flex items-center gap-3 mb-12">
            <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
              <Briefcase size={24} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Pengalaman Kerja</h2>
          </div>

          <div className="space-y-8">
            {data.experience.map((job, index) => (
              <div key={index} className="group relative bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-6">
                
                {/* Logo Area */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-xl border border-slate-200 flex items-center justify-center overflow-hidden">
                     {/* Placeholder Logo - akan menampilkan text jika gambar tidak ada */}
                     
                     {/* Jika file gambar ada, uncomment baris bawah ini: */}
                     <img src={job.logo} alt={job.company} className="w-full h-full object-contain p-2" />
                  </div>
                </div>

                {/* Content Area */}
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition">{job.role}</h3>
                      <p className="font-medium text-slate-700">{job.company}</p>
                      {job.branch && <p className="text-sm text-slate-500">{job.branch}</p>}
                    </div>
                    <span className="mt-2 md:mt-0 px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full w-fit">
                      {job.period}
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                    {job.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="py-20 bg-slate-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex items-center gap-3 mb-12">
            <div className="p-3 bg-teal-100 rounded-lg text-teal-600">
              <Code size={24} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Project Terbaru</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {data.projects.map((project, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-teal-300 hover:shadow-xl hover:-translate-y-1 transition duration-300">
                {/* Container Gambar */}
                <div className="h-48 overflow-hidden bg-slate-100 border-b border-slate-100 group-hover:opacity-90 transition">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover object-top" 
                  />
                </div>
                <div className="p-8">
                  <div className="text-xs font-bold text-teal-600 uppercase tracking-wider mb-2">{project.category}</div>
                  <h3 className="text-2xl font-bold mb-3 text-slate-900">{project.title}</h3>
                  <p className="text-slate-600 mb-6 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} className="inline-flex items-center font-bold text-teal-600 hover:text-teal-700 transition">
                    Lihat Detail <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- EDUCATION SECTION (DENGAN LOGO) --- */}
      <section id="education" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex items-center gap-3 mb-12">
            <div className="p-3 bg-purple-100 rounded-lg text-purple-600">
              <GraduationCap size={24} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Pendidikan & Sertifikasi</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {data.education.map((edu, index) => (
              <div key={index} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-purple-200 hover:bg-white hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-white rounded-lg border border-slate-200 flex items-center justify-center p-1 overflow-hidden">
                    {/* Placeholder Logo */}
                    
                    <img src={edu.logo} className="w-full h-full object-contain" />
                  </div>
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded">
                    {edu.period}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-1">{edu.school}</h3>
                <p className="text-purple-600 font-medium text-sm mb-3">{edu.major}</p>
                <p className="text-slate-500 text-sm leading-snug">{edu.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute right-0 top-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Siap untuk Kolaborasi?</h2>
          <p className="text-slate-400 mb-12 max-w-xl mx-auto">
            Saya terbuka untuk diskusi mengenai project IT dan peluang kerja sama lainnya.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
            <a href={`mailto:${data.personal.contact.email}`} className="flex items-center gap-3 px-6 py-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition border border-white/10">
              <Mail className="text-teal-400" />
              <div className="text-left">
                <div className="text-xs text-slate-400">Email</div>
                <div className="font-medium text-sm md:text-base">{data.personal.contact.email}</div>
              </div>
            </a>
            <a href="https://wa.me/6287881331743" target="_blank" className="flex items-center gap-3 px-6 py-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition border border-white/10">
              <Phone className="text-teal-400" />
              <div className="text-left">
                <div className="text-xs text-slate-400">WhatsApp</div>
                <div className="font-medium text-sm md:text-base">{data.personal.contact.phone}</div>
              </div>
            </a>
          </div>

          <div className="flex justify-center gap-6">
             <a href={data.personal.contact.linkedin} target="_blank" className="p-3 bg-slate-800 rounded-full hover:bg-blue-600 hover:text-white transition text-slate-400">
               <Linkedin size={20} />
             </a>
             <a href={data.personal.contact.github} target="_blank" className="p-3 bg-slate-800 rounded-full hover:bg-gray-700 hover:text-white transition text-slate-400">
               <Github size={20} />
             </a>
          </div>

          <div className="mt-20 pt-8 border-t border-slate-800 text-slate-500 text-sm">
            © 2025 Viany Ramadhany. All Rights Reserved. <br/>
            Build With Gemini AI.
          </div>
        </div>
      </section>

    </main>
  );
}