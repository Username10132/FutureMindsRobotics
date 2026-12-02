import bioennoLogo from '../assets/sponsors/bioenno-power.png';

export type Sponsor = {
  name: string;
  href: string;
  logoSrc: string;
  alt: string;
  /** Use dark when the official logo is light-on-transparent. */
  surface?: 'light' | 'dark';
};

/**
 * Sponsors shown on the home page and /sponsors.
 * To add one, import its logo and append an object to this list.
 * Set surface to "dark" when the logo file is light-on-transparent.
 */
export const sponsors: Sponsor[] = [
  {
    name: 'Bioenno Power',
    href: 'https://www.bioennopower.com',
    logoSrc: bioennoLogo,
    alt: 'Bioenno Power logo',
    surface: 'dark',
  },
];
