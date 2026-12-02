import bioennoLogo from '../assets/sponsors/bioenno-power.png';

export type CompetitionId = 'moon-base' | 'arc' | 'fll';

export type Sponsor = {
  name: string;
  href: string;
  logoSrc: string;
  alt: string;
  competition: CompetitionId;
  /** Use dark when the official logo is light-on-transparent. */
  surface?: 'light' | 'dark';
};

export const sponsorSections: { id: CompetitionId; title: string }[] = [
  { id: 'moon-base', title: 'Moon Base' },
  { id: 'arc', title: 'ARC' },
  { id: 'fll', title: 'FIRST LEGO League' },
];

/**
 * Sponsors shown with their competition. Bioenno Power is a Moon Base sponsor.
 * To add one, import its logo and append an object to this list.
 * Set surface to "dark" when the logo file is light-on-transparent.
 */
export const sponsors: Sponsor[] = [
  {
    name: 'Bioenno Power',
    href: 'https://www.bioennopower.com',
    logoSrc: bioennoLogo,
    alt: 'Bioenno Power logo',
    competition: 'moon-base',
    surface: 'dark',
  },
];
