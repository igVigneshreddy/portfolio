const BASE = import.meta.env.BASE_URL;

export const assetUrl = (path) => `${BASE}${path.replace(/^\/+/, "")}`;

export const PROFILE = {
  name: "Karna Vignesh",
  greeting: "HELLO, I'M",
  designation: "Data Analyst | Developer | Creative Technologist",
  intro:
    "I turn data into meaningful insights and build technology-driven experiences through analytics, programming and interactive 3D development.",
  email: "vigneshreddy139@gmail.com",
  phone: "+91 7736955188",
  location: "Phagwara, Punjab / Cochin, Kerala",
  github: "https://github.com/igVigneshreddy",
  linkedin: "https://www.linkedin.com/in/karnavignesh",
  resumeUrl: assetUrl("karnavignesh_cv_final.pdf"),
  photoUrl: assetUrl("photo.jpg"),
  status: "B.Tech CSE Student · Open to Internships",
};

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_STATS = [
  {
    value: "5★",
    label: "HackerRank MySQL",
    detail: "Gold Badge verified (Jun 2025)",
  },
  {
    value: "6.62",
    label: "B.Tech CSE CGPA",
    detail: "Lovely Professional University",
  },
  {
    value: "4",
    label: "Certifications",
    detail: "freeCodeCamp, HackerRank, E-Box & DataCamp",
  },
  {
    value: "6",
    label: "Featured Projects",
    detail: "Analytics, SQL, AI & 3D Game Dev",
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "analytics",
    title: "Data Analytics",
    subtitle: "Exploring datasets, cleaning noise, and surfacing visual insights",
    accent: "cyan",
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "PySpark",
      "Scikit-Learn",
      "Power BI",
      "Exploratory Data Analysis (EDA)",
      "Data Visualization",
    ],
  },
  {
    id: "database",
    title: "Database Management",
    subtitle: "Designing normalized relational & NoSQL schemas, indexing, and transactions",
    accent: "blue",
    skills: [
      "MySQL",
      "SQL",
      "MongoDB",
      "Relational Databases",
      "NoSQL Databases",
      "Database Design",
      "CRUD Operations",
      "MySQL Workbench",
      "Views, Triggers & Procedures",
    ],
  },
  {
    id: "programming",
    title: "Programming & Development",
    subtitle: "Writing clean application logic, web interfaces, and developer workflows",
    accent: "violet",
    skills: [
      "Python",
      "C++",
      "C#",
      "HTML",
      "CSS",
      "Jupyter Notebook",
      "Git & GitHub",
      "VS Code",
    ],
  },
  {
    id: "creative",
    title: "Game Dev & Creative Tools",
    subtitle: "Crafting optimized 3D environments, custom assets, and interactive mechanics",
    accent: "emerald",
    skills: [
      "Unity",
      "Blender",
      "3D Modelling",
      "Game Mechanics",
      "C# Unity Scripting",
      "Baked Lighting & Occlusion Culling",
    ],
  },
];

