// Todo el texto de la web vive aquí. Edita este archivo para actualizar tu portafolio.

export type Lang = 'es' | 'en';

export const profile = {
  name: 'Angel Serrano',
  email: 'angelmserranog@gmail.com',
  // En Argentina, el link de WhatsApp a celulares lleva un 9 después del 54
  whatsapp: '5493517609164',
  phone: '+54 351 760-9164',
  linkedin: 'https://www.linkedin.com/in/angelmserrano18',
  github: 'https://github.com/AMSG2647',
  cv: '/cv/AngelSerrano_CV.pdf',
};

// Habilidades principales con nivel. Ajusta años y nivel (0-100) a tu criterio.
// level: 'expert' | 'advanced' | 'intermediate'
export const topSkills = [
  { name: 'PHP', years: 7, level: 'expert', pct: 95 },
  { name: 'Laravel', years: 7, level: 'expert', pct: 92 },
  { name: 'JavaScript', years: 7, level: 'expert', pct: 90 },
  { name: 'React.js', years: 7, level: 'advanced', pct: 85 },
  { name: 'MySQL', years: 7, level: 'expert', pct: 90 },
  { name: 'PostgreSQL', years: 4, level: 'advanced', pct: 85 },
  { name: 'TypeScript', years: 2, level: 'advanced', pct: 78 },
  { name: 'Node.js', years: 2, level: 'advanced', pct: 75 },
  { name: 'NestJS', years: 2, level: 'intermediate', pct: 70 },
  { name: 'Docker', years: 2, level: 'advanced', pct: 72 },
  { name: 'Linux / Nginx', years: 3, level: 'intermediate', pct: 68 },
  { name: 'AWS', years: 3, level: 'intermediate', pct: 60 },
  { name: 'Git', years: 7, level: 'advanced', pct: 88 },
  { name: 'Claude / IA', years: 2, level: 'advanced', pct: 80 },
  { name: 'Next.js', years: 2, level: 'intermediate', pct: 62 },
] as const;

export const levelLabel = {
  es: { expert: 'Experto', advanced: 'Avanzado', intermediate: 'Intermedio' },
  en: { expert: 'Expert', advanced: 'Advanced', intermediate: 'Intermediate' },
} as const;

export const skills = [
  {
    group: { es: 'Backend', en: 'Backend' },
    items: ['PHP', 'Laravel', 'Node.js', 'NestJS', 'Slim', 'REST API', 'Jobs/Queues', 'Sanctum', 'Web Scraping', 'MVC', 'OOP'],
  },
  {
    group: { es: 'Frontend', en: 'Frontend' },
    items: ['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Backbone.js', 'HTML5', 'CSS3', 'SASS', 'Material UI', 'Bootstrap'],
  },
  { group: { es: 'Bases de datos', en: 'Databases' }, items: ['MySQL', 'PostgreSQL', 'Oracle'] },
  {
    group: { es: 'DevOps', en: 'DevOps' },
    items: ['Docker', 'CI/CD', 'Linux', 'Nginx', 'AWS', 'Git', 'GitHub', 'GitLab', { es: 'Backups y monitoreo', en: 'Backups & monitoring' }],
  },
  {
    group: { es: 'IA', en: 'AI' },
    items: ['LLMs', 'RAG', 'Claude', 'Claude Code', 'Prompt Engineering', 'OCR', { es: 'Desarrollo asistido por IA', en: 'AI-assisted development' }],
  },
  {
    group: { es: 'Prácticas', en: 'Practices' },
    items: [
      'Scrum',
      'Clean Code',
      { es: 'Arquitectura de Software', en: 'Software Architecture' },
      { es: 'Seguridad Web', en: 'Web Security' },
      { es: 'Pasarelas de pago', en: 'Payment gateways' },
    ],
  },
] as const;

