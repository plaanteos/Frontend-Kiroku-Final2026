import React from 'react';
import { Star } from 'lucide-react';

export const RATING_STAR = '★';

export default function RatingStar({ icon = false, className = '' }) {
  if (icon) {
    return <Star aria-hidden="true" className={`rating-star-icon ${className}`} />;
  }
  return <span className="rating-star">{RATING_STAR}</span>;
}