export const PROJECTS = [
  {
    id: "student-management-system",
    title: "Student Management System",
    category: "Database & SQL",
    status: "Completed",
    date: "July 2025",
    visualType: "er-schema",
    visualLabel: "Relational Schema Architecture",
    metrics: ["6 Interconnected Tables", "500+ Profiles", "Cascading Integrity"],
    shortOverview:
      "A normalized 6-table relational database architecture managing 500+ student profiles with cascading referential integrity, custom indexing, and automated transactions.",
    problemStatement:
      "Managing high-volume academic records across students, enrollments, courses, attendance, and transactions requires strict normalization and cascading constraints to prevent anomalies.",
    fullDescription:
      "Designed and implemented a structured relational database architecture consisting of 6 interconnected tables enforcing primary/foreign keys to eliminate redundancy. Configured cascading referential integrity constraints and custom indexing across all tables, alongside optimized MySQL CRUD operations, complex conditional joins, and automated transaction management scripts handling 500+ simulated concurrent student profiles.",
    technologies: ["MySQL", "SQL", "Database Design", "Indexing & Transactions", "MySQL Workbench"],
    highlights: [
      "6 interconnected normalized tables with strict primary/foreign key constraints",
      "Cascading referential integrity and custom indexing across all SQL tables",
      "Optimized CRUD operations, conditional joins, and automated transactions for 500+ profiles",
    ],
    features: [
      "6 interconnected normalized relational tables eliminating structural redundancy",
      "Cascading referential integrity constraints for parent-child record consistency",
      "Custom indexing strategy optimizing multi-table conditional joins",
      "Automated transaction management scripts for 500+ simulated concurrent profiles",
      "End-to-end CRUD workflows for enrollment, attendance, and academic records",
    ],
    github: "https://github.com/igVigneshreddy/Student-Management-System-SQL",
    live: null,
  },
  {
    id: "sugarcane-production-visualization",
    title: "Sugarcane Production Visualization",
    category: "Data Analytics",
    status: "Completed",
    date: "April 2025",
    visualType: "sugarcane-chart",
    visualLabel: "EDA & Yield Trend Visualization",
    metrics: ["10,000+ Records", "15% Outliers Cleaned", "8+ Matplotlib Charts"],
    shortOverview:
      "End-to-end Python EDA on 10,000+ agricultural production records, cleaning 15% missing/outlier values and engineering 8+ visual trend charts.",
    problemStatement:
      "Large agricultural datasets contain missing entries, structural inconsistencies, and extreme outliers that obscure regional, seasonal, and yearly yield efficiency.",
    fullDescription:
      "Performed end-to-end Exploratory Data Analysis (EDA) on complex agricultural datasets featuring 10,000+ sugarcane production records. Applied robust Pandas data-cleaning pipelines to handle 15% missing or outlier values, ran NumPy trend and correlation studies across regional, seasonal, and yearly variables, and engineered 8+ high-density Matplotlib visualizations communicating state-wise disparities and yield efficiency.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter Notebook"],
    highlights: [
      "Analyzed 10,000+ production records, cleaning 15% missing or outlier entries",
      "Trend & correlation studies across 3 temporal variables (regional, seasonal, yearly)",
      "Engineered 8+ high-density Matplotlib charts communicating yield efficiency",
    ],
    features: [
      "Pandas preprocessing pipeline cleaning 15% missing values and outliers",
      "NumPy statistical correlation across regional, seasonal, and yearly dimensions",
      "8+ Matplotlib visualizations highlighting state-wise production disparities",
      "Actionable yield efficiency metrics formatted for stakeholder reporting",
    ],
    github: "https://github.com/igVigneshreddy/Sugarcane-analysis",
    live: null,
  },
  {
    id: "survival-horror-game",
    title: "Survival Horror Game (Unity 3D)",
    category: "Game Dev & 3D",
    status: "Completed",
    date: "May 2026",
    visualType: "horror-corridor",
    visualLabel: "Unity 3D & Blender Environment",
    metrics: ["10+ Mechanics", "50+ Low-Poly Assets", "Occlusion Culling"],
    shortOverview:
      "First-person survival horror game in Unity implementing 10+ interactive C# mechanics, 50+ low-poly 3D assets, baked static lighting, and occlusion culling.",
    problemStatement:
      "Atmospheric multi-room 3D horror environments demand responsive first-person interaction while maintaining stable frame rates across dense geometry and lighting.",
    fullDescription:
      "Designed and programmed a first-person survival horror game in Unity, implementing 10+ interactive gameplay mechanics (inventory, physics triggers, raycasting) with object-oriented C# behaviors. Constructed multi-room environments using 50+ low-poly 3D assets modeled and configured with Blender, implementing baked static lighting and occlusion culling pipelines to significantly reduce runtime rendering overhead.",
    technologies: ["Unity", "C#", "Blender", "3D Modelling", "Level Optimization"],
    highlights: [
      "10+ interactive gameplay mechanics: inventory, physics triggers, and raycasting",
      "Multi-room environments built with 50+ low-poly 3D assets and baked lighting",
      "Occlusion culling pipeline & profiling sessions for stable runtime frame rates",
    ],
    features: [
      "Object-oriented C# architecture for 10+ interactive first-person mechanics",
      "50+ configured low-poly 3D assets across multi-room horror environments",
      "Baked static lighting and occlusion culling to minimize draw-call overhead",
      "Iterative performance profiling and real-time player camera interaction tuning",
    ],
    github: "https://github.com/igVigneshreddy/Horror-Hallway-project-made-in-blender",
    live: null,
  },
  {
    id: "ai-esports-chatbot",
    title: "AI E-Sports Chatbot",
    category: "AI & NLP",
    status: "Completed",
    date: "April 2025",
    visualType: "esports-chat",
    visualLabel: "Tactical Coaching Interface",
    metrics: ["Zephyr-7b-beta", "Real-Time NLP", "Flask Proxy API"],
    shortOverview:
      "An AI-powered gaming assistant delivering strategy suggestions, character recommendations, and optimal weapon guidance tailored to player queries.",
    problemStatement:
      "Competitive players often sift through fragmented guides for character picks, weapon loadouts, and situational tactics instead of getting fast, context-aware recommendations.",
    fullDescription:
      "Developed an AI esports coaching chatbot backed by Python, NLP query interpretation, and a Flask inference pipeline connected to the Hugging Face Zephyr-7b-beta model. Delivers real-time strategy suggestions, character recommendations, and weapon choices through an interactive gaming-inspired interface.",
    technologies: ["Python", "NLP", "Flask", "Scikit-Learn", "Hugging Face API"],
    highlights: [
      "Real-time game strategy, character, and weapon loadout recommendations",
      "NLP-driven query interpretation with Flask & Hugging Face integration",
      "Interactive, responsive chat interface tailored for esports scenarios",
    ],
    features: [
      "Context-aware tactical coaching across competitive game scenarios",
      "Character synergy and optimal weapon selection guidance",
      "Python Flask backend proxying Hugging Face Zephyr-7b-beta completions",
      "Responsive dark-themed chat UI with live typing feedback",
    ],
    github: "https://github.com/igVigneshreddy/AI-Esports-Project",
    live: null,
  },
  {
    id: "silent-world-web",
    title: "Silent World Web",
    category: "Game Dev & 3D",
    status: "Playable · WebGL",
    date: "Unity Play Release",
    visualType: "sonar-world",
    visualLabel: "Sonar Echolocation WebGL Build",
    gameplayGif: assetUrl("silent-world-gameplay.gif"),
    metrics: ["Sonar Navigation", "WebGL Build", "Playable Live"],
    shortOverview:
      "A 3D survival game concept built in Unity around echolocation and sonar-based navigation.",
    problemStatement:
      "Traditional survival games rely heavily on visual cues; Silent World Web explores how sound waves and sonar pulses can serve as the primary spatial navigation mechanic directly in the browser via WebGL.",
    fullDescription:
      "A 3D survival game concept built in Unity and deployed to WebGL on Unity Play around echolocation and sonar-based navigation. Players emit acoustic pulses to reveal low-visibility 3D environments modeled in Blender, navigate spatial obstacles through sound feedback, and experience atmospheric survival gameplay right in the browser.",
    technologies: ["Unity", "C#", "Blender", "WebGL"],
    highlights: [
      "Playable browser build hosted live on Unity Play via WebGL",
      "Sonar-pulse echolocation mechanics for navigating dark 3D spaces",
      "Custom 3D environments modeled in Blender and scripted in C#",
    ],
    features: [
      "Directional sonar & echolocation spatial feedback mechanics",
      "3D low-visibility environment modeled in Blender and staged in Unity",
      "Object-oriented C# player controller and acoustic navigation systems",
      "Optimized WebGL build playable directly in the browser on Unity Play",
    ],
    github: "https://github.com/igVigneshreddy/Silent-World-Web",
    live: "https://play.unity.com/en/games/b668dce4-d912-4a33-9831-1241648dd8e8/silent-world-web",
    liveLabel: "Play on Unity Play",
  },
  {
    id: "fifa-world-cup-dashboard",
    title: "FIFA World Cup Analytics Dashboard",
    category: "Data Analytics",
    status: "Completed",
    date: "July 2025",
    visualType: "fifa-dashboard",
    visualLabel: "Power BI Star Schema & Metrics",
    metrics: ["1930–2022 History", "DAX Star Schema", "Power BI"],
    shortOverview:
      "Historical FIFA World Cup (1930–2022) analytics dashboard built in Power BI with DAX measures and star-schema modeling.",
    problemStatement:
      "Nearly a century of World Cup match logs span multiple tables and eras, requiring clean data modeling to compare national teams consistently.",
    fullDescription:
      "An end-to-end Power BI analytics dashboard compiling FIFA World Cup matches and tournaments from 1930 to 2022. Built a normalized star schema, transformed raw tables via Power Query, and authored DAX measures to analyze title counts, goal distributions, and win-draw-loss ratios.",
    technologies: ["Power BI", "DAX", "Power Query", "Data Modeling"],
    highlights: [
      "Interactive tournament and era filtering across 1930–2022 match history",
      "Custom DAX measures for win rates, goal averages, and title counts",
      "Normalized multi-table star schema built with Power Query",
    ],
    features: [
      "Interactive tournament and team slicer panels",
      "Calculated win-rate and goal-average DAX KPIs",
      "Attacking vs. defensive team comparisons",
      "Normalized star-schema relationships",
    ],
    github: "https://github.com/igVigneshreddy/Football-Analytics-Dashboard",
    live: null,
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Technology — Computer Science & Engineering",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    period: "August 2023 – Present",
    metric: "CGPA: 6.62",
    current: true,
    details:
      "Currently pursuing B.Tech in CSE with focus on relational & NoSQL databases, Python data analytics, PySpark, and interactive 3D/Unity game development.",
    coursework: [
      "Database Management Systems",
      "Python & Exploratory Data Analysis",
      "Data Structures & Algorithms",
      "Software Engineering",
    ],
  },
  {
    degree: "Intermediate (Class XII)",
    institution: "Cochin Public School",
    location: "Thrikakkara, Cochin",
    period: "June 2021 – March 2023",
    metric: "Percentage: 72%",
    current: false,
    details:
      "Completed higher secondary education with specialization in Science, Mathematics, and Computer Science.",
    coursework: ["Mathematics", "Computer Science", "Physics"],
  },
  {
    degree: "Matriculation (Class X)",
    institution: "Cochin Public School",
    location: "Thrikakkara, Cochin",
    period: "June 2019 – March 2021",
    metric: "Percentage: 74%",
    current: false,
    details:
      "Completed secondary schooling with strong foundations in mathematics and computer applications.",
    coursework: ["General Sciences", "Mathematics", "Computer Applications"],
  },
];

