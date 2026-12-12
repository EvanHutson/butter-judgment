'use client';
import { useRating } from '@/lib/useRatings';

/** "★ 4.8 (12)" next to a recipe name, once it has verdicts. Renders nothing before that. */
export default function RatingBadge({ id }: { id: string }) {
  const r = useRating(id);
  if (!r) return null;
  return <span className="rbadge" aria-label={`Rated ${r.avg_stars.toFixed(1)} out of 5 from ${r.review_count} verdict${r.review_count > 1 ? 's' : ''}`}><b aria-hidden="true">★</b> {r.avg_stars.toFixed(1)} <small aria-hidden="true">({r.review_count})</small></span>;
}
