import React from 'react';
import { color, font, radius, weight } from './tokens.js';

const tones = {
  green:   { background: color.green, color: '#fff' },
  gold:    { background: color.gold, color: color.navy },
  sky:     { background: color.sky, color: color.navy },
  neutral: { background: color.lightgrey, color: color.darkgrey, border: '1px solid ' + color.borderStrong },
};

/** Status badge. @param {'green'|'gold'|'sky'|'neutral'} tone */
export function Badge({ tone = 'green', style, children, ...rest }) {
  const t = tones[tone] || tones.green;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', fontFamily: font.body,
      fontSize: 12, fontWeight: weight.bold, padding: '5px 12px', borderRadius: radius.pill,
      ...t, ...style,
    }} {...rest}>{children}</span>
  );
}
export default Badge;
