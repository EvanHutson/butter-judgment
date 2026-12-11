// Butter Judgment's social profiles. Add each new one here: it appears in the footer and in the Organization schema.
export const SOCIAL: { k: string; label: string; url: string }[] = [
  { k: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/butterjudgment' },
  { k: 'pinterest', label: 'Pinterest', url: 'https://www.pinterest.com/butterjudgment' },
  { k: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/butterjudgment' },
  { k: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@butter.judgment' },
  { k: 'threads', label: 'Threads', url: 'https://www.threads.com/@butterjudgment' },
  { k: 'x', label: 'X', url: 'https://x.com/butterjudgment' },
  { k: 'reddit', label: 'Reddit', url: 'https://www.reddit.com/user/ButterJudgment' },
];
export const SAME_AS = SOCIAL.map(s => s.url);
