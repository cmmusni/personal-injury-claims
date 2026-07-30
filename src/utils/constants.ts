export const SITE_NAME = 'Personal Injury Claim';
export const SITE_URL = import.meta.env.SITE_URL || 'https://makeainjuryclaim.co.uk';
export const SITE_TAGLINE = 'Scotland-only personal injury claims';

export const CONTACT_EMAIL = 'hello@makeainjuryclaim.co.uk';
export const CONTACT_PHONE = '0800 000 0000'; // Placeholder

// Primary nav with dropdowns
export const NAV_LINKS = [
  { label: 'How It Works', href: '/how-it-works/' },
  {
    label: 'Claim Types',
    href: '/claim-types/',
    children: [
      { label: 'Road Traffic Accidents', href: '/claim-types/road-traffic-accident-claims/' },
      { label: 'Accidents at Work', href: '/claim-types/accident-at-work-claims/' },
      { label: 'Slips, Trips & Falls', href: '/claim-types/slips-trips-falls-claims/' },
      { label: 'Medical & Clinical Negligence', href: '/claim-types/medical-negligence-claims/' },
      { label: 'Industrial Disease', href: '/claim-types/industrial-disease-claims/' },
      { label: 'Serious & Catastrophic Injury', href: '/claim-types/serious-injury-claims/' },
      { label: 'Fatal Accident Claims', href: '/claim-types/fatal-accident-claims/' },
      { label: 'No Win No Fee', href: '/claim-types/no-win-no-fee-claims-scotland/' },
    ],
  },
  {
    label: 'Locations',
    href: '/locations/',
    children: [
      { label: 'Glasgow', href: '/locations/personal-injury-claims-glasgow/' },
      { label: 'Edinburgh', href: '/locations/personal-injury-claims-edinburgh/' },
      { label: 'Aberdeen', href: '/locations/personal-injury-claims-aberdeen/' },
      { label: 'Dundee', href: '/locations/personal-injury-claims-dundee/' },
      { label: 'Stirling', href: '/locations/personal-injury-claims-stirling/' },
      { label: 'Inverness', href: '/locations/personal-injury-claims-inverness/' },
      { label: 'Perth', href: '/locations/personal-injury-claims-perth/' },
      { label: 'Paisley', href: '/locations/personal-injury-claims-paisley/' },
    ],
  },
  {
    label: 'Guides',
    href: '/guides/',
    children: [
      { label: 'What Claims Are Worth', href: '/guides/personal-injury-compensation-scotland/' },
      { label: 'What to Do After an Accident', href: '/guides/what-to-do-after-an-accident/' },
      { label: 'Time Limits in Scotland', href: '/guides/personal-injury-time-limits-scotland/' },
      { label: 'The Claims Process', href: '/guides/personal-injury-claim-process-scotland/' },
      { label: 'No Win No Fee Explained', href: '/guides/no-win-no-fee-explained-scotland/' },
      { label: 'Will It Affect My Job?', href: '/guides/will-making-a-claim-affect-my-job/' },
    ],
  },
  {
    label: 'About',
    href: '/about/',
    children: [
      { label: 'About Us', href: '/about/' },
      { label: 'Our Partner Firm', href: '/our-partner-firm/' },
      { label: 'How It Works', href: '/how-it-works/' },
    ],
  },
  { label: 'Contact', href: '/contact/' },
] as const;

