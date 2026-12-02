/**
 * ============================================================================
 * PORTFOLIO CONTENT CONFIGURATION (EDITABLE DATA LAYER)
 * ============================================================================
 * All text, milestones, technology stack notes, project entries, and INET
 * training statuses live here so you can update progress without editing
 * component templates.
 */

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'training', label: 'Training In INET' },
  { id: 'contact', label: 'Contact' }
]

export const heroData = {
  name: 'Manop Vientiane',
  title: 'Junior Software Engineer',
  badge: 'Full-Stack Web & Modern Engineering',
  intro:
    'A passionate developer who enjoys building web applications, exploring new technologies, and continuously improving software development skills.',
  floatingTechs: ['Vue.js', 'React', 'Node.js', 'Golang', 'Docker']
}

export const aboutData = {
  kicker: '02 / About Me',
  title: 'Crafting clean web software with steady curiosity',
  paragraphs: [
    'I am a software developer educated in Information Technology and Innovation Intelligence at the College of Computing, Khon Kaen University. My focus lies in understanding how modern web applications work end-to-end—from thoughtful user interfaces to reliable backend services and databases.',
    'Through university coursework, hands-on web application projects, and structured technical training at INET, I enjoy solving practical problems, writing maintainable code, and steadily expanding my capabilities across Full-Stack Development and modern software engineering.'
  ],
  highlights: [
    {
      label: 'Academic Foundation',
      value: 'Information Technology & Innovation Intelligence',
      detail: 'College of Computing, Khon Kaen University',
      icon: 'mdi-school-outline'
    },
    {
      label: 'Engineering Focus',
      value: 'Full-Stack Web Development',
      detail: 'Frontend interfaces, REST APIs & data modeling',
      icon: 'mdi-layers-outline'
    },
    {
      label: 'Core Approach',
      value: 'Continuous Learning & Problem Solving',
      detail: 'Exploring modern tools, clean architecture & teamwork',
      icon: 'mdi-compass-outline'
    },
    {
      label: 'INET Technical Training',
      value: 'Completed Full-Stack & Infra Track',
      detail: 'Node.js, Vue.js, Golang, Git & System Infrastructure',
      icon: 'mdi-snowflake'
    }
  ]
}

/**
 * MANDATORY SECTION 1: MY JOURNEY — CAREER & DEVELOPMENT TIMELINE
 * All dates and descriptions are editable below.
 */
export const journeyData = {
  kicker: 'Development Timeline',
  title: 'My Journey',
  subtitle:
    'A chronological view of my academic foundations, practical software projects, and ongoing engineering training.',
  milestones: [
    {
      id: 'university-education',
      period: '2022 – 2026',
      category: 'University Education',
      title: 'Information Technology and Innovation Intelligence',
      organization: 'College of Computing, Khon Kaen University',
      description:
        'Built core foundations in software development, database systems, web technologies, and information technology problem solving.',
      tags: ['Software Engineering', 'Web Technologies', 'Databases', 'IT Foundations']
    },
    {
      id: 'academic-projects',
      period: '2025 – 2026',
      category: 'Academic Projects',
      title: 'AI Exercise Posture Detection & Analysis Web App',
      organization: 'Full-Stack & AI Integration Project',
      description:
        'Developed the homepage, exercise detail pages, workout interfaces, history and profile pages, and workout summary views for a MediaPipe-powered web app.',
      tags: ['React', 'Node.js', 'MongoDB', 'Firebase', 'MediaPipe']
    },
    {
      id: 'inet-training',
      period: 'Completed',
      category: 'INET Training',
      title: 'Technical Training Program at INET',
      organization: 'Internet Thailand Public Company Limited (INET)',
      description:
        'Completed structured technical training covering Node.js backend APIs, Vue.js frontend architecture, Golang fundamentals, Git collaboration, and Linux/Docker/Nginx infrastructure.',
      tags: ['Node.js', 'Vue.js', 'Golang', 'Git', 'Docker & Linux']
    },
        {
      id: 'technical-learning',
      period: 'Ongoing',
      category: 'Technical Learning',
      title: 'Full-Stack Web & Modern Tooling Exploration',
      organization: 'Self-Directed Study & Practice',
      description:
        'Practiced building interactive user interfaces with HTML, CSS, JavaScript, React, and Vue.js alongside backend APIs and data persistence.',
      tags: ['HTML / CSS / JS', 'React', 'Vue.js', 'REST APIs']
    },
    {
      id: 'professional-development',
      period: 'Next Chapter',
      category: 'Professional Development',
      title: 'Growing as a Junior Software Engineer',
      organization: 'Continuous Improvement',
      description:
        'Focused on writing clean, collaborative code, deepening system architecture understanding, and contributing to real-world full-stack applications.',
      tags: ['Clean Code', 'System Design', 'Collaboration', 'Full-Stack']
    }
  ]
}

