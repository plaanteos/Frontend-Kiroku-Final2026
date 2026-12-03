import React from 'react';
import RatingStar from './RatingStar';

export default function RatingDisplay({
  value, max, icon = false, trailingStar = !icon, iconClassName = '', className = '',
}) {
  return (
    <span className={`rating-display ${icon ? 'inline-flex items-center gap-1' : ''} ${className}`}>
      {icon && <RatingStar icon className={iconClassName} />}
      <span>{value}{max != null && ` / ${max}`}</span>
      {trailingStar && <> <RatingStar /></>}
    </span>
  );
}