// Footer columns per spec
export const FOOTER_COLUMNS = {
  claimTypes: {
    title: 'Claim Types',
    links: [
      { label: 'Road Traffic Accidents', href: '/claim-types/road-traffic-accident-claims/' },
      { label: 'Accidents at Work', href: '/claim-types/accident-at-work-claims/' },
      { label: 'Slips, Trips & Falls', href: '/claim-types/slips-trips-falls-claims/' },
      { label: 'Medical Negligence', href: '/claim-types/medical-negligence-claims/' },
      { label: 'Industrial Disease', href: '/claim-types/industrial-disease-claims/' },
      { label: 'Serious Injury', href: '/claim-types/serious-injury-claims/' },
      { label: 'Fatal Accidents', href: '/claim-types/fatal-accident-claims/' },
      { label: 'No Win No Fee', href: '/claim-types/no-win-no-fee-claims-scotland/' },
    ],
  },
  locations: {
    title: 'Locations across Scotland',
    links: [
      { label: 'Glasgow', href: '/locations/personal-injury-claims-glasgow/' },
      { label: 'Edinburgh', href: '/locations/personal-injury-claims-edinburgh/' },
      { label: 'Aberdeen', href: '/locations/personal-injury-claims-aberdeen/' },
      { label: 'Dundee', href: '/locations/personal-injury-claims-dundee/' },
      { label: 'Stirling', href: '/locations/personal-injury-claims-stirling/' },
      { label: 'Inverness', href: '/locations/personal-injury-claims-inverness/' },
      { label: 'All locations', href: '/locations/' },
    ],
  },
  guides: {
    title: 'Guides',
    links: [
      { label: 'What Claims Are Worth', href: '/guides/personal-injury-compensation-scotland/' },
      { label: 'After an Accident', href: '/guides/what-to-do-after-an-accident/' },
      { label: 'Time Limits', href: '/guides/personal-injury-time-limits-scotland/' },
      { label: 'Claims Process', href: '/guides/personal-injury-claim-process-scotland/' },
      { label: 'No Win No Fee', href: '/guides/no-win-no-fee-explained-scotland/' },
      { label: 'All guides', href: '/guides/' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { label: 'About', href: '/about/' },
      { label: 'Our Partner Firm', href: '/our-partner-firm/' },
      { label: 'How It Works', href: '/how-it-works/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
  legal: {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/legal/privacy-policy/' },
      { label: 'Terms of Use', href: '/legal/terms-of-use/' },
      { label: 'Complaints Procedure', href: '/legal/complaints-procedure/' },
      { label: 'Cookie Policy', href: '/legal/cookie-policy/' },
    ],
  },
};

// Legacy export for backwards compat during transition
export const FOOTER_LINKS = {
  claims: FOOTER_COLUMNS.claimTypes.links,
  locations: FOOTER_COLUMNS.locations.links,
  legal: FOOTER_COLUMNS.legal.links,
};

export const INJURY_TYPES = [
  { value: 'road-traffic', label: 'Road traffic accident' },
  { value: 'work', label: 'Accident at work' },
  { value: 'slip-trip-fall', label: 'Slip, trip or fall' },
  { value: 'medical-negligence', label: 'Medical negligence' },
  { value: 'industrial-disease', label: 'Industrial disease' },
  { value: 'serious-injury', label: 'Serious injury' },
  { value: 'fatal-accident', label: 'Fatal accident' },
  { value: 'other', label: 'Other' },
] as const;

export const INJURY_SEVERITY = [
  { value: '', label: 'Please select...' },
  { value: 'no', label: 'No, I wasn\'t injured' },
  { value: 'minor', label: 'Minor (cuts, bruises, soft tissue)' },
  { value: 'moderate', label: 'Moderate (fractures, sprains, whiplash)' },
  { value: 'serious', label: 'Serious or life-changing injuries' },
] as const;

export const HOW_HEARD_OPTIONS = [
  { value: 'search', label: 'Search engine' },
  { value: 'social', label: 'Social media' },
  { value: 'referral', label: 'Friend or family' },
  { value: 'other', label: 'Other' },
] as const;

// Time limit per Prescription and Limitation (Scotland) Act 1973
export const LIMITATION_PERIOD_YEARS = 3;
export const GOVERNING_LAW = 'Scots law';
export const LIMITATION_ACT = 'Prescription and Limitation (Scotland) Act 1973';

// CTA text per tone guide
export const CTA_PRIMARY = 'Check if you can claim';
export const CTA_SECONDARY = 'See how it works';
