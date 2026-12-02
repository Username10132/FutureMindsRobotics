import { approvingAdult, teamAdult } from './org';

export type TeamAward = {
  year: string;
  name: string;
};

export type TeamFact = {
  label: string;
  value: string;
};

export type TeamPageData = {
  href: string;
  navLabel: string;
  menuLabel: string;
  navTitle?: string;
  testId: string;
  season: string;
  title: string;
  summary: string;
  overview: string;
  goal: string;
  status: string;
  externalHref?: string;
  externalLabel?: string;
  facts?: TeamFact[];
  awards?: TeamAward[];
  photoSlot?: string;
};

/**
 * Programs shown on the homepage and as their own pages.
 * Append an object to add one. The nav and router both read this list.
 */
export const teams: TeamPageData[] = [
  {
    href: '/first-lego-league',
    navLabel: 'FLL',
    menuLabel: 'FIRST LEGO League',
    testId: 'fll',
    season: '2025–26',
    title: 'FIRST LEGO League',
    summary:
      'We mentor younger students and compete as Team 62281. The project is DeerWatch, an AI deer warning sign, which Hassan presented to Monroe Township officials.',
    overview:
      'We participate in FIRST LEGO League as Team 62281. This is the 2025–26 season. The work includes youth mentoring. The project is DeerWatch, an AI deer warning sign.',
    goal: 'Explain DeerWatch, and the robot that goes with it, so someone outside the team can follow the idea.',
    status:
      'Hassan Zaanoun mentored the team through November 28, 2026. He presented DeerWatch to Monroe Township officials on November 30, 2026.',
    facts: [
      { label: 'Team', value: '62281' },
      { label: 'Season', value: '2025–26' },
      { label: 'Project', value: 'DeerWatch, an AI deer warning sign' },
    ],
    awards: [
      { year: '2023', name: 'Engineering Excellence Award' },
      { year: '2024', name: 'Breakthrough Award' },
      { year: '2025', name: 'Judges Award' },
    ],
  },
  {
    href: '/moon-base',
    navLabel: 'Moon Base',
    menuLabel: 'NASA Moon Base Challenge',
    navTitle: 'NASA Moon Base Challenge 2026–27, High School Division',
    testId: 'moon-base',
    season: '2026–27',
    title: 'NASA Moon Base Challenge',
    summary:
      'High School Division, 2026–27. Our topic is Power Generation and Storage.',
    overview:
      'We participate in the NASA Moon Base Challenge for the 2026–27 season, in the High School Division. Our topic is Power Generation and Storage.',
    goal: 'Work on power generation and storage.',
    status: 'Season in progress.',
    externalHref: 'https://moonbasechallenge.org',
    externalLabel: 'Moon Base Challenge site',
    facts: [
      { label: 'Season', value: '2026–27' },
      { label: 'Division', value: 'High School' },
      { label: 'Topic', value: 'Power Generation and Storage' },
    ],
    photoSlot: 'Notes, a sketch, or a build for the power topic',
  },
  {
    href: '/shell-eco-marathon',
    navLabel: 'Shell',
    menuLabel: 'Shell Eco-marathon',
    navTitle: 'Shell Eco-marathon 2027, Indianapolis Motor Speedway',
    testId: 'shell',
    season: '2027',
    title: 'Shell Eco-marathon',
    summary: '2027, at the Indianapolis Motor Speedway.',
    overview:
      'We participate in the Shell Eco-marathon in 2027 at the Indianapolis Motor Speedway.',
    goal: 'Take a student-built vehicle to the 2027 Shell Eco-marathon at the Indianapolis Motor Speedway.',
    status: 'Season in progress.',
    facts: [
      { label: 'Season', value: '2027' },
      { label: 'Event', value: 'Indianapolis Motor Speedway' },
    ],
    photoSlot: 'The car, or the team working on it',
  },
  {
    href: '/vex',
    navLabel: 'VEX V5',
    menuLabel: 'VEX V5 Robotics',
    testId: 'vex',
    season: 'Season not posted',
    title: 'VEX V5 Robotics',
    summary: 'We participate in VEX V5 Robotics. No season or results are listed here yet.',
    overview:
      'We participate in VEX V5 Robotics. A season, team number, and results are not listed here yet.',
    goal: 'Field a VEX V5 team.',
    status: 'No season or results are listed here yet.',
    photoSlot: 'The VEX V5 robot',
  },
  {
    href: '/arc',
    navLabel: 'ARC',
    menuLabel: 'American Rocketry Challenge',
    navTitle: 'American Rocketry Challenge 2027, Monroe Township, New Jersey',
    testId: 'arc',
    season: '2027',
    title: 'American Rocketry Challenge',
    summary:
      '2027 season. A Monroe Township, New Jersey team of five students, led by Hassan Zaanoun.',
    overview:
      `We participate in the American Rocketry Challenge, also called TARC, for the 2027 season. The team is five students from Monroe Township, New Jersey, led by Hassan Zaanoun. ${teamAdult.name} comes with the team. ${approvingAdult.name} is the parent who approves.`,
    goal: 'Compete in the 2027 American Rocketry Challenge as a five-student team led by Hassan Zaanoun.',
    status: 'Season in progress.',
    externalHref: 'https://www.rocketrychallenge.org/',
    externalLabel: 'American Rocketry Challenge site',
    facts: [
      { label: 'Season', value: '2027' },
      { label: 'Team', value: '5 students' },
      { label: 'Place', value: 'Monroe Township, New Jersey' },
      { label: 'Lead', value: 'Hassan Zaanoun' },
      { label: 'Comes with the team', value: teamAdult.name },
      { label: 'Parent approval', value: approvingAdult.name },
    ],
    photoSlot: 'The rocket, or the team with it',
  },
];

export type NavItem = {
  href: string;
  label: string;
  menuLabel: string;
  testId: string;
  title?: string;
};

export const sponsorsPath = '/sponsors';
export const aboutPath = '/about';
export const contactPath = '/contact';

export const orgNav: NavItem[] = [
  { href: '/', label: 'Home', menuLabel: 'Home', testId: 'home' },
  { href: aboutPath, label: 'About', menuLabel: 'About', testId: 'about' },
  { href: sponsorsPath, label: 'Sponsors', menuLabel: 'Sponsors', testId: 'sponsors' },
  { href: contactPath, label: 'Contact', menuLabel: 'Contact', testId: 'contact' },
];

export const programNav: NavItem[] = teams.map((team) => ({
  href: team.href,
  label: team.navLabel,
  menuLabel: team.menuLabel,
  testId: team.testId,
  title: team.navTitle ?? team.title,
}));
