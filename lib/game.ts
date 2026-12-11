// Proof It ranks and badges. Crumbs themselves are computed in the database (judge_scores view).
export const RANKS: [number, string, string, string][] = [
  [0, 'Taste Tester', '🥄', 'Post your first verdict to get started'],
  [25, 'Junior Judge', '⚖', 'Unlocks the printable swap chart'],
  [60, 'Crumb Critic', '🧈', 'Early access to new labs, and your recipe votes count double'],
  [120, 'Head Judge', '🎖', 'A free month of Lab Pro'],
  [220, 'Supreme Butter Judge', '👑', 'Your name in the Hall of Judges, and you help name a new recipe'],
  [400, 'Golden Whisk', '✨', 'A gold name on the Top judges board'],
  [650, 'Grand Pâtissier', '🎂', 'Suggest a weekly challenge, and we run the best ones'],
  [1000, 'Butter Legend', '🏆', 'A lifetime spot in the Hall of Judges and the Legend badge'],
];
export const GOLD_AT = 400;
export type Score = { user_id: string; display_name: string | null; crumbs: number; verdicts: number; recipes: number; styles: number; any_swap: boolean; any_blend: boolean; long_notes: number; bake_days?: number; streak_crumbs?: number; current_streak?: number; best_streak?: number };
export const BADGES: [string, string, (s: Score) => boolean][] = [
  ['first', 'First verdict', (s) => s.verdicts >= 1],
  ['swap', 'Swap Scientist', (s) => s.any_swap],
  ['blend', 'Blend Master', (s) => s.any_blend],
  ['explore', 'Texture Explorer', (s) => s.styles >= 3],
  ['all', 'All-Rounder', (s) => s.recipes >= 4],
  ['words', 'Wordsmith', (s) => s.long_notes >= 3],
  ['logger', 'Bake Logger', (s) => (s.bake_days || 0) >= 10],
  ['streak', 'Hot Streak', (s) => (s.best_streak || 0) >= 4],
];
export const rankOf = (p: number) => { let i = 0; RANKS.forEach((r, j) => { if (p >= r[0]) i = j; }); return i; };
export function pointsFor(d: { text: string; sw: boolean; blend: boolean; recipe: string }, ch?: { recipe: string; needs_swap: boolean } | null) {
  const base = 10 + (d.text.length >= 40 ? 5 : 0) + (d.sw ? 5 : 0) + (d.blend ? 5 : 0);
  return ch && ch.recipe === d.recipe && (!ch.needs_swap || d.sw) ? base * 2 : base;
}
