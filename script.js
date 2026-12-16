/* ============================================
   Abdullah AL-Ghoul · Portfolio
   i18n + Theme + Premium UX Interactions
   ============================================ */

/* Lightweight icon runtime for the inline SVG sprite in index.html.
   Renders <i data-lucide="name"> as <i data-icon="name"><svg class="lucide"><use href="#i-name"/></svg></i>.
   Keeping the <i> wrapper means every existing `X i { width/height }` sizing
   rule keeps applying, and the svg inherits its box via svg.lucide rules.
   Re-running createIcons() refreshes any i[data-icon] whose value changed
   (theme toggle, mobile menu, mic/speaker buttons). */
(function () {
  var SVG_NS = 'http://www.w3.org/2000/svg';
  function renderPlaceholder(el) {
    var name = el.getAttribute('data-lucide');
    if (!name) return;
    el.setAttribute('data-icon', name);
    el.removeAttribute('data-lucide');
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'lucide');
    // Intrinsic 24×24 + stroke attrs, mirroring lucide's own output.
    svg.setAttribute('width', '24');
    svg.setAttribute('height', '24');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', '#i-' + name);
    svg.appendChild(use);
    el.textContent = '';
    el.appendChild(svg);
  }
  window.lucide = {
    createIcons: function () {
      Array.prototype.forEach.call(document.querySelectorAll('i[data-lucide]'), renderPlaceholder);
      Array.prototype.forEach.call(document.querySelectorAll('i[data-icon]'), function (el) {
        var use = el.querySelector('use');
        var name = el.getAttribute('data-icon');
        if (use && name && use.getAttribute('href') !== '#i-' + name) {
          use.setAttribute('href', '#i-' + name);
        }
      });
    }
  };
})();

