export const profile = {
  name: 'Erina Mates',
  email: 'mateserina@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/erina-mates-9566b8208/' },
    { label: 'GitHub', href: 'https://github.com/matese0o' },
    { label: 'Credly', href: 'https://www.credly.com/users/erina-kyla-mates' },
  ],
  credly: 'https://www.credly.com/users/erina-kyla-mates',
};
export interface Certificate {
  slug: string; short: string; name: string; issuer: string; when: string; credly: string;
  motif: string; swatch: string; note: string; about: string; covered: string[];
  parts?: { badge: string; name: string; text: string }[];
}
export const certificates: Certificate[] = [
  {
    slug: 'ai-essentials', short: 'AI Essentials', name: 'Google AI Essentials', issuer: 'Google', when: 'Dec 2026', credly: 'af70a520-6acf-406b-8558-3f754b0641a7',
    motif: 'spark', swatch: 'rose', note: 'Responsible use, prompting and evaluating AI tools',
    about: 'The groundwork for using generative AI at work: what these tools are good at, how to prompt them well, and how to spot where they go wrong.',
    covered: ['Prompt engineering', 'Evaluating AI tools', 'Using AI responsibly', 'Recognising AI harms', 'Augmenting tasks with AI', 'Critical thinking'],
  },
  {
    slug: 'cybersecurity', short: 'Cybersecurity', name: 'Junior Cybersecurity Analyst Career Path', issuer: 'Cisco', when: 'Dec 2026', credly: '397e2c32-6c0c-4690-97a0-979fe37fcf2c',
    motif: 'shield', swatch: 'plum', note: 'Network and endpoint defence, common threats, Linux and Windows security',
    about: 'An instructor-led path through defending networks and devices: monitoring for threats, reading security alerts, assessing vulnerabilities and planning for risk.',
    covered: ['Firewalls and access controls', 'Common cyber threats', 'Endpoint protection', 'Network hardening', 'Cloud security', 'Cryptography', 'Linux and Windows security', 'Vulnerability assessment', 'Risk management'],
  },
  {
    slug: 'ai-professional', short: 'AI Professional', name: 'Google AI Professional Certificate', issuer: 'Google', when: 'Aug 2026', credly: '4179fdca-bf06-497b-9087-5db8c087dbf9',
    motif: 'robot', swatch: 'sage', note: 'Eight course badges, 20+ AI-assisted artifacts and a custom AI solution',
    about: 'A full programme on applying AI to everyday work, from research and writing to data analysis and building apps. It ended with a portfolio of more than 20 artifacts and a custom AI solution.',
    covered: ['Prompt engineering', 'Responsible AI', 'Research and insights', 'Data analysis', 'Content creation', 'Building apps with AI'],
    parts: [
      { badge: 'ai-fundamentals', name: 'AI Fundamentals', text: 'Models, prompting, limits and risks' },
      { badge: 'ai-brainstorming', name: 'Brainstorming and Planning', text: 'Turning loose ideas into project plans' },
      { badge: 'ai-research', name: 'Research and Insights', text: 'Summarising and validating sources' },
      { badge: 'ai-writing', name: 'Writing and Communicating', text: 'Adapting a message for its audience' },
      { badge: 'ai-content', name: 'Content Creation', text: 'Images, video and presentations' },
      { badge: 'ai-data', name: 'Data Analysis', text: 'Cleaning, analysing and visualising data' },
      { badge: 'ai-app-building', name: 'App Building', text: 'Web apps for real workflow problems' },
      { badge: 'ai-app-deployment', name: 'App Deployment', text: 'Planning, testing and shipping an app' },
    ],
  },
  {
    slug: 'data-analytics', short: 'Data Analytics', name: 'Google Data Analytics Professional Certificate', issuer: 'Google', when: 'May 2026', credly: '72a3a1a9-4566-4c5e-98cb-69835ab85ff6',
    motif: 'bars', swatch: 'butter', note: 'Nine courses on data preparation, SQL, Tableau and Python',
    about: 'Nine courses that follow a dataset from raw to presented: preparing and cleaning it, querying it with SQL, analysing it, and telling its story in Tableau.',
    covered: ['Data cleaning and validation', 'SQL and databases', 'Spreadsheets', 'Python', 'Tableau', 'Data visualisation', 'Data storytelling', 'Data ethics'],
  },
  {
    slug: 'ccna-switching-routing-wireless', short: 'CCNA 2', name: 'CCNA: Switching, Routing, and Wireless Essentials', issuer: 'Cisco', when: 'Feb 2026', credly: '693d4f3c-2ea0-4c2f-95e9-03e3cde0a6e7',
    motif: 'switch', swatch: 'pink', note: 'LAN switching, IP routing and wireless configuration',
    about: 'The second CCNA course, taught by an instructor with hands-on practice: configuring switches and routers, keeping a network available when links fail, and securing wired and wireless access.',
    covered: ['Switching protocols', 'IP routing', 'Wireless LAN controllers', 'First-hop redundancy', 'High availability', 'Access security'],
  },
  {
    slug: 'ccna-introduction-to-networks', short: 'CCNA 1', name: 'CCNA: Introduction to Networks', issuer: 'Cisco', when: 'May 2025', credly: 'fe013241-5124-48d0-880e-29af70c96ca1',
    motif: 'globe', swatch: 'sky', note: 'Protocols, IP addressing, router and switch basics',
    about: 'The first CCNA course, taught by an instructor: how data moves across a network, how addresses are planned, and how to connect switches, routers and end devices.',
    covered: ['Network fundamentals', 'Ethernet', 'IPv4 and IPv6 addressing', 'IP subnetting', 'Switching basics', 'Security fundamentals'],
  },
];
export const skills = [
  { name: 'Languages', items: 'Java, PHP, Python, TypeScript, JavaScript, Dart, SQL' },
  { name: 'Web and mobile', items: 'React, Flutter, Firebase, HTML, CSS, MySQL' },
  { name: 'Data and AI', items: 'Data cleaning, Tableau, spreadsheets, generative AI' },
  { name: 'Networks', items: 'Switching, routing, wireless and security basics' },
];

/** The two CCNA badges have shorter file names than their pages. */
export const badgeFile = (slug: string) => slug.startsWith('ccna-s') ? 'ccna-srwe' : slug.startsWith('ccna-i') ? 'ccna-itn' : slug;