export const t = {
  es: {
    meta: {
      title: 'Angel Serrano — Desarrollador Full Stack (Node.js · NestJS · Laravel · React)',
      description:
        'Desarrollador Full Stack con 7 años de experiencia en Node.js, NestJS, Laravel, React y TypeScript. Córdoba, Argentina. Disponible para nuevos proyectos y posiciones remotas.',
    },
    nav: { about: 'Sobre mí', projects: 'Proyectos', experience: 'Experiencia', skills: 'Habilidades', contact: 'Contacto' },
    hero: {
      badge: 'Disponible para trabajar',
      hello: 'Hola, soy',
      role: 'Desarrollador Full Stack',
      tagline:
        'Construyo software que realmente le sirve a quien lo usa, con Node.js, NestJS, Laravel, React y TypeScript. 7 años llevando sistemas a producción: expedientes judiciales, validación de identidad con IA, informes crediticios y pasarelas de pago.',
      cta1: 'Descargar CV',
      cta2: 'Contactar',
      location: 'Córdoba, Argentina · Remoto',
    },
    stats: [
      { value: '7+', label: 'años de experiencia' },
      { value: '40K+', label: 'usuarios en sistemas que construí' },
      { value: '10+', label: 'clientes' },
    ],
    about: {
      title: 'Sobre mí',
      body: [
        'Soy Ingeniero en Informática y desarrollador Full Stack desde hace 7 años. Disfruto construir software que realmente le sirva a quien lo usa.',
        'Antes de escribir código, me gusta entender a fondo qué necesita el cliente, incluso lo que no llegó a decir: defino la arquitectura, anticipo errores y pienso cómo va a crecer el sistema.',
        'Soy proactivo y resuelvo con eficacia, pero desde la calma, con rutinas claras y metodologías ágiles. Uso Docker, CI/CD y herramientas de IA como Claude y Claude Code para que cada cambio llegue a producción rápido y de forma segura.',
      ],
      interestsTitle: 'Qué busco',
      interests:
        'Quiero sumarme a un equipo con buena comunicación, donde las ideas se compartan y cada persona crezca, tanto de forma individual como grupal. Me interesa seguir creciendo en Node.js, NestJS e integración de IA en aplicaciones reales.',
    },
    projects: {
      title: 'Proyectos destacados',
      subtitle: 'Sistemas reales, en producción, con usuarios reales.',
      problem: 'Desafío',
      solution: 'Solución',
      result: 'Resultado',
      items: [
        {
          name: 'JEX — Plataforma de Gestión de Expedientes Judiciales',
          context: 'JEX · 2025 – Presente',
          images: [
            { src: '/projects/jex-modulos.jpg', alt: 'Panel de módulos de JEX: expedientes, novedades, adjuntos, cuentas judiciales, liquidaciones y más', w: 1800, h: 972 },
            { src: '/projects/jex-login.jpg', alt: 'Pantalla de inicio de sesión de JEX', w: 1800, h: 968 },
          ],
          problem:
            'Los estudios jurídicos gestionaban expedientes y procesos legales de forma manual y dispersa.',
          solution:
            'Desarrollo end-to-end: servicios backend con Node.js, NestJS y Laravel, APIs REST con autenticación y arquitectura modular, y procesamiento asíncrono de expedientes con Jobs/Queues. Frontend con React, TypeScript y Material UI (formularios dinámicos, datatables y estado complejo) sobre PostgreSQL.',
          result:
            'En producción sobre Linux/Nginx que administro, con monitoreo, backups y pipelines de CI/CD con Docker que automatizan build, testing y despliegues.',
          stack: ['NestJS', 'Node.js', 'Laravel', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'CI/CD'],
        },
        {
          name: 'Veridias — Validación de Identidad',
          context: 'Informar Argentina S.A.',
          images: [],
          problem:
            'Las empresas necesitaban verificar la identidad de personas de forma remota, rápida y confiable, sin procesos manuales.',
          solution:
            'Diseñé y desarrollé la app: prueba de vida y OCR de documentos de identidad con AWS, comparación automática de los datos del DNI y notificaciones por email.',
          result: 'Validación de identidad automatizada de punta a punta, desde la captura del documento hasta la notificación del resultado.',
          stack: ['AWS', 'OCR', 'PHP', 'React', 'REST API'],
        },
        {
          name: 'Sistema de Cobro de Impuestos Municipales',
          context: 'Sysprim · Barquisimeto, Venezuela',
          images: [],
          problem:
            'Los municipios necesitaban recaudar impuestos de forma digital, con pagos en línea a través de los principales bancos del país.',
          solution:
            'Lideré el desarrollo desde cero con Laravel y React, con una arquitectura escalable para múltiples municipios e integración de las pasarelas de pago de Mercantil, Banesco, BDV y BOD.',
          result: 'En uso por más de 6 entes gubernamentales y más de 40.000 usuarios.',
          stack: ['Laravel', 'React', 'MySQL', 'Pasarelas de pago'],
        },
        {
          name: 'Informes Crediticios y PLA/FT',
          context: 'Informar Argentina S.A.',
          images: [],
          problem:
            'Las empresas necesitaban informes crediticios y comerciales confiables, y herramientas para prevenir el lavado de activos y la financiación del terrorismo (PLA/FT).',
          solution:
            'Desarrollé y optimicé secciones clave de la plataforma, secciones del informe comercial con web scraping de fuentes públicas, y fui responsable del módulo PLA/FT, con consultas de alto volumen en MySQL y PostgreSQL.',
          result: 'Plataforma usada por más de 10.000 usuarios para la prevención de riesgos financieros.',
          stack: ['PHP', 'Laravel', 'Slim', 'Backbone.js', 'Web Scraping', 'MySQL', 'PostgreSQL'],
        },
      ],
    },
    experience: {
      title: 'Experiencia',
      present: 'Presente',
      tools: 'Herramientas',
      items: [
        {
          role: 'Desarrollador Full Stack',
          company: 'JEX',
          place: 'Remoto',
          period: ['Jul 2025', null],
          points: [
            'Desarrollo end-to-end de la plataforma de gestión de expedientes judiciales.',
            'Servicios backend con Node.js, NestJS y Laravel; APIs REST con autenticación y arquitectura modular.',
            'Procesamiento asíncrono de expedientes con Jobs/Queues.',
            'Frontend con React, TypeScript y Material UI: formularios dinámicos, datatables y estado complejo.',
            'Diseño y optimización de bases de datos PostgreSQL.',
            'Administración del servidor de producción Linux/Nginx, almacenamiento, backups y monitoreo.',
            'Docker y pipelines de CI/CD que automatizan build, testing y despliegues.',
          ],
          tools: ['NestJS', 'Node.js', 'JavaScript', 'TypeScript', 'PHP', 'Laravel', 'React.js', 'Material UI', 'API REST', 'Jobs/Queues', 'Sanctum', 'PostgreSQL', 'Docker', 'Linux', 'Nginx', 'CI/CD', 'Git'],
        },
        {
          role: 'Desarrollador Full Stack',
          company: 'Informar Argentina S.A.',
          place: 'Córdoba, Argentina',
          period: ['Nov 2022', 'Nov 2026'],
          points: [
            'Desarrollé y optimicé secciones clave de la plataforma de informes crediticios (10.000+ usuarios).',
            'Secciones del informe comercial con web scraping de fuentes públicas.',
            'Diseñé y desarrollé Veridias, una app de validación de identidad: prueba de vida y OCR de DNI con AWS.',
            'Responsable del módulo de informes de prevención de lavado de activos (PLA/FT).',
            'Optimicé consultas en MySQL y PostgreSQL para reportes de alto volumen.',
            'Escribí código limpio, mantenible y eficiente.',
          ],
          tools: ['PHP', 'Laravel', 'Slim', 'JavaScript', 'React.js', 'Backbone.js', 'HTML', 'CSS', 'Bootstrap', 'API REST', 'AWS', 'OCR', 'Web Scraping', 'MySQL', 'PostgreSQL', 'Git'],
        },
        {
          role: 'Desarrollador Full Stack',
          company: 'Sysprim',
          place: 'Barquisimeto, Venezuela',
          period: ['Dic 2019', 'Sep 2022'],
          points: [
            'Lideré desde cero un sistema de recaudación municipal usado por 40.000+ usuarios.',
            'Diseñé una arquitectura escalable para múltiples municipios, con Laravel y React.',
            'Integré pasarelas de pago de 4 bancos (Mercantil, Banesco, BDV, BOD).',
            'Coordiné al equipo de desarrollo, planifiqué entregas y acompañé a los clientes en la implementación.',
          ],
          tools: ['PHP', 'Laravel', 'JavaScript', 'React.js', 'HTML', 'CSS', 'API REST', 'MySQL', 'Pasarelas de pago', 'Arquitectura de software', 'Scrum', 'Git'],
        },
      ],
      education: {
        title: 'Educación',
        items: [
          { name: 'Ingeniería en Informática', place: 'Universidad Politécnica Territorial Andrés Eloy Blanco (UPTAEB) · Venezuela', period: '2016 – 2021' },
          { name: 'Formación continua', place: 'Platzi / Udemy — Laravel, React, TypeScript, AWS, Node.js, NestJS, arquitectura de software', period: '2021 – Presente' },
        ],
      },
    },
    skills: { title: 'Habilidades', subtitle: 'Años de experiencia y nivel en mis tecnologías principales.', years: (n: number) => (n === 1 ? '1 año' : `${n} años`), more: 'También trabajo con' },
    contact: {
      title: '¿Trabajamos juntos?',
      body: 'Estoy buscando nuevas oportunidades como desarrollador Full Stack, remoto o en Córdoba. Escríbeme y te respondo pronto.',
      email: 'Enviar email',
      whatsappMsg: 'Hola Angel, vi tu portafolio y me gustaría hablar contigo.',
      languages: 'Español nativo · Inglés básico-intermedio',
    },
    footer: 'Hecho con Astro y Tailwind CSS.',
    langSwitch: { label: 'EN', href: '/en/' },
  },

  en: {
    meta: {
      title: 'Angel Serrano — Full Stack Developer (Node.js · NestJS · Laravel · React)',
      description:
        'Full Stack Developer with 7 years of experience in Node.js, NestJS, Laravel, React and TypeScript. Córdoba, Argentina. Open to new projects and remote positions.',
    },
    nav: { about: 'About', projects: 'Projects', experience: 'Experience', skills: 'Skills', contact: 'Contact' },
    hero: {
      badge: 'Open to work',
      hello: "Hi, I'm",
      role: 'Full Stack Developer',
      tagline:
        'I build software that truly serves the people who use it, with Node.js, NestJS, Laravel, React and TypeScript. 7 years shipping systems to production: legal case management, AI-powered identity verification, credit reports and payment gateways.',
      cta1: 'Download CV',
      cta2: 'Get in touch',
      location: 'Córdoba, Argentina · Remote',
    },
    stats: [
      { value: '7+', label: 'years of experience' },
      { value: '40K+', label: 'users on systems I built' },
      { value: '10+', label: 'clients' },
    ],
    about: {
      title: 'About me',
      body: [
        "I'm a Computer Engineer and I've been a Full Stack Developer for 7 years. I enjoy building software that truly serves the people who use it.",
        "Before writing code, I like to deeply understand what the client needs, even what they didn't say: I define the architecture, anticipate failures and think about how the system will grow.",
        'I am proactive and get things done effectively, but calmly, with clear routines and agile methodologies. I use Docker, CI/CD and AI tools like Claude and Claude Code so every change reaches production quickly and safely.',
      ],
      interestsTitle: "What I'm looking for",
      interests:
        'I want to join a team with good communication, where ideas are shared and everyone grows, both individually and as a group. I want to keep growing in Node.js, NestJS and integrating AI into real-world applications.',
    },
    projects: {
      title: 'Featured projects',
      subtitle: 'Real systems, in production, with real users.',
      problem: 'Challenge',
      solution: 'Solution',
      result: 'Outcome',
      items: [
        {
          name: 'JEX — Legal Case Management Platform',
          context: 'JEX · 2025 – Present',
          images: [
            { src: '/projects/jex-modulos.jpg', alt: 'JEX modules dashboard: case files, updates, attachments, court accounts, settlements and more', w: 1800, h: 972 },
            { src: '/projects/jex-login.jpg', alt: 'JEX login screen', w: 1800, h: 968 },
          ],
          problem: 'Law firms were managing case files and legal processes manually and in scattered places.',
          solution:
            'End-to-end development: backend services with Node.js, NestJS and Laravel, REST APIs with authentication and a modular architecture, and asynchronous case file processing with Jobs/Queues. Frontend with React, TypeScript and Material UI (dynamic forms, data tables and complex state) on PostgreSQL.',
          result:
            'Running in production on a Linux/Nginx server I manage, with monitoring, backups and Docker-based CI/CD pipelines that automate build, testing and deployment.',
          stack: ['NestJS', 'Node.js', 'Laravel', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'CI/CD'],
        },
        {
          name: 'Veridias — Identity Verification',
          context: 'Informar Argentina S.A.',
          images: [],
          problem: 'Companies needed to verify people’s identity remotely, quickly and reliably, without manual processes.',
          solution:
            'I designed and built the app: liveness detection and ID document OCR with AWS, automatic comparison of national ID data, and email notifications.',
          result: 'End-to-end automated identity verification, from document capture to result notification.',
          stack: ['AWS', 'OCR', 'PHP', 'React', 'REST API'],
        },
        {
          name: 'Municipal Tax Collection System',
          context: 'Sysprim · Barquisimeto, Venezuela',
          images: [],
          problem:
            'Municipalities needed to collect taxes digitally, with online payments through the main banks in the country.',
          solution:
            'I led the development from scratch with Laravel and React, with a scalable architecture for multiple municipalities and payment gateways from Mercantil, Banesco, BDV and BOD.',
          result: 'Used by more than 6 government agencies and over 40,000 users.',
          stack: ['Laravel', 'React', 'MySQL', 'Payment gateways'],
        },
        {
          name: 'Credit Reports & AML/CFT',
          context: 'Informar Argentina S.A.',
          images: [],
          problem: 'Companies needed reliable credit and business reports, and tools to prevent money laundering and terrorist financing (AML/CFT).',
          solution:
            'I built and optimized key sections of the platform and business-report sections using web scraping of public sources, and owned the AML/CFT module, with high-volume queries on MySQL and PostgreSQL.',
          result: 'Platform used by more than 10,000 users for financial risk prevention.',
          stack: ['PHP', 'Laravel', 'Slim', 'Backbone.js', 'Web Scraping', 'MySQL', 'PostgreSQL'],
        },
      ],
    },
    experience: {
      title: 'Experience',
      present: 'Present',
      tools: 'Tools',
      items: [
        {
          role: 'Full Stack Developer',
          company: 'JEX',
          place: 'Remote',
          period: ['Jul 2025', null],
          points: [
            'End-to-end development of the legal case management platform.',
            'Backend services with Node.js, NestJS and Laravel; REST APIs with authentication and a modular architecture.',
            'Asynchronous case file processing with Jobs/Queues.',
            'Frontend with React, TypeScript and Material UI: dynamic forms, data tables and complex state.',
            'PostgreSQL database design and optimization.',
            'Management of the Linux/Nginx production server, storage, backups and monitoring.',
            'Docker and CI/CD pipelines that automate build, testing and deployment.',
          ],
          tools: ['NestJS', 'Node.js', 'JavaScript', 'TypeScript', 'PHP', 'Laravel', 'React.js', 'Material UI', 'REST API', 'Jobs/Queues', 'Sanctum', 'PostgreSQL', 'Docker', 'Linux', 'Nginx', 'CI/CD', 'Git'],
        },
        {
          role: 'Full Stack Developer',
          company: 'Informar Argentina S.A.',
          place: 'Córdoba, Argentina',
          period: ['Nov 2022', 'Nov 2026'],
          points: [
            'Built and optimized key sections of the credit reporting platform (10,000+ users).',
            'Business-report sections using web scraping of public sources.',
            'Designed and built Veridias, an identity verification app: liveness detection and ID OCR with AWS.',
            'Owner of the anti-money laundering (AML/CFT) reports module.',
            'Optimized MySQL and PostgreSQL queries for high-volume reporting.',
            'Wrote clean, maintainable and efficient code.',
          ],
          tools: ['PHP', 'Laravel', 'Slim', 'JavaScript', 'React.js', 'Backbone.js', 'HTML', 'CSS', 'Bootstrap', 'REST API', 'AWS', 'OCR', 'Web Scraping', 'MySQL', 'PostgreSQL', 'Git'],
        },
        {
          role: 'Full Stack Developer',
          company: 'Sysprim',
          place: 'Barquisimeto, Venezuela',
          period: ['Dec 2019', 'Sep 2022'],
          points: [
            'Led a municipal tax collection system from scratch, used by 40,000+ users.',
            'Designed a scalable architecture for multiple municipalities, with Laravel and React.',
            'Integrated payment gateways from 4 banks (Mercantil, Banesco, BDV, BOD).',
            'Coordinated the development team, planned releases and supported clients during rollout.',
          ],
          tools: ['PHP', 'Laravel', 'JavaScript', 'React.js', 'HTML', 'CSS', 'REST API', 'MySQL', 'Payment gateways', 'Software architecture', 'Scrum', 'Git'],
        },
      ],
      education: {
        title: 'Education',
        items: [
          { name: 'Computer Engineering', place: 'Universidad Politécnica Territorial Andrés Eloy Blanco (UPTAEB) · Venezuela', period: '2016 – 2021' },
          { name: 'Continuous learning', place: 'Platzi / Udemy — Laravel, React, TypeScript, AWS, Node.js, NestJS, software architecture', period: '2021 – Present' },
        ],
      },
    },
    skills: { title: 'Skills', subtitle: 'Years of experience and level in my core technologies.', years: (n: number) => (n === 1 ? '1 year' : `${n} years`), more: 'I also work with' },
    contact: {
      title: "Let's work together",
      body: "I'm looking for new opportunities as a Full Stack Developer, remote or in Córdoba. Send me a message and I'll get back to you soon.",
      email: 'Send email',
      whatsappMsg: "Hi Angel, I saw your portfolio and I'd like to talk.",
      languages: 'Spanish (native) · English (basic-intermediate)',
    },
    footer: 'Built with Astro and Tailwind CSS.',
    langSwitch: { label: 'ES', href: '/' },
  },
} as const;
