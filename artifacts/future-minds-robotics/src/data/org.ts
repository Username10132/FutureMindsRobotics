export const donateUrl = 'https://hcb.hackclub.com/donations/start/futureminds-robotics';

export const fiscalSponsorshipUrl = 'https://hackclub.com/fiscal-sponsorship/';

export const sponsorshipDocumentUrl = 'https://drive.google.com/file/d/1JH06jRoQZ1-QV2xn2kgqgk-dA3InNgjV/view';

export const hcbOrgUrl = 'https://hcb.hackclub.com/futureminds-robotics';

export const mission =
  'A New Jersey nonprofit youth STEM program where students build, compete, and lead.';

export const heroFiscalLine =
  'FutureMinds Robotics is a fiscally sponsored project of The Hack Foundation (Hack Club Bank), a 501(c)\u2060(3) nonprofit, EIN 81-2908499.';

export const legalStatus =
  'FutureMinds Robotics is a fiscally sponsored project of The Hack Foundation (Hack Club Bank), a 501(c)\u2060(3) nonprofit, EIN 81-2908499. Donations are made to The Hack Foundation for the benefit of FutureMinds Robotics.';

export const contactEmail = 'robotics.futureminds@gmail.com';

export function composeUrl(subject: string, body = '') {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: contactEmail, su: subject });
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export type AdultOfficer = {
  name: string;
};

export const teamAdult: AdultOfficer = {
  name: 'Somayah Elsamra',
};

export const approvingAdult: AdultOfficer = {
  name: 'Ahmed Zaanoun',
};

export const adultOfficers: readonly AdultOfficer[] = [teamAdult, approvingAdult];

export const placeLine = 'Monroe Township, New Jersey';