export const educationData = {
  kicker: '03 / Education',
  title: 'Academic Background',
  subtitle:
    'Formal university education shaping my analytical thinking and software engineering fundamentals.',
  entries: [
    {
      id: 'kku-coc',
      institution: 'College of Computing, Khon Kaen University',
      degree: 'Bachelor of Science Program',
      program: 'Information Technology and Innovation Intelligence',
      period: '2022 – 2026 (Editable)',
      graduationYear: '2026',
      gpa: '3.10',
      summary:
        'Focused on software development, web application engineering, database management, and applying intelligent technologies to practical user-centered problems.',
      focusAreas: [
        'Web Application Development',
        'Database Systems & Data Modeling',
        'Software Engineering Principles',
        'Innovation Intelligence & Applied AI'
      ]
    }
  ]
}

/**
 * SECTION 04 & MANDATORY SECTION 2: TECHNOLOGY I WORK WITH — INTERACTIVE TECH STACK
 * Notice: No fabricated proficiency percentages. Framed strictly around familiarity,
 * coursework, project usage, and INET training.
 */
export const techCategories = [
  { id: 'all', label: 'All Technologies' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'devops', label: 'DevOps & Infrastructure' },
  { id: 'tools', label: 'Development Tools' }
]

export const techStackItems = [
  // Frontend
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    categoryLabel: 'Frontend',
    iconKey: 'html',
    context: 'Academic & Project Experience',
    description: 'Semantic document structure, accessible markup, and responsive web page foundations.',
    experience: 'Used across all web development coursework and personal/academic interfaces for structured, accessible layouts.'
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    categoryLabel: 'Frontend',
    iconKey: 'css',
    context: 'Academic & Project Experience',
    description: 'Modern layout systems with Flexbox, Grid, custom properties, transitions, and responsive styling.',
    experience: 'Applied to design responsive, clean interfaces and custom styling systems across web projects.'
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    categoryLabel: 'Frontend',
    iconKey: 'javascript',
    context: 'Core Web Language',
    description: 'Interactive client-side logic, asynchronous programming, DOM handling, and ES6+ syntax.',
    experience: 'Primary scripting language used across React, Vue.js, and Node.js full-stack web applications.'
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    categoryLabel: 'Frontend',
    iconKey: 'react',
    context: 'Project Experience',
    description: 'Component-driven UI library for building dynamic single-page applications and interactive state flows.',
    experience: 'Used to build the homepage, exercise detail pages, workout interfaces, history, profile, and summary views in the AI Posture Detection project.'
  },
  {
    id: 'vuejs',
    name: 'Vue.js',
    category: 'frontend',
    categoryLabel: 'Frontend',
    iconKey: 'vue',
    context: 'INET Training & Portfolio',
    description: 'Progressive component-based frontend framework with reactive templates and structured state management.',
    experience: 'Studied through INET technical training and used to craft interactive component-based web applications including this portfolio.'
  },

  // Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    categoryLabel: 'Backend',
    iconKey: 'nodejs',
    context: 'Project & INET Training',
    description: 'Event-driven JavaScript runtime for server-side logic, RESTful APIs, and asynchronous backend workflows.',
    experience: 'Used in full-stack web projects and studied further in INET backend development training.'
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'backend',
    categoryLabel: 'Backend',
    iconKey: 'express',
    context: 'Backend API Development',
    description: 'Minimal and flexible Node.js web framework for routing, middleware pipelines, and REST API services.',
    experience: 'Practiced building structured API endpoints, middleware handling, and backend request/response flows.'
  },
  {
    id: 'golang',
    name: 'Golang',
    category: 'backend',
    categoryLabel: 'Backend',
    iconKey: 'golang',
    context: 'INET Training',
    description: 'Statically typed, compiled language designed for clean syntax, reliability, and backend services.',
    experience: 'Studied Go fundamentals, syntax, data types, functions, and backend programming concepts during INET training.'
  },

  // Database
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'database',
    categoryLabel: 'Database',
    iconKey: 'mongodb',
    context: 'Project Experience',
    description: 'Document-oriented NoSQL database suited for flexible schemas and JSON-like application data.',
    experience: 'Used to store workout records, exercise history, and user data in the AI Exercise Posture Detection project.'
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    categoryLabel: 'Database',
    iconKey: 'mysql',
    context: 'Academic & Training Study',
    description: 'Relational database management system using structured SQL schemas, joins, and transactions.',
    experience: 'Studied relational schema design, SQL queries, and structured data persistence in academic coursework.'
  },

  // DevOps & Infrastructure
  {
    id: 'docker',
    name: 'Docker',
    category: 'devops',
    categoryLabel: 'DevOps & Infrastructure',
    iconKey: 'docker',
    context: 'Tools & INET Infrastructure Training',
    description: 'Containerization platform for packaging applications and dependencies into consistent runtime environments.',
    experience: 'Studied containerization concepts, Dockerfiles, and consistent deployment workflows during INET System & Infrastructure training.'
  },
  {
    id: 'linux',
    name: 'Linux & Nginx',
    category: 'devops',
    categoryLabel: 'DevOps & Infrastructure',
    iconKey: 'linux',
    context: 'INET Infrastructure Training',
    description: 'Command-line server operations, process management, reverse proxying, and web application hosting basics.',
    experience: 'Explored Linux CLI fundamentals, Nginx configuration basics, and deployment concepts in INET training.'
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'devops',
    categoryLabel: 'DevOps & Infrastructure',
    iconKey: 'vercel',
    context: 'Deployment Platform',
    description: 'Cloud deployment platform tailored for fast frontend builds, previews, and static/edge hosting.',
    experience: 'Familiar with deploying and previewing frontend web applications via Git-connected workflows.'
  },
  {
    id: 'render',
    name: 'Render',
    category: 'devops',
    categoryLabel: 'DevOps & Infrastructure',
    iconKey: 'render',
    context: 'Deployment Platform',
    description: 'Managed cloud platform for hosting backend web services, APIs, and full-stack applications.',
    experience: 'Familiar with deploying Node.js/web services and configuring environment variables for cloud hosting.'
  },

  // Development Tools
  {
    id: 'git',
    name: 'Git / GitHub',
    category: 'tools',
    categoryLabel: 'Development Tools',
    iconKey: 'git',
    context: 'Daily Workflow & INET Training',
    description: 'Distributed version control, branching strategies, pull requests, and collaborative code management.',
    experience: 'Used across academic projects and reinforced with structured branching/merging workflows in INET training.'
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'tools',
    categoryLabel: 'Development Tools',
    iconKey: 'postman',
    context: 'API Testing Tool',
    description: 'API client for testing HTTP endpoints, inspecting payloads, and verifying backend status responses.',
    experience: 'Used to test and debug RESTful API endpoints during full-stack and backend training exercises.'
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'tools',
    categoryLabel: 'Development Tools',
    iconKey: 'figma',
    context: 'UI/UX Design Tool',
    description: 'Collaborative interface design tool for wireframing, layout planning, and visual component systems.',
    experience: 'Used to plan user flows, screen layouts, and interface structure before frontend implementation.'
  }
]

