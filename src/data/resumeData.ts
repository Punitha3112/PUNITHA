export interface LevelMeta {
  id: LevelId;
  number: number;
  navLabel: string;
  title: string;
  subtitle: string;
  xpReward: number;
  badgeTitle: string;
  badgeDescription: string;
}

export type LevelId =
  | 'profile'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'achievements'
  | 'contact';

export interface EducationMilestone {
  id: string;
  stage: string;
  institution: string;
  program: string;
  timeframe: string;
  scoreLabel: string;
  highlights: string[];
  progressPercent: number;
}

export interface SkillNode {
  name: string;
  appliedIn: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  summary: string;
  skills: SkillNode[];
}

export interface ProjectQuest {
  id: string;
  title: string;
  subtitle: string;
  technologies: string[];
  summary: string;
  contributions: string[];
  interactiveType: 'medibook' | 'study-analyzer' | 'digital-clock';
}

export interface CertificationBadge {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export interface AchievementRecord {
  id: string;
  title: string;
  metric: string;
  context: string;
  sourceSection: string;
}

export const RESUME_PDF_URL = `${import.meta.env.BASE_URL}assets/aistudio/PUNITHA_a0d455dc.pdf`;

export const PERSONAL_INFO = {
  name: 'Punitha V',
  title: 'B.E. Computer Science & Engineering',
  institution: 'Francis Xavier Engineering College',
  academicSpan: '2024–2028',
  cgpa: '9.4/10 (up to 5th Semester)',
  phone: '6374417193',
  email: 'punithavm31@gmail.com',
  linkedinDisplay: 'linkedin.com/in/punitha-v-113a89329',
  linkedinUrl: 'https://www.linkedin.com/in/punitha-v-113a89329',
  languages: ['English', 'Tamil'],
  shortIntro:
    'Computer Science and Engineering student building full-stack web applications with React, Node.js, Express.js, and MongoDB alongside a 9.4/10 CGPA.',
  careerObjective:
    'Computer Science and Engineering student with a strong academic record and interest in software development, web technologies, and application development. Skilled in C, Python, Java, React, Node.js, Express.js, MongoDB, and web development. Seeking an entry-level opportunity to apply technical knowledge, develop practical skills, and contribute to real-world software projects.',
};

export const LEVELS: LevelMeta[] = [
  {
    id: 'profile',
    number: 1,
    navLabel: 'Profile',
    title: 'Level 1: Character Profile',
    subtitle: 'Introduction, career objective, and core academic foundation',
    xpReward: 100,
    badgeTitle: 'Origin Explorer',
    badgeDescription: 'Reviewed Punitha V’s character profile and career objective.',
  },
  {
    id: 'education',
    number: 2,
    navLabel: 'Education',
    title: 'Level 2: Education Quest',
    subtitle: 'Academic progression from SSLC and HSC to B.E. Computer Science & Engineering',
    xpReward: 100,
    badgeTitle: 'Scholar Path',
    badgeDescription: 'Traced all milestones along the academic timeline.',
  },
  {
    id: 'skills',
    number: 3,
    navLabel: 'Skills',
    title: 'Level 3: Skill Tree',
    subtitle: 'Interactive technical branches organized directly from the resume',
    xpReward: 120,
    badgeTitle: 'Stack Cartographer',
    badgeDescription: 'Mapped Punitha’s programming, web, backend, and tooling branches.',
  },
  {
    id: 'projects',
    number: 4,
    navLabel: 'Projects',
    title: 'Level 4: Project Quests',
    subtitle: 'Hands-on software builds with interactive project exploration',
    xpReward: 150,
    badgeTitle: 'Quest Tactician',
    badgeDescription: 'Inspected software projects and interactive previews.',
  },
  {
    id: 'certifications',
    number: 5,
    navLabel: 'Certifications',
    title: 'Level 5: Certification Badges',
    subtitle: 'Verified credentials from NPTEL and MongoDB',
    xpReward: 100,
    badgeTitle: 'Credential Collector',
    badgeDescription: 'Unlocked and verified all three certification seals.',
  },
  {
    id: 'achievements',
    number: 6,
    navLabel: 'Milestones',
    title: 'Level 6: Academic Milestones',
    subtitle: 'Documented academic standings and completed technical deliverables',
    xpReward: 100,
    badgeTitle: 'Milestone Witness',
    badgeDescription: 'Reviewed academic records and verified project milestones.',
  },
  {
    id: 'contact',
    number: 7,
    navLabel: 'Contact',
    title: 'Final Level: Contact & Completion',
    subtitle: 'Direct channels to connect with Punitha V and download the resume',
    xpReward: 130,
    badgeTitle: 'Journey Complete',
    badgeDescription: 'Completed the full portfolio exploration quest.',
  },
];

export const EDUCATION_MILESTONES: EducationMilestone[] = [
  {
    id: 'sslc',
    stage: 'Milestone 01 · Secondary Foundation',
    institution: 'Secondary School Leaving Certificate (SSLC)',
    program: 'SSLC Board Examination',
    timeframe: 'Completed',
    scoreLabel: '94%',
    highlights: [
      'Achieved 94% in SSLC, establishing a strong analytical and academic base.',
    ],
    progressPercent: 33,
  },
  {
    id: 'hsc',
    stage: 'Milestone 02 · Higher Secondary',
    institution: 'Higher Secondary Certificate (HSC)',
    program: 'Higher Secondary Education',
    timeframe: 'Completed',
    scoreLabel: '73%',
    highlights: [
      'Completed Higher Secondary education with 73% before entering engineering studies.',
    ],
    progressPercent: 66,
  },
  {
    id: 'be-cse',
    stage: 'Milestone 03 · Current Undergraduate Quest',
    institution: 'Francis Xavier Engineering College',
    program: 'B.E. Computer Science and Engineering',
    timeframe: '2024–2028',
    scoreLabel: 'CGPA: 9.4/10 (up to 5th Semester)',
    highlights: [
      'Maintaining a 9.4/10 CGPA up to the 5th semester.',
      'Focusing on software development, web technologies, REST APIs, and application development.',
    ],
    progressPercent: 100,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming Languages',
    summary: 'Core procedural and object-oriented programming foundations.',
    skills: [
      { name: 'C', appliedIn: 'Core programming foundation in Computer Science coursework' },
      { name: 'Python', appliedIn: 'Scripting, problem solving, and application logic' },
      { name: 'Java', appliedIn: 'Object-oriented programming and software design fundamentals' },
    ],
  },
  {
    id: 'web',
    name: 'Web Technologies',
    summary: 'Frontend structure, responsive styling, and interactive component architecture.',
    skills: [
      { name: 'HTML5', appliedIn: 'Semantic web markup across Digital Clock and web apps' },
      { name: 'CSS3', appliedIn: 'Responsive layouts and clean user interface design' },
      { name: 'JavaScript', appliedIn: 'Dynamic DOM updates and client-side application logic' },
      { name: 'React', appliedIn: 'Component-driven frontend in MediBook AI' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend & Database',
    summary: 'Server-side runtime, API routing, and relational/NoSQL data persistence.',
    skills: [
      { name: 'Node.js', appliedIn: 'Backend runtime powering MediBook AI' },
      { name: 'Express.js', appliedIn: 'REST API routing and appointment confirmation endpoints' },
      { name: 'MongoDB', appliedIn: 'Document storage for MediBook AI & MongoDB Basics certification' },
      { name: 'MySQL', appliedIn: 'Relational database querying and schema fundamentals' },
    ],
  },
  {
    id: 'tools',
    name: 'Developer Tools',
    summary: 'Daily environment and version-control workflow.',
    skills: [
      { name: 'VS Code', appliedIn: 'Primary IDE for frontend and backend development' },
      { name: 'Git/GitHub', appliedIn: 'Source code versioning and project collaboration' },
    ],
  },
  {
    id: 'core',
    name: 'Core Areas',
    summary: 'Primary engineering disciplines practiced across coursework and projects.',
    skills: [
      { name: 'Web Development', appliedIn: 'End-to-end web interfaces in MediBook AI, Study Time Analyzer & Digital Clock' },
      { name: 'REST APIs', appliedIn: 'Frontend-backend integration in MediBook AI' },
      { name: 'Application Development', appliedIn: 'User-centric software design from requirements to UI' },
    ],
  },
];

export const PROJECT_QUESTS: ProjectQuest[] = [
  {
    id: 'medibook-ai',
    title: 'MediBook AI – Online Hospital Appointment System',
    subtitle: 'Full-Stack Healthcare Booking Platform',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    summary:
      'A full-stack hospital appointment platform featuring doctor discovery, department filtering, symptom-based Smart Match, favourites, and booking confirmation.',
    contributions: [
      'Developed a hospital appointment platform with doctor search, department filtering, appointment booking, favourites, and confirmation features.',
      'Implemented symptom-based Smart Match functionality to help users identify relevant medical departments and doctors.',
      'Designed the application with a user-friendly interface and integrated frontend and backend architecture.',
    ],
    interactiveType: 'medibook',
  },
  {
    id: 'study-time-analyzer',
    title: 'Study Time Analyzer',
    subtitle: 'Session Tracking & Progress Interface',
    technologies: ['Web Development'],
    summary:
      'A web application built to record study sessions, track study time, and give learners a clear overview of their time-based study progress.',
    contributions: [
      'Developed an application to analyze and track study time and provide a clear view of study progress.',
      'Designed a simple user interface for recording study sessions and viewing time-based information.',
    ],
    interactiveType: 'study-analyzer',
  },
  {
    id: 'digital-clock',
    title: 'Digital Clock',
    subtitle: 'Real-Time Responsive Web Utility',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    summary:
      'A responsive real-time digital clock built with JavaScript that continuously updates hours, minutes, and seconds.',
    contributions: [
      'Developed a real-time digital clock using JavaScript with a simple and responsive web interface.',
      'Implemented dynamic time updates for hours, minutes, and seconds.',
    ],
    interactiveType: 'digital-clock',
  },
];

export const CERTIFICATIONS: CertificationBadge[] = [
  {
    id: 'nptel-privacy',
    title: 'Privacy and Security in Online Social Media',
    issuer: 'NPTEL',
    focus: 'Online privacy risks, social media security practices, and digital safety concepts.',
  },
  {
    id: 'nptel-iot',
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL',
    focus: 'Connected device fundamentals, IoT architectures, sensors, and communication layers.',
  },
  {
    id: 'mongodb-basics',
    title: 'MongoDB Basics for Students',
    issuer: 'MongoDB',
    focus: 'Document data modeling, CRUD operations, and NoSQL database fundamentals.',
  },
];

export const ACHIEVEMENTS: AchievementRecord[] = [
  {
    id: 'cgpa-record',
    title: 'Strong Academic Record in B.E. CSE',
    metric: '9.4 / 10 CGPA',
    context: 'Maintained up to the 5th Semester at Francis Xavier Engineering College (2024–2028).',
    sourceSection: 'Education',
  },
  {
    id: 'sslc-distinction',
    title: 'SSLC Academic Excellence',
    metric: '94% Score',
    context: 'Achieved 94% in SSLC alongside 73% in Higher Secondary (HSC).',
    sourceSection: 'Education',
  },
  {
    id: 'projects-delivered',
    title: 'Full-Stack & Web Projects Built',
    metric: '3 Applications',
    context: 'Delivered MediBook AI (React/Node/Express/MongoDB), Study Time Analyzer, and Digital Clock.',
    sourceSection: 'Projects',
  },
  {
    id: 'certifications-completed',
    title: 'Technical Certifications Earned',
    metric: '3 Credentials',
    context: 'Completed two NPTEL courses (Privacy & Security in Online Social Media, Introduction to IoT) and MongoDB Basics for Students.',
    sourceSection: 'Certifications',
  },
  {
    id: 'bilingual-fluency',
    title: 'Bilingual Communication',
    metric: 'English · Tamil',
    context: 'Documented proficiency in both English and Tamil for collaborative team environments.',
    sourceSection: 'Languages',
  },
];
