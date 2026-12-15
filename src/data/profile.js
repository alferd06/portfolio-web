// src/data/profile.js
export const profile = {
  name: 'Alwi',
  roles: ['Data Engineer', 'Fullstack Developer', 'Mobile Developer'],
  intro:
    'Computer Science student building data pipelines, web platforms, and mobile apps.',
  photo: '/photo.jpg',
  cv: '/cv.pdf',
};

export const contact = {
  email: 'alwi.perdiansyah@cakrawala.ac.id',
  linkedin: 'https://www.linkedin.com/in/m-alwi-perdiansyah',
  github: 'https://github.com/alferd06', // check this is your profile
  whatsapp: 'https://wa.me/62895405952801',
};

export const experience = [
  {
    role: 'Freelance Fullstack Developer',
    company: 'Gadai Gen Z',
    period: 'Nov 2026 – Present',
    points: [
      'Building an internal web app for item assessment, PDF invoices, and transaction records.',
    ],
  },
  {
    role: 'UI/UX Intern',
    company: 'Rightjet Digital Agency',
    period: 'Jun 2025 – Aug 2025',
    points: [
      'Redesigned a mall app with a Nusantara-inspired look using the design thinking framework, as assigned by my supervisor.',
      'Researched the web designs of malls in Jakarta before starting the redesign.',
    ],
  },
];

export const skills = {
  'Data & ML': ['Python', 'Pandas', 'scikit-learn', 'XGBoost', 'ETL', 'Star schema', 'Streamlit'],
  Web: ['JavaScript', 'React', 'Next.js', 'Node.js', 'FastAPI', 'PostgreSQL'],
  Mobile: ['Flutter', 'Dart', 'SQLite', 'REST API'],
  IoT: ['ESP8266', 'C++'],
};

// pipeline stage -> project ids from projects.js
export const pipeline = {
  Source: [7],
  ETL: [3],
  Warehouse: [3],
  Model: [5, 4, 6],
  App: [8, 10, 9, 1],
};