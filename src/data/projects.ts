export interface Shot { file: string; alt: string; caption: string; tall?: boolean }
export interface Project {
  slug: string; name: string; short: string; kind: string; when: string; team: string;
  summary: string; about: string[]; mine: string[]; stack: string[];
  links: { label: string; href: string; live?: boolean }[]; shots: Shot[]; motif: string; swatch: string;
  stepsTitle: string; steps: { title: string; text: string }[];
}

export const projects: Project[] = [
  {
    slug: 'prova', name: 'PROVA', short: 'PROVA', kind: 'Undergraduate thesis', when: 'June 2026 to present', team: 'Thesis team',
    motif: 'matrix', swatch: 'sage',
    // Ongoing thesis: keep this at abstract level. No model details, data, methods or results.
    stepsTitle: 'In brief',
    steps: [
      { title: 'The problem', text: 'Marking shows that an answer is wrong, but rarely why.' },
      { title: 'The idea', text: 'Read the student’s handwritten working, not only the final answer.' },
      { title: 'The aim', text: 'Point to the kind of mistake, so feedback can be more useful.' },
    ],
    summary: 'An ongoing thesis on using AI to read handwritten linear algebra solutions and recognise the kind of mistake a student made.',
    about: [
      'A wrong answer tells a teacher that something went wrong, but not what. PROVA explores whether AI can look at a student’s handwritten working and tell a conceptual error from a procedural or notation one.',
      'It brings together handwriting recognition, language models and maths education.',
    ],
    mine: [
      'Working on the machine learning side of the project with my thesis team',
      'Helping design and build the app that supports the research',
    ],
    stack: ['Python', 'Flutter', 'Machine learning'],
    links: [], shots: [],
  },
  {
    slug: 'goatscape', name: 'Goatscape', short: 'Goatscape', kind: 'Arcade game', when: 'December 2026', team: 'Peakfall Arcade',
    motif: 'goat', swatch: 'sky',
    stepsTitle: 'How it plays',
    steps: [
      { title: 'Dodge', text: 'Rocks, boulders and avalanches fall. Flashing signs show where.' },
      { title: 'Dash', text: 'A short burst of speed that nothing can hit.' },
      { title: 'Grab', text: 'Edelweiss for points, a helmet to block a hit, an hourglass to slow time.' },
      { title: 'Climb', text: 'Pine forest, red cliffs, snowfields, then a starry summit.' },
    ],
    summary: 'A mountain goat, a cliff, and everything the cliff throws at you. Playable in the browser.',
    about: [
      'Goatscape is a pixel-art arcade game written in Java Swing with no game engine. You climb, dash through falling rocks and avalanches, and unlock eight goat skins on the way up through four altitude zones.',
      'It began as an object-oriented programming final project. After submission it gained a website, a browser version and an online high-score board.',
    ],
    mine: [
      'Built the game loop, hazards, pickups, skins and altitude zones',
      'Refactored the code around object-oriented design and covered it with JUnit tests',
      'Brought the desktop game to the browser with CheerpJ and deployed it',
      'Drew up the system documentation, UML diagrams, posters and sticker sheets',
    ],
    stack: ['Java', 'Swing', 'JUnit', 'CheerpJ'],
    links: [{ label: 'Play', href: 'https://goatscape.dcism.org', live: true }, { label: 'Code on GitHub', href: 'https://github.com/matese0o/Goatscape' }],
    shots: [
      { file: 'goat-home', alt: 'Goatscape home screen with the goat skin picker and play button', caption: 'The home screen, with the skin picker.' },
      { file: 'goat-howto', alt: 'Goatscape how to play screen listing the goal, controls, altitude zones, hazards and pickups', caption: 'How to play: the controls, hazards, pickups and altitude zones.' },
      { file: 'goat-play', alt: 'Goatscape gameplay: a white goat on a rocky cliff dodging falling stones', caption: 'Warning signs mark where the next rock will land.' },
      { file: 'goat-avalanche', alt: 'An avalanche crossing the snowfield with one safe gap', caption: 'An avalanche in the snowfields. There is always one safe gap.' },
    ],
  },
  {
    slug: 'osmosis', name: 'OSmosis', short: 'OSmosis', kind: 'CPU scheduling simulator', when: 'December 2026', team: 'Group project',
    motif: 'chip', swatch: 'pink',
    stepsTitle: 'How it works',
    steps: [
      { title: 'Add', text: 'Enter up to ten processes with arrival, burst and priority.' },
      { title: 'Run', text: 'Pick one of eleven algorithms and watch the Gantt chart build.' },
      { title: 'Compare', text: 'See every algorithm’s averages on the same input.' },
      { title: 'Export', text: 'Save the results as CSV, or print them.' },
    ],
    summary: 'Shows how an operating system decides what runs next, one Gantt block at a time.',
    about: [
      'Add up to ten processes, choose one of eleven scheduling algorithms and press Run. OSmosis draws the Gantt chart, fills in turnaround, waiting and response times, and compares the algorithms side by side on the same input.',
      'A guided tour walks new users through the page, and playback steps through the schedule one block at a time.',
    ],
    mine: [
      'Rebuilt the scheduling engine and checked it against hand-computed answers',
      'Built the process form, step-by-step Gantt playback, results table and algorithm comparison',
      'Added input validation, CSV export and the guided tour',
      'Set up automatic deployment to GitHub Pages',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Vitest'],
    links: [{ label: 'Open', href: 'https://osmosissss.github.io/CPU-Simulator/', live: true }, { label: 'Code on GitHub', href: 'https://github.com/OSmosissss/CPU-Simulator' }],
    shots: [
      { file: 'os-gantt', alt: 'OSmosis Gantt chart and results table for Shortest Remaining Time First', caption: 'Shortest Remaining Time First, with its results.' },
      { file: 'os-tour', alt: 'The guided tour highlighting the Gantt chart', caption: 'The guided tour, stopping at the Gantt chart.' },
      { file: 'os-validation', alt: 'Invalid fields marked in red with messages explaining the fix', caption: 'Invalid input says what to fix.' },
    ],
  },
  {
    slug: 'offcourse', name: 'OffCourse', short: 'OffCourse', kind: 'Quiz app', when: 'May 2026', team: 'Team of five',
    motif: 'quiz', swatch: 'butter',
    stepsTitle: 'How it works',
    steps: [
      { title: 'Pick', text: 'Choose a course, then a module.' },
      { title: 'Answer', text: 'Work through the questions against a timer.' },
      { title: 'Check', text: 'See right away whether the answer was correct.' },
      { title: 'Climb', text: 'Recorded scores count towards the leaderboard.' },
    ],
    summary: 'A mobile quiz app for revising by course and module, with instant feedback and a leaderboard.',
    about: [
      'OffCourse lets students pick a course and module, answer against a timer, and see straight away whether they were right. Scores feed a leaderboard, and a practice mode leaves them out.',
      'Admins manage courses, modules and questions from inside the app.',
    ],
    mine: [
      'Built the Quiz Page: questions, timer, answer states and feedback',
      'Built admin screens for managing courses, modules and questions',
      'Refined the module, dashboard and leaderboard screens',
      'Closed security and data gaps after the course ended',
    ],
    stack: ['Flutter', 'Dart', 'Firebase'],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/moniecat/OffCourse' }],
    shots: [
      { file: 'off-quiz', alt: 'OffCourse quiz page with one answer selected', caption: 'The Quiz Page, mid-question.', tall: true },
      { file: 'off-answer', alt: 'OffCourse quiz page showing which answer was correct', caption: 'Feedback arrives as soon as you check.', tall: true },
      { file: 'off-start', alt: 'OffCourse opening screen in yellow with its logo', caption: 'The opening screen.', tall: true },
    ],
  },
  {
    slug: 'washtrack', name: 'WashTrack', short: 'WashTrack', kind: 'Laundry shop system', when: 'December 2025', team: 'Team project',
    motif: 'washer', swatch: 'sky',
    stepsTitle: 'An order’s journey',
    steps: [
      { title: 'Drop off', text: 'Staff log the order, its service and the number of loads.' },
      { title: 'Track', text: 'Its status moves from pending, to ongoing, to completed.' },
      { title: 'Pay', text: 'Full and partial payments show the balance left.' },
      { title: 'Claim', text: 'The order is marked as claimed at pick-up.' },
    ],
    summary: 'Keeps a laundry shop’s orders, payments and pick-ups in one place.',
    about: [
      'WashTrack follows each order from drop-off to claim. Staff can filter by status, payment or handler, look up customers and keep supply counts up to date.',
      'Access depends on the role: only admins and analysts can open analytics, and only admins can manage employee accounts.',
    ],
    mine: [
      'Did all of the front-end development in Svelte',
      'Built the order, customer, supply, employee and analytics screens',
      'Styled the interface, from the dashboard to the forms',
    ],
    stack: ['Svelte', 'Inertia', 'Laravel', 'MySQL'],
    links: [], // Repo is private. Once public: { label: 'Code on GitHub', href: 'https://github.com/matese0o/WashTrack' }
    shots: [
      { file: 'wash-orders', alt: 'WashTrack orders table with filters and sample customers', caption: 'Orders, filtered by status, claim, payment or handler. Sample data.' },
      { file: 'wash-analytics', alt: 'WashTrack analytics page with sales and order totals', caption: 'The analytics page I designed, shown with sample figures.' },
      { file: 'wash-home', alt: 'WashTrack home page with three open washing machines', caption: 'The home page.' },
    ],
  },
  {
    slug: 'j2e', name: 'J2E Healthcare', short: 'J2E', kind: 'Inventory system', when: 'July 2025', team: 'Team project',
    motif: 'box', swatch: 'rose',
    stepsTitle: 'What it manages',
    steps: [
      { title: 'Products', text: 'Stock, prices, SKUs and photos.' },
      { title: 'Categories', text: 'Supplies and equipment, kept in order.' },
      { title: 'Invoices', text: 'Drafts, partial payments and paid invoices.' },
      { title: 'People', text: 'Separate access for owners, admins and employees.' },
    ],
    summary: 'Stock, categories and invoices for a business that sells therapy equipment.',
    about: [
      'J2E Healthcare Trading supplies physical and occupational therapy equipment. This system gives its team one place to look after products, categories, clients and invoices, with separate access for owners, admins and employees.',
    ],
    mine: [
      'Built the screens for adding and editing products',
      'Built the screens for adding and editing categories',
      'Worked on fitting the pages into one shared structure',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'CSS'],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/matese0o/J2E-Healthcare-Trading' }],
    shots: [
      { file: 'j2e-inventory', alt: 'J2E inventory table listing therapy equipment', caption: 'The inventory table. Sample data.' },
      { file: 'j2e-product', alt: 'J2E form for adding a product with an image upload', caption: 'Adding a product.' },
      { file: 'j2e-invoice', alt: 'J2E invoice list with draft, partial and paid statuses', caption: 'Invoices by status. Sample data.' },
    ],
  },
  {
    slug: 'lk-bakery', name: 'LK Bakery', short: 'LK Bakery', kind: 'Bakery website', when: 'May 2025', team: 'Team of four',
    motif: 'bread', swatch: 'butter',
    stepsTitle: 'How it works',
    steps: [
      { title: 'Browse', text: 'Customers see the menu by category.' },
      { title: 'Update', text: 'Staff add, edit or hide items as the menu changes.' },
      { title: 'Organise', text: 'Main and sub categories keep the menu tidy.' },
      { title: 'Control', text: 'Each role gets only the access it needs.' },
    ],
    summary: 'A website for a Cebu bakery, with a menu its staff can update themselves.',
    about: [
      'LK Bakery had no website, so customers kept asking what was on the menu. We interviewed the bakery, then designed a site around its answers: a menu to browse, and a dashboard where staff add, edit and hide items.',
    ],
    mine: [
      'Co-built the responsive customer site and the menu dashboard in a team of four',
      'Worked from a client interview, through wireframes, to a finished site',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'CSS'],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/matese0o/LK-Bakery' }],
    shots: [
      { file: 'lk-home', alt: 'LK Bakery home page with a strawberry croissant and iced coffee', caption: 'The home page.' },
      { file: 'lk-manage', alt: 'LK Bakery admin screen for managing menu items', caption: 'Staff manage the menu here.' },
      { file: 'lk-menu', alt: 'LK Bakery menu page with breads and pastries', caption: 'The menu, by category.' },
    ],
  },
];
