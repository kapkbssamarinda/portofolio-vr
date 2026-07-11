"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

// lucide-react's brand icons (Github, Linkedin) are deprecated and slated for
// removal in v1.0 (https://github.com/lucide-icons/lucide/issues/670), so these
// are inlined locally instead of depending on an export that will disappear.
function GithubIcon({ size = 24, className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 24, className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const data = {
  personal: {
    name: "Viany Ramadhany",
    role: "IT Support & Junior Web Programmer",
    description: "Lulusan Sistem Informasi dengan pengalaman praktis di bidang IT Support dan Web Development. Memiliki sertifikasi BNSP sebagai Junior Web Programmer dan pengalaman dalam audit sistem logistik serta keuangan.",
    personalNote: "Saya suka pekerjaan yang prosesnya jelas dan bisa dilacak — mungkin itu sebabnya betah di IT support sekaligus audit sistem.",
    contact: {
      email: "ramadhany.viany04@proton.me",
      phone: "+62 878-8133-1743",
      location: "Samarinda, Kalimantan Timur",
      github: "https://github.com/dzramax04",
      linkedin: "https://linkedin.com/in/vianyrama28",
    }
  },
  experience: [
    {
      company: "Kantor Akuntan Publik Kuncara Budi Santosa dan Rekan",
      branch: "Cabang Samarinda",
      role: "IT Support",
      period: "2025 - Now",
      description: "Bertanggung jawab atas pemeliharaan infrastruktur IT, troubleshooting hardware/software, dan mendukung teknis operasional audit.",
      logo: "/logos/kap.png" 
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
      logo: "/logos/bpvp.png",
      link: "https://bpvpsamarinda.kemnaker.go.id/"
    },
    {
      school: "Universitas Mulia Samarinda",
      major: "S1 Sistem Informasi",
      period: "2018 - 2023",
      note: "Fokus pada pengembangan sistem informasi perusahaan.",
      logo: "/logos/umulia.png",
      link: "https://psdku.universitasmulia.ac.id/"
    },
    {
      school: "SMK Negeri 5 Samarinda",
      major: "Teknik Komputer dan Jaringan (TKJ)",
      period: "2015 - 2018",
      note: "Dasar jaringan dan troubleshooting komputer.",
      logo: "/logos/smk5.png",
      link: "https://www.smkn5smr.sch.id/"
    }
  ],
  projects: [
    {
      title: "Sistem Monetary Unit Sampling (MUS)",
      category: "Web App for Audit",
      tech: ["JavaScript", "Bootstrap", "jsPDF"],
      description: "Aplikasi berbasis web untuk membantu auditor dalam melakukan sampling unit moneter secara otomatis dan akurat.",
      link: "https://kapkbssamarinda.github.io/MUS-Mode-Template/",
      image: "/projects/mus.png"
    },
    {
      title: "Sistem Clean Data Buku Besar",
      category: "Data Processing Tool",
      tech: ["Python", "Streamlit"],
      description: "Sistem berbasis web untuk membersihkan dan memvalidasi data buku besar dari software akuntansi Accurate dan MYOB.",
      link: "https://kapkbssamarinda-cleandata-accurate.streamlit.app/",
      image: "/projects/clean-data.png"
    },
    {
      title: "Perhitungan Imbalan Pasca Kerja (Metode PUC)",
      category: "Financial / Actuarial Tool",
      tech: ["Next.js", "Tailwind CSS"],
      description: "Sistem untuk menghitung liabilitas imbalan pasca kerja sebuah perusahaan menggunakan metode Projected Unit Credit (PUC).",
      link: "https://puc-v2.vercel.app/",
      image: "/projects/puc.png"
    },
    {
      title: "Tax Merger Pro",
      category: "Utility Tool",
      tech: ["Next.js", "Tailwind CSS"],
      description: "Automatisasi penggabungan file PDF faktur pajak yang jumlahnya masif untuk menghemat waktu pengerjaan manual.",
      link: "https://merge-faktur-pajak-kkp.vercel.app/",
      image: "/projects/tax-merger-pro.png"
    },
    {
      title: "Audit Tracker",
      category: "Management Dashboard",
      tech: ["JavaScript", "Bootstrap"],
      description: "Dashboard monitoring untuk partner Akuntan Publik guna melacak dan melihat progres audit klien secara real-time.",
      link: "https://kapkbssamarinda.github.io/audit-tracker-v1/",
      image: "/projects/audit-tracker.png"
    },
    {
      title: "Sistem Manajemen Surat",
      category: "Administration System",
      tech: ["JavaScript", "SheetJS"],
      description: "Aplikasi untuk melakukan tracking status dokumen guna memastikan surat yang dikirim tercatat dengan rapi.",
      link: "https://kapkbssamarinda.github.io/manajemen-surat/",
      image: "/projects/placeholder.png"
    },
    {
      title: "Konverter Rekening Koran (PDF to Excel)",
      category: "Data Extraction Tool",
      tech: ["React", "Vite", "Tailwind CSS"],
      description: "Tool ekstraksi data untuk mengonversi format laporan rekening koran dari file PDF menjadi format Excel yang siap diolah.",
      link: "https://rek-kon-konverter.vercel.app/",
      image: "/projects/rekening-koran.png"
    }
  ]
};

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));

    // Last section can be shorter than the observer's detection band and
    // never cross it, so force-activate it once the page is scrolled to the bottom.
    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActiveSection(navItems[navItems.length - 1].id);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-foreground">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:text-foreground focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:uppercase"
      >
        Skip to content
      </a>

      {/* --- TOP BAR (Sticky Nav) --- */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
        <nav className="grid grid-cols-5 divide-x divide-border font-mono uppercase tracking-wide sm:tracking-wider">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? 'true' : undefined}
              className={`p-2 sm:p-4 flex items-center justify-center text-center text-[10px] sm:text-xs transition-colors ${
                activeSection === item.id
                  ? 'bg-primary text-foreground font-bold'
                  : 'text-muted hover:text-foreground hover:bg-surface'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      {/* --- HERO SECTION --- */}
      <section id="about" className="border-b border-border">
        <div className="grid md:grid-cols-[1fr_300px] lg:grid-cols-[1fr_400px] divide-y md:divide-y-0 md:divide-x divide-border">
          {/* Main Hero Content */}
          <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center">
            <h1 className="animate-fade-in-up text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] text-foreground mb-8">
              VIANY<br/>RAMADHANY.
            </h1>
            <div className="max-w-xl">
              <h2 className="animate-fade-in-up text-xl md:text-2xl font-medium mb-6 bg-primary w-fit px-2 py-1 border border-border-subtle" style={{ animationDelay: '90ms' }}>
                IT Support & Web Developer
              </h2>
              <p className="animate-fade-in-up text-lg text-muted leading-relaxed" style={{ animationDelay: '180ms' }}>
                {data.personal.description}
              </p>
              <p className="animate-fade-in-up italic text-base text-foreground/80 leading-relaxed mt-4" style={{ animationDelay: '260ms' }}>
                {data.personal.personalNote}
              </p>
            </div>

            <div className="animate-fade-in-up mt-12 flex flex-wrap gap-4 font-mono text-sm uppercase" style={{ animationDelay: '340ms' }}>
              <a href="#projects" className="border border-border px-6 py-3 hover:bg-primary hover:border-border-strong transition-colors flex items-center gap-2">
                View Specs <ArrowUpRight size={16} />
              </a>
              <a href="#contact" className="border border-border px-6 py-3 hover:bg-primary hover:border-border-strong transition-colors flex items-center gap-2">
                Contact <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Profile Image & Meta */}
          <div className="animate-fade-in-up flex flex-col h-full bg-surface/50" style={{ animationDelay: '120ms' }}>
            <div className="flex-grow p-8 flex items-center justify-center border-b border-border">
              <div className="w-full aspect-square relative border border-border bg-white p-2">
                <Image src="/profile/foto_profil.png" alt={`${data.personal.name} - Foto Profil`} width={400} height={400} sizes="(max-width: 768px) 100vw, 400px" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" priority />
              </div>
            </div>
            <div className="p-6 font-mono text-sm grid grid-cols-1 gap-4">
              <div>
                <span className="text-muted block mb-1">Location</span>
                <span className="font-medium">{data.personal.contact.location}</span>
              </div>
              <div>
                <span className="text-muted block mb-1">Role</span>
                <span className="font-medium">IT Support / Logistics / Web</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- EXPERIENCE SECTION --- */}
      <section id="experience" className="border-b border-border">
        <div className="grid lg:grid-cols-[300px_1fr] divide-y lg:divide-y-0 lg:divide-x divide-border">
          <div className="p-8 md:p-12 bg-surface/50">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">EXPERIENCE</h2>
            <p className="font-mono text-sm text-muted mt-4 uppercase">Professional timeline</p>
          </div>
          
          <div className="divide-y divide-border">
            {data.experience.map((job, index) => (
              <div key={index} className="grid md:grid-cols-[200px_1fr] divide-y md:divide-y-0 md:divide-x divide-border group hover:bg-primary/10 transition-colors">
                <div className="p-8 md:p-12 flex flex-col justify-between">
                  <span className="font-mono text-sm font-bold bg-black text-white w-fit px-2 py-1">{job.period}</span>
                  <div className="mt-8 w-16 h-16 border border-border bg-white flex items-center justify-center p-2 mix-blend-multiply">
                     <Image src={job.logo} alt={job.company} width={64} height={64} sizes="64px" className="w-full h-full object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                  </div>
                </div>
                <div className="p-8 md:p-12">
                  <h3 className="text-2xl font-bold mb-2">{job.role}</h3>
                  <p className="text-lg font-medium text-muted mb-6">{job.company} {job.branch && `— ${job.branch}`}</p>
                  <p className="text-foreground leading-relaxed max-w-2xl">
                    {job.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="border-b border-border">
        <div className="grid lg:grid-cols-[1fr_300px] divide-y lg:divide-y-0 lg:divide-x divide-border">
          <div className="grid md:grid-cols-2 order-2 lg:order-1">
            {data.projects.map((project, index) => (
              <div key={index} className={`flex flex-col border-b border-border hover:bg-primary/10 transition-colors ${index % 2 === 0 ? 'md:border-r border-border' : ''}`}>
                <div className="border-b border-border aspect-video relative overflow-hidden bg-white flex-shrink-0">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={800}
                    height={450}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 800px"
                    className="w-full h-full object-cover object-top mix-blend-multiply grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <span className="font-mono text-xs text-muted uppercase mb-4 block">Ref: PRJ-{index+1}</span>
                  <h3 className="text-2xl font-bold mb-4 tracking-tight">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-2 py-1 border border-border font-mono text-xs bg-white">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="text-muted leading-relaxed mb-8 flex-grow text-sm">
                    {project.description}
                  </p>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-mono text-sm uppercase font-bold hover:text-primary transition-colors mt-auto w-fit">
                    View System <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="p-8 md:p-12 bg-primary/20 order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">PROJECTS</h2>
            <p className="font-mono text-sm text-muted mt-4 uppercase">System specs</p>
          </div>
        </div>
      </section>

      {/* --- EDUCATION SECTION --- */}
      <section id="education" className="border-b border-border">
         <div className="grid lg:grid-cols-[300px_1fr] divide-y lg:divide-y-0 lg:divide-x divide-border">
          <div className="p-8 md:p-12 bg-surface/50">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">EDUCATION</h2>
            <p className="font-mono text-sm text-muted mt-4 uppercase">Academic & Certs</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
            {data.education.map((edu, index) => (
              <div key={index} className="p-8 hover:bg-primary/10 transition-colors flex flex-col">
                <div className="w-12 h-12 border border-border bg-white flex items-center justify-center p-2 mb-6">
                  <Image src={edu.logo} alt={edu.school} width={48} height={48} sizes="48px" className="w-full h-full object-contain grayscale opacity-70" />
                </div>
                <div className="font-mono text-xs font-bold bg-primary w-fit px-2 py-1 border border-border-subtle mb-4">{edu.period}</div>
                <h3 className="text-xl font-bold mb-2 leading-tight">{edu.school}</h3>
                <p className="font-medium text-foreground mb-4">{edu.major}</p>
                <div className="mt-auto border-t border-border pt-4">
                  <p className="text-sm text-muted leading-relaxed mb-4">{edu.note}</p>
                  <a href={edu.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-mono text-xs uppercase font-bold hover:text-primary transition-colors w-fit">
                    Visit Site <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="bg-foreground text-white">
        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/15">
          <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-6 text-primary">LET'S BUILD.</h2>
            <p className="text-white/70 text-lg max-w-md leading-relaxed font-mono">
              Terbuka untuk diskusi proyek IT dan kolaborasi sistem.
            </p>
          </div>
          
          <div className="grid grid-cols-1 divide-y divide-white/15 font-mono">
            <a href={`mailto:${data.personal.contact.email}`} className="p-8 md:p-12 hover:bg-white/5 transition-colors flex items-center justify-between group">
              <div>
                <span className="text-white/50 text-xs uppercase block mb-2">Email</span>
                <span className="text-lg md:text-xl font-medium group-hover:text-primary transition-colors">{data.personal.contact.email}</span>
              </div>
              <ArrowUpRight size={24} className="text-white/30 group-hover:text-primary transition-colors" />
            </a>
            
            <a href="https://wa.me/6287881331743" target="_blank" rel="noopener noreferrer" className="p-8 md:p-12 hover:bg-white/5 transition-colors flex items-center justify-between group">
              <div>
                <span className="text-white/50 text-xs uppercase block mb-2">WhatsApp</span>
                <span className="text-lg md:text-xl font-medium group-hover:text-primary transition-colors">{data.personal.contact.phone}</span>
              </div>
              <ArrowUpRight size={24} className="text-white/30 group-hover:text-primary transition-colors" />
            </a>

            <div className="p-8 md:p-12 flex gap-8 bg-white/5">
              <a href={data.personal.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/70 hover:text-primary transition-colors flex items-center gap-3 py-3 -my-3">
                <LinkedinIcon size={24} /> <span className="uppercase text-sm">LinkedIn</span>
              </a>
              <a href={data.personal.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-white/70 hover:text-primary transition-colors flex items-center gap-3 py-3 -my-3">
                <GithubIcon size={24} /> <span className="uppercase text-sm">GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}