/**
 * SECTION 05: PROJECTS
 * Only verified details for the featured project; placeholder slots are clearly
 * marked so no fake links or invented projects are presented.
 */
export const projectsData = {
  kicker: '05 / Projects',
  title: 'Selected Work & Project Showcase',
  subtitle:
    'Practical web development focused on clean user experience, structured architecture, and real interactive workflows.',
  featured: {
    id: 'ai-posture-detection',
    badge: 'Featured Project',
    name: 'WEBSITE FOR EXERCISE POSTURE DETECTION AND ANALYSIS USING AI',
    shortName: 'AI Exercise Posture Detection & Analysis',
    // Set your cover screenshot and optional additional gallery screenshots here:
    // image: require('@/assets/projects/ai-posture-home.png'),
    // gallery: [
    //   { src: require('@/assets/projects/ai-posture-home.png'), caption: 'Homepage & Exercise Selection' },
    //   { src: require('@/assets/projects/ai-posture-workout.png'), caption: 'Real-Time AI Posture Detection' },
    //   { src: require('@/assets/projects/ai-posture-summary.png'), caption: 'Workout Summary & History' }
    // ],
    // Or put files in public/img/projects/ and use string paths like '/img/projects/ai-posture-home.png'
    image: '/img/projects/image-home.png',
    gallery: [
      { src: ('/img/projects/ExerciseDetail.png'), caption: 'Exercise Detail Page' },
      { src: ('/img/projects/Detection.png'), caption: 'Real-Time AI Pose Detection' },
      { src: ('/img/projects/History.png'), caption: 'Exercise History Page' },
      { src: ('/img/projects/Profile.png'), caption: 'Profile & Account Page' },
      { src: ('/img/projects/Summary.png'), caption: 'Exercise Summary Page' },

    ],
    imageAlt: 'Screenshot of Website for Exercise Posture Detection and Analysis Using AI',
    description:
      'A web application that uses AI-based pose detection to analyze exercise posture, count repetitions, track workout duration, and provide exercise feedback.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Firebase', 'MediaPipe'],
    features: [
      'Exercise posture detection',
      'Workout tracking',
      'Exercise history',
      'User profile',
      'Workout summary',
      'Exercise feedback'
    ],
    contributions: [
      'Designed and developed the homepage',
      'Developed exercise detail pages',
      'Developed workout interfaces',
      'Developed history and profile pages',
      'Developed workout summary interfaces'
    ],
    // Leave null until you add your actual deployed demo / GitHub URL
    liveUrl: null,
    githubUrl: null
  },
  placeholders: [
    {
      id: 'placeholder-fullstack',
      badge: 'Project Slot 02 (Editable)',
      name: 'Full-Stack Web Application',
      image: null,
      gallery: [],
      description:
        'Reserved slot for an upcoming full-stack web project built with Vue.js / React and RESTful backend services. Update details in portfolioData.js when ready.',
      technologies: ['Vue.js', 'Node.js', 'Express.js', 'MySQL'],
      isPlaceholder: true,
      liveUrl: null,
      githubUrl: null
    },
    {
      id: 'placeholder-backend-docker',
      badge: 'Project Slot 03 (Editable)',
      name: 'Backend API & Containerized Service',
      image: null,
      gallery: [],
      description:
        'Reserved slot for a backend API & infrastructure practice project featuring Golang or Node.js packaged with Docker. Update details in portfolioData.js when ready.',
      technologies: ['Golang', 'Docker', 'Postman', 'Git'],
      isPlaceholder: true,
      liveUrl: null,
      githubUrl: null
    }
  ]
}

