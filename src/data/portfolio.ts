export interface ProjectType {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  links: {
    demo?: string;
    video?: string;
    live?: string;
    github?: string;
    tiktok?: string;
    channel?: string;
  };
}

export interface TranslationContent {
  nav: {
    home: string;
    about: string;
    projects: string;
    contact: string;
  };
  hero: {
    greeting: string;
    name: string;
    title: string;
    subtitle: string;
    bio: string;
    cta1: string;
    cta2: string;
  };
  about: {
    heading: string;
    description: string[];
    techStackTitle: string;
  };
  projects: {
    heading: string;
    subtitle: string;
    items: ProjectType[];
  };
  contact: {
    heading: string;
    subtitle: string;
    email: string;
    github: string;
    linkedin: string;
    formTitle: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    formSubmit: string;
  };
  buttons: {
    playGame: string;
    videoDemo: string;
    liveDemo: string;
    github: string;
    tiktok?: string;
    channel?: string;
  };
}

export const portfolioData = {
  // Personal info (language-independent)
  personal: {
    name: "M. Rizaldy Rahmadhan Prapdiansyah",
    email: "mrizaldy55@gmail.com",
    github: "https://github.com/rizaldyrahmadhan13",
    linkedin: "https://www.linkedin.com/in/mrizaldyrahmadhanp/",
  },

  // Tech stack (appears in About section)
  techStack: [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "TypeScript", icon: "TS" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "Roblox Lua", icon: "🎮" },
    { name: "Python", icon: "🐍" },
  ],

  // All translatable content
  translations: {
    en: {
      nav: {
        home: "Home",
        about: "About",
        projects: "Projects",
        contact: "Contact",
      },
      hero: {
        greeting: "Hi, I'm",
        name: "Rizaldy Rahmadhan",
        title: "Full-Stack Developer & Game Creator",
        subtitle: "Building Modern Web Applications & Immersive Game Experiences",
        bio: "Passionate about creating seamless user experiences through code. From interactive web apps to engaging game worlds, I bring ideas to life with clean, efficient solutions.",
        cta1: "View Projects",
        cta2: "Contact Me",
      },
      about: {
        heading: "About Me",
        description: [
          "I started my journey with simple coding projects, but quickly fell in love with the challenge of building complex, real-world applications.",
          "Today, I specialize in creating modern web experiences with React and Next.js, while also exploring game development through Roblox Studio. My approach combines technical precision with creative problem-solving.",
          "Whether it's architecting a full-stack web application or designing intricate game mechanics, I'm driven by the goal of delivering polished, production-ready solutions.",
        ],
        techStackTitle: "Technologies I Work With",
      },
      projects: {
        heading: "Featured Projects",
        subtitle: "A selection of my recent work across web development and game creation",
        items: [
          {
            id: "roblox-mountain",
            title: "Roblox Mountain Climbing Map",
            description:
              "A Roblox mountain climbing game with custom inventory, health & stamina mechanics, and smooth player progression. Built with Lua in Roblox Studio.",
            tags: ["Game Dev", "Lua", "Roblox Studio", "Game Design"],
            image: "/projects/roblox.png",
            links: {
              demo: "https://www.roblox.com/games/125086733524146/Gunung-Serambi-Tiga",
            },
          },
          {
            id: "kerjo",
            title: "Kerjo - Job/Task Portal",
            description:
              "A full-featured task management app featuring Kanban boards, drag-and-drop, and real-time updates using Next.js and TypeScript.",
            tags: ["Next.js", "TypeScript", "Full-stack", "React", "Tailwind"],
            image: "/projects/kerjo.png",
            links: {
              live: "https://rizaldyrahmadhan13.github.io/Kerjo-Task-Manager/",
              github: "https://github.com/rizaldyrahmadhan13/Kerjo-Task-Manager",
            },
          },
          {
            id: "stackup",
            title: "StackUp Bounty Hunter Portfolio",
            description:
              "A collection of successful Web3 bounty submissions showcasing expertise in technical documentation, strict deadlines, and production-ready code across blockchain technologies.",
            tags: ["Web3", "Community", "Achievements", "Technical Writing"],
            image: "/projects/stackup.png",
            links: {
            },
          },
          {
            id: "youtube-content-creator",
            title: "Youtube Content Creator",
            description:
              "Producing unique Indonesian-language factual videos, from content research and scripting to publication management, to reach a wide audience.",
            tags: ["YouTube", "Short Videos", "Facts", "Education", "Content Creation", "Scripting"],
            image: "/projects/1fact.png",
            links: {
              channel: "https://www.youtube.com/@1FactId"
            },
          },
          {
            id: "youtube-live-streamer",
            title: "Youtube Live Streamer",
            description:
              "A live streaming gameplay platform without commentary that delivers pure, immersive gaming content to a global audience of gamers.",
            tags: ["Live Streaming", "Gameplay", "YouTube Content Creation", "Gaming"],
            image: "/projects/playnex.png",
            links: {
              channel: "https://www.youtube.com/@PlayNextID"
            },
          },
          {
            id: "tiktok-live-streamer",
            title: "TikTok Live Streamer",
            description:
              "A live gameplay streaming platform without commentary that provides an immersive, real-time gaming experience for the Indonesian gaming community on TikTok.",
            tags: ["Live Streaming", "Gameplay", "TikTok Content Creation", "Gaming"],
            image: "/projects/tiktok.png",
            links: {
              tiktok: "https://www.tiktok.com/@thisismrrp"
            },
          },
        ],
      },
      contact: {
        heading: "Let's Work Together",
        subtitle: "Have a project in mind? Feel free to reach out!",
        email: "Email",
        github: "GitHub",
        linkedin: "LinkedIn",
        formTitle: "Send a Message",
        formName: "Your Name",
        formEmail: "Your Email",
        formMessage: "Your Message",
        formSubmit: "Send Message",
      },
      buttons: {
        playGame: "Play Game",
        videoDemo: "Video Demo",
        liveDemo: "Live Demo",
        github: "GitHub",
        channel: "YouTube Channel",
        tiktok: "TikTok",
      },
    },
    id: {
      nav: {
        home: "Beranda",
        about: "Tentang",
        projects: "Proyek",
        contact: "Kontak",
      },
      hero: {
        greeting: "Halo, saya",
        name: "Rizaldy Rahmadhan",
        title: "Full-Stack Developer & Pembuat Game",
        subtitle: "Membangun Aplikasi Web Modern & Pengalaman Game yang Imersif",
        bio: "Bersemangat dalam menciptakan pengalaman pengguna yang mulus melalui kode. Dari aplikasi web interaktif hingga dunia game yang menarik, saya mewujudkan ide dengan solusi yang bersih dan efisien.",
        cta1: "Lihat Proyek",
        cta2: "Hubungi Saya",
      },
      about: {
        heading: "Tentang Saya",
        description: [
          "Saya memulai perjalanan dengan proyek coding sederhana, tetapi dengan cepat jatuh cinta pada tantangan membangun aplikasi kompleks di dunia nyata.",
          "Hari ini, saya berspesialisasi dalam menciptakan pengalaman web modern dengan React dan Next.js, sambil juga mengeksplorasi pengembangan game melalui Roblox Studio. Pendekatan saya menggabungkan presisi teknis dengan pemecahan masalah kreatif.",
          "Baik itu merancang aplikasi web full-stack atau mendesain mekanik game yang rumit, saya didorong oleh tujuan untuk memberikan solusi yang sempurna dan siap produksi.",
        ],
        techStackTitle: "Teknologi yang Saya Gunakan",
      },
      projects: {
        heading: "Proyek Unggulan",
        subtitle: "Pilihan karya terbaru saya di bidang pengembangan web dan pembuatan game",
        items: [
          {
            id: "roblox-mountain",
            title: "Roblox Mountain Climbing Map",
            description:
              "Sebuah permainan memanjat gunung di Roblox dengan inventaris kustom, mekanisme kesehatan dan stamina, serta perkembangan karakter yang lancar. Dibuat menggunakan Lua di Roblox Studio.",
            tags: ["Game Dev", "Lua", "Roblox Studio", "Desain Game"],
            image: "/projects/roblox.png",
            links: {
              demo: "https://www.roblox.com/games/125086733524146/Gunung-Serambi-Tiga",
            },
          },
          {
            id: "kerjo",
            title: "Kerjo - Portal Pekerjaan/Tugas",
            description:
              "Aplikasi manajemen tugas yang lengkap dengan papan Kanban, fitur drag-and-drop, serta pembaruan real-time menggunakan Next.js dan TypeScript.",
            tags: ["Next.js", "TypeScript", "Full-stack", "React", "Tailwind"],
            image: "/projects/kerjo.png",
            links: {
              live: "https://rizaldyrahmadhan13.github.io/Kerjo-Task-Manager/",
              github: "https://github.com/rizaldyrahmadhan13/Kerjo-Task-Manager",
            },
          },
          {
            id: "stackup",
            title: "StackUp Bounty Hunter Portfolio",
            description:
              "Kumpulan pengajuan bounty Web3 yang sukses, menampilkan keahlian dalam dokumentasi teknis, tenggat waktu yang ketat, dan kode yang siap produksi di berbagai teknologi blockchain.",
            tags: ["Web3", "Komunitas", "Pencapaian", "Technical Writing"],
            image: "/projects/stackup.png",
            links: {
            },
          },
          {
            id: "youtube-content-creator",
            title: "Youtube Content Creator",
            description:
              "Memproduksi video fakta unik berbahasa Indonesia, mulai dari riset konten, scripting, hingga pengelolaan publikasi untuk menjangkau audiens yang luas.",
            tags: ["YouTube", "Video Pendek", "Fakta", "Edukasi", "Content Creation", "Scripting"],
            image: "/projects/1fact.png",
            links: {
              channel: "https://www.youtube.com/@1FactId"
            },
          },
          {
            id: "youtube-live-streamer",
            title: "Youtube Live Streamer",
            description:
              "Platform live streaming gameplay tanpa komentar yang menyajikan konten game secara murni dan imersif untuk audiens gamer global.",
            tags: ["Live Streaming", "Gameplay", "YouTube Content Creation", "Gaming"],
            image: "/projects/playnex.png",
            links: {
              channel: "https://www.youtube.com/@PlayNextID"
            },
          },
          {
            id: "tiktok-live-streamer",
            title: "TikTok Live Streamer",
            description:
              "Platform live streaming gameplay tanpa komentar yang menyajikan pengalaman bermain game secara imersif dan real-time untuk komunitas gamer Indonesia di TikTok.",
            tags: ["Live Streaming", "Gameplay", "TikTok Content Creation", "Gaming"],
            image: "/projects/tiktok.png",
            links: {
              tiktok: "https://www.tiktok.com/@thisismrrp"
            },
          },
        ],
      },
      contact: {
        heading: "Mari Bekerja Sama",
        subtitle: "Punya proyek dalam pikiran? Jangan ragu untuk menghubungi saya!",
        email: "Email",
        github: "GitHub",
        linkedin: "LinkedIn",
        formTitle: "Kirim Pesan",
        formName: "Nama Anda",
        formEmail: "Email Anda",
        formMessage: "Pesan Anda",
        formSubmit: "Kirim Pesan",
      },
      buttons: {
        playGame: "Main Game",
        videoDemo: "Video Demo",
        liveDemo: "Demo Langsung",
        github: "GitHub",
        channel: "YouTube Channel",
        tiktok: "TikTok",
      },
    },
  },
};