(function () {
  'use strict';

  // ============== Constants ==============
  const THEME_ICONS = { dark: 'moon', light: 'sun' };
  const THEME_COLORS = { dark: '#08090a', light: '#f4f5f9' };
  const THEME_ORDER = ['dark', 'light'];
  const SCROLL_THRESHOLD = 600;
  const NAV_SCROLL_THRESHOLD = 10;
  const STAGGER_DELAY_MS = 150;
  const ITEM_STAGGER_DELAY_MS = 200;
  const COUNTER_DURATION_MS = 1200;
  const TOAST_DURATION_MS = 5000;
  const TYPED_TYPE_MS = 80;
  const TYPED_DELETE_MS = 40;
  const TYPED_PAUSE_MS = 1600;
  // Mailto fallback (always works). Set to a real Formspree endpoint to enable direct submission.
  const FORMSPREE_ENDPOINT = '';
  const CONTACT_EMAIL = 'abdallhalghoul200@gmail.com';

  // Maps each certificate asset to its i18n key prefix ('certs.c1' etc.) so the
  // cert modal can show localized titles/orgs.
  const CERT_INDEX = {
    'assets/certs/google-ai-professional.webp': 'certs.c12',
    'assets/certs/google-ai-fundamentals.jpg': 'certs.c10',
    'assets/certs/ma3aarf-git-github-certificate.jpg': 'certs.c11',
    'assets/certs/fa03448a.jpg': 'certs.c11',
    'assets/certs/nvidia-ai.jpg': 'certs.c1',
    'assets/certs/openai-ai-foundations.jpg': 'certs.c2',
    'assets/certs/anthropic-claude101.png': 'certs.c3',
    'assets/certs/anthropic-claude-code-101.png': 'certs.c8',
    'assets/certs/claude-code-in-action.jpg': 'certs.c9',
    'assets/certs/saylor-cs101.jpg': 'certs.c4',
    'assets/certs/icdl.jpg': 'certs.c5',
    'assets/certs/hp-critical-thinking.jpg': 'certs.c6',
    'assets/certs/hp-data-science.jpg': 'certs.c7'
  };

  // Intrinsic dimensions are applied before changing the modal image src to
  // reserve the correct aspect ratio while each certificate is loading.
  const CERT_DIMENSIONS = {
    'assets/certs/google-ai-professional.webp': { width: 360, height: 240 },
    'assets/certs/google-ai-fundamentals.jpg': { width: 1600, height: 1236 },
    'assets/certs/ma3aarf-git-github-certificate.jpg': { width: 848, height: 1200 },
    'assets/certs/fa03448a.jpg': { width: 848, height: 1200 },
    'assets/certs/nvidia-ai.jpg': { width: 1018, height: 680 },
    'assets/certs/openai-ai-foundations.jpg': { width: 939, height: 675 },
    'assets/certs/claude-code-in-action.jpg': { width: 1001, height: 772 },
    'assets/certs/anthropic-claude-code-101.png': { width: 1005, height: 774 },
    'assets/certs/anthropic-claude101.png': { width: 894, height: 687 },
    'assets/certs/saylor-cs101.jpg': { width: 1077, height: 828 },
    'assets/certs/icdl.jpg': { width: 1011, height: 705 },
    'assets/certs/hp-data-science.jpg': { width: 1021, height: 712 },
    'assets/certs/hp-critical-thinking.jpg': { width: 1011, height: 706 }
  };

  // Phrases the hero rotating-typed animation cycles through, per language.
  const TYPED_PHRASES = {
    en: [
      'Full-Stack Web Developer',
      'Network & Infrastructure',
      'AI Enthusiast',
      'Cybersecurity Curious',
      'Lifelong Learner'
    ],
    ar: [
      'مطوّر ويب متكامل',
      'شبكات وبنية تحتية',
      'شغوف بالذكاء الاصطناعي',
      'مهتم بالأمن السيبراني',
      'متعلم مدى الحياة'
    ]
  };

  // ============== Translations ==============
  const i18n = {
    en: {
      'meta.title': "Abdullah AL-Ghoul · Full-Stack Developer & Computer Science Student",
      'meta.desc': "Portfolio of Abdullah AL-Ghoul, Computer Science student at Al-Azhar University, focused on front-end engineering, full-stack development, and practical AI integrations.",

      'brand': 'Abdullah',

      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.services': 'Services',
      'nav.certs': 'Certifications',
      'nav.exp': 'Experience',
      'nav.experience': 'Experience',
      'nav.feedback': 'Recommendations',
      'nav.contact': 'Contact',
      'nav.lang': 'Switch language',

      'hero.status': 'Open to opportunities',
      'hero.title': 'I build full-stack',
      'profile.role': 'Full-Stack Developer · CS Student',
      'profile.education': 'B.Sc. Computer Science · Al-Azhar University · Expected 2028',
      'profile.focus': 'Web Engineering & AI Integrations',
      'hero.greet': 'Welcome to my Portfolio',
      'hero.role': 'web applications',
      'hero.desc': 'I build practical web applications, responsive interfaces, and reliable integrations — combining thoughtful frontend experiences with dependable application services and AI capabilities where they add real value.',
      'hero.cta1': 'View my projects',
      'hero.cta2': 'Get in touch',
      'hero.cta3': 'Download CV',
      'hero.loc': 'Gaza, Palestine',
      'hero.uni': 'Al-Azhar University',


      'services.eyebrow': '// Services',
      'services.title': 'What I Build',
      'services.intro': 'The kind of work I take on — from full web applications to focused features.',
      'services.cta': 'Discuss a project',
      'services.related': 'Related project',

      'nav.freelance': 'Work with me',
      'certs.f_all': 'All Credentials',
      'certs.f_ai': 'AI & Generative AI',
      'certs.f_sw': 'Software Engineering',
      'certs.f_tools': 'Tools & Foundations',

      'freelance.eyebrow': '// Work with me',
      'freelance.title': 'Solving Real Engineering Challenges',
      'freelance.intro': 'From technical challenges to practical web solutions — I build responsive interfaces, API integrations, and AI-assisted workflows based on clear requirements.',
      'freelance.p1_t': 'Architecture & Maintainability',
      'freelance.p1_d': 'Organized data models, clear API boundaries, and modular code that make projects easier to understand, test, and maintain.',
      'freelance.p2_t': 'Modern Web & Practical AI',
      'freelance.p2_d': 'Responsive bilingual interfaces (LTR & RTL) with AI API integrations where they provide practical value.',
      'freelance.p3_t': 'Clear Delivery & Communication',
      'freelance.p3_d': 'Clear milestone updates, deliverables tested against agreed requirements, proactive communication, and follow-up support by agreement.',
      'freelance.proc_kicker': 'Process',
      'freelance.proc_title': 'How We Turn Your Idea Into Reality',
      'freelance.s1_t': 'Scope & Architecture',
      'freelance.s1_d': 'We analyze requirements, identify technical challenges, and define a clear milestone roadmap.',
      'freelance.s2_t': 'Interactive Prototype',
      'freelance.s2_d': 'Rapid UI scaffolding and data contract alignment so you see and test the vision early.',
      'freelance.s3_t': 'Sprint Build & Testing',
      'freelance.s3_d': 'Implementation and testing of the agreed functionality, with a focused review of access control and practical performance requirements.',
      'freelance.s4_t': 'Deploy & Handover',
      'freelance.s4_d': 'Deployment setup, project documentation, source-code handover, and follow-up support by agreement.',
      'freelance.cta_h': 'Have a project or problem to solve?',
      'freelance.cta_p': 'Let’s review your requirements and define a clear scope, priorities, and timeline.',
      'freelance.cta_btn': 'Discuss Your Project',
      'freelance.cta_wa': 'WhatsApp Message',
      'freelance.g1': 'Source-Code Handover',
      'freelance.g2': 'Maintainable Code & Testing',
      'freelance.g3': 'Responsive & Bilingual (AR/EN)',
      'freelance.g4': 'Agreed Follow-up Support',
      'freelance.view': 'View profile',



      'nav.architecture': 'Architecture',

      'arch.eyebrow': '// System Architecture & Modeling',
      'arch.title': 'Interactive Architecture & Data Modeling',
      'arch.desc': 'A practical view of how I structure web applications, APIs, and data layers.',
      'arch.tab_explorer': 'System Design Explorer',
      'arch.tab_schema': 'Database Schema & ERD',
      'arch.tab_ddl': 'PostgreSQL DDL & RLS Policies',
      'arch.preset_label': 'System Blueprint:',
      'arch.preset_saas': 'Fullstack Web & SaaS Core',
      'arch.preset_portal': 'Al-Azher Hub & Realtime Sync',
      'arch.t1_badge': 'Tier 1 · Client',
      'arch.t1_title': 'Frontend & PWA',
      'arch.t1_sub': 'React 18 · Offline Service Worker · Client State',
      'arch.t2_badge': 'Tier 2 · Edge',
      'arch.t2_title': 'Global Edge & CDN',
      'arch.t2_sub': 'Edge Caching · Brotli · Strict CSP & DDoS Shield',
      'arch.t3_badge': 'Tier 3 · Compute',
      'arch.t3_title': 'API & Serverless Handlers',
      'arch.t3_sub': 'Node.js · JWT Auth Guard · Zod Validation · Rate Limiting',
      'arch.t4_badge': 'Tier 4 · Data',
      'arch.t4_title': 'PostgreSQL & Supabase',
      'arch.t4_sub': 'Row-Level Security (RLS) · B-Tree Indexes · ACID Transactions',
      'arch.t5_badge': 'Tier 5 · Async & Media',
      'arch.t5_title': 'Object Storage & Webhooks',
      'arch.t5_sub': 'Private CV Buckets · Public Assets · Email Webhooks',
      'arch.copy_sql': 'Copy SQL',

      'about.eyebrow': '// About',
      'about.title': 'A little about me',
      'about.p1': "I'm a Computer Science student at Al-Azhar University, focused on building thoughtful web experiences. I enjoy turning ideas into practical products, learning how software systems fit together, and solving real technical problems.",
      'about.p2': "I'm strengthening my front-end foundations while exploring AI engineering in parallel. My next step is expanding into backend development and full-stack systems, with an emphasis on usability, clear architecture, and reliable integrations.",
      'about.p3': 'My long-term goal is to become a highly skilled Software Engineer with strong foundations in networking, cybersecurity, and modern software development practices.',
      'about.edu': 'Education',
      'about.school': 'B.Sc. Computer Science · Al-Azhar University',
      'about.year': '2023–2028 · Expected',
      'about.loc': 'Location',
      'about.city': 'Gaza, Palestine',
      'about.langs': 'Languages',
      'about.ar': 'Arabic — Native',
      'about.en': 'English — Upper-intermediate (B2)',
      'about.focus': 'Current Focus',
      'about.focusv': 'Frontend Engineering · Full-Stack Development · AI Engineering',
      'about.s1': 'Problem Solving',
      'about.s2': 'Teamwork',
      'about.s3': 'Communication',
      'about.s4': 'Self-Learning',
      'about.s5': 'Critical Thinking',
      'about.s6': 'Public Speaking',
      'about.prin_kicker': '// Core Philosophy',
      'about.prin_title': 'Engineering Principles I Build By',
      'about.prin_intro': 'Clean software is not an accident—it comes from deliberate architectural decisions, rigorous testing, and respect for performance.',
      'about.p1_title': 'Simplicity Over Complexity',
      'about.p1_desc': 'Minimal moving parts, straightforward folder structures, and self-documenting code over convoluted abstractions.',
      'about.p2_title': 'Performance by Default',
      'about.p2_desc': 'I prioritize responsive layouts, efficient assets, and clear code structure from the beginning of each project.',
      'about.p3_title': 'Clear Data Contracts & API Boundaries',
      'about.p3_desc': 'I emphasize request validation, well-defined API boundaries, and consistent data contracts.',
      'about.p4_title': 'Maintainability by Design',
      'about.p4_desc': 'Modular components, practical tests, and clear documentation to make future maintenance and handovers easier.',

      'skills.eyebrow': '// Skills',
      'skills.title': 'Technologies & Tools',
      'about.gpa': 'Academic GPA',
      'about.availability': 'Available for professional opportunities',
      'about.year_label': 'Expected graduation',
      'about.download_cv': 'Download CV',
      'contact.info': 'Contact Information',
      'footer.quick': 'Quick Links',
      'footer.connect': 'Connect with me',
      'nav.resume': 'Resume',
      'proj.preview': 'PROJECT SHOWCASE',
      'proj.features': 'HIGHLIGHTS',
      'skills.intro': 'A practical toolkit shaped by projects, coursework, and continuous learning.',
      'skills.frontend': 'Frontend Engineering',
      'skills.backend': 'Backend & Data',
      'skills.ai': 'AI & Integrations',
      'skills.networks': 'Networks & Systems',
      'skills.prog': 'Programming',
      'skills.net': 'Networking & Infra',
      'skills.tools': 'Tools & Platforms',
      'skills.meta.prog': '4 technologies',
      'skills.meta.net': '4 areas',
      'skills.meta.tools': '4 tools',
      'tier.expert': 'Expert',
      'tier.advanced': 'Advanced',
      'tier.intermediate': 'Intermediate',
      'skills.cur': 'Currently Learning',
      'skills.l1': 'Frontend Development',
      'skills.l2': 'Java OOP',
      'skills.l3': 'Data Structures',
      'skills.l4': 'Algorithms',
      'skills.l5': 'Software Engineering Principles',


      'proj.eyebrow': '// Projects',
      'proj.title': 'Featured Projects',
      'proj.p1tag': 'Live · This Site',
      'proj.p1t': 'Personal Portfolio Website',
      'proj.p1d': 'A responsive, modern, bilingual portfolio showcasing my skills, projects, and educational milestones. Built with semantic HTML, modern CSS, and vanilla JavaScript. Includes dark/light theme and full RTL support.',
      'proj.live': 'Live Site',
      'proj.case': 'Case Study',
      'proj.problem': 'The Problem',
      'proj.solution': 'The Solution',
      'proj.result': 'Result',
      'proj.nolinks': 'Details available on request.',
      'proj.p2tag': 'Completed',
      'proj.p2t': 'Segmented Network Design',
      'proj.p2d': 'Designed and simulated a sample office network with VLAN-based segmentation, DHCP, DNS, NAT, subnetting, and Router-on-a-Stick in Cisco Packet Tracer.',
      'proj.diagram': 'Project Diagram',
      'proj.p3tag': 'Concept Proposal',
      'proj.p3t': 'Smart University Virtual Lab',
      'proj.p3d': 'A proposed cloud virtual desktop concept for students who need remote access to university programming environments from mobile devices.',
      'proj.p3status': 'Proposal / future implementation',

      'proj.p4tag': 'Live',
      'proj.p4t': 'AL-Azher IT Hub',
      'proj.p4d': 'Bilingual learning platform for Al-Azhar University IT students, built with React, Vite, Tailwind CSS, and Supabase. It brings courses, lectures, and study resources together in one place.',

      'proj.p5tag': 'Team Project',
      'proj.p5t': 'Task Manager',
      'proj.p5d': 'Team task management application for organizing and tracking shared tasks with colleagues. Features task creation, assignment, status tracking, and deadline management.',

      'proj.p6tag': 'Completed',
      'proj.p6t': 'Library Management System',
      'proj.p6d': 'Java-based library management system for managing books, borrowers, and lending operations. Includes add, search, borrow, return functionality with data persistence.',

      'proj.p7tag': 'Personal Project',
      'proj.p7t': 'SmartTimeCoach',
      'proj.p7d': 'Python productivity assistant with automated reminders that helps manage tasks and study schedules more effectively.',

      'proj.p8tag': 'Featured · Live',
      'proj.p8t': 'NEXORA — Modern Luxury E-Commerce Platform',
      'proj.p8d': 'Full-stack luxury e-commerce platform built with Next.js 16 (App Router), React 19, TypeScript, PostgreSQL (Prisma 7), Stripe checkout with webhook idempotency, server-authoritative cart pricing, and role-based admin dashboard.',

      'proj.intro': 'Selected web applications, full-stack projects, and case studies built with modern development practices.',
      'proj.showAll': 'Show all projects',
      'proj.showLess': 'Show fewer projects',
      'proj.open_live': 'Open Live Site',
      'proj.open_store': 'Open Live Store',
      'proj.tier_fullstack': 'Flagship Full-Stack',
      'proj.tier_academic': 'Academic Portal',
      'proj.tier_portfolio': 'Personal Branding',
      'proj.tier_network': 'Network Infrastructure',
      'proj.tier_cloud': 'Cloud VDI',
      'proj.tier_java': 'Java Desktop',
      'proj.tier_ds': 'Data Structures',
      'proj.tier_python': 'Python Automation',
      'proj.repo': 'GitHub',
      'proj.peek_code': 'Architecture',
      'proj.copy_code': 'Copy',
      'proj.code_copied': 'Copied!',

      'nav.recruiter': 'Recruiter Snapshot',
      'nav.recruiter_title': 'Toggle recruiter summary view',
      'hero.recruiter_mode': 'Recruiter Snapshot',
      'hero.recruiter_on': 'Recruiter view active — key highlights & credentials prioritized',
      'hero.recruiter_off': 'Standard view active',

      'hero.card_avail': 'Available for Projects',
      'hero.card_fullstack': 'Full-Stack',
      'hero.card_focus': 'Core Focus',
      'hero.card_focus_val': 'Web Applications & Practical Integrations',
      'hero.card_resp': 'Available for inquiries',
      'hero.card_cta': 'Start a Project →',
      'toast.email_copied': 'Email copied to clipboard! (abdallhalghoul200@gmail.com)',

      'certs.eyebrow': '// Certifications',
      'certs.title': 'Verified Credentials',
      'certs.view': 'View certificate',
      'certs.download': 'Download',
      'certs.noimage': 'Certificate preview is temporarily unavailable.',
      'certs.noimageHint': 'Check your connection and try again.',
      'certs.previewOnly': 'Preview image only. The original high-resolution certificate file is not available in this build.',

      'exp.eyebrow': '// Experience',
      'exp.title': 'Experience & Education',
      'exp.techh': 'Technical Experience',
      'exp.milestone': 'Milestones',
      'exp.t1': 'Networking & IT Support Projects',
      'exp.t1per': '2023 – Present',
      'exp.t1a': 'LAN design & IP addressing plans',
      'exp.t1b': 'Router, DHCP, DNS, NAT configuration',
      'exp.t1c': 'Connectivity troubleshooting',
      'exp.t1d': 'Technical documentation & flowcharts',
      'exp.t1e': 'Community technical support',
      'exp.gm': 'Front-End Development Trainee · Gaza Municipality',
      'exp.gmper': 'July 2026 – 15 October 2026',

      'exp.m1': '2026 · NVIDIA AI Certification',
      'exp.m1sub': 'Generative AI · NVIDIA Academy',
'exp.m1b': '2026 · OpenAI & Anthropic AI Tracks',
'exp.m1bsub': 'AI Foundations · Claude 101 · Claude Code 101 · Claude Code in Action',
      'exp.m2': '2026 · ICDL Certification',
      'exp.m2sub': 'Edraak · Word, Excel, Internet Security',
      'exp.m3': '2024 · Networking Projects',
      'exp.m3sub': 'VLAN, DHCP/NAT segments',
      'exp.m4': 'B.Sc. Computer Science',
      'exp.m4sub': 'Al-Azhar University · 2023–2028 (Expected)',

      'test.eyebrow': '// Feedback',
      'test.title': 'Recommendations',
      'test.q1': '"Abdullah is one of the most passionate students I have taught. He demonstrates strong collaboration, presentation, time management, and problem-solving skills."',
      'test.n1': 'Mr. Abdelbaset R. Almasri',
      'test.r1': 'Lecturer of Computer Science · Al-Azhar University',
      'test.q2': '"Abdullah has been a remarkable student and an asset to our university. He is hardworking, reliable, and works exceptionally well in teams."',
      'test.n2': 'Dr. Adel A. Ahmed',
      'test.r2': 'Lecturer of Computer Science · Al-Azhar University',
      'test.q3': '"Abdullah is an exceptional team member who is collaborative, reliable, and a natural problem solver. A dedicated self-learner and a strong communicator who always elevates the quality of our projects."',
      'test.n3': 'Yazan W. Abo_Elqomboz',
      'test.r3': 'Project Team Member',

      'contact.eyebrow': '// Contact',
      'contact.title': "Let's Connect",
      'contact.desc': 'Have an opportunity, scholarship, or a project to discuss? I would love to hear from you.',
      'contact.avail': 'Open to professional opportunities',
      'contact.loc': 'Gaza, Palestine',

      'contact.hire': 'Hire me',

      'certs.badge': 'Certificate documented',
      'certs.c1t': 'AI for All: From Basics to GenAI Practice',
      'certs.c1o': 'NVIDIA Academy',
      'certs.c1d': 'Mar 2026',
      'certs.c2t': 'AI Foundations',
      'certs.c2o': 'OpenAI Academy',
      'certs.c2d': 'Jul 2026',
      'certs.c3t': 'Claude 101',
      'certs.c3o': 'Anthropic',
      'certs.c3d': 'Jul 2026',
      'certs.c4t': 'CS101: Introduction to Programming I',
      'certs.c4o': 'Saylor Academy',
      'certs.c4d': 'Jan 2026',
      'certs.c5t': 'ICDL Base Certification',
      'certs.c5o': 'Edraak',
      'certs.c5d': 'Jan 2026',
      'certs.c6t': 'Critical Thinking in the Age of AI',
      'certs.c6o': 'HP LIFE',
      'certs.c6d': '11 Feb 2026',
      'certs.c7t': 'Data Science & Analytics',
      'certs.c7o': 'HP LIFE',
      'certs.c7d': '10 Feb 2026',
      'certs.c8t': 'Claude Code 101',
      'certs.c8o': 'Anthropic',
      'certs.c8d': 'Aug 2026',
      'certs.c9t': 'Claude Code in Action',
      'certs.c9o': 'Anthropic · Coursera',
      'certs.c9d': 'Aug 2026',
      'certs.c10t': 'AI Fundamentals',
      'certs.c10o': 'Google · Coursera',
      'certs.c10d': 'Aug 2026',
      'certs.c11t': 'Learn Git & GitHub',
      'certs.c11o': 'M3aarf Platform',
      'certs.c11d': 'Aug 2026',

      'certs.intro': 'A documented record of certifications, course completions and structured training.',
      'certs.showAll': 'Show all credentials',
      'certs.showLess': 'Show fewer credentials',
      'certs.filter.all': 'All',
      'certs.filter.ai': 'AI & Data',
      'certs.filter.dev': 'Software & Web',
      'certs.filter.digital': 'Digital Skills',
      'certs.filter.training': 'Training Programs',
      'certs.countLabel': 'records',
      'certs.file': 'Document reviewed',
      'certs.verify': 'Verify online',
      'certs.google.course1.verify': 'Verify certificate: AI Fundamentals',
      'certs.google.course2.verify': 'Verify certificate: AI for Brainstorming and Planning',
      'certs.google.course3.verify': 'Verify certificate: AI for Research and Insights',
      'certs.google.course4.verify': 'Verify certificate: AI for Writing and Communicating',
      'certs.google.course5.verify': 'Verify certificate: AI for Content Creation',
      'certs.google.course6.verify': 'Verify certificate: AI for Data Analysis',
      'certs.google.course7.verify': 'Verify certificate: AI for App Building',
      'certs.google.course8.verify': 'Verify certificate: AI for App Deployment',
      'certs.google.badgeFund.verify': 'Verify certificate: AI Fundamentals Credly badge',
      'certs.google.badgeApp.verify': 'Verify certificate: AI for App Building Credly badge',
      'certs.python.verify': 'Verify online — Verify certificate: Google Crash Course on Python',
      'certs.taqat.verify': 'Verify online — Verify certificate: TAQAT AI Coding — Beginner',
      'certs.verifyNamedPrefix': 'Verify online — Verify certificate: ',
      'certs.previewImage': 'View certificate preview',
      'certs.referenceLabel': 'Certificate ID',
      'certs.groups.title': 'Course breakdowns & supporting evidence',
      'certs.google.summary': 'Google AI Professional Certificate · 8 included courses',
      'certs.google.note': 'Completed on 4 September 2026. The eight course certificates are grouped under the professional credential.',
      'certs.google.badges': 'Supplementary Credly badges',

      'certs.google.course1': 'AI Fundamentals',
      'certs.google.course2': 'AI for Brainstorming and Planning',
      'certs.google.course3': 'AI for Research and Insights',
      'certs.google.course4': 'AI for Writing and Communicating',
      'certs.google.course5': 'AI for Content Creation',
      'certs.google.course6': 'AI for Data Analysis',
      'certs.google.course7': 'AI for App Building',
      'certs.google.course8': 'AI for App Deployment',
      'certs.google.badgeFund': 'AI Fundamentals badge',
      'certs.google.badgeApp': 'AI for App Building badge',

      'certs.icdl.summary': 'ICDL Base · 4 module completions',
      'certs.icdl.note': 'Four level-completion documents supporting the ICDL Base credential, not four separate Base certifications.',
      'certs.icdl.m1': 'Computer Essentials',
      'certs.icdl.m2': 'Internet & Email Essentials',
      'certs.icdl.m3': 'Word Processing',
      'certs.icdl.m4': 'Excel Spreadsheets',
      'certs.avatar.summary': 'Avatar IT · 90 documented training hours',
      'certs.avatar.note': 'Three certificates issued 13 October 2026: 10 hours in LinkedIn visibility, 10 hours in AI-powered workflows, and 70 hours in freelancing and remote work.',
      'certs.c12t': 'Google AI Professional Certificate',
      'certs.c12o': 'Google · Coursera',
      'certs.c12d': '4 Sep 2026',
      'certs.c13t': 'Crash Course on Python',
      'certs.c13d': '9 Oct 2026',
      'certs.c13desc': 'A foundational Python course covering core programming concepts and practical coding.',
      'certs.c14t': 'AI Fluency: Framework & Foundations',
      'certs.c14d': 'Date not stated on certificate',
      'certs.c14desc': 'Certificate of completion covering the AI Fluency framework and foundational concepts.',
      'certs.c15t': 'Claude with the Anthropic API',
      'certs.c15d': 'Date not stated on certificate',
      'certs.c15desc': 'Certificate of completion for learning to work with Claude through the Anthropic API.',
      'certs.c16t': 'Generative AI Literacy',
      'certs.c16d': '12 Oct 2026',
      'certs.c16desc': 'Certificate of Accomplishment in generative AI literacy.',
      'certs.c17t': 'Introduction to AI for Digital Freelancers',
      'certs.c17d': '12 Oct 2026',
      'certs.c17desc': 'Introductory course on applying AI in digital freelance work.',
      'certs.c18t': 'AI Coding — Beginner',
      'certs.c18d': '9 Nov 2026 · 12 hours',
      'certs.c18desc': 'A 12-hour beginner program on AI-assisted coding, prompts, app building and debugging.',
      'certs.c19t': 'Digital Presence & Professional Visibility on LinkedIn',
      'certs.c19d': '26 Jul–5 Aug 2026 · 10 hours',
      'certs.c19desc': 'Training focused on building a professional digital presence and LinkedIn visibility.',
      'certs.c20t': 'AI-Powered Productivity, Automation & Digital Workflows',
      'certs.c20d': '6–17 Aug 2026 · 10 hours',
      'certs.c20desc': 'Training on AI-assisted productivity, automation and digital workflows.',
      'certs.c21t': 'Freelancing & Remote Work Enablement',
      'certs.c21d': '22 Aug–10 Oct 2026 · 70 hours',
      'certs.c21desc': 'Structured training covering freelancing and remote-work readiness.',
      'certs.c22t': 'Artificial Intelligence for Beginners',
      'certs.c22d': '1 Feb 2026',
      'certs.c22desc': 'Foundations of AI, data, practical applications and ethical considerations.',
      'certs.c23t': 'Introduction to Digital Business Skills',
      'certs.c23d': '17 Feb 2026',
      'certs.c23desc': 'Introduction to digital business practices, tools and ways of working.',
      'certs.c24t': 'Advanced HTML',
      'certs.c24d': '29 Jul 2026 · 4.21 hours',
      'certs.c24desc': 'A focused course in advanced HTML concepts and practical web markup.',


      'form.title': 'Send Me a Message',
      'form.name': 'Name',
      'form.email': 'Email',
      'form.topic': 'Quick Topic',
      'topic.app': 'Web App',
      'topic.role': 'Job Role',
      'topic.consult': 'Consultation',
      'form.subject': 'Subject',
      'form.message': 'Message',
      'form.send': 'Send Message',
      'form.sending': 'Opening email client…',
      'form.mailto': 'Your email client should now be open. Hit send to deliver the message.',
      'form.success': 'Thanks! Your message is on its way.',
      'form.error': 'Please fill in all fields with a valid email.',

      'recs.verified': 'Verified Recommendation',
      'recs.open': 'View recommendation',

      'footer.tag': 'Building with curiosity, learning with intent.',
      'footer.rights': 'All rights reserved',
      'privacy.summary': 'Privacy & Analytics',
      'privacy.text': 'First-party analytics use a random visitor ID in localStorage and a per-tab session ID in sessionStorage. When enabled, they send page paths, referring domain, UTM parameters, interaction events and their targets (such as clicked links), and approximate device, browser, operating-system, country, and region information to this site’s backend. The server temporarily processes the request IP in an in-memory rate limiter; the raw IP is not included in the analytics database payload. Analytics is not initialized when Global Privacy Control is enabled. Contact form details are sent to the configured contact endpoint or opened in your email client if server submission is unavailable.',


      'nav.homeLabel': 'Abdullah — Go to homepage',
      'nav.primary': 'Primary navigation',
      'nav.langDescription': 'Switch language to Arabic',
      'nav.menu': 'Open navigation menu',
      'nav.closeMenu': 'Close navigation menu',
      'nav.changeTheme': 'Change theme',
      'nav.backToTop': 'Back to top',
      'modal.close': 'Close dialog',
      'toast.dismiss': 'Dismiss notification',
      'social.email': 'Email',
      'social.linkedin': 'LinkedIn',
      'social.github': 'GitHub',
      'social.links': 'Social links',
      'contact.availability': 'Response availability',
      'certs.filterLabel': 'Filter credentials',
      'timeline.view': 'View details',

      'theme.label': 'Theme',
      'theme.dark': 'Dark',
      'theme.light': 'Light',

    },

    ar: {
      'meta.title': 'عبدالله أيمن الغول · مطوّر Full-Stack وطالب علوم حاسوب',
      'meta.desc': "موقع عبدالله أيمن الغول، طالب علوم حاسوب في جامعة الأزهر، مهتم بهندسة الواجهات وتطوير Full-Stack وتكاملات الذكاء الاصطناعي العملية.",

      'brand': 'عبدالله',

      'nav.home': 'الرئيسية',
      'nav.about': 'نبذة',
      'nav.skills': 'المهارات',
      'nav.projects': 'المشاريع',
      'nav.services': 'الخدمات',
      'nav.certs': 'الشهادات',
      'nav.exp': 'الخبرة',
      'nav.experience': 'الخبرة',
      'nav.feedback': 'التوصيات',
      'nav.contact': 'تواصل',
      'nav.lang': 'تبديل اللغة',

      'hero.status': 'متاح للفرص',
      'hero.title': 'أبني تطبيقات ويب',
      'profile.role': 'مطوّر Full-Stack · طالب علوم حاسوب',
      'profile.education': 'علوم الحاسوب · جامعة الأزهر · متوقع 2028',
      'profile.focus': 'هندسة الويب وتكاملات الذكاء الاصطناعي',
      'hero.greet': 'مرحبًا بك في موقعي',
      'hero.role': 'متكاملة',
      'hero.desc': 'أبني تطبيقات ويب عملية وواجهات متجاوبة وتكاملات موثوقة، مع التركيز على تجربة المستخدم وجودة البرمجيات ودمج الذكاء الاصطناعي عندما يضيف قيمة حقيقية.',
      'hero.cta1': 'استعرض مشاريعي',
      'hero.cta2': 'تواصل معي',
      'hero.cta3': 'تحميل السيرة',
      'hero.loc': 'غزة، فلسطين',
      'hero.uni': 'جامعة الأزهر',


      'services.eyebrow': '# الخدمات',
      'services.title': 'ماذا أبني',
      'services.intro': 'نوع العمل الذي أتقبله — من تطبيقات الويب الكاملة إلى الميزات المركّزة.',
      'services.cta': 'اطلب مشروعاً',
      'services.related': 'مشروع مرتبط',

      'nav.freelance': 'اعمل معي',
      'certs.f_all': 'جميع الشهادات',
      'certs.f_ai': 'الذكاء الاصطناعي',
      'certs.f_sw': 'هندسة البرمجيات',
      'certs.f_tools': 'الأدوات والأساسيات',

      'freelance.eyebrow': '// اعمل معي',
      'freelance.title': 'حل التحديات الهندسية وبناء أنظمة حقيقية',
      'freelance.intro': 'من التعامل مع التحديات التقنية إلى تنفيذ حلول ويب عملية — أعمل على تطوير واجهات متجاوبة، وتكاملات API، وسير عمل مدعوم بالذكاء الاصطناعي وفق متطلبات واضحة.',
      'freelance.p1_t': 'بنية برمجية واضحة وسهلة الصيانة',
      'freelance.p1_d': 'نمذجة منظمة للبيانات، وحدود واضحة للواجهات البرمجية، وكود مقسّم إلى وحدات تسهّل فهم المشروع واختباره وصيانته.',
      'freelance.p2_t': 'تطوير ويب حديث وذكاء اصطناعي عملي',
      'freelance.p2_d': 'واجهات ثنائية اللغة (RTL وLTR) مع تكاملات لواجهات الذكاء الاصطناعي عندما تضيف قيمة عملية للمشروع.',
      'freelance.p3_t': 'تسليم واضح وتواصل مستمر',
      'freelance.p3_d': 'تحديثات واضحة للمراحل، واختبار التسليمات وفق المتطلبات المتفق عليها، وتواصل مستمر، ودعم لاحق حسب الاتفاق.',
      'freelance.proc_kicker': 'خطوات العمل',
      'freelance.proc_title': 'كيف نحول فكرتك إلى واقع ملموس؟',
      'freelance.s1_t': 'تحديد النطاق والمعمارية',
      'freelance.s1_d': 'نحلل متطلبات المشروع، نحدد التحديات التقنية، ونرسم خارطة طريق واضحة للمراحل.',
      'freelance.s2_t': 'النموذج الأولي التفاعلي',
      'freelance.s2_d': 'بناء سريع للهيكل والواجهات مع مطابقة البيانات لتجربة الرؤية والتأكد منها مبكراً.',
      'freelance.s3_t': 'البناء المرن والاختبار الشامل',
      'freelance.s3_d': 'تنفيذ الوظائف المتفق عليها واختبارها، مع مراجعة مركّزة لصلاحيات الوصول ومتطلبات الأداء العملية.',
      'freelance.s4_t': 'الإطلاق والتسليم مع الدعم',
      'freelance.s4_d': 'إعداد النشر وتوثيق المشروع وتسليم الشيفرة المصدرية، مع دعم لاحق حسب الاتفاق.',
      'freelance.cta_h': 'هل لديك فكرة أو تحدٍ تقني ترغب في حله؟',
      'freelance.cta_p': 'لنراجع متطلبات مشروعك ونحدد نطاقًا واضحًا وأولويات وجدولًا زمنيًا مناسبًا.',
      'freelance.cta_btn': 'ناقش مشروعك الآن',
      'freelance.cta_wa': 'محادثة عبر واتساب',
      'freelance.g1': 'تسليم الشيفرة المصدرية',
      'freelance.g2': 'كود قابل للصيانة واختبارات',
      'freelance.g3': 'متجاوب وثنائي اللغة (عربي / إنجليزي)',
      'freelance.g4': 'متابعة بعد التسليم حسب الاتفاق',
      'freelance.view': 'عرض الملف',



      'nav.architecture': 'المعمارية التقنية',

      'arch.eyebrow': '// معمارية الأنظمة ونمذجة البيانات',
      'arch.title': 'مستكشف معمارية الأنظمة ونماذج البيانات',
      'arch.desc': 'عرض عملي لكيفية تنظيم تطبيقات الويب والواجهات البرمجية وطبقات البيانات.',
      'arch.tab_explorer': 'مستكشف معمارية الأنظمة',
      'arch.tab_schema': 'مخطط قاعدة البيانات (ERD)',
      'arch.tab_ddl': 'شفرة SQL وسياسات الأمان (RLS)',
      'arch.preset_label': 'نموذج المعمارية:',
      'arch.preset_saas': 'منصة ويب متكاملة و SaaS',
      'arch.preset_portal': 'بوابة الأزهر والمزامنة الفورية',
      'arch.t1_badge': 'الطبقة 1 · العميل',
      'arch.t1_title': 'الواجهة وتطبيق الويب التقدمي (PWA)',
      'arch.t1_sub': 'React 18 · كاش Service Worker · إدارة الحالة محلياً',
      'arch.t2_badge': 'الطبقة 2 · شبكة الحافة',
      'arch.t2_title': 'شبكة الحافة العالمية والـ CDN',
      'arch.t2_sub': 'كاش ذكي · ضغط Brotli · حماية DDoS وسياسات CSP صارمة',
      'arch.t3_badge': 'الطبقة 3 · المعالجة',
      'arch.t3_title': 'الـ API ومعالجات Serverless',
      'arch.t3_sub': 'Node.js · مصادقة JWT · تدقيق Zod · تحديد معدل الطلبات 429',
      'arch.t4_badge': 'الطبقة 4 · البيانات',
      'arch.t4_title': 'PostgreSQL وقاعدة البيانات',
      'arch.t4_sub': 'أمان على مستوى الصفوف (RLS) · فهارس B-Tree · معاملات ACID',
      'arch.t5_badge': 'الطبقة 5 · المهام والتخزين',
      'arch.t5_title': 'التخزين السحابي و Webhooks',
      'arch.t5_sub': 'حاويات CV الخاصة · وسائط CDN العامة · تنبيهات البريد غير المتزامنة',
      'arch.copy_sql': 'نسخ شفرة SQL',

      'about.eyebrow': '# نبذة',
      'about.title': 'نبذة عني',
      'about.p1': 'أنا طالب علوم حاسوب في جامعة الأزهر، أركز على بناء تجارب ويب عملية ومدروسة. أستمتع بتحويل الأفكار إلى منتجات قابلة للاستخدام، وفهم ترابط الأنظمة البرمجية، وحل المشكلات التقنية.',
      'about.p2': 'أعمل حاليًا على تقوية أساسياتي في تطوير الواجهات الأمامية بالتوازي مع تعلّم هندسة الذكاء الاصطناعي. وخطوتي التالية هي التوسع في تطوير الواجهات الخلفية وبناء أنظمة Full-Stack مع الاهتمام بسهولة الاستخدام ووضوح البنية وموثوقية التكاملات.',
      'about.p3': 'هدفي على المدى البعيد أن أصبح مهندس برمجيات متمكنًا بأساسيات قوية في الشبكات والأمن السيبراني وممارسات تطوير البرمجيات الحديثة.',
      'about.edu': 'التعليم',
      'about.school': 'بكالوريوس علوم الحاسوب · جامعة الأزهر',
      'about.year': '2023–2028 · متوقع',
      'about.loc': 'الموقع',
      'about.city': 'غزة، فلسطين',
      'about.langs': 'اللغات',
      'about.ar': 'العربية — لغة أم',
      'about.en': 'الإنجليزية — فوق المتوسط (B2)',
      'about.focus': 'التركيز الحالي',
      'about.focusv': 'هندسة الواجهات · تطوير Full-Stack · هندسة الذكاء الاصطناعي',
      'about.s1': 'حل المشكلات',
      'about.s2': 'العمل الجماعي',
      'about.s3': 'التواصل',
      'about.s4': 'التعلم الذاتي',
      'about.s5': 'التفكير النقدي',
      'about.s6': 'التحدث أمام الجمهور',
      'about.prin_kicker': '// فلسفة التطوير',
      'about.prin_title': 'مبادئ هندسية ألتزم بها في التطوير',
      'about.prin_intro': 'البرمجيات النظيفة ليست مصادفة—بل تنبع من قرارات معمارية مدروسة، واختبارات صارمة، واحترام فائق للأداء.',
      'about.p1_title': 'البساطة قبل التعقيد',
      'about.p1_desc': 'أقل عدد من الأجزاء المتحركة، وهيكلة واضحة للمجلدات، وكود يوثّق نفسه بنفسه بعيداً عن التعقيد الزائد.',
      'about.p2_title': 'الأداء المعياري كأولوية',
      'about.p2_desc': 'أهتم ببناء واجهات متجاوبة وملفات فعّالة وبنية واضحة منذ بداية المشروع.',
      'about.p3_title': 'عقود بيانات واضحة وحدود API',
      'about.p3_desc': 'أهتم بالتحقق من المدخلات، وتحديد حدود واضحة للواجهات البرمجية، واتساق نماذج البيانات.',
      'about.p4_title': 'قابلية الصيانة من خلال التصميم',
      'about.p4_desc': 'مكوّنات واضحة، واختبارات مناسبة، وتوثيق يساعد على صيانة المشروع وتسليمه لاحقاً.',

      'skills.eyebrow': '# المهارات',
      'skills.title': 'التقنيات والأدوات',
      'about.gpa': 'المعدل الأكاديمي',
      'skills.intro': 'مجموعة أدوات عملية طورتها من خلال المشاريع والدراسة والتعلم المستمر.',
      'skills.frontend': 'هندسة الواجهات الأمامية',
      'skills.backend': 'الواجهات الخلفية والبيانات',
      'skills.ai': 'الذكاء الاصطناعي والتكاملات',
      'skills.networks': 'الشبكات والأنظمة',
      'skills.prog': 'البرمجة',
      'skills.net': 'الشبكات والبنية التحتية',
      'skills.tools': 'الأدوات والمنصات',
      'skills.meta.prog': '4 تقنيات',
      'skills.meta.net': '4 مجالات',
      'skills.meta.tools': '4 أدوات',
      'tier.expert': 'خبير',
      'tier.advanced': 'متقدم',
      'tier.intermediate': 'متوسط',
      'skills.cur': 'أدرس حاليًا',
      'skills.l1': 'تطوير الواجهات',
      'skills.l2': 'البرمجة الكائنية بـ Java',
      'skills.l3': 'هياكل البيانات',
      'skills.l4': 'الخوارزميات',
      'skills.l5': 'مبادئ هندسة البرمجيات',


      'proj.eyebrow': '# المشاريع',
      'proj.title': 'مشاريع مختارة',
      'proj.p1tag': 'مباشر · هذا الموقع',
      'proj.p1t': 'موقع التعريف الشخصي',
      'proj.p1d': 'موقع شخصي متجاوب وحديث وثنائي اللغة يعرض مهاراتي ومشاريعي وإنجازاتي التعليمية. مبني بـ HTML دلالي وCSS حديث وJavaScript نقي. يتضمن وضع داكن/فاتح ودعم كامل للعربية.',
      'proj.live': 'الموقع مباشر',
      'proj.case': 'دراسة الحالة',
      'proj.problem': 'المشكلة',
      'proj.solution': 'الحل',
      'proj.result': 'النتيجة',
      'proj.nolinks': 'التفاصيل متاحة عند الطلب.',
      'proj.p2tag': 'مكتمل',
      'proj.p2t': 'تصميم شبكة مقسّمة',
      'proj.p2d': 'صممت ومحاكيت شبكة مكتبية نموذجية مقسّمة باستخدام VLANs وDHCP وDNS وNAT والعنونة الفرعية ومعمارية Router-on-a-Stick داخل Cisco Packet Tracer.',
      'proj.diagram': 'مخطط المشروع',
      'proj.p3tag': 'مقترح',
      'proj.p3t': 'المختبر الجامعي الافتراضي الذكي',
      'proj.p3d': 'تصوّر لمختبر سطح مكتب افتراضي سحابي يساعد الطلاب الذين لا يملكون حواسيب شخصية على الوصول إلى بيئات البرمجة الجامعية عن بُعد من أجهزتهم المحمولة.',
      'proj.p3status': 'مقترح / تنفيذ مستقبلي',

      'proj.p4tag': 'مباشر',
      'proj.p4t': 'AL-Azher IT Hub',
      'proj.p4d': 'منصة تعليمية ثنائية اللغة لطلبة تكنولوجيا المعلومات في جامعة الأزهر، مبنية باستخدام React وVite وTailwind CSS وSupabase، وتجمع المساقات والمحاضرات والموارد الدراسية في مكان واحد.',

      'proj.p5tag': 'مشروع جماعي',
      'proj.p5t': 'مدير المهام',
      'proj.p5d': 'تطبيق لإدارة المهام الجماعية مع الزملاء — يتضمن إنشاء المهام وتعيينها وتتبع حالتها وإدارة المواعيد النهائية.',

      'proj.p6tag': 'مكتمل',
      'proj.p6t': 'نظام إدارة المكتبة',
      'proj.p6d': 'نظام إدارة مكتبة مبني بلغة الجافا — لإدارة الكتب والمستعيرين وعمليات الإعارة مع إضافة وبحث وإعارة وإرجاع مع حفظ البيانات.',

      'proj.p7tag': 'مشروع شخصي',
      'proj.p7t': 'SmartTimeCoach',
      'proj.p7d': 'مساعد إنتاجية بلغة Python مع تذكيرات تلقائية يساعد على إدارة المهام وجداول الدراسة بشكل أكثر فعالية.',

      'proj.p8tag': 'مشروع مميز · مباشر',
      'proj.p8t': 'منصة نكسورا للتجارة الإلكترونية والمنتجات الفاخرة (NEXORA)',
      'proj.features': 'أبرز المميزات',
      'proj.p8d': 'منصة تجارة إلكترونية متكاملة للمنتجات الفاخرة مبنية بـ Next.js 16 و React 19 و TypeScript و PostgreSQL عبر Prisma 7، مزودة ببوابة دفع Stripe بنظام التحقق والتفويض، وحساب أسعار صارم من الخادم، ولوحة تحكم إدارية متعددة الصلاحيات.',

      'proj.intro': 'تطبيقات ويب مختارة ومشاريع متكاملة ودراسات حالة توضح ممارسات تطوير حديثة.',
      'proj.showAll': 'عرض جميع المشاريع',
      'proj.showLess': 'عرض عدد أقل من المشاريع',
      'proj.open_live': 'زيارة الموقع المباشر',
      'proj.open_store': 'زيارة المتجر المباشر',
      'proj.tier_fullstack': 'مشروع رئيسي متكامل',
      'proj.tier_academic': 'بوابة أكاديمية',
      'proj.tier_portfolio': 'الهوية الشخصية',
      'proj.tier_network': 'البنية التحتية للشبكات',
      'proj.tier_cloud': 'بنية سطح مكتب افتراضي',
      'proj.tier_java': 'تطبيق جافا مكتبي',
      'proj.tier_ds': 'هياكل بيانات وخوارزميات',
      'proj.tier_python': 'أتمتة برمجية بلغة بايثون',
      'proj.repo': 'المستودع',
      'proj.peek_code': 'المعمارية البرمجية',
      'proj.copy_code': 'نسخ',
      'proj.code_copied': 'تم النسخ!',

      'nav.recruiter': 'نظرة سريعة للمسؤولين',
      'nav.recruiter_title': 'تبديل وضع ملخص التوظيف',
      'hero.recruiter_mode': 'نظرة سريعة للمسؤولين',
      'hero.recruiter_on': 'تم تفعيل وضع التوظيف — إبراز أهم المهارات والشهادات والخبرات',
      'hero.recruiter_off': 'تم تفعيل العرض القياسي',

      'hero.card_avail': 'متاح للمشاريع الجديدة',
      'hero.card_fullstack': 'تطوير متكامل',
      'hero.card_focus': 'التركيز الهندسي',
      'hero.card_focus_val': 'تطبيقات ويب وتكاملات عملية',
      'hero.card_resp': 'متاح للاستفسارات المهنية',
      'hero.card_cta': 'ابدأ مشروعك ←',
      'toast.email_copied': 'تم نسخ البريد الإلكتروني إلى الحافظة بنجاح!',

      'certs.eyebrow': '# الشهادات',
      'certs.title': 'شهادات موثقة',
      'certs.view': 'عرض الشهادة',
      'certs.download': 'تحميل',
      'certs.noimage': 'معاينة الشهادة غير متاحة حاليًا.',
      'certs.noimageHint': 'تحقق من الاتصال ثم حاول مجددًا.',
      'certs.previewOnly': 'هذه صورة معاينة مصغّرة فقط؛ ملف الشهادة الأصلي عالي الدقة غير متوفر في هذه النسخة.',

      'exp.eyebrow': '# الخبرة',
      'exp.title': 'الخبرة والإنجازات',
      'exp.techh': 'خبرة تقنية',
      'exp.milestone': 'الإنجازات',
      'exp.t1': 'مشاريع شبكات ودعم تقني',
      'exp.t1per': '2023 – الآن',
      'exp.t1a': 'تصميم LAN وخطط عنونة IP',
      'exp.t1b': 'إعداد الراوتر وDHCP وDNS وNAT',
      'exp.t1c': 'استكشاف أعطال الاتصال',
      'exp.t1d': 'توثيق تقني ومخططات انسياب',
      'exp.t1e': 'دعم تقني للمجتمع',
      'exp.gm': 'متدرب تطوير واجهات أمامية · بلدية غزة',
      'exp.gmper': 'يوليو 2026 – 15 أكتوبر 2026',

      'exp.m1': '2026 · شهادة NVIDIA في الذكاء الاصطناعي',
      'exp.m1sub': 'الذكاء الاصطناعي التوليدي · NVIDIA Academy',
'exp.m1b': '2026 · مسارات OpenAI و Anthropic للذكاء الاصطناعي',
'exp.m1bsub': 'أساسيات الذكاء الاصطناعي · Claude 101 · Claude Code 101 · Claude Code in Action',
      'exp.m2': '2026 · شهادة ICDL',
      'exp.m2sub': 'Edraak · Word, Excel, أمن الإنترنت',
      'exp.m3': '2024 · مشاريع الشبكات',
      'exp.m3sub': 'VLAN, DHCP/NAT segments',
      'exp.m4': '2023 · بداية رحلة علوم الحاسوب',
      'exp.m4sub': 'جامعة الأزهر · 2023–2028 (متوقع)',

      'test.eyebrow': '# التوصيات',
      'test.title': 'آراء وتوصيات',
      'test.q1': '"عبدالله من أكثر الطلاب شغفًا الذين درّستهم. يُظهر مهارات قوية في التعاون والعرض وإدارة الوقت وحل المشكلات."',
      'test.n1': 'أ. Abdelbaset R. Almasri',
      'test.r1': 'محاضر علوم الحاسوب · جامعة الأزهر',
      'test.q2': '"عبدالله طالب استثنائي وأصل ثمين لجامعتنا. مجتهد وموثوق ويعمل بشكل ممتاز في الفرق."',
      'test.n2': 'د. Adel A. Ahmed',
      'test.r2': 'محاضر علوم الحاسوب · جامعة الأزهر',
      'test.q3': '"عبدالله عضو فريق استثنائي، متعاون وموثوق، ومحل طبيعي للمشكلات. متعلم ذاتي مخلص ومتواصل قوي يرتقي دائمًا بجودة مشاريعنا."',
      'test.n3': 'Yazan W. Abo_Elqomboz',
      'test.r3': 'عضو فريق مشروع',

      'contact.eyebrow': '# تواصل',
      'contact.title': 'لنبني تواصلًا',
      'contact.desc': 'عندك فرصة أو منحة دراسية أو مشروع تحب تناقشه؟ يسعدني أن أسمع منك.',
      'contact.avail': 'متاح للفرص المهنية والتعاون',
      'contact.loc': 'غزة، فلسطين',

      'contact.hire': 'وظّفني',

      'form.title': 'أرسل لي رسالة',
      'form.name': 'الاسم',
      'form.email': 'البريد الإلكتروني',
      'form.topic': 'موضوع سريع',
      'topic.app': 'تطبيق ويب',
      'topic.role': 'فرصة عمل',
      'topic.consult': 'استشارة',
      'form.subject': 'الموضوع',
      'form.message': 'الرسالة',
      'form.send': 'إرسال الرسالة',
      'form.sending': 'يتم فتح عميل البريد…',
      'form.mailto': 'تم فتح تطبيق البريد لديك. اضغط إرسال لإيصال الرسالة.',
      'form.success': 'شكرًا لك! رسالتك في طريقها.',
      'form.error': 'يرجى ملء جميع الحقول ببريد إلكتروني صحيح.',

      'recs.verified': 'توصية موثّقة',
      'recs.open': 'عرض التوصية',

      'certs.badge': 'وثيقة الشهادة متوفرة',
      'certs.c1t': 'AI for All: من الأساسيات إلى ممارسة GenAI',
      'certs.c1o': 'أكاديمية NVIDIA',
      'certs.c1d': 'مارس 2026',
      'certs.c2t': 'AI Foundations',
      'certs.c2o': 'أكاديمية OpenAI',
      'certs.c2d': 'يوليو 2026',
      'certs.c3t': 'Claude 101',
      'certs.c3o': 'Anthropic',
      'certs.c3d': 'يوليو 2026',
      'certs.c4t': 'CS101: مقدمة في البرمجة الأولى',
      'certs.c4o': 'أكاديمية Saylor',
      'certs.c4d': 'يناير 2026',
      'certs.c5t': 'شهادة ICDL الأساسية',
      'certs.c5o': 'إدراك',
      'certs.c5d': 'يناير 2026',
      'certs.c6t': 'التفكير النقدي في عصر الذكاء الاصطناعي',
      'certs.c6o': 'HP LIFE',
      'certs.c6d': '11 فبراير 2026',
      'certs.c7t': 'علوم البيانات والتحليلات',
      'certs.c7o': 'HP LIFE',
      'certs.c7d': '10 فبراير 2026',
      'certs.c8t': 'كود كلاود 101',
      'certs.c8o': 'Anthropic',
      'certs.c8d': 'أغسطس 2026',
      'certs.c9t': 'كود كلاود بالتطبيق',
      'certs.c9o': 'Anthropic · Coursera',
      'certs.c9d': 'أغسطس 2026',
      'certs.c10t': 'أساسيات الذكاء الاصطناعي',
      'certs.c10o': 'Google · Coursera',
      'certs.c10d': 'أغسطس 2026',
      'certs.c11t': 'تعلّم Git و GitHub',
      'certs.c11o': 'منصة معارف',
      'certs.c11d': 'أغسطس 2026',

      'certs.intro': 'سجل موثق للشهادات وإتمام الدورات والبرامج التدريبية المنظمة.',
      'certs.showAll': 'عرض جميع الشهادات والسجلات',
      'certs.showLess': 'عرض عدد أقل من الشهادات والسجلات',
      'certs.filter.all': 'الكل',
      'certs.filter.ai': 'الذكاء الاصطناعي والبيانات',
      'certs.filter.dev': 'البرمجيات والويب',
      'certs.filter.digital': 'المهارات الرقمية',
      'certs.filter.training': 'البرامج التدريبية',
      'certs.countLabel': 'سجلًا',
      'certs.file': 'تمت مراجعة الوثيقة',
      'certs.verify': 'التحقق عبر الإنترنت',
      'certs.google.course1.verify': 'التحقق من شهادة: أساسيات الذكاء الاصطناعي',
      'certs.google.course2.verify': 'التحقق من شهادة: الذكاء الاصطناعي للعصف الذهني والتخطيط',
      'certs.google.course3.verify': 'التحقق من شهادة: الذكاء الاصطناعي للبحث والرؤى',
      'certs.google.course4.verify': 'التحقق من شهادة: الذكاء الاصطناعي للكتابة والتواصل',
      'certs.google.course5.verify': 'التحقق من شهادة: الذكاء الاصطناعي لإنشاء المحتوى',
      'certs.google.course6.verify': 'التحقق من شهادة: الذكاء الاصطناعي لتحليل البيانات',
      'certs.google.course7.verify': 'التحقق من شهادة: الذكاء الاصطناعي لبناء التطبيقات',
      'certs.google.course8.verify': 'التحقق من شهادة: الذكاء الاصطناعي لنشر التطبيقات',
      'certs.google.badgeFund.verify': 'التحقق من شارة: أساسيات الذكاء الاصطناعي على Credly',
      'certs.google.badgeApp.verify': 'التحقق من شارة: الذكاء الاصطناعي لبناء التطبيقات على Credly',
      'certs.python.verify': 'التحقق عبر الإنترنت — التحقق من شهادة: دورة Google المكثفة في Python',
      'certs.taqat.verify': 'التحقق عبر الإنترنت — التحقق من شهادة: برمجة الذكاء الاصطناعي — المستوى المبتدئ من طاقات',
      'certs.verifyNamedPrefix': 'التحقق عبر الإنترنت — التحقق من شهادة: ',
      'certs.previewImage': 'عرض معاينة الشهادة',
      'certs.referenceLabel': 'رقم الشهادة',
      'certs.groups.title': 'تفاصيل الدورات والأدلة المرتبطة',
      'certs.google.summary': 'شهادة Google AI Professional · تشمل 8 دورات',
      'certs.google.note': 'أُكملت في 4 سبتمبر 2026. جُمعت شهادات الدورات الثماني ضمن الشهادة المهنية الرئيسية.',
      'certs.google.badges': 'شارات Credly إضافية',

      'certs.google.course1': 'أساسيات الذكاء الاصطناعي',
      'certs.google.course2': 'الذكاء الاصطناعي للعصف الذهني والتخطيط',
      'certs.google.course3': 'الذكاء الاصطناعي للبحث واستخلاص الرؤى',
      'certs.google.course4': 'الذكاء الاصطناعي للكتابة والتواصل',
      'certs.google.course5': 'الذكاء الاصطناعي لإنشاء المحتوى',
      'certs.google.course6': 'الذكاء الاصطناعي لتحليل البيانات',
      'certs.google.course7': 'الذكاء الاصطناعي لبناء التطبيقات',
      'certs.google.course8': 'الذكاء الاصطناعي لنشر التطبيقات',
      'certs.google.badgeFund': 'شارة أساسيات الذكاء الاصطناعي',
      'certs.google.badgeApp': 'شارة الذكاء الاصطناعي لبناء التطبيقات',

      'certs.icdl.summary': 'شهادة ICDL Base · إتمام 4 وحدات',
      'certs.icdl.note': 'شهادات إتمام المستويات الأربع أدلة داعمة لشهادة ICDL Base، وليست أربع شهادات Base منفصلة.',
      'certs.icdl.m1': 'أساسيات الحاسوب',
      'certs.icdl.m2': 'أساسيات الإنترنت والبريد الإلكتروني',
      'certs.icdl.m3': 'معالجة النصوص',
      'certs.icdl.m4': 'جداول البيانات Excel',
      'certs.avatar.summary': 'Avatar IT · 90 ساعة تدريبية موثقة',
      'certs.avatar.note': 'ثلاث شهادات صدرت في 13 أكتوبر 2026: 10 ساعات في الظهور المهني على LinkedIn، و10 ساعات في سير العمل المدعوم بالذكاء الاصطناعي، و70 ساعة في العمل الحر والعمل عن بُعد.',
      'certs.c12t': 'شهادة Google AI Professional',
      'certs.c12o': 'Google · Coursera',
      'certs.c12d': '4 سبتمبر 2026',
      'certs.c13t': 'دورة مكثفة في Python',
      'certs.c13d': '9 أكتوبر 2026',
      'certs.c13desc': 'دورة تأسيسية في Python تتناول مفاهيم البرمجة الأساسية والتطبيق العملي.',
      'certs.c14t': 'الطلاقة في الذكاء الاصطناعي: الإطار والأساسيات',
      'certs.c14d': 'التاريخ غير مذكور على الشهادة',
      'certs.c14desc': 'شهادة إتمام تتناول إطار الطلاقة في الذكاء الاصطناعي ومفاهيمه الأساسية.',
      'certs.c15t': 'Claude باستخدام واجهة Anthropic API',
      'certs.c15d': 'التاريخ غير مذكور على الشهادة',
      'certs.c15desc': 'شهادة إتمام للتعلم على استخدام Claude من خلال واجهة Anthropic API.',
      'certs.c16t': 'محو الأمية في الذكاء الاصطناعي التوليدي',
      'certs.c16d': '12 أكتوبر 2026',
      'certs.c16desc': 'شهادة إنجاز في مجال فهم الذكاء الاصطناعي التوليدي.',
      'certs.c17t': 'مقدمة في الذكاء الاصطناعي للعاملين المستقلين رقميًا',
      'certs.c17d': '12 أكتوبر 2026',
      'certs.c17desc': 'دورة تمهيدية حول توظيف الذكاء الاصطناعي في العمل الحر الرقمي.',
      'certs.c18t': 'البرمجة بمساعدة الذكاء الاصطناعي — مبتدئ',
      'certs.c18d': '9 نوفمبر 2026 · 12 ساعة',
      'certs.c18desc': 'برنامج مبتدئ مدته 12 ساعة حول البرمجة بمساعدة الذكاء الاصطناعي وكتابة المطالبات وبناء التطبيقات وتصحيح الأخطاء.',
      'certs.c19t': 'الحضور الرقمي والظهور المهني على LinkedIn',
      'certs.c19d': '26 يوليو–5 أغسطس 2026 · 10 ساعات',
      'certs.c19desc': 'تدريب يركز على بناء الحضور الرقمي المهني وتعزيز الظهور على LinkedIn.',
      'certs.c20t': 'الإنتاجية والأتمتة وسير العمل باستخدام الذكاء الاصطناعي',
      'certs.c20d': '6–17 أغسطس 2026 · 10 ساعات',
      'certs.c20desc': 'تدريب حول الإنتاجية المدعومة بالذكاء الاصطناعي والأتمتة وسير العمل الرقمي.',
      'certs.c21t': 'التمكين للعمل الحر والعمل عن بُعد',
      'certs.c21d': '22 أغسطس–10 أكتوبر 2026 · 70 ساعة',
      'certs.c21desc': 'برنامج تدريبي منظم حول العمل الحر والاستعداد للعمل عن بُعد.',
      'certs.c22t': 'الذكاء الاصطناعي للمبتدئين',
      'certs.c22d': '1 فبراير 2026',
      'certs.c22desc': 'أساسيات الذكاء الاصطناعي والبيانات وتطبيقاته العملية والاعتبارات الأخلاقية.',
      'certs.c23t': 'مقدمة في مهارات الأعمال الرقمية',
      'certs.c23d': '17 فبراير 2026',
      'certs.c23desc': 'مقدمة في ممارسات الأعمال الرقمية وأدواتها وطرق العمل الحديثة.',
      'certs.c24t': 'HTML متقدم',
      'certs.c24d': '29 يوليو 2026 · 4.21 ساعات',
      'certs.c24desc': 'دورة متخصصة في مفاهيم HTML المتقدمة وكتابة ترميز صفحات الويب.',


      'footer.tag': 'أبني بفضول، أتعلم بإصرار.',
      'footer.rights': 'جميع الحقوق محفوظة',
      'privacy.summary': 'الخصوصية والتحليلات',
      'privacy.text': 'تستخدم التحليلات الداخلية معرّفًا عشوائيًا للزائر في localStorage ومعرّفًا للجلسة الحالية في sessionStorage. عند تفعيلها، تُرسل إلى خادم الموقع مسارات الصفحات ونطاق الإحالة ومعلمات UTM وأحداث التفاعل وأهدافها مثل الروابط التي يضغط عليها الزائر، ومعلومات تقريبية عن الجهاز والمتصفح ونظام التشغيل والدولة والمنطقة. يعالج الخادم عنوان IP مؤقتًا داخل محدد معدل طلبات يعمل في الذاكرة، ولا يضمّنه التطبيق في بيانات التحليلات المرسلة إلى قاعدة البيانات. لا تُهيّأ التحليلات عند تفعيل إشارة Global Privacy Control. تُرسل بيانات نموذج التواصل إلى نقطة الاتصال المهيأة، أو تُفتح في برنامج البريد عند تعذّر الإرسال عبر الخادم.',


      'about.availability': 'متاح للفرص المهنية',
      'about.year_label': 'موعد التخرج المتوقع',
      'about.download_cv': 'تنزيل السيرة الذاتية',
      'contact.info': 'معلومات التواصل',
      'footer.quick': 'روابط سريعة',
      'footer.connect': 'تواصل معي',
      'nav.resume': 'السيرة الذاتية',
      'proj.preview': 'معاينة المشروع',
      'nav.homeLabel': 'عبدالله — الانتقال إلى الصفحة الرئيسية',
      'nav.primary': 'التنقل الرئيسي',
      'nav.langDescription': 'تبديل اللغة إلى الإنجليزية',
      'nav.menu': 'فتح قائمة التنقل',
      'nav.closeMenu': 'إغلاق قائمة التنقل',
      'nav.changeTheme': 'تغيير المظهر',
      'nav.backToTop': 'العودة إلى الأعلى',
      'modal.close': 'إغلاق النافذة',
      'toast.dismiss': 'إغلاق الإشعار',
      'social.email': 'البريد الإلكتروني',
      'social.linkedin': 'LinkedIn',
      'social.github': 'GitHub',
      'social.links': 'روابط التواصل الاجتماعي',
      'contact.availability': 'حالة التوفر للرد',
      'certs.filterLabel': 'تصفية الشهادات',
      'timeline.view': 'عرض التفاصيل',

      'theme.label': 'المظهر',
      'theme.dark': 'داكن',
      'theme.light': 'فاتح',

    }
  };

  // ============== State ==============
  const getInitialTheme = () => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved && THEME_ORDER.includes(saved)) return saved;
    } catch (error) {}
    const docTheme = document.documentElement.getAttribute('data-theme');
    if (docTheme && THEME_ORDER.includes(docTheme)) return docTheme;
    return 'dark';
  };

  function getInitialLanguage() {
    try {
      const queryLang = new URLSearchParams(location.search).get('lang');
      if (queryLang === 'ar' || queryLang === 'en') return queryLang;
      const storedLang = localStorage.getItem('lang');
      if (storedLang === 'ar' || storedLang === 'en') return storedLang;
    } catch (error) {}
    return (navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en';
  }

  const state = {
    lang: getInitialLanguage(),
    theme: getInitialTheme()
  };

  // Listen to system theme changes if user hasn't explicitly chosen a theme
  if (window.matchMedia) {
    try {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    } catch (e) {}
  }

  // ============== Lifecycle hooks ==============
  // Language-aware UI effects (typed animation, radar chart, assistant chips,
  // voice) listen for the 'langchange' event that applyLang() dispatches.

  // ============== Helpers ==============

  /** @type {(sel: string, root?: ParentNode) => Element | null} */
  const $ = (sel, root = document) => root.querySelector(sel);

  /** @type {(sel: string, root?: ParentNode) => Element[]} */
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function safeNavigationHref(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const url = new URL(value.trim(), window.location.href);
      if (url.origin === window.location.origin && (url.protocol === 'http:' || url.protocol === 'https:')) return url.href;
      return url.protocol === 'https:' ? url.href : '';
    } catch (error) {
      return '';
    }
  }

  /**
   * Applies the selected language to the entire page.
   * Updates HTML lang/dir attributes, meta tags, and all [data-i18n] elements.
   * @param {string} lang - Language code ('en' or 'ar')
   * @returns {void}
   */
  function applyLang(lang) {
    lang = lang === 'ar' ? 'ar' : 'en';
    state.lang = lang;
    const dict = i18n[lang];

    if (window.PFTrack) window.PFTrack('language_change', lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    // CMS binding re-applies localized content after the static i18n pass.
    document.dispatchEvent(new CustomEvent('pf:langchange'));

    // Update meta
    const titleEl = $('title');
    if (titleEl) titleEl.textContent = dict['meta.title'] || titleEl.textContent;
    const descEl = $('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', dict['meta.desc'] || descEl.getAttribute('content'));
    const ogDesc = $('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', dict['meta.desc'] || ogDesc.getAttribute('content'));
    const twDesc = $('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', dict['meta.desc'] || twDesc.getAttribute('content'));
    const ogLocale = $('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', lang === 'ar' ? 'ar_PS' : 'en_US');
    const ogLocaleAlt = $('meta[property="og:locale:alternate"]');
    if (ogLocaleAlt) ogLocaleAlt.setAttribute('content', lang === 'ar' ? 'en_US' : 'ar_PS');
    const ogTitle = $('meta[property="og:title"]');
    if (ogTitle && dict['meta.title']) ogTitle.setAttribute('content', dict['meta.title']);
    const twTitle = $('meta[name="twitter:title"]');
    if (twTitle && dict['meta.title']) twTitle.setAttribute('content', dict['meta.title']);

    // Update all i18n elements
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = dict[key];
      if (val !== undefined) el.textContent = val;
    });

    // Also support aria-label and title localization via data-i18n-aria / data-i18n-title
    $$('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const val = dict[key];
      if (val !== undefined) el.setAttribute('aria-label', val);
    });
    $$('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      const val = dict[key];
      if (val !== undefined) el.setAttribute('title', val);
    });
    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = dict[key];
      if (val !== undefined) el.setAttribute('placeholder', val);
    });

    // Update lang toggle label
    const langLabel = $('#lang-label');
    if (langLabel) langLabel.textContent = lang === 'en' ? 'AR' : 'EN';
    const langToggle = $('#lang-toggle');
    if (langToggle) langToggle.setAttribute('aria-pressed', lang === 'ar' ? 'true' : 'false');

    // Notify language-aware features (typed animation, radar chart, assistant
    // suggestions, voice) via a persistent event so they re-render on EVERY
    // language switch, not just the first.
    document.dispatchEvent(new CustomEvent('langchange'));

    try { localStorage.setItem('lang', lang); } catch (error) {}

    // Keep the ?lang= param in sync so shared links reflect the current language.
    const url = new URL(location.href);
    if (url.searchParams.get('lang') !== lang) {
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url.toString());
    }
  }

  /**
   * Applies the selected theme to the page.
   * Updates the data-theme attribute, icon, and persists to localStorage.
   * @param {string} theme - Theme name ('dark' | 'light')
   * @returns {void}
   */
  function applyTheme(theme) {
    if (!THEME_ORDER.includes(theme)) theme = 'dark';
    state.theme = theme;
    // §4.3: while the theme variables repaint, suppress every transition and
    // animation (the [data-theme-switching] rule lives at styles.css's
    // "Theme switch" block) — otherwise all 5 themes' surfaces animate at once.
    const root = document.documentElement;
    root.setAttribute('data-theme-switching', '');
    document.documentElement.setAttribute('data-theme', theme);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => root.removeAttribute('data-theme-switching'))
    );
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[theme] || '#06060e');
    // Keep both theme glyphs mounted so the icon pair can slide and fade
    // independently of the global surface repaint.
    const themeIcons = Array.from(document.querySelectorAll('#theme-toggle [data-theme-icon]'));
    if (themeIcons.length) {
      themeIcons.forEach((wrapper) => {
        const icon = wrapper.querySelector('[data-icon], i[data-lucide]');
        if (!icon) return;
        const name = wrapper.dataset.themeIcon === 'light' ? 'sun' : 'moon';
        if (icon.hasAttribute('data-lucide')) icon.setAttribute('data-lucide', name);
        else icon.setAttribute('data-icon', name);
      });
      if (window.lucide) window.lucide.createIcons();
    } else {
      // Backward-compatible fallback for any page variant with a single glyph.
      const themeBtn = $('#theme-toggle [data-icon], #theme-toggle i[data-lucide]');
      if (themeBtn) {
        const isPlaceholder = themeBtn.hasAttribute('data-lucide');
        const name = THEME_ICONS[theme] || 'moon';
        if (isPlaceholder) themeBtn.setAttribute('data-lucide', name);
        else themeBtn.setAttribute('data-icon', name);
        if (window.lucide) window.lucide.createIcons();
      }
    }
    try { localStorage.setItem('theme', theme); } catch (error) {}
  }

  /**
   * Sets up the theme picker popover: opens a menu of all themes, highlights
   * the active one, and closes on outside click / Escape.
   * @returns {void}
   */
  function setupThemePicker() {
    const toggle = $('#theme-toggle');
    const menu = $('#theme-menu');
    if (!toggle || !menu) return;

    const choices = () => Array.from(menu.querySelectorAll('[data-theme-choice]'));
    const setOpen = (open) => {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    const syncChecks = () => {
      choices().forEach((btn) => {
        btn.setAttribute('aria-checked', btn.dataset.themeChoice === state.theme ? 'true' : 'false');
      });
    };

    toggle.addEventListener('click', () => {
      const opening = menu.hidden;
      setOpen(opening);
      syncChecks();
      if (opening) {
        const selected = choices().find((btn) => btn.getAttribute('aria-checked') === 'true') || choices()[0];
        if (selected) selected.focus();
      }
    });

    choices().forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.themeChoice);
        if (window.PFTrack) window.PFTrack('theme_change', btn.dataset.themeChoice);
        setOpen(false);
        syncChecks();
        toggle.focus();
      });
    });

    menu.addEventListener('keydown', (e) => {
      const items = choices();
      const index = items.indexOf(document.activeElement);
      if (index < 0 || !items.length) return;
      let next = index;
      if (e.key === 'ArrowDown') next = (index + 1) % items.length;
      else if (e.key === 'ArrowUp') next = (index - 1 + items.length) % items.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = items.length - 1;
      else return;
      e.preventDefault();
      items[next].focus();
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#theme-picker')) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });

    syncChecks();
  }

  // ============== Typed (rotating typewriter) ==============

  /**
   * Runs a typewriter animation in the hero, cycling through a list of phrases.
   * Skipped entirely when the user prefers reduced motion.
   * Re-runs with the new language's phrase list when the user toggles languages.
   * @returns {() => void} cleanup function that stops the animation
   */
  function setupTyped() {
    const el = $('#typed');
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = (TYPED_PHRASES[state.lang] || TYPED_PHRASES.en)[0];
      return;
    }

    let phraseIdx = 0;
    let charIdx = 0;
    let mode = 'type'; // 'type' | 'pause' | 'delete'
    let timer = null;
    let stopped = false;

    function pickPhrases() {
      return TYPED_PHRASES[state.lang] || TYPED_PHRASES.en;
    }

    function tick() {
      if (stopped) return;
      const phrases = pickPhrases();
      const phrase = phrases[phraseIdx] || '';

      if (mode === 'type') {
        charIdx += 1;
        el.textContent = phrase.slice(0, charIdx);
        if (charIdx >= phrase.length) {
          mode = 'pause';
          timer = setTimeout(tick, TYPED_PAUSE_MS);
          return;
        }
        timer = setTimeout(tick, TYPED_TYPE_MS + Math.random() * 60);
      } else if (mode === 'pause') {
        mode = 'delete';
        timer = setTimeout(tick, TYPED_PAUSE_MS);
      } else {
        charIdx -= 1;
        el.textContent = phrase.slice(0, Math.max(charIdx, 0));
        if (charIdx <= 0) {
          mode = 'type';
          phraseIdx = (phraseIdx + 1) % phrases.length;
          timer = setTimeout(tick, 250);
          return;
        }
        timer = setTimeout(tick, TYPED_DELETE_MS);
      }
    }

    function start() {
      stopped = false;
      phraseIdx = 0;
      charIdx = 0;
      mode = 'type';
      el.textContent = '';
      if (timer) clearTimeout(timer);
      timer = setTimeout(tick, 600);
    }

    start();

    // When the language changes, restart the animation with the new phrase list.
    document.addEventListener('langchange', () => {
      stopped = true;
      if (timer) clearTimeout(timer);
      start();
    });
  }

  // ============== Mobile menu ==============

  /**
   * Sets up the mobile hamburger menu toggle functionality.
   * Handles click events on the toggle button and nav links.
   * Updates aria-expanded and icon state on open/close.
   * @returns {void}
   */
  function setupMobileMenu() {
    const toggle = $('#nav-toggle');
    const links = $('.nav-links');
    const navbar = $('#navbar');
    if (!toggle || !links) return;

    function setOpen(open) {
      links.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      const menuDict = i18n[state.lang] || i18n.en;
      toggle.setAttribute('aria-label', menuDict[open ? 'nav.closeMenu' : 'nav.menu']);
      const icon = toggle.querySelector('[data-icon]');
      if (icon) {
        icon.setAttribute('data-icon', open ? 'x' : 'menu');
        if (window.lucide) window.lucide.createIcons();
      }
    }

    toggle.addEventListener('click', () => {
      setOpen(!links.classList.contains('open'));
    });

    // Close menu on link click (mobile)
    links.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' && links.classList.contains('open')) {
        setOpen(false);
      }
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!links.classList.contains('open')) return;
      if (links.contains(e.target) || toggle.contains(e.target)) return;
      setOpen(false);
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Close when a nav link activates a smooth scroll to a section
    if (navbar) {
      navbar.addEventListener('click', (e) => {
        if (e.target.tagName === 'A' && links.classList.contains('open')) {
          setOpen(false);
        }
      });
    }
  }

  // ============== Active link on scroll ==============

  /**
   * Sets up scroll spy to highlight the active nav link based on visible sections.
   * Uses IntersectionObserver for efficient scroll tracking.
   * @returns {void}
   */
  function setupScrollSpy() {
    const sections = $$('section[id]');
    const nav = $('.main-nav');
    const links = nav ? Array.from(nav.querySelectorAll('a')) : [];
    const indicator = nav?.querySelector('.nav-indicator');
    let activeLink = null;
    if (!nav || !links.length) return;

    function moveIndicator(link) {
      links.forEach((anchor) => {
        const isActive = anchor === link;
        anchor.classList.toggle('is-active', isActive);
        anchor.classList.toggle('active', isActive);
        if (isActive) anchor.setAttribute('aria-current', 'location');
        else anchor.removeAttribute('aria-current');
      });

      activeLink = link || null;
      if (!indicator) return;
      if (!link) {
        indicator.style.opacity = '0';
        indicator.style.width = '0px';
        return;
      }

      const linkRect = link.getBoundingClientRect();
      const navRect = link.parentElement.getBoundingClientRect();
      indicator.style.width = `${linkRect.width}px`;
      indicator.style.left = `${linkRect.left - navRect.left}px`;
      indicator.style.opacity = '1';
    }

    links.forEach((link) => link.addEventListener('click', () => moveIndicator(link)));
    window.addEventListener('resize', () => moveIndicator(activeLink), { passive: true });
    const directionObserver = new MutationObserver(() => {
      requestAnimationFrame(() => moveIndicator(activeLink));
    });
    directionObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['dir']
    });

    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const link = links.find((anchor) => anchor.getAttribute('href') === `#${entry.target.id}`);
          moveIndicator(link || null);
        });
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // ============== Scroll Progress Bar ==============

  /**
   * Updates a thin progress bar at the top of the page to indicate scroll position.
   * Uses CSS transforms for performance; rAF-throttled to avoid layout thrash.
   * @returns {void}
   */
  function setupScrollProgress() {
    const bar = $('#scroll-progress');
    if (!bar) return;

    let ticking = false;

    function update() {
      const doc = document.documentElement;
      const max = (doc.scrollHeight - doc.clientHeight) || 1;
      const progress = Math.min(Math.max(window.scrollY / max, 0), 1);
      bar.style.width = `${progress * 100}%`;
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  // ============== Navbar shadow on scroll ==============

  /**
   * Adds a shadow effect to the navbar when the page is scrolled.
   * Uses passive scroll listener for performance.
   * @returns {void}
   */
  function setupNavScroll() {
    const nav = $('#navbar');
    if (!nav) return;
    const onScroll = () => {
      nav.classList.toggle('visible', window.scrollY > 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ============== Form handler ==============

  /**
   * Validates form fields and returns true if all valid.
   * Marks invalid fields with .field-error class.
   * @param {HTMLFormElement} form
   * @param {string} name
   * @param {string} email
   * @param {string} subject
   * @param {string} message
   * @returns {boolean}
   */
  function validateForm(form, name, email, subject, message) {
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const valid = !!(name && emailValid && subject && message);
    if (!valid) {
      if (!name) form.querySelector('#name')?.closest('.field')?.classList.add('field-error');
      if (!emailValid) form.querySelector('#email')?.closest('.field')?.classList.add('field-error');
      if (!subject) form.querySelector('#subject')?.closest('.field')?.classList.add('field-error');
      if (!message) form.querySelector('#message')?.closest('.field')?.classList.add('field-error');
    }
    return valid;
  }

  /**
   * Submits the form via the configured endpoint, with mailto as a reliable fallback.
   * The Formspree path only runs when FORMSPREE_ENDPOINT is set to a real URL.
   * Otherwise (and on any error) we open the user's mail client with a pre-filled
   * message body — which is always available, requires no signup, and never silently fails.
   * @param {HTMLFormElement} form
   * @param {{name: string, email: string, subject: string, message: string}} payload
   * @returns {Promise<'sent' | 'mailto'>}
   */
  async function submitFormPayload(form, payload) {
    // 1) First-party endpoint (Vercel serverless → Supabase). When the backend
    //    is configured it stores the message in the dashboard inbox; on any
    //    absence/failure we fall through so the visitor experience never breaks.
    try {
      const honeypot = (form.querySelector('input[name="company"]') || {}).value || '';
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          subject: payload.subject,
          message: payload.message,
          company: honeypot,
          visitor_id: (window.PFAnalytics && window.PFAnalytics.getVisitorId) ? window.PFAnalytics.getVisitorId() : undefined
        })
      });
      if (res.ok) {
        const out = await res.json().catch(() => ({}));
        if (out && out.ok === true) return 'sent';
      }
    } catch (err) {
      // network failure or API down — fall through to mailto
    }
    // 2) Optional Formspree endpoint, if configured.
    if (FORMSPREE_ENDPOINT && /^https?:\/\//.test(FORMSPREE_ENDPOINT)) {
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) return 'sent';
      } catch (err) {
        // network failure or CORS — fall through to mailto
      }
    }
    // 3) Mailto fallback — opens the visitor's email client.
    const body =
      `Name: ${payload.name}\n` +
      `Email: ${payload.email}\n\n` +
      `${payload.message}`;
    const href =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(payload.subject)}` +
      `&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    return 'mailto';
  }

  /**
   * Handles the contact form submission.
   * Validates inputs, shows loading state, submits via Formspree (if configured)
   * or falls back to a mailto: link that opens the visitor's email client.
   * @param {HTMLFormElement} form - The contact form element
   * @returns {Promise<void>}
   */
  async function handleSubmit(form) {
    const status = $('#form-status');
    const submitBtn = form.querySelector('button[type="submit"]');
    const data = new FormData(form);
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const subject = (data.get('subject') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();
    const dict = i18n[state.lang];

    form.querySelectorAll('.field').forEach(f => f.classList.remove('field-error'));

    if (!validateForm(form, name, email, subject, message)) {
      if (status) {
        status.textContent = dict['form.error'];
        status.className = 'form-note form-error';
        status.setAttribute('role', 'alert');
      }
      // Move focus to the first invalid field for keyboard users.
      const firstInvalid = form.querySelector('.field-error input, .field-error textarea');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="btn-spinner"></span> <span>' + (dict['form.sending'] || 'Sending...') + '</span>';
    }
    if (status) {
      status.textContent = dict['form.sending'];
      status.className = 'form-note';
    }

    try {
      const result = await submitFormPayload(form, { name, email, subject, message });
      if (window.PFTrack) window.PFTrack('contact_submit', result === 'sent' ? 'api' : 'mailto');
      if (result === 'sent') {
        showToast(dict['form.success'] || 'Message sent successfully!', 'success');
        if (status) {
          status.textContent = dict['form.success'];
          status.className = 'form-note success';
        }
      } else {
        // mailto — message was handed to the OS email client
        showToast(dict['form.mailto'] || 'Your email client should open. Send from there to complete.', 'success');
        if (status) {
          status.textContent = dict['form.mailto'] || 'Email client opened. Hit send to finish.';
          status.className = 'form-note success';
        }
      }
      form.reset();
    } catch (err) {
      showToast(dict['form.error'] || 'Failed to send message. Please try again.', 'error');
      if (status) {
        status.textContent = dict['form.error'];
        status.className = 'form-note form-error';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i data-lucide="send"></i> <span data-i18n="form.send">' + (dict['form.send'] || 'Send Message') + '</span>';
        if (window.lucide) window.lucide.createIcons();
      }
    }
  };

  // contact_open fires once, on the visitor's first interaction with the form.
  let contactOpenTracked = false;
  const contactFormEl = $('#contact-form');
  if (contactFormEl) {
    contactFormEl.addEventListener('focusin', () => {
      if (contactOpenTracked) return;
      contactOpenTracked = true;
      if (window.PFTrack) window.PFTrack('contact_open', 'form');
    }, { passive: true });
  }

  // ============== V3 CTA + section tracking ==============
  // Events whitelisted in api/track.js that previously had no emitter
  // (stage-2 handoff item 4): hire_me_click, service_view, service_cta_click,
  // freelance_profile_view, freelance_profile_click.

  // Primary CTA of the contact column.
  const hireMeEl = $('#hire-me');
  if (hireMeEl) {
    hireMeEl.addEventListener('click', () => {
      if (window.PFTrack) window.PFTrack('hire_me_click', 'contact');
    }, { passive: true });
  }

  // Hero secondary CTA is hire-style only because it targets #contact.
  document.addEventListener('click', (e) => {
    const heroHire = e.target.closest && e.target.closest('.hero-cta a[href="#contact"]');
    if (heroHire && window.PFTrack) window.PFTrack('hire_me_click', 'hero');
  }, { passive: true });

  // Service CTAs and profile cards are rendered by cms.js after boot,
  // so these fire through delegation.
  document.addEventListener('click', (e) => {
    const svcCta = e.target.closest && e.target.closest('[data-service-cta]');
    if (svcCta) {
      if (window.PFTrack) {
        window.PFTrack('service_cta_click', svcCta.getAttribute('data-service-cta') || '');
        // Service card CTAs link to #contact, so they are hire-style too.
        if (svcCta.getAttribute('href') === '#contact') window.PFTrack('hire_me_click', 'service-cta');
      }
      return;
    }
    const profile = e.target.closest && e.target.closest('[data-profile]');
    if (profile) {
      if (window.PFTrack) window.PFTrack('freelance_profile_click', profile.getAttribute('data-profile') || '');
    }
  }, { passive: true });

  // Quick topic selection chips in contact form
  document.addEventListener('click', (e) => {
    const chip = e.target.closest && e.target.closest('.topic-chip');
    if (chip) {
      const subjectInput = document.getElementById('subject');
      if (subjectInput) {
        const lang = state.lang || 'en';
        const topic = lang === 'ar' ? (chip.getAttribute('data-topic-ar') || chip.getAttribute('data-topic-en')) : chip.getAttribute('data-topic-en');
        subjectInput.value = topic || '';
        subjectInput.focus();
      }
    }
  });

  // Section-level views: fire once, when the section first intersects.
  // Both sections start [hidden]; the observer fires only after cms.js
  // unhides them and they enter the viewport.
  // freelance_profile_view: fires once when the freelance section first
  // becomes visible AND at least one profile card actually rendered
  // (the section stays [hidden] while its data array is empty).
  const freelanceSection = document.getElementById('freelance');
  if (freelanceSection && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        obs.disconnect();
        if (freelanceSection.querySelector('.profile-card[data-profile]')) {
          if (window.PFTrack) window.PFTrack('freelance_profile_view', 'freelance');
        }
      }
    }, { threshold: 0.25 });
    obs.observe(freelanceSection);
  }

  // service_view: once per service slug, when that card becomes visible.
  // Cards are rendered by cms.js (and rebuilt on language change), so the
  // observer is repopulated through a hook cms.js calls after every render;
  // the fired set keeps each slug to a single event across rebuilds.
  const serviceViewed = new Set();
  let serviceObserver = null;
  function observeServiceCards() {
    if (!('IntersectionObserver' in window)) return;
    const section = document.getElementById('services');
    if (!section) return;
    if (!serviceObserver) {
      serviceObserver = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const slug = en.target.getAttribute('data-service') || '';
          serviceObserver.unobserve(en.target);
          if (!slug || serviceViewed.has(slug)) return;
          serviceViewed.add(slug);
          if (window.PFTrack) window.PFTrack('service_view', slug);
        });
      }, { threshold: 0.25 });
    }
    section.querySelectorAll('.service-card[data-service]').forEach((card) => {
      if (!card.dataset.svcViewTracked) {
        card.dataset.svcViewTracked = '1';
        serviceObserver.observe(card);
      }
    });
  }
  observeServiceCards();
  window.PFServiceTracking = { observe: observeServiceCards };

  // ============== Footer year ==============

  /**
   * Sets the current year in the footer copyright text.
   * @returns {void}
   */
  function setYear() {
    const y = $('#year');
    if (y) y.textContent = new Date().getFullYear();
  }

  // ============== Section Transition (Active section accent + nav highlight) ==============

  // ============== Scroll Reveal (Premium Staggering) ==============

  /**
   * Sets up scroll-triggered reveal animations with staggered delays.
   * Uses one canonical IntersectionObserver reveal class, replaying on viewport
   * entry and exit while preserving staggered child animations.
   * @returns {void}
   */
  function setupScrollReveal() {
    const SELECTORS = '.animate-on-scroll';
    const els = $$(SELECTORS);
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          el.classList.toggle('is-visible', entry.isIntersecting);
          if (!entry.isIntersecting) return;

          const parent = el.parentElement;
          let parentDelay = 0;
          if (parent) {
            const siblings = Array.from(parent.children).filter((child) =>
              child.classList.contains('animate-on-scroll')
            );
            const idx = siblings.indexOf(el);
            if (idx > -1) {
              parentDelay = idx * STAGGER_DELAY_MS;
              el.style.transitionDelay = `${parentDelay}ms`;
            }
          }

          if (el.classList.contains('stagger-container')) {
            el.querySelectorAll('.stagger-item').forEach((item, idx) => {
              item.style.transitionDelay = `${parentDelay + idx * ITEM_STAGGER_DELAY_MS}ms`;
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    els.forEach((el) => observer.observe(el));
  }

  // ============== Hero Scroll Parallax ==============

  function setupHeroParallax() {
    const hero = $('#home');
    if (!hero) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const bg = hero.querySelector('.hero-background');
    const card = hero.querySelector('.profile-card-container');
    const text = hero.querySelector('.hero-text-content');
    const shapes = hero.querySelectorAll('.shape');
    if (!bg || !card || !text || !shapes.length) return;

    let frame = 0;

    function update() {
      frame = 0;
      const y = window.scrollY;
      if (y > hero.offsetHeight) return;

      bg.style.transform = `translateY(${y * 0.4}px)`;
      card.style.transform = y === 0 ? '' : `translateY(${y * 0.15}px)`;
      text.style.transform = `translateY(${y * 0.1}px)`;
      shapes.forEach((shape, index) => {
        shape.style.transform = `translateY(${y * (index + 1) * 0.1}px)`;
      });
    }

    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(update);
    }

    function onMotionPreferenceChange(event) {
      if (!event.matches) return;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      [bg, card, text, ...shapes].forEach((element) => {
        element.style.transform = '';
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    if (typeof reducedMotion.addEventListener === 'function') {
      reducedMotion.addEventListener('change', onMotionPreferenceChange);
    }
    update();
  }

  // ============== Back to Top ==============

  /**
   * Sets up the back-to-top button visibility and scroll behavior.
   * Shows the button after scrolling past SCROLL_THRESHOLD pixels.
   * Smoothly scrolls to top on click.
   * @returns {void}
   */
  function setupBackToTop() {
    const btn = $('#back-to-top');
    if (!btn) return;

    const onScroll = () => {
      if (window.scrollY > SCROLL_THRESHOLD) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============== Keyboard shortcuts ==============

  /**
   * Adds a few quality-of-life keyboard shortcuts: Home scrolls to top, End
   * scrolls to the bottom. Skipped on form fields so it doesn't fight input.
   * @returns {void}
   */
  function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target.isContentEditable) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === 'End') {
        e.preventDefault();
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
      }
    });
  }

  // ============== Focus Trap ==============

  /**
   * Creates a keyboard focus trap within a container element.
   * Prevents Tab from escaping the container (e.g., modal dialog).
   * @param {HTMLElement} container - The container to trap focus within
   * @returns {(() => void) | null} Cleanup function to remove the trap, or null if no focusable elements
   */
  function trapFocus(container) {
    const focusable = Array.from(container.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter((el) =>
      !el.closest('[hidden], [aria-hidden="true"]') && el.getClientRects().length > 0
    );
    if (!focusable.length) return null;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    function handler(e) {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    container.addEventListener('keydown', handler);
    return () => container.removeEventListener('keydown', handler);
  }

  // ============== Toast Notifications ==============

  /**
   * Displays a toast notification with auto-dismiss.
   * Removes any existing toast before showing a new one.
   * @param {string} message - The message to display
   * @param {'success' | 'error' | 'info'} type - The toast type (affects icon and color)
   * @returns {void}
   */
  function showToast(message, type = 'info') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');

    const icon = type === 'success' ? 'check-circle-2' : type === 'error' ? 'alert-circle' : 'info';
    const iconEl = document.createElement('i');
    iconEl.setAttribute('data-lucide', icon);

    const messageEl = document.createElement('span');
    messageEl.textContent = String(message == null ? '' : message);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'toast-close';
    closeBtn.setAttribute('aria-label', (i18n[state.lang] || i18n.en)['toast.dismiss'] || 'Dismiss notification');
    const closeIcon = document.createElement('i');
    closeIcon.setAttribute('data-lucide', 'x');
    closeBtn.appendChild(closeIcon);
    closeBtn.addEventListener('click', () => toast.remove());

    toast.append(iconEl, messageEl, closeBtn);
    document.body.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    requestAnimationFrame(() => toast.classList.add('toast-visible'));

    setTimeout(() => {
      toast.classList.remove('toast-visible');
      setTimeout(() => toast.remove(), 300);
    }, TOAST_DURATION_MS);
  }

  // ============== Certificate Modal ==============

  /**
   * Sets up the certificate modal lightbox functionality.
   * Handles opening, closing, image loading, focus trap, and keyboard navigation.
   * Supports Escape key to close and click-outside to close.
   * @returns {void}
   */
  function setupCredentialFilters() {
    const root = document.getElementById('certs');
    if (!root) return;
    const buttons = Array.from(root.querySelectorAll('[data-cert-filter]'));
    const count = document.getElementById('certs-result-count');
    const toggle = document.getElementById('credentials-toggle');
    const items = Array.from(root.querySelectorAll('.certs-grid .cert-card, .credential-records .credential-entry'));
    const groups = Array.from(root.querySelectorAll('.credential-group'));
    const visibleLimit = Math.max(1, Number.parseInt(root.querySelector('.certs-grid')?.dataset.visibleCount || '8', 10) || 8);
    let expanded = false;
    let activeFilter = 'all';

    const updateToggle = () => {
      if (!toggle) return;
      toggle.hidden = activeFilter !== 'all' || items.length <= visibleLimit;
      toggle.setAttribute('aria-expanded', String(expanded));
      const key = expanded ? 'certs.showLess' : 'certs.showAll';
      toggle.textContent = i18n[state.lang][key] || (expanded ? 'Show fewer credentials' : 'Show all credentials');
    };

    const apply = (filter) => {
      activeFilter = filter;
      buttons.forEach((button) => {
        const active = button.dataset.certFilter === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      const matches = (item) => {
        const categories = (item.dataset.category || '').split(/\s+/).filter(Boolean);
        return filter === 'all' || categories.includes(filter);
      };
      items.forEach((item, index) => {
        const progressiveHidden = filter === 'all' && !expanded && index >= visibleLimit;
        item.hidden = !matches(item) || progressiveHidden;
      });
      groups.forEach((group) => {
        const categories = (group.dataset.category || '').split(/\s+/).filter(Boolean);
        group.hidden = filter !== 'all' && !categories.includes(filter);
      });
      if (count) count.textContent = String(items.filter(matches).length);
      updateToggle();
    };

    buttons.forEach((button) => button.addEventListener('click', () => apply(button.dataset.certFilter || 'all')));
    if (toggle) toggle.addEventListener('click', () => {
      expanded = !expanded;
      apply(activeFilter);
    });
    apply('all');
  }

  function setupProjectDisclosure() {
    const grid = document.getElementById('projects-grid');
    const toggle = document.getElementById('projects-toggle');
    if (!grid || !toggle) return;

    const limit = Math.max(1, Number.parseInt(grid.dataset.visibleCount || '4', 10) || 4);
    const projects = Array.from(grid.querySelectorAll('.project-card'));
    let expanded = false;

    const update = () => {
      projects.forEach((project, index) => { project.hidden = !expanded && index >= limit; });
      toggle.hidden = projects.length <= limit;
      toggle.setAttribute('aria-expanded', String(expanded));
      const key = expanded ? 'proj.showLess' : 'proj.showAll';
      toggle.textContent = i18n[state.lang][key] || (expanded ? 'Show fewer projects' : 'Show all projects');
    };
    toggle.addEventListener('click', () => {
      expanded = !expanded;
      update();
    });
    update();
  }

  function setupCertModal() {
    const modal = $('#cert-modal');
    if (!modal) return;

    const img = $('#cert-modal-img');
    const fallback = $('#cert-modal-fallback');
    const titleEl = $('#cert-modal-title');
    const orgEl = $('#cert-modal-org');
    const dlBtn = $('#cert-modal-download');
    let lastFocused = null;
    let removeTrap = null;
    let spritePromise = null;
    const spritePartUrls = ['assets/certs/credentials-preview-sprite.part1', 'assets/certs/credentials-preview-sprite.part2'];
    function loadCredentialSprite() {
      if (!spritePromise) {
        spritePromise = Promise.all(spritePartUrls.map((url) => fetch(url, { cache: 'force-cache' }).then((response) => {
          if (!response.ok) throw new Error('Credential image part could not be loaded');
          return response.arrayBuffer();
        }))).then((parts) => new Promise((resolve, reject) => {
          const spriteUrl = URL.createObjectURL(new Blob(parts, { type: 'image/webp' }));
          const sprite = new Image();
          sprite.onload = () => resolve({ image: sprite, url: spriteUrl });
          sprite.onerror = () => {
            URL.revokeObjectURL(spriteUrl);
            reject(new Error('Credential preview image could not be decoded'));
          };
          sprite.src = spriteUrl;
        })).catch((error) => {
          spritePromise = null;
          throw error;
        });
      }
      return spritePromise;
    }
    function applyCredentialPreviewBackgrounds() {
      loadCredentialSprite().then((asset) => {
        document.querySelectorAll('.credential-preview[data-preview-index] .credential-preview-art').forEach((art) => {
          const index = Number(art.closest('[data-preview-index]')?.dataset.previewIndex);
          if (!Number.isInteger(index) || index < 0 || index > 15) return;
          art.style.backgroundImage = 'url("' + asset.url + '")';
          art.style.backgroundSize = '400% 400%';
          art.style.backgroundPosition = (index % 4) * (100 / 3) + '% ' + Math.floor(index / 4) * (100 / 3) + '%';
        });
      }).catch(() => {});
    }
    function open(src, title, org, verifyUrl, previewIndex = null, previewTitleKey = null) {
      lastFocused = document.activeElement;
      const dict = i18n[state.lang];
      const idx = CERT_INDEX[src];
      const localized = idx
        ? { title: dict[idx + 't'], org: dict[idx + 'o'] }
        : null;
      const localizedPreviewTitle = previewTitleKey && dict[previewTitleKey] ? dict[previewTitleKey] : null;
      titleEl.textContent = localizedPreviewTitle || (localized && localized.title) || title || 'Certificate';
      orgEl.textContent = (localized && localized.org) || org || '';
      const isSpritePreview = previewIndex !== null && previewIndex !== undefined;
      const previewNote = $('#cert-modal-preview-note');
      if (previewNote) previewNote.hidden = !isSpritePreview;
      if (isSpritePreview) {
        dlBtn.removeAttribute('href');
        dlBtn.removeAttribute('download');
        dlBtn.style.display = 'none';
      } else {
        dlBtn.href = src;
        dlBtn.setAttribute('download', (title || 'certificate').replace(/[^\\w\\-]+/g, '_'));
        dlBtn.style.display = '';
      }

      img.onload = null;
      img.onerror = null;
      img.removeAttribute('src');
      fallback.hidden = true;
      fallback.style.display = 'none';
      img.style.display = 'none';
      const dimensions = CERT_DIMENSIONS[src] || { width: 1200, height: 900 };
      img.setAttribute('width', String(dimensions.width));
      img.setAttribute('height', String(dimensions.height));
      img.alt = titleEl.textContent || 'Certificate preview';
      dlBtn.style.display = isSpritePreview ? 'none' : '';
      img.onload = () => {
        img.style.display = '';
        fallback.hidden = true;
        fallback.style.display = 'none';
      };
      img.onerror = () => {
        img.style.display = 'none';
        fallback.hidden = false;
        fallback.style.display = '';
        if (isSpritePreview) dlBtn.style.display = 'none';
      };
      if (isSpritePreview) {
        const index = Number(previewIndex);
        loadCredentialSprite().then((asset) => {
          const sprite = asset.image;
          if (!Number.isInteger(index) || index < 0 || index > 15) throw new Error('Invalid certificate preview index');
          const tileWidth = Math.floor(sprite.naturalWidth / 4);
          const tileHeight = Math.floor(sprite.naturalHeight / 4);
          const canvas = document.createElement('canvas');
          canvas.width = tileWidth;
          canvas.height = tileHeight;
          const context = canvas.getContext('2d');
          if (!context) throw new Error('Canvas is unavailable');
          context.drawImage(sprite, (index % 4) * tileWidth, Math.floor(index / 4) * tileHeight, tileWidth, tileHeight, 0, 0, tileWidth, tileHeight);
          const imageUrl = canvas.toDataURL('image/webp', 0.94);
          img.setAttribute('width', String(tileWidth));
          img.setAttribute('height', String(tileHeight));
          img.src = imageUrl;
        }).catch(() => {
          img.onerror();
          dlBtn.style.display = 'none';
        });
      } else {
        img.src = src;
      }
      const verifyBtn = $('#cert-modal-verify');
      if (verifyBtn) {
        const safeVerifyUrl = typeof verifyUrl === 'string' && /^https?:\/\//i.test(verifyUrl);
        verifyBtn.hidden = !safeVerifyUrl;
        if (safeVerifyUrl) verifyBtn.href = verifyUrl;
        if (safeVerifyUrl) {
          const verifyName = (dict['certs.verifyNamedPrefix'] || 'Verify certificate: ') + (titleEl.textContent || title || 'Certificate');
          verifyBtn.setAttribute('aria-label', verifyName);
          verifyBtn.title = verifyName;
        }
      }
      if (!isSpritePreview) dlBtn.style.display = '';

      modal.hidden = false;
      document.body.classList.add('no-scroll');

      removeTrap = trapFocus(modal);

      setTimeout(() => {
        const closeBtn = modal.querySelector('.cert-modal-close');
        if (closeBtn) closeBtn.focus();
      }, 50);
    }

    function close() {
      modal.hidden = true;
      document.body.classList.remove('no-scroll');
      if (removeTrap) { removeTrap(); removeTrap = null; }
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }

    // Event delegation: covers both static and dynamic CMS cert cards
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.cert-card[data-cert]');
      if (card) {
        open(card.dataset.cert, card.dataset.certTitle, card.dataset.certOrg, card.dataset.certVerify);
        return;
      }
      const preview = e.target.closest('[data-credential-preview][data-preview-index]');
      if (preview) open('', preview.dataset.certTitle, preview.dataset.certOrg, null, preview.dataset.previewIndex, preview.dataset.certTitleKey);
    });
    applyCredentialPreviewBackgrounds();

    modal.addEventListener('click', (e) => {
      // Use closest() so clicks on the SVG icon inside the close button
      // (rendered by Lucide from <i data-lucide="x">) are also detected.
      if (e.target.closest('[data-close]')) close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });
  }

  // ============== Toast Notification ==============

  let toastTimer = null;
  function showToast(msg) {
    let toast = document.getElementById('toast-notify');
    if (!toast) return;
    const msgEl = document.getElementById('toast-message');
    if (msgEl) msgEl.textContent = msg;
    toast.hidden = false;
    toast.offsetHeight; // trigger reflow
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => { toast.hidden = true; }, 350);
    }, 2800);
  }

  // ============== Email Copy Button ==============

  function setupEmailCopy() {
    const copyBtn = document.getElementById('hero-copy-email');
    if (!copyBtn) return;
    copyBtn.addEventListener('click', async () => {
      const email = 'abdallhalghoul200@gmail.com';
      const dict = i18n[state.lang] || i18n.en;
      try {
        await navigator.clipboard.writeText(email);
        showToast(dict['toast.email_copied'] || 'Email copied to clipboard!');
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(dict['toast.email_copied'] || 'Email copied to clipboard!');
      }
    });
  }

  // ============== Spotlight Hover Effect ==============

  function setupSpotlightHover() {
    const targets = $$('.project-card, .skill-card, .cert-card, .freelance-pillar, .stat');
    targets.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  }

  // ============== Testimonial Modal ==============

  function setupTestimonialModal() {
    const modal = $('#rec-modal');
    if (!modal) return;

    const titleEl = $('#rec-modal-title');
    const roleEl = $('#rec-modal-role');
    const quoteEl = $('#rec-modal-quote');
    const avatarEl = $('#rec-modal-avatar');
    const fallbackEl = $('#rec-modal-avatar-fallback');
    let lastFocused = null;
    let removeTrap = null;

    function open(card) {
      lastFocused = document.activeElement;
      const dict = i18n[state.lang];

      const blockquote = card.querySelector('blockquote');
      const nameEl = card.querySelector('.t-name');
      const roleElSrc = card.querySelector('.t-role');
      const imgEl = card.querySelector('.t-avatar img');
      const fallbackSrc = card.querySelector('.t-avatar-fallback');

      const name = nameEl ? (dict[nameEl.dataset.i18n] || nameEl.textContent) : '';
      const role = roleElSrc ? (dict[roleElSrc.dataset.i18n] || roleElSrc.textContent) : '';
      const quote = blockquote ? (dict[blockquote.dataset.i18n] || blockquote.textContent) : '';
      const initials = fallbackSrc ? fallbackSrc.textContent.trim() : name.split(' ').map(w => w[0]).join('').slice(0, 2);

      titleEl.textContent = name;
      roleEl.textContent = role;
      quoteEl.textContent = quote;

      const existingImg = avatarEl.querySelector('img');
      if (existingImg) existingImg.remove();
      fallbackEl.textContent = initials;

      if (imgEl && imgEl.src) {
        const newImg = document.createElement('img');
        newImg.alt = name;
        newImg.width = 72;
        newImg.height = 72;
        newImg.loading = 'lazy';
        newImg.decoding = 'async';
        newImg.style.display = 'none';
        newImg.onload = () => { newImg.style.display = ''; fallbackEl.style.display = 'none'; };
        newImg.onerror = () => { newImg.remove(); fallbackEl.style.display = ''; };
        newImg.src = imgEl.src;
        avatarEl.appendChild(newImg);
        fallbackEl.style.display = 'none';
      } else {
        fallbackEl.style.display = '';
      }

      modal.hidden = false;
      document.body.classList.add('no-scroll');
      removeTrap = trapFocus(modal);

      setTimeout(() => {
        const closeBtn = modal.querySelector('.rec-modal-close');
        if (closeBtn) closeBtn.focus();
      }, 50);
    }

    function close() {
      modal.hidden = true;
      document.body.classList.remove('no-scroll');
      if (removeTrap) { removeTrap(); removeTrap = null; }
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }

    $$('.testimonial').forEach((card) => {
      card.style.cursor = 'pointer';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', i18n[state.lang]['recs.open'] || 'View recommendation');

      card.addEventListener('click', () => open(card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open(card);
        }
      });
    });

    modal.addEventListener('click', (e) => {
      if (e.target.closest('[data-rec-close]')) close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });
  }

  // ============== Navigation Dots ==============

  function setupNavDots() {
    return; // Removed per user request
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'nav-dots';
    dotsContainer.setAttribute('aria-label', 'Section navigation');

    const dotLabels = [];

    sections.forEach((id) => {
      const dot = document.createElement('button');
      dot.className = 'nav-dot';
      dot.setAttribute('data-section', id);
      dot.setAttribute('type', 'button');

      const label = document.createElement('span');
      label.className = 'nav-dot-label';
      dot.appendChild(label);
      dotLabels.push({ dot, label, id });

      dot.addEventListener('click', () => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });

      dotsContainer.appendChild(dot);
    });

    function localizeDotLabels() {
      const dict = i18n[state.lang];
      dotLabels.forEach(({ dot, label, id }) => {
        const text = dict['nav.' + id] || id;
        label.textContent = text;
        dot.setAttribute('aria-label', text);
      });
    }
    localizeDotLabels();
    document.addEventListener('langchange', localizeDotLabels);

    document.body.appendChild(dotsContainer);

    function updateActive() {
      const scroll = window.scrollY + window.innerHeight * 0.4;
      let activeId = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (scroll >= top && scroll < bottom) {
          activeId = id;
          break;
        }
      }
      dotsContainer.querySelectorAll('.nav-dot').forEach((dot) => {
        const isActive = dot.dataset.section === activeId;
        dot.classList.toggle('active', isActive);
      });
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  // ============== Project Case Studies ==============

  /**
   * Detailed case-study content per project (bilingual). Each entry:
   * { tag, title, problem, solution, result, tech[], links[] }
   * links items: { id, icon, label, href }
   */
  const PROJECT_CASES = {
    en: {
      p1: {
        tag: 'Live · This Site',
        title: 'Personal Portfolio Website',
        problem: 'As a CS student, I needed one fast, professional place to present my skills, projects, and certifications.',
        solution: 'Built a dependency-free portfolio with semantic HTML, modern CSS, and vanilla JavaScript — bilingual with full RTL support and PWA offline mode.',
        result: 'A fast, responsive site that loads instantly, works offline, and stays easy to maintain with no build step.',
        architecture: 'Vanilla web stack (HTML5/CSS3/ES6+), CSS variable design tokens, client-side semantic i18n engine, and automated accessibility test gates.',
        tech: ['HTML5', 'CSS3', 'JavaScript', 'i18n', 'RTL', 'PWA'],
        links: [
          { id: 'live', icon: 'external-link', label: 'Live Site', href: 'https://abdullah-portfolio26.vercel.app/' }
        ]
      },
      p2: {
        tag: 'Completed',
        title: 'Segmented Network Design',
        problem: 'A sample office network needed traffic separation between departments and centralized network services.',
        solution: 'Designed and simulated departmental VLANs, DHCP/DNS/NAT services, subnetting, and Router-on-a-Stick routing in Cisco Packet Tracer.',
        result: 'A documented simulated topology with isolated broadcast domains and centralized services.',
        architecture: 'Hierarchical campus topology with 5 isolated VLANs, 802.1Q sub-interfaces for inter-VLAN routing, dynamic DHCP pools, and NAT overload (PAT).',
        tech: ['Cisco Packet Tracer', 'VLAN', 'DHCP', 'DNS', 'NAT', 'Routing'],
        links: [
          { id: 'diagram', icon: 'file-text', label: 'Project Diagram', href: 'https://drive.google.com/drive/folders/18qSsF9Tf5nvHELcvJfpIqqO4rk7ipbp9?usp=sharing' }
        ]
      },
      p3: {
        tag: 'Concept Proposal',
        title: 'Smart University Virtual Lab',
        problem: 'Many students without personal computers cannot complete programming assignments or lab work, especially during remote learning.',
        solution: 'Proposed a cloud VDI concept for remote access to university lab software, with Azure virtual machines, VPN access, and per-session provisioning as planned components.',
        result: 'A concept outlining remote access to university lab software from mobile devices and the infrastructure needed to support it.',
        architecture: 'Proposed Azure VDI architecture with a Bastion-based access model, managed session pools, and an HTML5 remote desktop client.',
        tech: ['RDP', 'Windows', 'Azure', 'Cloud Infra', 'VPN'],
        links: [
          { id: 'status', icon: 'info', label: 'Proposal / future implementation' }
        ]
      },
      p4: {
        tag: 'Live',
        title: 'AL-Azher IT Hub',
        problem: 'Students needed a centralized platform to organize lectures, resources, and study materials.',
        solution: 'Built a bilingual learning hub with React, Vite, Tailwind CSS, and Supabase, bringing courses, lectures, and study resources together.',
        result: 'Created an accessible digital hub that improves students\' access to academic resources.',
        architecture: 'React-based frontend built with Vite and Tailwind CSS, backed by Supabase for managed database and storage services.',
        tech: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
        links: [
          { id: 'live', icon: 'external-link', label: 'Live Site', href: 'https://al-azher-it-hub.vercel.app/' },
          { id: 'github', icon: 'folder-git-2', label: 'GitHub Repository', href: 'https://github.com/Abdullah-AL-Ghoul/al-azher-it-hub' }
        ]
      },
      p5: {
        tag: 'Team Project',
        title: 'Task Manager',
        problem: 'Our team had no reliable way to assign shared tasks, track their status, or respect deadlines.',
        solution: 'Built a Java task management app with OOP design — task creation, assignment, status tracking, and deadline management with file persistence.',
        result: 'A practical tool that kept the team organized and shipped as a graded team project.',
        architecture: 'Layered Object-Oriented Architecture (Models, Controllers, Services) with robust custom file serialization and exception handling.',
        tech: ['Java', 'OOP', 'File I/O', 'Team Collaboration'],
        links: []
      },
      p6: {
        tag: 'Completed',
        title: 'Library Management System',
        problem: 'Manual book tracking made searching titles, managing borrowers, and recording loans slow and unreliable.',
        solution: 'Built a Java library system covering add, search, borrow, and return flows, backed by data structures and file persistence.',
        result: 'A dependable system that streamlines cataloging and lending for a small library.',
        architecture: 'In-memory collection caching with binary search indexing, validated transaction states, and persistent disk store.',
        tech: ['Java', 'OOP', 'Data Structures', 'File I/O'],
        links: []
      },
      p7: {
        tag: 'Personal Project',
        title: 'SmartTimeCoach',
        problem: 'Students struggle with managing tasks and study schedules.',
        solution: 'Created a Python productivity assistant with automated reminders.',
        result: 'Improved personal task organization and time management.',
        architecture: 'Python asynchronous task scheduler utilizing non-blocking timers, persistent SQLite state, and modular notification hooks.',
        tech: ['Python', 'Automation', 'Scheduling'],
        links: []
      },
      p8: {
        tag: 'Featured · Live',
        title: 'NEXORA — Modern Luxury E-Commerce Platform',
        problem: 'The project required server-side price validation, reliable payment-event handling, and consistent inventory updates.',
        solution: 'Built a full-stack luxury e-commerce project with Next.js 16 (App Router) and React 19. It includes server-authoritative cart quotes, Stripe Checkout, signature-verified webhook events with idempotent processing, and an administration dashboard.',
        result: 'Checkout quotes are recalculated on the server, duplicate webhook deliveries are handled idempotently, and stock decrements are guarded inside a database transaction.',
        architecture: 'Next.js 16 Server Components & Server Actions, Prisma 7 ORM over PostgreSQL, Stripe Checkout session lifecycle, better-auth session management, and Tailwind CSS v4 design system.',
        tech: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Stripe', 'Tailwind CSS', 'better-auth'],
        links: [
          { id: 'live', icon: 'external-link', label: 'Live Site', href: 'https://nexora-luxury.vercel.app/' },
          { id: 'github', icon: 'folder-git-2', label: 'GitHub Repository', href: 'https://github.com/Abdullah-AL-Ghoul/nexora' }
        ]
      }
    },
    ar: {
      p1: {
        tag: 'مباشر · هذا الموقع',
        title: 'موقع التعريف الشخصي',
        problem: 'كطالب علوم حاسوب، كنت بحاجة إلى مكان واحد سريع واحترافي أعرض فيه مهاراتي ومشاريعي وشهاداتي.',
        solution: 'بنيت موقعاً بلا تبعيات باستخدام HTML دلالي وCSS حديث وJavaScript نقي — ثنائي اللغة مع دعم RTL كامل وعمل دون اتصال (PWA).',
        result: 'موقع سريع ومتجاوب يُحمّل فوراً ويعمل دون اتصال ويسهل صيانته بلا خطوات بناء.',
        architecture: 'بنية ويب نقية (HTML5/CSS3/ES6+) بدون مكتبات ثقيلة، مع نظام متغيرات CSS وتدقيق آلي لمعايير إمكانية الوصول وسرعة التحميل.',
        tech: ['HTML5', 'CSS3', 'JavaScript', 'i18n', 'RTL', 'PWA'],
        links: [
          { id: 'live', icon: 'external-link', label: 'الموقع مباشر', href: 'https://abdullah-portfolio26.vercel.app/' }
        ]
      },
      p2: {
        tag: 'مكتمل',
        title: 'تصميم شبكة مقسّمة',
        problem: 'احتاج نموذج شبكة مكتبية إلى فصل حركة المرور بين الأقسام وتوفير خدمات شبكية مركزية.',
        solution: 'صممت ومحاكيت شبكات VLAN للأقسام مع خدمات DHCP/DNS/NAT والعنونة الفرعية وتوجيه Router-on-a-Stick في Cisco Packet Tracer.',
        result: 'طوبولوجيا محاكاة موثقة بنطاقات بث معزولة وخدمات شبكية مركزية.',
        architecture: 'طوبولوجيا شبكية هرمية مع 5 شبكات VLAN معزولة، ومنافذ 802.1Q للتوجيه بين الشبكات، وحزم DHCP ديناميكية وتحويل عناوين NAT.',
        tech: ['Cisco Packet Tracer', 'VLAN', 'DHCP', 'DNS', 'NAT', 'Routing'],
        links: [
          { id: 'diagram', icon: 'file-text', label: 'مخطط المشروع', href: 'https://drive.google.com/drive/folders/18qSsF9Tf5nvHELcvJfpIqqO4rk7ipbp9?usp=sharing' }
        ]
      },
      p3: {
        tag: 'مقترح',
        title: 'المختبر الجامعي الافتراضي الذكي',
        problem: 'كثير من الطلاب بلا حواسيب شخصية لا يستطيعون إنجاز الواجبات البرمجية والعمل المخبري، خصوصاً أثناء التعلم عن بُعد.',
        solution: 'اقترحت تصوّر VDI سحابيًا للوصول عن بُعد إلى برامج المختبرات الجامعية، مع أجهزة Azure افتراضية ووصول VPN وتجهيز جلسات المستخدمين كمكوّنات مقترحة.',
        result: 'تصوّر يوضح الوصول عن بُعد إلى برامج المختبرات الجامعية من الأجهزة المحمولة والبنية المطلوبة لدعم ذلك.',
        architecture: 'معمارية VDI سحابية مقترحة عبر Azure، تتضمن نموذج وصول باستخدام Bastion، وإدارة جلسات المستخدمين، وعميل سطح مكتب بعيد عبر HTML5.',
        tech: ['RDP', 'Windows', 'Azure', 'Cloud Infra', 'VPN'],
        links: [
          { id: 'status', icon: 'info', label: 'مقترح / تنفيذ مستقبلي' }
        ]
      },
      p4: {
        tag: 'مباشر',
        title: 'مركز الأزهر لتقنية المعلومات',
        problem: 'احتاج الطلاب منصة مركزية لتنظيم المحاضرات والموارد والمواد الدراسية.',
        solution: 'طوّرت مركزًا تعليميًا ثنائي اللغة باستخدام React وVite وTailwind CSS وSupabase، يجمع المساقات والمحاضرات والموارد الدراسية.',
        result: 'أنشأت مركزاً رقمياً سهل الوصول يحسّن وصول الطلاب إلى الموارد الأكاديمية.',
        architecture: 'واجهة مبنية باستخدام React وVite وTailwind CSS، وتعتمد على Supabase لخدمات قاعدة البيانات والتخزين المُدار.',
        tech: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
        links: [
          { id: 'live', icon: 'external-link', label: 'الموقع مباشر', href: 'https://al-azher-it-hub.vercel.app/' },
          { id: 'github', icon: 'folder-git-2', label: 'المستودع البرمجي', href: 'https://github.com/Abdullah-AL-Ghoul/al-azher-it-hub' }
        ]
      },
      p5: {
        tag: 'مشروع جماعي',
        title: 'مدير المهام',
        problem: 'لم تكن لدينا وسيلة موثوقة لتعيين المهام المشتركة وتتبع حالتها واحترام المواعيد النهائية.',
        solution: 'طوّرت تطبيق إدارة مهام بلغة Java بتصميم كائني — إنشاء وتعيين وتتبع حالة وإدارة مواعيد مع حفظ البيانات في ملفات.',
        result: 'أداة عملية أبقت الفريق منظماً وسُلّمت كمشروع جماعي مقيّم.',
        architecture: 'معمارية كائنية متدرجة الطبقات (نماذج، وحدات تحكم، خدمات) مع معالجة استثناءات متينة وحفظ بيانات الملفات محلياً.',
        tech: ['Java', 'OOP', 'File I/O', 'عمل جماعي'],
        links: []
      },
      p6: {
        tag: 'مكتمل',
        title: 'نظام إدارة المكتبة',
        problem: 'التتبع اليدوي للكتب جعل البحث عن العناوين وإدارة المستعيرين وتسجيل الإعارات بطيئاً وغير موثوق.',
        solution: 'بنيت نظام مكتبة بلغة Java يشمل الإضافة والبحث والاستعارة والإرجاع، مدعوماً بهياكل بيانات وحفظ في ملفات.',
        result: 'نظام موثوق يبسّط الفهرسة والإعارة في مكتبة صغيرة.',
        architecture: 'هياكل بيانات متقدمة في الذاكرة مع خوارزميات بحث سريع وتحقق من حالات المعاملات وتخزين دائم.',
        tech: ['Java', 'OOP', 'Data Structures', 'File I/O'],
        links: []
      },
      p7: {
        tag: 'مشروع شخصي',
        title: 'SmartTimeCoach',
        problem: 'يعاني الطلاب من إدارة المهام وجداول الدراسة.',
        solution: 'طوّرت مساعد إنتاجية بلغة Python مع تذكيرات تلقائية.',
        result: 'تحسين تنظيم المهام الشخصية وإدارة الوقت.',
        architecture: 'جدولة مهام غير متزامنة بـ Python مع مؤقتات خفيفة وحفظ حالات المهام ونظام إشعارات تلقائي.',
        tech: ['Python', 'Automation', 'Scheduling'],
        links: []
      },
      p8: {
        tag: 'مشروع مميز · مباشر',
        title: 'منصة نكسورا للتجارة الإلكترونية والمنتجات الفاخرة (NEXORA)',
        problem: 'احتاج المشروع إلى التحقق من الأسعار على الخادم، ومعالجة موثوقة لأحداث الدفع، وتحديثات متسقة للمخزون.',
        solution: 'طوّرت مشروع تجارة إلكترونية متكاملًا للمنتجات الفاخرة باستخدام Next.js 16 (App Router) وReact 19. يتضمن تسعيرًا معتمدًا من الخادم، وStripe Checkout، والتحقق من توقيع Webhook مع معالجة الأحداث دون تكرار، ولوحة إدارة.',
        result: 'يعاد احتساب أسعار سلة الشراء على الخادم، وتُعالج عمليات Webhook المكررة مرة واحدة، وتُحدّث كميات المخزون ضمن معاملة قاعدة بيانات محمية.',
        architecture: 'مكونات خادم وإجراءات Next.js 16 Server Actions، وقاعدة بيانات PostgreSQL مع Prisma 7 ORM، ودورة دفع Stripe، ومصادقة better-auth، وتصميم عصري بـ Tailwind CSS v4.',
        tech: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Stripe', 'Tailwind CSS', 'better-auth'],
        links: [
          { id: 'live', icon: 'external-link', label: 'الموقع مباشر', href: 'https://nexora-luxury.vercel.app/' },
          { id: 'github', icon: 'folder-git-2', label: 'المستودع البرمجي', href: 'https://github.com/Abdullah-AL-Ghoul/nexora' }
        ]
      }
    }
  };

  /**
   * Sets up the project case-study modal: opens a detailed "problem →
   * solution → result" view per project, with focus trap and keyboard support.
   * @returns {void}
   */
  function setupProjectModals() {
    const modal = $('#case-modal');
    if (!modal) return;

    const body = $('#case-modal-body');
    const tagEl = $('#case-modal-tag');
    const titleEl = $('#case-modal-title');
    const stackEl = $('#case-modal-stack');
    const linksEl = $('#case-modal-links');
    let lastFocused = null;
    let removeTrap = null;

    const esc = (s) => String(s || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

    const block = (icon, label, text, isResult) => `
      <div class="case-block${isResult ? ' case-result' : ''}">
        <div class="case-block-label"><i data-lucide="${icon}"></i> ${esc(label)}</div>
        <p>${esc(text)}</p>
      </div>`;

    const SLUG_TO_ID = {
      nexora: 'p8',
      alazher: 'p4',
      portfolio: 'p1',
      network: 'p2',
      virtuallab: 'p3',
      taskmanager: 'p5',
      library: 'p6',
      timecoach: 'p7'
    };

    function resolveId(val) {
      if (!val) return null;
      const clean = String(val).trim().toLowerCase().replace(/^#case-/, '');
      return SLUG_TO_ID[clean] || clean;
    }

    function open(rawId) {
      const id = resolveId(rawId);
      if (!id) return;
      const lang = state.lang === 'ar' ? 'ar' : 'en';
      const dict = i18n[lang];
      const cases = PROJECT_CASES[lang];
      // CMS override: dashboard-managed case studies win over the static ones.
      const override = window.PF_CASES_OVERRIDE && window.PF_CASES_OVERRIDE[lang] && window.PF_CASES_OVERRIDE[lang][id];
      const data = override || (cases && cases[id]);
      if (!data) return;

      lastFocused = document.activeElement;

      tagEl.textContent = data.tag;
      titleEl.textContent = data.title;
      stackEl.innerHTML = data.tech.map((t) => `<span>${esc(t)}</span>`).join('');

      body.innerHTML =
        block('alert-circle', dict['proj.problem'], data.problem) +
        block('lightbulb', dict['proj.solution'], data.solution) +
        (data.result ? block('trending-up', dict['proj.result'], data.result, true) : '') +
        (data.architecture ? block('layers', lang === 'ar' ? 'المعمارية التقنية' : 'System Architecture', data.architecture) : '') +
        // Progressive disclosure: deep implementation details only when present
        // (dashboard-managed case studies), collapsed by default.
        ((data.implementation || (data.challenges && data.challenges.length)) ? `
          <details class="case-details">
            <summary><i data-lucide="chevron-right"></i> ${esc(dict['proj.impl_label'] || 'Implementation details')}</summary>
            ${data.implementation ? block('code-2', dict['proj.impl'] || 'Implementation', data.implementation) : ''}
            ${(data.challenges || []).map((c) => block('wrench', dict['proj.challenge'] || 'Challenge', c)).join('')}
          </details>` : '');

      const foot = [];
      data.links.forEach((l) => {
        const safeHref = safeNavigationHref(l.href);
        if (safeHref) {
          foot.push(`<a class="btn btn-sm btn-primary" href="${esc(safeHref)}" target="_blank" rel="noopener noreferrer"><i data-lucide="${esc(l.icon)}"></i> ${esc(l.label)}</a>`);
        } else {
          foot.push(`<span class="btn btn-sm btn-outline"><i data-lucide="${esc(l.icon)}"></i> ${esc(l.label)}</span>`);
        }
      });
      if (!foot.length) {
        foot.push(`<span class="case-modal-stack" style="background:none;padding:0;">${esc(dict['proj.nolinks'])}</span>`);
      }
      linksEl.innerHTML = foot.join('');

      modal.hidden = false;
      document.body.classList.add('no-scroll');
      if (window.lucide) window.lucide.createIcons({ nameAttr: 'data-lucide' });

      // Update URL query parameter without reloading
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('case', id);
        window.history.replaceState({ caseModal: id }, '', url.toString());
      } catch (e) {}

      removeTrap = trapFocus(modal);
      setTimeout(() => {
        const closeBtn = modal.querySelector('.case-modal-close');
        if (closeBtn) closeBtn.focus();
      }, 50);
    }

    function close() {
      modal.hidden = true;
      document.body.classList.remove('no-scroll');
      if (removeTrap) { removeTrap(); removeTrap = null; }
      if (lastFocused && lastFocused.focus) lastFocused.focus();

      // Clear case query parameter from URL
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.has('case')) {
          url.searchParams.delete('case');
          const cleanQuery = url.searchParams.toString();
          const cleanUrl = url.pathname + (cleanQuery ? '?' + cleanQuery : '') + url.hash;
          window.history.replaceState({}, '', cleanUrl);
        }
      } catch (e) {}
    }

    // Delegated: also fires for cards added dynamically by the CMS (cms.js).
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-case-open]');
      if (btn) open(btn.dataset.caseOpen);
    });

    modal.addEventListener('click', (e) => {
      if (e.target.closest('[data-case-close]')) close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });

    window.addEventListener('popstate', () => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const caseParam = urlParams.get('case');
        if (caseParam) {
          open(caseParam);
        } else if (!modal.hidden) {
          close();
        }
      } catch (e) {}
    });

    // Initial check for deep link: ?case=<id|slug> or #case-<id|slug>
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const caseParam = urlParams.get('case');
      const hashMatch = window.location.hash.match(/^#case-([a-zA-Z0-9_-]+)$/);
      const targetParam = caseParam || (hashMatch ? hashMatch[1] : null);
      if (targetParam) {
        const resolved = resolveId(targetParam);
        if (resolved) {
          setTimeout(() => open(resolved), 150);
        }
      }
    } catch (e) {}
  }

  // ============== Interactive Milestones Timeline ==============

  /**
   * Expanded milestone details shown in a modal when a timeline entry is clicked.
   * { title, date, points[], link? }
   */
  const MILESTONES = {
    en: {
      m1: {
        title: '2026 · NVIDIA AI Certification',
        date: 'Generative AI · NVIDIA Academy',
        points: [
          'Completed the "AI for All: From Basics to GenAI Practice" track from NVIDIA Academy.',
          'Learned the fundamentals of generative AI, model workflows, and practical prompting.',
          'Hands-on practice with real GenAI tooling and use-case design.'
        ],
        link: { label: 'View certificate', href: 'assets/certs/nvidia-ai.jpg' }
      },
      m1b: {
        title: '2026 · OpenAI & Anthropic AI Tracks',
        date: 'AI Foundations · Claude 101 · Claude Code 101 · Claude Code in Action',
        points: [
          'Completed OpenAI Academy\'s AI Foundations curriculum.',
          'Finished Anthropic\'s Claude 101: safe, effective assistant design and prompt engineering.',
          'Completed Claude Code 101: introduction to using Claude for coding tasks.',
          'Completed Claude Code in Action: hands-on practical coding projects with Claude.'
        ],
        link: { label: 'View certificate', href: 'assets/certs/openai-ai-foundations.jpg' }
      },
      m2: {
        title: '2026 · ICDL Certification',
        date: 'Edraak · Word, Excel, Internet Security',
        points: [
          'Earned ICDL Base certification through Edraak.',
          'Proficiency in Word, Excel, and internet security fundamentals.',
          'Solid baseline in digital office and online-safety skills.'
        ],
        link: { label: 'View certificate', href: 'assets/certs/icdl.jpg' }
      },
      m3: {
        title: '2024 · Networking Projects',
        date: 'VLAN, DHCP/NAT segments',
        points: [
          'Designed segmented LAN topologies with VLANs and subnetting.',
          'Configured DHCP, DNS, and NAT across multiple segments.',
          'Documented addressing plans and routing logic for each network.'
        ],
        link: null
      },
      m4: {
        title: '2023 · CS Journey Begins',
        date: 'Al-Azhar University',
        points: [
          'Started the B.Sc. in Computer Science at Al-Azhar University.',
          'Built fundamentals in programming (C, Java), math, and problem solving.',
          'Kicked off the habit of continuous self-learning that still drives me today.'
        ],
        link: null
      }
    },
    ar: {
      m1: {
        title: '2026 · شهادة NVIDIA في الذكاء الاصطناعي',
        date: 'الذكاء الاصطناعي التوليدي · NVIDIA Academy',
        points: [
          'أكملت مسار "AI for All: From Basics to GenAI Practice" من أكاديمية NVIDIA.',
          'تعلمت أساسيات الذكاء الاصطناعي التوليدي وأدوات النماذج والـ Prompting العملي.',
          'تطبيق عملي مع أدوات GenAI حقيقية وتصميم حالات استخدام.'
        ],
        link: { label: 'عرض الشهادة', href: 'assets/certs/nvidia-ai.jpg' }
      },
      m1b: {
        title: '2026 · مسارات OpenAI و Anthropic للذكاء الاصطناعي',
        date: 'AI Foundations · Claude 101 · Claude Code 101 · Claude Code in Action',
        points: [
          'أكملت منهاج AI Foundations من أكاديمية OpenAI.',
          'أنهيت Claude 101 من Anthropic: تصميم مساعدين آمنين وهندسة الأوامر.',
          'أنهيت Claude Code 101: مقدمة لاستخدام Claude في مهام البرمجة.',
          'أنهيت Claude Code in Action: مشاريع برمجية عملية مع Claude.'
        ],
        link: { label: 'عرض الشهادة', href: 'assets/certs/openai-ai-foundations.jpg' }
      },
      m2: {
        title: '2026 · شهادة ICDL',
        date: 'Edraak · Word, Excel, أمن الإنترنت',
        points: [
          'حصلت على شهادة ICDL الأساسية عبر إدراك.',
          'إتقان Word وExcel وأساسيات أمن الإنترنت.',
          'قاعدة رقمية متينة في مهارات المكاتب والسلامة عبر الإنترنت.'
        ],
        link: { label: 'عرض الشهادة', href: 'assets/certs/icdl.jpg' }
      },
      m3: {
        title: '2024 · مشاريع الشبكات',
        date: 'VLAN, DHCP/NAT segments',
        points: [
          'صممت شبكات LAN مقسّمة باستخدام VLAN والعنونة الفرعية.',
          'أعددت DHCP وDNS وNAT عبر مقاطع متعددة.',
          'وثقت خطط العنونة ومنطق التوجيه لكل شبكة.'
        ],
        link: null
      },
      m4: {
        title: '2023 · بداية رحلة علوم الحاسوب',
        date: 'جامعة الأزهر',
        points: [
          'بدأت بكالوريوس علوم الحاسوب في جامعة الأزهر.',
          'بنيت أساسات البرمجة (C, Java) والرياضيات وحل المشكلات.',
          'أطلقت عادة التعلم الذاتي المستمر التي تقودني حتى اليوم.'
        ],
        link: null
      }
    }
  };

  /**
   * Sets up interactive timeline milestones: each entry opens a modal with
   * expanded details, focus trap, and keyboard/Escape support.
   * @returns {void}
   */
  function setupTimelineModals() {
    const modal = $('#tl-modal');
    if (!modal) return;

    const dateEl = $('#tl-modal-date');
    const titleEl = $('#tl-modal-title');
    const bodyEl = $('#tl-modal-body');
    const linksEl = $('#tl-modal-links');
    let lastFocused = null;
    let removeTrap = null;

    const esc = (s) => String(s || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

    function open(id) {
      const lang = state.lang === 'ar' ? 'ar' : 'en';
      const data = MILESTONES[lang] && MILESTONES[lang][id];
      if (!data) return;

      lastFocused = document.activeElement;
      dateEl.textContent = data.date || '';
      titleEl.textContent = data.title;
      bodyEl.innerHTML = `<ul class="tl-points">${data.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`;
      const timelineHref = data.link ? safeNavigationHref(data.link.href) : '';
      linksEl.innerHTML = timelineHref
        ? `<a class="btn btn-sm btn-primary" href="${esc(timelineHref)}" target="_blank" rel="noopener noreferrer"><i data-lucide="badge-check"></i> ${esc(data.link.label)}</a>`
        : '';

      modal.hidden = false;
      document.body.classList.add('no-scroll');
      if (window.lucide) window.lucide.createIcons({ nameAttr: 'data-lucide' });

      removeTrap = trapFocus(modal);
      setTimeout(() => {
        const closeBtn = modal.querySelector('.tl-modal-close');
        if (closeBtn) closeBtn.focus();
      }, 50);
    }

    function close() {
      modal.hidden = true;
      document.body.classList.remove('no-scroll');
      if (removeTrap) { removeTrap(); removeTrap = null; }
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }

    $$('[data-tl-open]').forEach((btn) => {
      btn.addEventListener('click', () => open(btn.dataset.tlOpen));
    });

    // Click-anywhere convenience for mouse users. Keyboard/screen-reader users
    // use the real "View details" button inside each item — the item itself
    // stays a plain div to avoid nested interactive controls.
    $$('.t-item[data-milestone]').forEach((item) => {
      item.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        open(item.dataset.milestone);
      });
    });

    modal.addEventListener('click', (e) => {
      if (e.target.closest('[data-tl-close]')) close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });
  }

  // ============== Skills Radar Chart ==============

  /**
   * Builds a zero-dependency SVG radar chart of proficiency across the four
   * skill domains. Values are derived from the existing data-tier attributes,
   * so editing the skills grid updates the chart automatically. Re-renders on
   * theme change (colors) and language change (labels), and animates into view.
   * @returns {void}
   */
  function setupRadarChart() {
    const svg = $('#skills-radar');
    if (!svg) return;

    const NS = 'http://www.w3.org/2000/svg';
    const CX = 170, CY = 170, R = 122, LABEL_R = 158, MAX = 4;
    const AXES = [
      { key: 'skills.prog',  angle: 0,   icon: 'code-2' },
      { key: 'skills.net',   angle: 90,  icon: 'network' },
      { key: 'skills.tools', angle: 180, icon: 'wrench' },
      { key: 'skills.cur',   angle: 270, icon: 'book-open', fixed: 3 }
    ];

    const pt = (angleDeg, r) => {
      const rad = (angleDeg - 90) * Math.PI / 180;
      return [CX + r * Math.cos(rad), CY + r * Math.sin(rad)];
    };

    const readData = () => {
      const groups = $$('.skill-card');
      return AXES.map((axis, i) => {
        if (axis.fixed != null) return axis.fixed;
        const card = groups[i];
        if (!card) return 0;
        const rows = $$('.skill-row[data-tier]', card);
        if (!rows.length) return 0;
        const sum = rows.reduce((acc, r) => acc + parseInt(r.dataset.tier || '1', 10), 0);
        return sum / rows.length;
      });
    };

    const el = (tag, attrs) => {
      const node = document.createElementNS(NS, tag);
      Object.entries(attrs || {}).forEach(([k, v]) => {
        if (k === 'text') node.textContent = v;
        else node.setAttribute(k, v);
      });
      return node;
    };

    const polygonPoints = (vals) =>
      vals.map((v, i) => {
        const [x, y] = pt(AXES[i].angle, R * (v / MAX));
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');

    let revealed = false;

    function render() {
      const cs = getComputedStyle(document.documentElement);
      const accent = cs.getPropertyValue('--accent').trim() || '#06b6d4';
      const purple = cs.getPropertyValue('--accent-purple').trim() || '#a855f7';
      const border = cs.getPropertyValue('--border').trim() || 'rgba(255,255,255,0.1)';
      const dim = cs.getPropertyValue('--text-dim').trim() || '#9a9ab8';
      const vals = readData();
      const dir = document.documentElement.dir || 'ltr';

      svg.innerHTML = '';

      const defs = el('defs', {});
      const grad = el('linearGradient', { id: 'radar-grad', x1: '0', y1: '0', x2: '1', y2: '1' });
      grad.appendChild(el('stop', { offset: '0%', 'stop-color': accent, 'stop-opacity': '0.55' }));
      grad.appendChild(el('stop', { offset: '100%', 'stop-color': purple, 'stop-opacity': '0.45' }));
      defs.appendChild(grad);
      svg.appendChild(defs);

      const grid = el('g', { class: 'radar-grid' });
      for (let level = 1; level <= MAX; level++) {
        grid.appendChild(el('polygon', {
          points: polygonPoints(vals.map(() => level)),
          fill: 'none', stroke: border, 'stroke-width': '1'
        }));
      }
      AXES.forEach((a) => {
        const [x, y] = pt(a.angle, R);
        grid.appendChild(el('line', { x1: CX, y1: CY, x2: x.toFixed(1), y2: y.toFixed(1), stroke: border, 'stroke-width': '1' }));
      });
      svg.appendChild(grid);

      const dict = i18n[state.lang === 'ar' ? 'ar' : 'en'];
      AXES.forEach((a) => {
        const [x, y] = pt(a.angle, LABEL_R);
        const attrs = { x: x.toFixed(1), y: y.toFixed(1), class: 'radar-label', fill: dim, 'text-anchor': 'middle' };
        if (a.angle === 0) attrs.y = (y - 4).toFixed(1);
        else if (a.angle === 180) attrs.y = (y + 16).toFixed(1);
        else if (a.angle === 90) { attrs['text-anchor'] = dir === 'rtl' ? 'end' : 'start'; attrs.x = (x + 9).toFixed(1); }
        else if (a.angle === 270) { attrs['text-anchor'] = dir === 'rtl' ? 'start' : 'end'; attrs.x = (x - 9).toFixed(1); }
        svg.appendChild(el('text', { ...attrs, text: dict[a.key] || a.key }));
      });

      const dataG = el('g', { class: 'radar-data' });
      dataG.appendChild(el('polygon', { points: polygonPoints(vals), fill: 'url(#radar-grad)', stroke: accent, 'stroke-width': '2', 'stroke-linejoin': 'round' }));
      vals.forEach((v, i) => {
        const [x, y] = pt(AXES[i].angle, R * (v / MAX));
        dataG.appendChild(el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: '4', fill: accent }));
        const t = el('text', {
          x: x.toFixed(1), y: (y + (v === 0 ? -8 : 20)).toFixed(1),
          class: 'radar-value', fill: accent, 'text-anchor': 'middle', 'font-size': '11', 'font-weight': '700',
          text: (Math.round(v * 10) / 10).toString().replace(/\.0$/, '')
        });
        dataG.appendChild(t);
      });
      dataG.classList.add(revealed ? 'in' : 'pre');
      svg.appendChild(dataG);

      // Legend
      const legend = $('#skills-radar-legend');
      if (legend) {
        legend.innerHTML = AXES.map((a, i) => {
          const pct = Math.round((vals[i] / MAX) * 100);
          return `<div class="radar-legend-item">
            <i data-lucide="${a.icon}"></i>
            <span>${dict[a.key] || a.key}</span>
            <span class="r-bar" style="width:${pct}%"></span>
          </div>`;
        }).join('');
        if (window.lucide) window.lucide.createIcons({ nameAttr: 'data-lucide' });
      }
    }

    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          revealed = true;
          const g = svg.querySelector('.radar-data');
          if (g) { g.classList.remove('pre'); g.classList.add('in'); }
        });
      }, { threshold: 0.4 });
      io.observe(svg);
    } else {
      revealed = true;
    }

    const themeObs = new MutationObserver(() => render());
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    document.addEventListener('langchange', () => render());

    render();
  }

  // ============== Lightweight Accessibility Audit ==============

  /**
   * Dev-only accessibility audit (zero dependencies — no axe-core).
   * Open with Ctrl/Cmd+Shift+A or the ?a11y query param. Scans the live DOM
   * for common issues (alt text, labels, button names, heading order, contrast,
   * duplicate ids), lists them in a floating panel, and provides a focus
   * highlighting mode for keyboard navigation testing.
   * @returns {void}
   */
  function setupA11yAudit() {
    let panel = null;

    const openByParam = new URLSearchParams(location.search).has('a11y');

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.code === 'KeyA' || e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        toggle();
      }
    });

    if (openByParam) {
      setTimeout(() => toggle(), 400);
    }

    function toggle() {
      if (panel) { panel.remove(); panel = null; return; }
      build();
      const results = scan();
      render(results);
    }

    function build() {
      panel = document.createElement('div');
      panel.className = 'a11y-panel';
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-label', 'Accessibility audit');
      panel.innerHTML = `
        <div class="a11y-head">
          <div>
            <strong>Accessibility Audit</strong>
            <span class="a11y-sub" data-a11y-count></span>
          </div>
          <div class="a11y-head-actions">
            <button type="button" data-a11y-focus>Focus highlight: OFF</button>
            <button type="button" data-a11y-close aria-label="Close audit">✕</button>
          </div>
        </div>
        <ul class="a11y-list" data-a11y-list></ul>`;
      document.body.appendChild(panel);

      panel.querySelector('[data-a11y-close]').addEventListener('click', () => {
        panel.remove();
        panel = null;
      });

      const focusBtn = panel.querySelector('[data-a11y-focus]');
      focusBtn.addEventListener('click', () => {
        const on = document.body.classList.toggle('a11y-focus');
        focusBtn.textContent = `Focus highlight: ${on ? 'ON' : 'OFF'}`;
      });
    }

    function parseColor(str) {
      if (!str) return null;
      let m = str.match(/rgba?\(([^)]+)\)/);
      if (m) {
        const parts = m[1].split(',').map((s) => parseFloat(s));
        if (parts.length >= 3) return [parts[0], parts[1], parts[2]];
      }
      m = str.match(/#([0-9a-f]{3})$/i) || str.match(/#([0-9a-f]{6})$/i);
      if (m) {
        const hex = m[1];
        if (hex.length === 3) return [parseInt(hex[0] + hex[0], 16), parseInt(hex[1] + hex[1], 16), parseInt(hex[2] + hex[2], 16)];
        return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
      }
      return null;
    }

    function luminance(rgb) {
      const [r, g, b] = rgb.map((c) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }

    function findLabelFor(id) {
      return $$('label').some((l) => l.getAttribute('for') === id);
    }

    function esc(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function scan() {
      const issues = [];
      const add = (severity, msg, el) => issues.push({ severity, msg, el });
      const html = document.documentElement;

      if (!html.lang || !html.lang.trim()) add('high', 'Missing <html lang> attribute', html);
      if (!html.dir) add('medium', 'Missing <html dir> attribute (RTL support)', html);

      $$('img').forEach((img) => {
        if (!img.hasAttribute('alt')) add('high', 'Image missing alt text', img);
      });

      $$('button').forEach((btn) => {
        if (btn.disabled || btn.hidden) return;
        const name = btn.getAttribute('aria-label') || btn.getAttribute('aria-labelledby') || (btn.textContent || '').trim();
        if (!name) add('high', 'Button without accessible name', btn);
      });

      $$('a[href]').forEach((a) => {
        const name = a.getAttribute('aria-label') || a.getAttribute('aria-labelledby') || (a.textContent || '').trim();
        if (!name) add('high', 'Link without accessible name', a);
      });

      $$('input, select, textarea').forEach((c) => {
        if (c.type === 'hidden') return;
        if (c.getAttribute('aria-label') || c.getAttribute('aria-labelledby')) return;
        if (c.closest('label')) return;
        if (c.id && findLabelFor(c.id)) return;
        add('high', `Form field without a label (${c.tagName.toLowerCase()})`, c);
      });

      const seen = {};
      $$('[id]').forEach((el) => {
        if (seen[el.id]) add('medium', `Duplicate id="${el.id}"`, el);
        else seen[el.id] = true;
      });

      let lastLevel = 0;
      $$('h1,h2,h3,h4,h5,h6').forEach((h) => {
        const level = parseInt(h.tagName[1], 10);
        if (lastLevel && level > lastLevel + 1) {
          add('medium', `Heading level jumps from h${lastLevel} to h${level}`, h);
        }
        lastLevel = level;
      });

      const bodyStyle = getComputedStyle(document.body);
      const bg = parseColor(bodyStyle.backgroundColor);
      const fg = parseColor(bodyStyle.color);
      if (bg && fg) {
        const l1 = luminance(bg);
        const l2 = luminance(fg);
        const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        if (ratio < 4.5) add('high', `Body text contrast too low (${ratio.toFixed(1)}:1)`, document.body);
      }

      return issues;
    }

    function render(results) {
      const countEl = panel.querySelector('[data-a11y-count]');
      const listEl = panel.querySelector('[data-a11y-list]');
      const total = results.length;
      countEl.textContent = `${total} issue${total === 1 ? '' : 's'} found`;

      if (!total) {
        listEl.innerHTML = '<li class="a11y-clean">✓ No issues detected. Nice!</li>';
        return;
      }

      listEl.innerHTML = results.map((r, i) => `
        <li class="a11y-item a11y-${r.severity}">
          <span class="a11y-sev">${r.severity === 'high' ? '▲' : '●'}</span>
          <div>
            <div>${esc(r.msg)}</div>
            <div class="a11y-el">${r.el.tagName.toLowerCase()}${r.el.id ? '#' + esc(r.el.id) : ''}${r.el.className && typeof r.el.className === 'string' ? '.' + esc(r.el.className.split(' ')[0]) : ''}</div>
          </div>
          <button type="button" data-a11y-go="${i}" aria-label="Scroll to element">↘</button>
        </li>`).join('');

      listEl.querySelectorAll('[data-a11y-go]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const el = results[parseInt(btn.dataset.a11yGo, 10)].el;
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.setAttribute('data-a11y-flash', '');
            setTimeout(() => el.removeAttribute('data-a11y-flash'), 1600);
          }
        });
      });
    }
  }

  // ============== Recruiter Snapshot Mode ==============

  function setupRecruiterMode() {
    const heroBtn = document.getElementById('recruiter-mode-btn');
    const navBtn = document.getElementById('nav-recruiter-btn');
    if (!heroBtn && !navBtn) return;

    function setRecruiter(enable, notify) {
      document.body.classList.toggle('recruiter-mode', enable);
      [heroBtn, navBtn].forEach((btn) => {
        if (btn) {
          btn.setAttribute('aria-pressed', enable ? 'true' : 'false');
          btn.classList.toggle('active', enable);
        }
      });
      try {
        localStorage.setItem('pf_recruiter_mode', enable ? '1' : '0');
      } catch (e) {}

      if (notify) {
        const dict = i18n[state.lang] || i18n.en;
        showToast(enable ? (dict['hero.recruiter_on'] || 'Recruiter snapshot enabled') : (dict['hero.recruiter_off'] || 'Standard view enabled'));
      }
    }

    // Restore saved state
    try {
      if (localStorage.getItem('pf_recruiter_mode') === '1') {
        setRecruiter(true, false);
      }
    } catch (e) {}

    [heroBtn, navBtn].forEach((btn) => {
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const current = document.body.classList.contains('recruiter-mode');
          setRecruiter(!current, true);
        });
      }
    });
  }

  // ============== Init ==============

  /**
   * Initializes the entire portfolio application.
   * Called on DOMContentLoaded or immediately if DOM is already ready.
   * Sets up all features: theme, language, navigation, animations, and interactions.
   * @returns {void}
   */
  function init() {
    applyTheme(state.theme);
    applyLang(state.lang);
    setYear();
    setupMobileMenu();
    setupScrollSpy();
    setupNavScroll();
    setupScrollProgress();
    setupTyped();
    setupScrollReveal();
    setupHeroParallax();
    setupBackToTop();
    setupKeyboardShortcuts();
    setupCredentialFilters();
    setupProjectDisclosure();
    setupCertModal();
    setupRecruiterMode();
    setupTestimonialModal();
    setupRadarChart();
    setupTimelineModals();
    setupProjectModals();
    setupSpotlightHover();
    setupEmailCopy();
    setupNavDots();
    setupA11yAudit();

    // Form submit handler
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleSubmit(contactForm);
      });
    }

    const langBtn = $('#lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyLang(state.lang === 'en' ? 'ar' : 'en');
      });
    }

    setupThemePicker();

    if (window.lucide) {
      window.lucide.createIcons();
    } else {
      window.addEventListener('load', () => window.lucide && window.lucide.createIcons());
    }

    // Service Worker — offline support (https / localhost only).
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {});
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
// Reference-inspired navigation: hidden at top, visible after scrolling.
(function portfolioReferenceHeader(){const h=document.getElementById('navbar');if(!h)return;const update=()=>h.classList.toggle('visible',window.scrollY>100);window.addEventListener('scroll',update,{passive:true});update();})();