/**
 * SECTION 06 & MANDATORY SECTION 3: LEARNING JOURNEY IN INET
 * Complete integrated summary of all INET technical training topics and outcomes.
 */
export const trainingData = {
  kicker: '06 / Technical Training',
  title: 'TECHNICAL TRAINING In INET',
  subtitle:
    'Completed Technical Training at INET — a unified overview of all trained technologies, core engineering practices, and practical takeaways gained.',
  completionBadge: 'Completed · All 5 Core Modules',
  overview: {
    trainedTitle: 'What I Trained At INET',
    trainedSummary:
      'Completed hands-on training across 5 core software engineering pillars—spanning frontend component design, backend APIs in JavaScript and Go, collaborative version control, and Linux/container deployment fundamentals.',
    trainedPillars: [
      { title: 'Node.js & Express', detail: 'Backend architecture, async programming & RESTful APIs' },
      { title: 'Vue.js', detail: 'Component-based UI design, state flow & structured routing' },
      { title: 'Golang', detail: 'Go syntax, data types, functions, structs & backend concepts' },
      { title: 'Git & Version Control', detail: 'Branching, merging, conflict resolution & team workflow' },
      { title: 'System & Infrastructure', detail: 'Linux CLI, Docker containerization, Nginx & deployment' }
    ],
    gainedTitle: 'What I Gained From This Training',
    gainedSummary:
      'Transitioned from writing isolated academic code to understanding how modern web applications are structured, versioned, containerized, and prepared for real deployment.',
    gainedOutcomes: [
      {
        title: 'End-to-End Full-Stack Perspective',
        detail: 'Connected frontend UI components (Vue.js) cleanly with structured backend APIs (Node.js & Golang).'
      },
      {
        title: 'Cleaner Backend & API Discipline',
        detail: 'Learned asynchronous patterns, structured endpoint design, error handling, and API verification with Postman.'
      },
      {
        title: 'Collaborative Engineering Workflow',
        detail: 'Adopted clean Git branching, commit hygiene, merging, and repository practices for team development.'
      },
      {
        title: 'Deployment & Infrastructure Readiness',
        detail: 'Understood Linux command-line basics, Docker containerization, and Nginx reverse-proxy concepts for consistent environments.'
      }
    ]
  },
  topics: [
    {
      id: 'nodejs',
      number: '01',
      title: 'Node.js',
      iconKey: 'nodejs',
      status: 'Completed',
      shortDescription:
        'Backend development, API development, asynchronous programming, and server-side concepts.',
      whatILearned:
        'Learned how server-side JavaScript handles non-blocking I/O, structured REST API routing, request validation, and modular backend code organization.',
      keyConcepts: [
        'Asynchronous programming (Promises, async/await, Event Loop)',
        'RESTful API design & HTTP status conventions',
        'Express.js routing, middleware, and error handling',
        'Environment configuration & modular project structure'
      ],
      tools: ['Node.js', 'Express.js', 'Postman', 'REST API'],
      exercises:
        'Built and tested REST API endpoints with structured request/response handling and verified endpoint behavior using Postman.'
    },
    {
      id: 'vuejs',
      number: '02',
      title: 'Vue.js',
      iconKey: 'vue',
      status: 'Completed',
      shortDescription:
        'Component-based development, Vue fundamentals, application structure, and frontend development.',
      whatILearned:
        'Practiced reusable component design, reactive data binding, props/events communication, and structuring clean multi-section frontend applications.',
      keyConcepts: [
        'Single-File Components (SFC) & template syntax',
        'Component props, custom events & reactive state',
        'Vue Router navigation & structured directory layout',
        'Reusable UI composition and clean responsive styling'
      ],
      tools: ['Vue.js', 'Vue Router', 'HTML / CSS', 'JavaScript'],
      exercises:
        'Developed interactive UI components, profile layouts, and modular views—including applying Vue.js architecture directly in this portfolio.'
    },
    {
      id: 'golang',
      number: '03',
      title: 'Golang',
      iconKey: 'golang',
      status: 'Completed',
      shortDescription:
        'Programming fundamentals, syntax, data types, functions, and backend concepts.',
      whatILearned:
        'Learned Go’s strongly typed syntax, clean control flow, structs, interfaces, and how compiled Go programs structure backend logic.',
      keyConcepts: [
        'Go syntax, variables, slices, maps & structs',
        'Functions, multiple return values & explicit error handling',
        'Packages, modules, and clean code conventions',
        'Introductory HTTP handlers and backend service concepts'
      ],
      tools: ['Golang', 'Go Modules', 'VS Code', 'CLI'],
      exercises:
        'Completed foundational Go programming exercises covering data structures, functions, and basic backend service patterns.'
    },
    {
      id: 'git',
      number: '04',
      title: 'Git & Version Control',
      iconKey: 'git',
      status: 'Completed',
      shortDescription:
        'Version control, Git workflow, branching, merging, and collaboration.',
      whatILearned:
        'Strengthened everyday version control habits for tracking changes cleanly, working on isolated feature branches, and resolving merge conflicts systematically.',
      keyConcepts: [
        'Repository initialization, staging, commits & history inspection',
        'Feature branching and clean commit conventions',
        'Merging, resolving conflicts & remote synchronization',
        'Collaborative pull request workflows on GitHub'
      ],
      tools: ['Git', 'GitHub', 'CLI'],
      exercises:
        'Managed workshop and portfolio repositories with structured commits, feature branches, and remote GitHub synchronization.'
    },
    {
      id: 'system-infra',
      number: '05',
      title: 'System & Infrastructure',
      iconKey: 'linux',
      status: 'Completed',
      shortDescription:
        'Linux fundamentals, command-line operations, Docker, containerization, Nginx, and deployment concepts.',
      whatILearned:
        'Learned how applications move from local development into reproducible containerized environments and reverse-proxied servers.',
      keyConcepts: [
        'Linux command-line navigation, permissions & process basics',
        'Docker images, containers & Dockerfile fundamentals',
        'Nginx web server & reverse proxy concepts',
        'Application deployment and environment parity'
      ],
      tools: ['Linux', 'Docker', 'Nginx', 'Shell CLI'],
      exercises:
        'Practiced Linux CLI workflows, containerizing web applications with Docker, and configuring Nginx routing concepts.'
    }
  ]
}

export const contactData = {
  kicker: '07 / Contact',
  title: 'Get In Touch',
  closingMessage: "Let's build something meaningful together.",
  subMessage:
    'Open to junior software engineering opportunities, full-stack collaboration, and technical conversations.',
  email: 'manotvt14@gmail.com',
  github: 'https://github.com/manongmanop',
  linkedin: 'https://www.linkedin.com/in/manop-vientiane'
}
