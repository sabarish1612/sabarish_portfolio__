/**
 * All portfolio content lives here. Edit this file to update the site —
 * the components only read from it. Keep everything truthful: list skills
 * at the level you actually hold them.
 */

export const personalInfo = {
  name: 'Sabarish S',
  degree: 'B.Sc. Computer Science (AI & ML) Graduate',
  location: 'Tamil Nadu, India',
  headline: ['Building Ideas Into', 'Digital Solutions.'],
  shortBio:
    "I'm a Computer Science graduate passionate about Python development, web technologies, and artificial intelligence. I enjoy building practical projects, exploring new technologies, and continuously improving my technical skills.",
  about:
    "I'm a B.Sc. Computer Science graduate specializing in Artificial Intelligence and Machine Learning from Madurai Kamaraj University. I have completed Python Full Stack Development training and developed an Automatic Number Plate Recognition project using computer vision technologies. I'm interested in software development, practical problem-solving, and continuously learning new technologies.",
  contact: {
    email: 'sabarishcs2023@gmail.com',
    phone: '+91 87786 53486',
    phoneHref: 'tel:+918778653486',
    linkedin: 'https://www.linkedin.com/in/sabarish-s-268802340',
    linkedinHandle: 'sabarish-s-268802340',
    github: 'https://github.com/sabarish1612',
    githubHandle: 'sabarish1612',
    resumeUrl: 'https://drive.google.com/file/d/1Cps3SVxGquG6ckDrPNdz-8Z7sR9O6Zk6/view?usp=sharing',
  },
  highlights: [
    { title: 'B.Sc. CS (AI & ML)', desc: 'Madurai Kamaraj University, 2023–2026', icon: 'GraduationCap', badge: 'Degree' },
    { title: 'Python Full Stack', desc: 'Completed full stack development training with Innovel', icon: 'Terminal', badge: 'Training' },
    { title: 'Computer Vision', desc: 'Built an ANPR system with OpenCV, EasyOCR and Flask', icon: 'ScanLine', badge: 'Project' },
    { title: 'Always Learning', desc: 'Machine Learning, Gen AI, Power BI and Advanced Excel', icon: 'Sparkles', badge: 'Growth' },
  ],
};

export const education = [
  { title: 'B.Sc. Computer Science (AI & ML)', period: '2023 – 2026', place: 'Madurai Kamaraj University' },
  { title: 'Higher Secondary Certificate (HSC)', period: 'Computer Science Stream', place: 'Rameswaram, Tamil Nadu' },
];

// Skills with proficiency levels (0–100).
export const skills = [
  {
    name: 'Python',
    level: 'Proficient',
    value: 100,
    note: 'Python programming, problem solving, and building applications such as my ANPR project with OpenCV and Flask.',
  },
  {
    name: 'MySQL',
    level: 'Proficient',
    value: 100,
    note: 'Writing SQL queries, designing tables, and managing relational databases.',
  },
];

export const learning = [
  {
    title: 'Advanced Excel',
    icon: 'Table',
    desc: 'Advanced spreadsheet techniques, formulas, functions, data cleaning, data analysis, PivotTables, charts, and reporting.',
    tags: ['Formulas', 'Data Cleaning', 'PivotTables', 'Charts'],
  },
  {
    title: 'Machine Learning',
    icon: 'Network',
    desc: 'Machine learning algorithms, model training, data preprocessing, and predictive analytics.',
    tags: ['Algorithms', 'Model Training', 'Preprocessing', 'Predictive Analytics'],
  },
  {
    title: 'Generative AI',
    icon: 'Sparkles',
    desc: 'Generative AI concepts, large language models (LLMs), AI tools, and practical applications.',
    tags: ['LLMs', 'AI Tools', 'Practical Applications'],
  },
  {
    title: 'Power BI',
    icon: 'BarChart3',
    desc: 'Data visualization, interactive dashboards, data transformation, and business intelligence reporting.',
    tags: ['Data Visualization', 'Dashboards', 'Data Transformation', 'BI Reporting'],
  },
];

export const projects = [
  {
    id: 'anpr',
    title: 'Automatic Number Plate Recognition (ANPR)',
    category: 'Computer Vision · Python · Web Development',
    description:
      'An Automatic Number Plate Recognition application that detects vehicle number plates and extracts plate text using computer vision and optical character recognition techniques.',
    pipeline: ['Detect plate', 'Read text (OCR)', 'Store record'],
    tags: ['Python', 'OpenCV', 'EasyOCR', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Vehicle number plate detection',
      'Automatic text recognition using OCR',
      'Image processing and computer vision',
      'Flask-based web interface',
      'SQLite database integration',
      'Display and management of recognized records',
    ],
    github: 'https://github.com/sabarish1612',
    liveDemo: null,
  },
];

export const certificates = [
  {
    title: 'Python Full Stack Development',
    org: 'Innovel Training | Placement',
    image: './assets/cert-innovel.jpg',
    alt: 'Innovel Expert Certificate in Full Stack Development Using Python',
  },
  {
    title: 'Project Completion Certificate',
    org: 'Lotus EasyGo Tech Solutions',
    date: 'Jul – Oct 2025',
    image: './assets/cert-lotus.jpg',
    alt: 'Lotus EasyGo Tech Solutions certificate of project completion',
  },
  {
    title: 'Exploring Machine Learning Algorithms Using Python',
    org: 'Madurai Kamaraj University',
    date: '7 March 2025',
    image: './assets/cert-ml.jpg',
    alt: 'Madurai Kamaraj University workshop certificate on machine learning with Python',
  },
  {
    title: "Innovatera's 1.0 and AI & Industry 4.0",
    org: 'Madurai Kamaraj University, with Sharpened Mind',
    date: '19 December 2024',
    image: './assets/cert-innovatera.jpg',
    alt: "Madurai Kamaraj University workshop certificate on Innovatera's 1.0 and AI & Industry 4.0",
  },
];

export const process = [
  { step: '01', title: 'Understand', desc: 'Break the problem down and work out what the user actually needs.', icon: 'Search' },
  { step: '02', title: 'Learn', desc: 'Pick up the tools and concepts the problem calls for, from docs and practice.', icon: 'BookOpen' },
  { step: '03', title: 'Build', desc: 'Write clean, working Python code in small steps that can be tested.', icon: 'Code2' },
  { step: '04', title: 'Improve', desc: 'Test, fix, refine and keep notes so the next project goes better.', icon: 'RefreshCw' },
];