export const CERTIFICATIONS = [
  {
    id: "freecodecamp-python-data",
    title: "Data Analysis with Python",
    provider: "freeCodeCamp",
    date: "Apr 2026",
    credentialId: "freeCodeCamp Certification",
    image: null,
    summary:
      "Certification covering Python data analysis workflows with NumPy, Pandas, Matplotlib, data cleaning, and statistical visualization.",
    badge: "Verified Certification",
  },
  {
    id: "hackerrank-sql-suite",
    title: "MySQL Basic, Intermediate & Advanced",
    provider: "HackerRank",
    date: "17 Jun 2025",
    credentialId: "ID: D89A4C44918B",
    image: assetUrl("hackerrank.png"),
    summary:
      "Passed HackerRank SQL assessments spanning basic queries, intermediate joins/aggregations, and advanced relational querying.",
    badge: "Verified Assessment",
  },
  {
    id: "ebox-mysql-complete",
    title: "The Complete MySQL Developer Course",
    provider: "E-Box (Amphisoft)",
    date: "Jun 2025 – Jul 2025",
    credentialId: "E-Box Certification",
    image: assetUrl("ebox.png"),
    summary:
      "Hands-on training in database normalization, multi-table schemas, joins, subqueries, indexing, views, triggers, stored procedures, and transaction control.",
    badge: "Coursework & Training",
  },
  {
    id: "datacamp-intro-sql",
    title: "Introduction to SQL",
    provider: "DataCamp",
    date: "20 Feb 2026",
    credentialId: "#72,391",
    image: assetUrl("datacamp.png"),
    summary:
      "Statement of Accomplishment covering relational database querying fundamentals, filtering, and structured data aggregation.",
    badge: "Statement of Accomplishment",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "5-Star Rating & Gold Badge in MySQL",
    provider: "HackerRank",
    date: "Jun 2025",
    description:
      "Earned the Gold Badge and 5-star proficiency rating in MySQL problem solving on HackerRank.",
  },
  {
    title: "SQL Basics Foundations",
    provider: "Codecademy & DataCamp",
    date: "Feb 2026",
    description:
      "Completed structured SQL fundamentals tracks across both Codecademy and DataCamp platforms.",
  },
];

export const INTERESTS = [
  {
    title: "Data Visualization & BI",
    description:
      "Transforming raw tables into clear visual narratives using Python, Matplotlib, PySpark, and Power BI.",
    icon: "chart",
    accent: "cyan",
  },
  {
    title: "Game Development",
    description:
      "Designing atmospheric mechanics and experimental gameplay systems such as survival horror and sonar navigation.",
    icon: "gamepad",
    accent: "violet",
  },
  {
    title: "3D Modelling & Blender",
    description:
      "Sculpting low-poly architectural environments, props, and UV-mapped meshes ready for real-time engines.",
    icon: "cube",
    accent: "blue",
  },
  {
    title: "Unity & Interactive Worlds",
    description:
      "Bringing 3D assets to life with C# controllers, baked lighting, occlusion culling, and spatial triggers.",
    icon: "layers",
    accent: "emerald",
  },
];
