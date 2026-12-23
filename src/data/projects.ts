export interface Shot { file: string; alt: string; title: string; text: string; tall?: boolean }
export interface Project {
  slug: string; name: string; short: string; kind: string; when: string; team: string;
  summary: string; about: string[]; mine: string[]; stack: string[];
  links: { label: string; href: string; live?: boolean }[]; shots: Shot[]; motif: string; swatch: string;
  note?: string; stepsTitle: string; steps: { title: string; text: string }[];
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
      'Refactored the code around object-oriented design and covered it with 61 JUnit tests',
      'Brought the desktop game to the browser with CheerpJ and deployed it',
      'Drew up the system documentation, UML diagrams, posters and sticker sheets',
    ],
    stack: ['Java', 'Swing', 'JUnit', 'CheerpJ'],
    links: [{ label: 'Play', href: 'https://goatscape.dcism.org', live: true }, { label: 'Code on GitHub', href: 'https://github.com/matese0o/Goatscape' }],
    shots: [
      { file: 'goat-home', alt: 'Goatscape home screen with the goat skin picker and play button', title: 'Home screen', text: 'Pick one of eight goat skins, check your best climb and start. Each skin unlocks by reaching a goal in the game.' },
      { file: 'goat-howto', alt: 'Goatscape how to play screen listing the goal, controls, altitude zones, hazards and pickups', title: 'How to play', text: 'One page covers the controls, the four altitude zones, every hazard and every pickup.' },
      { file: 'goat-play', alt: 'Goatscape gameplay: a white goat on a rocky cliff dodging falling stones', title: 'The climb', text: 'Warning signs mark where the next rock will land. The panel in the corner tracks score, altitude, hearts and dash.' },
      { file: 'goat-roar', alt: 'Goatscape red cliffs with the message The mountain roars, brace yourself', title: 'Mountain Rage', text: 'A meter fills as you climb. When it is full, the mountain roars and throws rocks from every side.' },
      { file: 'goat-avalanche', alt: 'An avalanche crossing the snowfield with one safe gap', title: 'Avalanche', text: 'In the snowfields a wall of snow crosses the whole cliff. There is always one safe gap to find.' },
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
      { file: 'os-gantt', alt: 'OSmosis Gantt chart and results table for Shortest Remaining Time First', title: 'Gantt chart and results', text: 'Playback steps through the schedule block by block. The table below shows each process’s times, with the averages worked out in full.' },
      { file: 'os-setup', alt: 'OSmosis setup panel with five processes and the algorithm menu', title: 'Setting up a run', text: 'Type processes in, load a sample or randomise them, then choose an algorithm. A short note explains how each one behaves.' },
      { file: 'os-compare', alt: 'OSmosis table comparing the average times of each scheduling algorithm', title: 'Comparing algorithms', text: 'The same input runs through every algorithm at once, and the lowest average waiting time is highlighted.' },
      { file: 'os-tour', alt: 'The OSmosis guided tour highlighting the Gantt chart', title: 'Guided tour', text: 'Twelve short steps introduce the page to someone seeing it for the first time.' },
      { file: 'os-validation', alt: 'OSmosis marking empty fields in red with messages explaining the fix', title: 'Clear error messages', text: 'Each problem is named, marked in red in the table and explained, so it is easy to fix.' },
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
    note: 'Screens show sample courses and names.',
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
      { file: 'off-home', alt: 'OffCourse home screen with three courses and a list of modules', title: 'Home', text: 'Choose a course, then a module.', tall: true },
      { file: 'off-quiz', alt: 'OffCourse quiz page with one answer selected', title: 'Quiz Page', text: 'One question at a time, with a timer and a progress bar.', tall: true },
      { file: 'off-answer', alt: 'OffCourse quiz page showing which answer was correct', title: 'Feedback', text: 'The right answer shows as soon as you check.', tall: true },
      { file: 'off-leaderboard', alt: 'OffCourse leaderboard with a podium for the top three students', title: 'Leaderboard', text: 'The top ten scores for each module. Faster times break a tie.', tall: true },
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
    note: 'Customers, orders and figures shown are samples.',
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
      { file: 'wash-orders', alt: 'WashTrack orders table with filters and sample customers', title: 'Orders', text: 'Every order in one table, with its status, balance, due date and whether it has been claimed. Filters narrow it by status, claim, payment or handler.' },
      { file: 'wash-view', alt: 'WashTrack page for one order showing its status, total and remaining balance', title: 'One order', text: 'Staff open an order to see its service, load and balance, and to change its status.' },
      { file: 'wash-analytics', alt: 'WashTrack analytics page with sales and order totals', title: 'Analytics', text: 'Sales, collections and unpaid balances at a glance. Shown with sample figures.' },
      { file: 'wash-supplies', alt: 'WashTrack supplies table with quantities and edit buttons', title: 'Supplies', text: 'Detergent, bleach and bags, each with a count that staff can update.' },
      { file: 'wash-home', alt: 'WashTrack home page with three open washing machines', title: 'Home page', text: 'Three washing machines set the tone before the tables begin.' },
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
    note: 'Products and figures shown are samples.',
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
      { file: 'j2e-inventory', alt: 'J2E inventory table listing therapy equipment', title: 'Inventory', text: 'Each product with its photo, SKU, quantity, price and category.' },
      { file: 'j2e-product', alt: 'J2E form for adding a product with an image upload', title: 'Adding a product', text: 'One of the forms I built. Required fields are marked, and the photo sits beside the details.' },
      { file: 'j2e-home', alt: 'J2E home page with totals for products, sales and pending invoices', title: 'Home page', text: 'Total products, the day’s sales and pending invoices, visible right after signing in.' },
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
    summary: 'A website for a Metro Cebu bakery, with a menu its staff can update themselves.',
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
      { file: 'lk-manage', alt: 'LK Bakery admin screen for managing menu items', title: 'Managing the menu', text: 'Staff add, edit or hide each item from here, and customers see the change on the menu.' },
      { file: 'lk-home', alt: 'LK Bakery home page with a strawberry croissant and iced coffee', title: 'Home page', text: 'A first look at the bakery, with one clear step to the menu.' },
      { file: 'lk-menu', alt: 'LK Bakery menu page with pastries and coffee', title: 'The menu', text: 'Breads, pastries and drinks grouped by category. Hovering over an item shows its description and price.' },
    ],
  },
];
