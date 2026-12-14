/* Science shorts shown on the site. Add one entry per video; files live in /public/science.
   Videos are 9:16 (the same cut we post to TikTok and Reels), H.264 MP4 with AAC sound, plus a
   poster JPG and a WebVTT captions file. */
export type ScienceVideo = {
  id: string;
  title: string;
  blurb: string;
  src: string;
  poster: string;
  captions?: string;
  seconds: number;
  uploaded: string; // ISO date, for search engines
  /** Where it shows: 'oven' = beside the oven timeline on /science and on oven-baked recipes. */
  slot?: 'oven';
  /** Recipe ids that get this video beside their own timeline, ahead of the general oven video. */
  recipes?: string[];
};

export const SCIENCE_VIDEOS: ScienceVideo[] = [
  {
    id: 'oven-timeline',
    title: 'What happens to a cookie in the oven',
    blurb: 'Butter melts, eggs set, steam lifts, sugar browns. The same hand-offs happen in every bake.',
    src: '/science/oven-cookie.mp4',
    poster: '/science/oven-cookie.jpg',
    captions: '/science/oven-cookie.vtt',
    seconds: 25,
    uploaded: '2026-12-14',
    slot: 'oven',
  },
];

/** The video for the general oven timeline (Science 101). */
export const ovenVideo = () => SCIENCE_VIDEOS.find(v => v.slot === 'oven');

/** The video for a recipe's timeline: its own if it has one, else the general oven video for oven bakes. */
export function videoForRecipe(id: string, heat?: string, perBase?: string) {
  const own = SCIENCE_VIDEOS.find(v => v.recipes?.includes(id));
  if (own) return own;
  const inOven = !heat || heat === 'oven';
  return inOven && perBase !== 'griddle batch' ? ovenVideo() : undefined;
}
