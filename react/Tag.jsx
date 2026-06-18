import React from 'react';
import { color, font, radius, weight } from './tokens.js';

/** Filter tag with a colour dot. @param {string} dotColor */
export function Tag({ dotColor = color.green, style, children, ...rest }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: font.body,
      fontSize: 13, fontWeight: weight.medium, color: color.navy,
      border: '1px solid ' + color.borderStrong, padding: '6px 14px', borderRadius: radius.pill, ...style,
    }} {...rest}>
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: dotColor }} />
      {children}
    </span>
  );
}
export default Tag;
