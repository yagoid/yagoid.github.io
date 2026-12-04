const translations = {
    es: {
        // Navigation
        nav_about: "about",
        nav_work: "work",
        nav_projects: "projects",
        nav_contact: "contact",
        nav_resume: "resume.pdf",

        // Hero
        hero_cta: "scroll(); // explora",
        meta_role: "ROL",
        meta_role_val: "ingeniero de software",
        meta_company: "EMPRESA",
        meta_location: "UBICACIÓN",
        meta_status: "ESTADO",
        meta_status_val: "construyendo sistemas críticos de transporte",
        meta_open: "abierto a colaboraciones",

        // Section paths
        path_about: "~/sobre-mi.md",
        path_work: "~/trayectoria.log",
        path_projects: "~/proyectos/",
        path_contact: "~/contacto.sh",

        // About
        about_me_btn: "SOBRE MÍ",
        about_me_title: "Sobre mí",
        about_me_desc: "A lo largo de mi trayectoria profesional en el campo de la informática, he desarrollado un gran aprecio por el desarrollo de software, encontrando en cada proyecto una oportunidad para aprender y crecer profesionalmente.<br><br>Esto me ha llevado a explorar diversas áreas tecnológicas del desarrollo de software, incluyendo el desarrollo front-end, el desarrollo back-end y la integración de sistemas, entre otras. Cada una de estas áreas ha ampliado mis conocimientos y habilidades, permitiéndome abordar los proyectos con mayor eficiencia.<br><br>Me motiva la idea de contribuir a proyectos tecnológicos que resuelvan problemas complejos y globales. La oportunidad de trabajar en iniciativas que promuevan la innovación es algo que me resulta profundamente interesante.",

        // Career & Education
        edu_exp_title: "Trayectoria y Formación",

        // Tabs
        tab_experience: "work",
        tab_education: "education",
        tab_others: "other",
        tab_engineering: "Ingeniería",
        tab_degree: "Grado Superior",
        tab_online: "Cursos / I+D",

        // Job Indra
        job_indra_title: "Ingeniero de Software",
        job_indra_date: "2025 — presente",
        job_indra_desc1: "Ingeniería de software para sistemas de transporte críticos. Diseño de arquitecturas de alta disponibilidad y tolerancia a fallos.",
        job_indra_desc2: "Implementación de estrategias de escalabilidad y optimización de recursos en entornos complejos.",
        job_indra_desc3: "Liderazgo técnico en equipos ágiles (Scrum), impulsando mejores prácticas de desarrollo y CI/CD.",

        // Job1
        job1_title: "Frontend Developer",
        job1_date: "2023 — 2025",
        job1_desc1: "Modernización de legado tecnológico migrando interfaces críticas tanto iOS como Android, mejorando la mantenibilidad.",
        job1_desc2: "Rediseño integral de la UX/UI, resultando en una navegación más intuitiva y mayor retención de usuarios.",
        job1_desc3: "Optimización de rendimiento (Performance Tuning) para asegurar fluidez en dispositivos con recursos limitados.",

        // Education
        edu1_title: "Ingeniería Informática",
        edu1_desc1: "Enfoque práctico con proyectos complejos anuales abarcando todo el ciclo de vida del software.",
        edu1_desc2: "TFG: Diseño e implementación de un Gestor de Contraseñas Descentralizado basado en Blockchain.",
        edu1_desc3: "Sólida base en Algoritmia, Estructuras de Datos, Ciberseguridad, IA y Sistemas Distribuidos.",

        edu2_title: "Técnico Superior — DAM",
        edu2_desc1: "Formación intensiva orientada a la industria y mejores prácticas de desarrollo.",
        edu2_desc2: "Desarrollo de competencias transversales: trabajo en equipo, gestión de tiempos y resolución de conflictos.",
        edu2_desc3: "Especialización en ecosistemas Móviles (Android/iOS), Web Full-Stack y administración de Linux.",

        edu_online_date: "2020 — presente (+65h)",
        edu3_title: "Trading Financiero & Algorítmico",
        edu3_desc1: "Aplicación de modelos matemáticos y estadísticos en mercados reales.",
        edu3_desc2: "Análisis técnico y fundamental avanzado, gestión de riesgo y psicotrading.",

        // Projects
        projects_title: "Proyectos Destacados",
        featured_project: "Proyecto destacado",
        proj_role_full: "full-stack · arquitectura",
        proj_role_eng: "ingeniería · firmware",
        proj_role_mobile: "móvil · integración backend",
        proj_role_solo: "solo · producto · arquitectura",

        proj_noteflow_desc: "Aplicación de notas keyboard-first para Windows, Linux y macOS pensada para desarrolladores: notas divididas en secciones markdown con tableros kanban, diagramas (Excalidraw, Mermaid), tareas con deadlines y sticky notes flotantes. Su capa de IA opcional, The Brain, añade búsqueda semántica offline, un grafo 3D de conocimiento y un chat que responde con citas a tus notas, y las tareas de una checklist se pueden delegar a agentes de IA (Claude Code, Codex…) que informan de su progreso en la propia nota. Notas cifradas individualmente, sincronización con GitHub o con NoteFlow Cloud cifrado, y una CLI standalone para entornos headless (SSH, Raspberry Pi) y agentes.",
        proj_noteflow_shots_label: "Capturas de NoteFlow",
        proj_noteflow_shot_editor: "editor",
        proj_noteflow_shot_brain: "cerebro 3d",
        proj_noteflow_shot_editor_aria: "Ver la captura del editor",
        proj_noteflow_shot_brain_aria: "Ver la captura del Cerebro en 3D",
        proj_noteflow_shot_editor_alt: "NoteFlow: editor de notas markdown",
        proj_noteflow_shot_brain_alt: "NoteFlow: el Cerebro, grafo de conocimiento en 3D",
        proj_watchdog_desc: "Herramienta de monitorización de seguridad conductual en tiempo real para Windows. Observa la actividad del sistema mediante ETW (Event Tracing for Windows) y detecta comportamientos sospechosos con 13 detectores heurísticos y baselines aprendidos en runtime, sin firmas ni inteligencia de amenazas externa. Incluye una UI interactiva en terminal y un modo servicio en segundo plano.",
        proj_keychain_desc: "Gestor de contraseñas de alta seguridad sobre una Blockchain privada implementada desde cero. Utiliza KDF y cifrado AES-256 para garantizar integridad y confidencialidad de los datos, eliminando puntos únicos de fallo.",
        proj_easytable_desc: "Sistema de gestión de reservas inteligente basado en IoT. Permite seleccionar restaurantes según métricas ambientales en tiempo real (calidad del aire, ruido, temperatura) recolectadas por sensores in-situ.",
        proj_meraki_desc: "Plataforma móvil nativa (Android) diseñada para revitalizar el comercio local. Integra geolocalización en tiempo real para conectar usuarios con negocios cercanos y ofrecer un catálogo digital interactivo.",

        // Other projects
        other_projects_title: "Otros Proyectos I+D",
        proj_ml_desc: "Análisis predictivo de insuficiencia cardíaca usando modelos de Machine Learning (Python/Scikit-learn) sobre grandes conjuntos clínicos.",
        proj_compiler_desc: "Diseño y construcción de un compilador funcional para un subconjunto de Python: análisis léxico, sintáctico y semántico.",
        proj_smart_desc: "Suite de Smart Contracts auditables desplegados en testnets, demostrando patrones de diseño seguros y lógica on-chain.",
        proj_safejail_desc: "Sistema integral de seguridad y gestión biométrica para instituciones penitenciarias. Enfocado en fiabilidad y control de accesos.",
        proj_octans_desc: "DApp para creación y comercio de NFTs sobre Ethereum. Stack Web3 completo: Solidity, integración Metamask y frontend reactivo.",
        proj_nutrilog_desc: "Analizador de recetas con IA. Extrae y evalúa contenido nutricional desde URLs de YouTube procesando transcripciones y comentarios.",

        // Contact
        contact_pre: "¿Hablamos?",
        contact_title: "Contáctame",
        contact_text: "Mi bandeja de entrada siempre está abierta para nuevas oportunidades, dudas técnicas o simplemente saludar. Haré todo lo posible por responder.",
        contact_btn: "send_message",
        copy_email: "[ copiar ]",
        copied: "[ copiado ✓ ]",

        // Terminal layer (prototype A)
        cmd_about: "cat ~/sobre-mi.md",
        cmd_work: "tail -n 20 ~/trayectoria.log",
        cmd_projects: "cd ~/proyectos/ && ls -la",
        cmd_contact: "./contacto.sh --hola",
        yanked: "-- 1 línea copiada al portapapeles --",

        // Footer
        footer_text: "Diseñado & desarrollado por Yago Iglesias Díaz",

        // Legacy
        intro_hi: "Hola, mi nombre es",
        intro_text: "Ingeniero de Software con más de 4 años de experiencia.",
    },

    en: {
        // Navigation
        nav_about: "about",
        nav_work: "work",
        nav_projects: "projects",
        nav_contact: "contact",
        nav_resume: "resume.pdf",

        // Hero
        hero_cta: "scroll(); // explore",
        meta_role: "ROLE",
        meta_role_val: "software engineer",
        meta_company: "COMPANY",
        meta_location: "LOCATION",
        meta_status: "STATUS",
        meta_status_val: "building critical transport systems",
        meta_open: "open to collaborations",

        // Section paths
        path_about: "~/about-me.md",
        path_work: "~/career.log",
        path_projects: "~/projects/",
        path_contact: "~/contact.sh",

        // About
        about_me_btn: "ABOUT ME",
        about_me_title: "About me",
        about_me_desc: "Throughout my career in the field of computer science, I have developed a great appreciation for software development, finding in each project an opportunity to learn and grow professionally.<br><br>This has led me to explore various technological areas of software development, including front-end development, back-end development, and system integration, among others. Each of these fields has broadened my understanding and skills, allowing me to approach projects more efficiently.<br><br>I am motivated by the idea of ​​contributing to technological projects that solve complex and global problems. The opportunity to work on initiatives that promote innovation is something I find deeply interesting.",

        // Career & Education
        edu_exp_title: "Career & Education",

        // Tabs
        tab_experience: "work",
        tab_education: "education",
        tab_others: "other",
        tab_engineering: "Engineering",
        tab_degree: "Higher Degree",
        tab_online: "Courses / R&D",

        // Job Indra
        job_indra_title: "Software Engineer",
        job_indra_date: "2025 — present",
        job_indra_desc1: "Software engineering for critical transportation systems. Designing high-availability and fault-tolerant architectures.",
        job_indra_desc2: "Scalability strategies and resource optimization in complex environments.",
        job_indra_desc3: "Technical leadership in agile teams (Scrum), driving development best practices and CI/CD pipelines.",

        // Job1
        job1_title: "Frontend Developer",
        job1_date: "2023 — 2025",
        job1_desc1: "Modernizing legacy tech stacks by migrating critical interfaces both iOS and Android, improving maintainability.",
        job1_desc2: "Comprehensive UX/UI redesign, resulting in more intuitive navigation and higher user retention.",
        job1_desc3: "Performance Tuning to ensure smooth operation on resource-constrained devices.",

        // Education
        edu1_title: "Computer Engineering",
        edu1_desc1: "Practical focus with complex annual projects covering the full software lifecycle.",
        edu1_desc2: "Bachelor's Thesis: Design and implementation of a Blockchain-Based Decentralized Password Manager.",
        edu1_desc3: "Solid foundation in Algorithms, Data Structures, Cybersecurity, AI, and Distributed Systems.",

        edu2_title: "Higher Technician — DAM",
        edu2_desc1: "Intensive training oriented towards industry standards and development best practices.",
        edu2_desc2: "Development of soft skills: teamwork, time management, and conflict resolution.",
        edu2_desc3: "Specialization in Mobile ecosystems (Android/iOS), Full-Stack Web, and Linux administration.",

        edu_online_date: "2020 — present (+65h)",
        edu3_title: "Financial & Algorithmic Trading",
        edu3_desc1: "Application of mathematical and statistical models in real markets.",
        edu3_desc2: "Advanced technical and fundamental analysis, risk management, and psychotrading.",

        // Projects
        projects_title: "Featured Projects",
        featured_project: "Featured Project",
        proj_role_full: "full-stack · architecture",
        proj_role_eng: "engineering · firmware",
        proj_role_mobile: "mobile · backend integration",
        proj_role_solo: "solo · product · architecture",

        proj_noteflow_desc: "A keyboard-first note-taking app for Windows, Linux and macOS, built for developers: notes split into markdown sections with kanban boards, diagrams (Excalidraw, Mermaid), tasks with deadlines and floating sticky notes. Its optional AI layer, The Brain, adds offline semantic search, a 3D knowledge graph and a chat that answers from your notes with citations, and checklist tasks can be handed off to AI agents (Claude Code, Codex…) that report their progress right in the note. Individually encrypted notes, sync through GitHub or the encrypted NoteFlow Cloud, and a standalone CLI for headless environments (SSH, Raspberry Pi) and agents.",
        proj_noteflow_shots_label: "NoteFlow screenshots",
        proj_noteflow_shot_editor: "editor",
        proj_noteflow_shot_brain: "brain 3d",
        proj_noteflow_shot_editor_aria: "Show editor screenshot",
        proj_noteflow_shot_brain_aria: "Show The Brain 3D graph screenshot",
        proj_noteflow_shot_editor_alt: "NoteFlow: markdown note editor",
        proj_noteflow_shot_brain_alt: "NoteFlow: The Brain, 3D knowledge graph",
        proj_watchdog_desc: "Real-time behavioral security monitoring tool for Windows. Observes system activity through ETW (Event Tracing for Windows) and flags suspicious behavior with 13 heuristic detectors and runtime-learned baselines, with no signatures or external threat intelligence. Ships with an interactive terminal UI and a background service mode.",
        proj_keychain_desc: "High-security password manager built on a custom private Blockchain. Uses KDF and AES-256 encryption to guarantee data integrity and confidentiality, eliminating single points of failure.",
        proj_easytable_desc: "IoT-based intelligent reservation system. Allows users to select restaurants based on real-time environmental metrics (air quality, noise, temperature) collected by on-site sensors.",
        proj_meraki_desc: "Native Android platform designed to revitalize local commerce. Integrates real-time geolocation to connect users with nearby businesses and offer an interactive digital catalog.",

        // Other projects
        other_projects_title: "Other R&D Projects",
        proj_ml_desc: "Predictive analysis of heart failure using Machine Learning models (Python/Scikit-learn) on large clinical datasets.",
        proj_compiler_desc: "Design and construction of a functional compiler for a Python subset, including lexical, syntactic, and semantic analysis.",
        proj_smart_desc: "Suite of auditable Smart Contracts deployed on testnets, demonstrating secure design patterns and on-chain business logic.",
        proj_safejail_desc: "Comprehensive security and biometric management system for penitentiary institutions. Engineering project focused on reliability and access control.",
        proj_octans_desc: "DApp for NFT creation and trading on the Ethereum network. Full Web3 stack: Solidity Smart Contracts, Metamask integration, and a reactive frontend.",
        proj_nutrilog_desc: "AI-based recipe analyzer. Extracts and evaluates nutritional content from YouTube URLs by processing transcripts and comments.",

        // Contact
        contact_pre: "What's next?",
        contact_title: "Get in touch",
        contact_text: "My inbox is always open for new opportunities, technical discussions, or just to say hi. I'll do my best to get back to you asap.",
        contact_btn: "send_message",
        copy_email: "[ copy ]",
        copied: "[ copied ✓ ]",

        // Terminal layer (prototype A)
        cmd_about: "cat ~/about-me.md",
        cmd_work: "tail -n 20 ~/career.log",
        cmd_projects: "cd ~/projects/ && ls -la",
        cmd_contact: "./contact.sh --hello",
        yanked: "-- 1 line yanked to clipboard --",

        // Footer
        footer_text: "Designed & built by Yago Iglesias Díaz",

        // Legacy
        intro_hi: "Hi, my name is",
        intro_text: "Software Engineer with 4+ years of experience.",
    }
};
