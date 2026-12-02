/**
 * ============================================================================
 * PORTFOLIO CONTENT CONFIGURATION (EDITABLE DATA LAYER)
 * ============================================================================
 * All text, milestones, technology stack notes, project entries, and contact
 * details live here so you can update content without editing templates.
 */

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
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
    'Through university coursework and hands-on web application projects, I enjoy solving practical problems, writing maintainable code, and steadily expanding my capabilities across Full-Stack Development and modern software engineering.'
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
      label: 'Featured Project',
      value: 'AI Posture Detection Web App',
      detail: 'React, Node.js, MongoDB, Firebase & MediaPipe',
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
    'A chronological view of my academic foundations, practical software projects, and continuous engineering growth.',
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
 * coursework, and project usage.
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
    context: 'Frontend Framework & Portfolio',
    description: 'Progressive component-based frontend framework with reactive templates and structured state management.',
    experience: 'Studied and used to craft interactive component-based web applications including this portfolio.'
  },

  // Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    categoryLabel: 'Backend',
    iconKey: 'nodejs',
    context: 'Project & Backend Experience',
    description: 'Event-driven JavaScript runtime for server-side logic, RESTful APIs, and asynchronous backend workflows.',
    experience: 'Used in full-stack web projects for server-side logic, API routing, and asynchronous backend workflows.'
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
    context: 'Backend Study',
    description: 'Statically typed, compiled language designed for clean syntax, reliability, and backend services.',
    experience: 'Studied Go fundamentals, syntax, data types, functions, and backend programming concepts.'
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
    context: 'Academic Study',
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
    context: 'Containerization Tool',
    description: 'Containerization platform for packaging applications and dependencies into consistent runtime environments.',
    experience: 'Studied containerization concepts, Dockerfiles, and consistent deployment workflows for web applications.'
  },
  {
    id: 'linux',
    name: 'Linux & Nginx',
    category: 'devops',
    categoryLabel: 'DevOps & Infrastructure',
    iconKey: 'linux',
    context: 'System & Infrastructure',
    description: 'Command-line server operations, process management, reverse proxying, and web application hosting basics.',
    experience: 'Explored Linux CLI fundamentals, Nginx configuration basics, and web application deployment concepts.'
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
    context: 'Daily Workflow',
    description: 'Distributed version control, branching strategies, pull requests, and collaborative code management.',
    experience: 'Used across academic and personal projects for structured branching, merging, and collaborative workflows.'
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'tools',
    categoryLabel: 'Development Tools',
    iconKey: 'postman',
    context: 'API Testing Tool',
    description: 'API client for testing HTTP endpoints, inspecting payloads, and verifying backend status responses.',
    experience: 'Used to test and debug RESTful API endpoints during full-stack and backend web development.'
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

export const contactData = {
  kicker: '06 / Contact',
  title: 'Get In Touch',
  closingMessage: "Let's build something meaningful together.",
  subMessage:
    'Open to junior software engineering opportunities, full-stack collaboration, and technical conversations.',
  email: 'manotvt14@gmail.com',
  github: 'https://github.com/manongmanop',
  linkedin: 'https://www.linkedin.com/in/manop-vientiane'
}
