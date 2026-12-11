// Butter Judgment's social profiles. Add each new one here: it appears in the footer and in the Organization schema.
export const SOCIAL: { k: string; label: string; url: string }[] = [
  { k: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/butterjudgment' },
  { k: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/butterjudgment' },
  { k: 'threads', label: 'Threads', url: 'https://www.threads.com/@butterjudgment' },
];
export const SAME_AS = SOCIAL.map(s => s.url);
