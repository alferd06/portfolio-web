// src/data/projects.js
export const projects = [
  {
    id: 1,
    title: 'Cinema Ticket Booking App',
    icon: 'movie',
    category: 'mobile',
    image: 'https://idjytpueasxiqoemicuw.supabase.co/storage/v1/object/public/portfolio-project-img/cinego_portfolio_showcase.jpeg',
    problem:
      'Exam task: a Flutter movie ticket booking flow using only setState and Navigator arguments.',
    solution:
      'Team-built CineGo. I built the cinema list and detail, ticket purchase, and purchase history screens.',
    impact:
      'A working booking flow, plus practice resolving shared data-model conflicts across teammates.',
    stack: ['Flutter', 'Dart'],
    githubUrl: 'https://github.com/Arsalla-cyber/projek-uas-mobile-computing-MoC3.git',
  },
  {
    id: 2,
    title: 'Student Directory App',
    icon: 'school',
    category: 'mobile',
    image: 'https://idjytpueasxiqoemicuw.supabase.co/storage/v1/object/public/portfolio-project-img/student_directory_app_portfolio_showcase.jpeg',
    problem:
      'Midterm task: keep a student list in sync across three Flutter pages without external state-management packages.',
    solution:
      'Team-built grid, add-student form, and profile page. I built the Add Student page with validation and consent gating.',
    impact:
      'Adds and deletes show instantly, and deletion is blocked when only three students remain.',
    stack: ['Flutter', 'Dart'],
    githubUrl: 'https://github.com/Arsalla-cyber/student-directory-app.git',
  },
  {
    id: 7,
    title: 'DiViLab Health Monitoring App',
    icon: 'monitor_heart',
    category: 'mobile',
    image: 'https://idjytpueasxiqoemicuw.supabase.co/storage/v1/object/public/portfolio-project-img/divilab_portfolio_showcase.jpeg',
    problem:
      'Timed technical test: rebuild a health-monitoring app in Flutter from a given mockup, with a local SQLite database and an external API.',
    solution:
      'Solo-built registration and login, simulated glucose and blood pressure readings saved to SQLite, 7-day history with PDF report export, and a user list fetched from a REST API.',
    impact:
      'A working end-to-end app in one day, plus hands-on practice with async/await, FutureBuilder, and timers. A practice project, not a released product.',
    stack: ['Flutter', 'Dart', 'SQLite', 'REST API'],
    githubUrl: 'https://github.com/alferd06/divilab_app',
  },
  {
    id: 3,
    featured: true,
    title: 'GDP vs. Public Health Indicators',
    icon: 'monitoring',
    category: 'data',
    image: 'https://idjytpueasxiqoemicuw.supabase.co/storage/v1/object/public/portfolio-project-img/BQ1.png',
    problem:
      'Do GDP per capita and health spending explain life expectancy and infant mortality across countries (2013-2023)?',
    solution:
      'Python/pandas ETL into a star schema from four World Bank indicators, analyzed with K-Means and roll-ups.',
    impact:
      'Exploratory: GDP tracks life expectancy strongly; health spending (% of GDP) was a weaker signal than expected.',
    stack: ['Python', 'scikit-learn', 'Pandas', 'Jupyter'],
    githubUrl: 'https://github.com/alferd06/worldbank-health-gdp-datawarehouse.git',
  },
  {
    id: 4,
    title: 'Soil-Based Crop Recommendation',
    icon: 'grass',
    category: 'data',
    image: 'https://idjytpueasxiqoemicuw.supabase.co/storage/v1/object/public/portfolio-project-img/crop-recommendation.png',
    problem:
      'Which crop suits a given soil and climate? A small exercise using N, P, K, temperature, humidity, and rainfall.',
    solution:
      'Random Forest classifier behind a Streamlit app that recommends a crop from those six inputs.',
    impact:
      '99.32% accuracy and a deployed app; a prototype, not a field-ready tool.',
    stack: ['Python', 'scikit-learn', 'Streamlit'],
    githubUrl: 'https://github.com/alferd06/crop-recommendation.git',
  },
  {
    id: 5,
    title: 'Multi-Crop Yield Prediction',
    icon: 'agriculture',
    category: 'data',
    image: 'https://idjytpueasxiqoemicuw.supabase.co/storage/v1/object/public/portfolio-project-img/ga_convergence.png',
    problem:
      'Yield models are usually tested on one crop in one country. Does XGBoost hold up across 101 countries and 10 crops?',
    solution:
      'XGBoost tuned with a custom Genetic Algorithm on 25,932 FAO/World Bank records (1990-2013).',
    impact:
      'R2 rose from 0.9685 to 0.9830 and RMSE fell 26.5%, in about 9 minutes versus an estimated 33 days for grid search.',
    stack: ['Python', 'XGBoost', 'Genetic Algorithm'],
    githubUrl: 'https://docs.google.com/document/d/1n6slCXHqutooGFk4t4EEsQ7FNAduL6Lcc3DwFqL04OU/edit?usp=sharing',
    linkLabel: 'Read report',
  },
  {
    id: 6,
    title: 'Plant Recognition System',
    icon: 'camera',
    category: 'data',
    image: 'https://idjytpueasxiqoemicuw.supabase.co/storage/v1/object/public/portfolio-project-img/plant-classifier.png',
    problem:
      'Seedlings of chili, tomato, and similar crops are hard for beginners to tell apart from weeds like nutsedge.',
    solution:
      'Teachable Machine image classifier in a web page that identifies a plant from a camera shot or uploaded photo.',
    impact:
      'Fairly satisfactory results; a small dataset limited accuracy, so more photos is the next step.',
    stack: ['Teachable Machine', 'Python (Pickle)', 'HTML/JS'],
    githubUrl: 'https://github.com/alferd06/plant-classification-gltask.git',
  },
  {
    id: 8,
    title: 'Gadai Gen Z Admin',
    icon: 'storefront',
    category: 'fullstack',
    image: 'https://idjytpueasxiqoemicuw.supabase.co/storage/v1/object/public/portfolio-project-img/gadai_gen_z_admin_portfolio_showcase.jpeg',
    problem:
      'A pawn business needed to turn item assessments into invoices and keep track of its transactions.',
    solution:
      'Internal web app: item assessment form, PDF invoice, transaction list and detail pages.',
    impact:
      'Deployed and in use by the business.',
    stack: ['Next.js', 'JavaScript', 'Prisma', 'Supabase', 'Vercel'],
    githubUrl: '', // internal app: leave empty, the card shows no link
  },
  {
    id: 10,
    title: 'Gadai Gen Z Landing Page',
    icon: 'web',
    category: 'fullstack',
    image: 'https://idjytpueasxiqoemicuw.supabase.co/storage/v1/object/public/portfolio-project-img/gadaigenz.site_.png',
    problem:
      'Customers needed a clear explanation of how the pawn process and fees work before getting in touch.',
    solution:
      'Public landing page, designed with Google Stitch, that explains the flow and points visitors to WhatsApp and Instagram.',
    impact:
      'First phase of the public web plan, ahead of moving the chat-based process online.',
    stack: ['React', 'Next.js', 'Google Stitch'], // TODO: check the final stack
    githubUrl: 'https://gadaigenz.site', // TODO: add link if public
    linkLabel: 'Go to site',
  },
  {
    id: 9,
    title: 'Backlogify',
    icon: 'sports_esports',
    category: 'fullstack',
    image: 'https://idjytpueasxiqoemicuw.supabase.co/storage/v1/object/public/portfolio-project-img/backlogify_portfolio_showcase.jpeg',
    problem:
      'Players keep buying games while their backlog is still unplayed.',
    solution:
      'Team-built Streamlit dashboard for backlog tracking and purchase decisions. I built Smart Estimate (playtime from HowLongToBeat) and custom thresholds.',
    impact:
      'Semester team project that turns a game library into buy-or-wait guidance.',
    stack: ['Python', 'Streamlit', 'Supabase'],
    githubUrl: 'https://github.com/Levanttt/Backlogify.git', // TODO: add repository link
  },
];