'use strict';

const projects = [
  {
    slug: 'poultry-grading-egg-analytics',
    title: 'Poultry Grading & Egg Analytics',
    eyebrow: 'PRODUCTION SYSTEM · MOBILE + WEB',
    category: 'professional',
    categoryLabel: 'IoT & operations',
    year: '2025 — Present',
    image: '/images/poultry-dashboard.webp',
    imageAlt: 'Clear screenshot of the poultry grading operations dashboard showing filters and performance summary',
    galleryTitle: 'MOBILE APP INTERFACE · BIRD GRADING',
    gallery: [
      { image: '/images/bird-grading-app-weight-capture.jpeg', orientation: 'portrait', label: 'MOBILE APP / WEIGHT CAPTURE', alt: 'Bird Grading mobile app showing the live weight capture screen, bird type selection, standard body weight and grading controls' },
      { image: '/images/bird-grading-app-setup.jpeg', orientation: 'portrait', label: 'MOBILE APP / FARM & FLOCK SETUP', alt: 'Bird Grading mobile app showing farm and shed selection, bird age, bird type, flock details and egg weight setup' }
    ],
    summary: 'A connected poultry operations workflow combining Bluetooth field capture, farm and shed records, grading analytics and reporting.',
    role: 'Application Developer · ABIS Foods and Proteins',
    overview: 'Developed a Flutter-based field application and a web reporting portal for poultry weight-management workflows. The mobile app connects to Bluetooth weighing hardware, associates measurements with farm and shed context, and synchronises records with a PHP/MySQL backend. The wider dashboard supports performance analysis and downloadable reports.',
    challenge: 'Field teams need consistent measurements and traceable records across farms and sheds, while managers need a reliable way to review grading activity and performance.',
    approach: 'Built the Android capture workflow around Bluetooth scale integration, local persistence and authenticated API synchronisation. Added structured farm/shed selection, searchable records, analytics, and PDF/CSV reporting in the web portal.',
    features: [
      'Flutter mobile workflow for Bluetooth-based weight capture',
      'Farm, shed, flock and sample context for records',
      'Local SQLite storage and server synchronisation',
      'PHP REST API with MySQL-backed records',
      'Analytics, flock uniformity and date-wise reporting',
      'PDF and CSV exports for operational review'
    ],
    stack: ['Flutter', 'Dart', 'PHP', 'MySQL', 'SQLite', 'REST APIs', 'Bluetooth HC-05', 'ECharts', 'PDF / CSV'],
    note: 'Professional work developed at ABIS. The source code and operational data are private and are not included in this portfolio.'
  },
  {
    slug: 'bag-weight-monitoring',
    title: 'Bag Weight Monitoring',
    eyebrow: 'PRODUCTION SYSTEM · BLUETOOTH + ANALYTICS',
    category: 'professional',
    categoryLabel: 'IoT & operations',
    year: '2026',
    image: '/images/bag-dashboard.webp',
    imageAlt: 'Clear screenshot of the bag weighing dashboard showing filters, performance cards and analytics charts',
    galleryTitle: 'MOBILE APP INTERFACE · BAG WEIGHING',
    gallery: [
      { image: '/images/bag-weight-app-dashboard.jpeg', orientation: 'portrait', label: 'MOBILE APP / OPERATIONS DASHBOARD', alt: 'Bag Weighing mobile app dashboard showing total bags, average weight, average deviation, R1 to R5 category distribution and recent activity' },
      { image: '/images/bag-weight-app-weighing.jpeg', orientation: 'portrait', label: 'MOBILE APP / LIVE WEIGHING', alt: 'Bag Weighing mobile app showing live scale weight, HC-05 connection, bag details and automatic or manual measurement settings' }
    ],
    summary: 'A Bluetooth-enabled bag weighing application with automated R1–R5 grading, offline records, synchronisation and plant-level analytics.',
    role: 'Application Developer · ABIS Foods and Proteins',
    overview: 'Built a Flutter mobile application for capturing bag weights from Bluetooth-enabled scales and a PHP/MySQL web dashboard for operational reporting. The workflow supports automatic capture and manual stop-and-capture, accept/retake confirmation, grading, offline records and server-generated reports.',
    challenge: 'Plant operators need dependable scale capture and quick feedback on whether each bag is within the configured weight range, even when connectivity is unreliable.',
    approach: 'Integrated the HC-05 Bluetooth serial workflow, persisted measurements locally with SQLite, and added API-based upload/download synchronisation. The dashboard aggregates daily weighing activity, grade distribution, deviation trends and line performance.',
    features: [
      'HC-05 Bluetooth scale connection and live kg readings',
      'Automatic capture and manual stop-and-capture modes',
      'Accept / retake review and R1–R5 classification',
      'SQLite offline records and cloud synchronisation',
      'Dashboard analytics for deviation, tolerance and grade mix',
      'Authenticated PDF and CSV report downloads'
    ],
    stack: ['Flutter', 'Dart', 'PHP', 'MySQL', 'SQLite', 'Bluetooth SPP', 'REST APIs', 'Apache ECharts', 'PDF / CSV'],
    note: 'Professional work developed at ABIS. The portfolio shows selected interface screenshots; internal source code and production access are not distributed.'
  },
  {
    slug: 'hatchery-environment-monitoring',
    title: 'Hatchery Environment Monitoring',
    eyebrow: 'PRODUCTION SYSTEM · SENSOR TELEMETRY',
    category: 'professional',
    categoryLabel: 'IoT & operations',
    year: '2025 — Present',
    image: '/images/hatchery-dashboard.webp',
    imageAlt: 'Hatchery dashboard screenshot showing room layout, hatchers, setter rooms and environmental monitoring sections',
    previewNote: 'Interface screenshot · static portfolio preview',
    summary: 'A Python-based monitoring service for temperature and humidity telemetry, sensor calibration, persistent readings and a live dashboard.',
    role: 'Application Developer · ABIS Foods and Proteins',
    overview: 'Developed a sensor monitoring pipeline that polls environmental sensors over Modbus RTU on an RS-485 serial bus. A Python service processes temperature and relative-humidity readings, derives wet-bulb values, records readings in MySQL and exposes them through a Flask-backed web dashboard.',
    challenge: 'Hatchery environmental conditions need continuous visibility, reliable readings and a clear record of sensor health and calibration activity.',
    approach: 'Implemented serial Modbus polling, retry-aware read/write operations, sensor calibration workflows, SQL persistence and dashboard/reporting interfaces. The service is designed to run unattended as a recoverable background process.',
    features: [
      'Modbus RTU communication over RS-485',
      'Python sensor-polling and processing service',
      'Temperature, relative humidity and derived wet-bulb readings',
      'Calibration offsets and verification records',
      'Flask API with MySQL persistence',
      'Live monitoring interface and report generation'
    ],
    stack: ['Python', 'Flask', 'PyModbus', 'Modbus RTU', 'RS-485', 'MySQL', 'PyMySQL', 'ReportLab', 'JavaScript'],
    note: 'Professional work developed at ABIS. Internal host configuration and database credentials are intentionally excluded.'
  },
  {
    slug: 'environmental-controller-monitoring',
    title: 'Environmental Controller Monitoring',
    eyebrow: 'PRODUCTION SYSTEM · AUTOMATION + EXCEPTIONS',
    category: 'professional',
    categoryLabel: 'IoT & operations',
    year: '2025 — Present',
    image: '/images/controller-dashboard.webp',
    imageAlt: 'Environmental controller dashboard screenshot with live monitoring cards, sensor panels and house snapshot',
    previewNote: 'Interface screenshot · static portfolio preview',
    summary: 'A sensor-connected controller workflow with SQL logging, live status visibility and exception logic for non-standard operating days.',
    role: 'Application Developer · ABIS Foods and Proteins',
    overview: 'Integrated environmental controller readings with a SQL-backed monitoring interface. The system brings sensor information into a dashboard and applies custom exception logic to detect non-matched operating days and adjust controller settings against the standard profile.',
    challenge: 'A fixed operating profile does not always fit every production day. Exceptions need to be recognised consistently and surfaced to the people responsible for the environment.',
    approach: 'Connected temperature and humidity readings to the application layer, persisted the readings and exception state, and implemented conditional logic to identify deviations from the standard profile and apply the corresponding setting adjustments.',
    features: [
      'Temperature and humidity sensor integration',
      'SQL-backed environmental reading history',
      'Live controller status dashboard',
      'Non-matched-day detection logic',
      'Conditional controller-setting adjustments',
      'Operational exception visibility'
    ],
    stack: ['Python', 'PHP', 'SQL', 'Sensor Integration', 'Automation Logic', 'Dashboard UI'],
    note: 'Professional work developed at ABIS. Private configuration and operational telemetry are not included.'
  },
  {
    slug: 'mountains-of-the-world-atlas',
    title: 'Mountains of the World Atlas',
    eyebrow: 'EDUCATIONAL WEBSITE · NODE.JS',
    category: 'education',
    categoryLabel: 'Educational website',
    year: '2026',
    image: '/images/mountain-atlas.webp',
    imageAlt: 'Mountain Atlas homepage with a mountain landscape and editorial learning layout',
    gallery: [{ image: '/images/mountain-detail.webp', orientation: 'landscape', alt: 'A regional atlas article page about the Appalachian Mountains, with a landscape image and structured field notes' }],
    summary: 'A multi-page learning atlas connecting mountain geography, earth science, ecology, wildlife and regional mountain systems.',
    role: 'Independent educational web project',
    liveUrl: 'https://mountains-of-the-world-atlas.vercel.app',
    repoUrl: 'https://github.com/fiyshem/mountains-of-the-world-atlas',
    overview: 'Created a broad mountain knowledge website with a light-first editorial design, responsive navigation, long-form learning pages, a searchable topic library and interactive learning tools.',
    challenge: 'Mountain knowledge spans geology, climate, ecology, landscapes and people. The goal was to organise those subjects into one navigable educational reference.',
    approach: 'Structured the site around topic records, Markdown learning articles, reusable EJS templates and a consistent visual system. Added search, a glossary, an elevation explorer and a quiz to support exploration.',
    features: [
      '66 page records and 61 Markdown learning articles',
      '20 regional mountain-range studies',
      'Searchable topic library and glossary',
      'Interactive elevation explorer and quiz',
      'Responsive side navigation and theme support',
      'Science, ecology, fieldwork and conservation topics'
    ],
    stack: ['Node.js', 'Express', 'EJS', 'Markdown', 'JavaScript', 'HTML', 'CSS', 'Vercel'],
    note: 'An independently published educational project. AI-assisted development tools were used as part of the implementation workflow.'
  },
  {
    slug: 'the-world-of-birds',
    title: 'The World of Birds',
    eyebrow: 'EDUCATIONAL WEBSITE · NODE.JS',
    category: 'education',
    categoryLabel: 'Educational website',
    year: '2026',
    image: '/images/bird-atlas-home.webp',
    imageAlt: 'The World of Birds website homepage featuring a penguin photograph and editorial encyclopedia layout',
    summary: 'A responsive bird encyclopedia exploring species, habitats, migration, ecology and conservation through a searchable learning library.',
    role: 'Independent educational web project',
    liveUrl: 'https://the-world-of-birds-theta.vercel.app',
    repoUrl: 'https://github.com/fiyshem/the-world-of-birds',
    overview: 'Built a multi-page bird learning website with catalogue profiles, learning modules, search and comparison tools. The interface uses a forest-green visual identity and page-specific layouts for reference content.',
    challenge: 'A useful bird reference needs to make species information, habitat context and conservation topics easy to browse without overwhelming the reader.',
    approach: 'Organised the catalogue and learning content into reusable site data and page templates, with responsive navigation, search and comparison features.',
    features: [
      '170 bird catalogue profiles',
      '38 learning modules',
      'Bird science, habitats and migration content',
      'Conservation and field-guide material',
      'Search, responsive navigation and comparison tools',
      'Forest-green visual identity'
    ],
    stack: ['Node.js', 'Express', 'EJS', 'JavaScript', 'HTML', 'CSS', 'Vercel'],
    note: 'An independently published educational project. AI-assisted development tools were used as part of the implementation workflow.'
  },
  {
    slug: 'tree-atlas',
    title: 'The World of Trees',
    eyebrow: 'EDUCATIONAL WEBSITE · NODE.JS',
    category: 'education',
    categoryLabel: 'Educational website',
    year: '2026',
    image: '/images/tree-atlas.webp',
    imageAlt: 'Tree Atlas homepage showing an upward-looking forest canopy image',
    summary: 'A global tree and forest encyclopedia spanning tree biology, identification, forest regions, wildlife and conservation.',
    role: 'Independent educational web project',
    liveUrl: 'https://tree-atlas.vercel.app',
    repoUrl: 'https://github.com/fiyshem/tree-atlas',
    overview: 'Created a connected reference for tree species, forest ecosystems, wildlife and the environmental processes linking them. The site combines a learning library with regional guides and species profiles.',
    challenge: 'Tree knowledge crosses botany, ecology, geography and conservation. The project needed a navigable structure that could connect individual species to wider ecosystems.',
    approach: 'Built reusable Node.js, Express and EJS pages around structured catalogue data and learning content, with validation scripts for catalogue integrity and navigation.',
    features: [
      'Global catalogue validation for 57,596 accepted species records',
      '154 featured tree profiles',
      'Forest-region and wildlife learning guides',
      'Tree biology, identification and conservation topics',
      'Glossary and structured learning chapters',
      'Responsive encyclopedia-style navigation'
    ],
    stack: ['Node.js', 'Express', 'EJS', 'JavaScript', 'HTML', 'CSS', 'JSON', 'Vercel'],
    note: 'An independently published educational project. AI-assisted development tools were used as part of the implementation workflow.'
  },
  {
    slug: 'fruit-atlas',
    title: 'Fruit Atlas',
    eyebrow: 'EDUCATIONAL WEBSITE · NODE.JS',
    category: 'education',
    categoryLabel: 'Educational website',
    year: '2026',
    image: '/images/fruit-atlas.webp',
    imageAlt: 'Fruit Atlas homepage with an editorial plum and gold palette',
    summary: 'A world fruit encyclopedia covering species, cultivars, fruit forms, botany, nutrition, ripening, storage and food culture.',
    role: 'Independent educational web project',
    liveUrl: 'https://fruit-atlas.vercel.app',
    repoUrl: 'https://github.com/fiyshem/fruit-atlas',
    overview: 'Built a multi-page fruit reference with a curated catalogue, learning library and practical tools. The visual design uses a plum-and-gold palette with a responsive sidebar and editorial content layouts.',
    challenge: 'Fruit information is distributed across botany, food science, horticulture and regional food traditions. The atlas brings these learning paths into one structured experience.',
    approach: 'Created reusable catalogue and learning pages with full-text search, type-ahead suggestions, side-by-side comparison, glossary and regional-origin views.',
    features: [
      'Fruit species, cultivars and fruit-form guides',
      'Fruit chemistry and biology learning hub',
      'Nutrition, flavour, cooking and food-safety topics',
      'Full-text search and type-ahead suggestions',
      'Side-by-side comparison and regional-origin overview',
      'Responsive sidebar and expandable footer'
    ],
    stack: ['Node.js', 'Express', 'EJS', 'JavaScript', 'HTML', 'CSS', 'JSON', 'Vercel'],
    note: 'An independently published educational project. AI-assisted development tools were used as part of the implementation workflow.'
  },
  {
    slug: 'vegetable-atlas',
    title: 'Vegetable Atlas',
    eyebrow: 'EDUCATIONAL WEBSITE · NODE.JS',
    category: 'education',
    categoryLabel: 'Educational website',
    year: '2026',
    image: '/images/vegetable-atlas.webp',
    imageAlt: 'Vegetable Atlas homepage with a vegetable market photograph and sage-green editorial layout',
    summary: 'A searchable vegetable encyclopedia combining crop profiles, plant science, growing guidance, food chemistry and sustainability.',
    role: 'Independent educational web project',
    liveUrl: 'https://vegetable-atlas.vercel.app',
    repoUrl: 'https://github.com/fiyshem/vegetable-atlas',
    overview: 'Created a responsive educational atlas that connects crop profiles with vegetable groups, seasonal planting guidance, horticulture and a learning library covering plant biology, nutrition and sustainability.',
    challenge: 'A broad crop reference should make everyday vegetables and specialist crops discoverable while keeping botanical context and growing information easy to understand.',
    approach: 'Structured the site as a searchable catalogue with group collections, crop detail pages, comparison tools, glossary and a collapsible learning-library sidebar.',
    features: [
      'More than 1,500 catalogue entries',
      'Crop profiles, named cultivars and crop-form guides',
      'Vegetable-group collections and comparison tools',
      'Seasonal planting and horticulture learning pages',
      'Plant biology, soil, pests, harvest and sustainability topics',
      'Responsive navigation and searchable learning library'
    ],
    stack: ['Node.js', 'Express', 'EJS', 'JavaScript', 'HTML', 'CSS', 'JSON', 'Vercel'],
    note: 'An independently published educational project. AI-assisted development tools were used as part of the implementation workflow.'
  }
];

function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

module.exports = { projects, getProjectBySlug };
