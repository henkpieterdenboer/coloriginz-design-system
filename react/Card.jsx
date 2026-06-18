import React from 'react';
import { color, radius, shadow } from './tokens.js';

/** Surface container. @param {boolean} pad @param {boolean} elevated */
export function Card({ pad = false, elevated = false, style, children, ...rest }) {
  return (
    <div style={{
      background: '#fff', border: '1px solid ' + color.border, borderRadius: radius.md,
      overflow: 'hidden', padding: pad ? 32 : undefined,
      boxShadow: elevated ? shadow.card : undefined, ...style,
    }} {...rest}>{children}</div>
  );
}
export default Card;
