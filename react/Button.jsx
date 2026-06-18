import React from 'react';
import { color, font, radius, weight } from './tokens.js';

const sizes = {
  sm: { fontSize: 12, padding: '8px 16px' },
  md: { fontSize: 14, padding: '12px 24px' },
  lg: { fontSize: 16, padding: '15px 30px' },
};

const variants = {
  primary:   { background: color.navy, color: '#fff', hover: color.navyHover },
  accent:    { background: color.gold, color: color.navy, hover: color.goldHover },
  secondary: { background: 'transparent', color: color.navy, border: '1.5px solid ' + color.navy, hover: color.navy, hoverColor: '#fff' },
  text:      { background: 'transparent', color: color.navy, hover: 'transparent', hoverColor: color.gold },
};

/**
 * Coloriginz Button.
 * @param {'primary'|'accent'|'secondary'|'text'} variant
 * @param {'sm'|'md'|'lg'} size
 */
export function Button({ variant = 'primary', size = 'md', block = false, disabled = false, style, children, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;
  const base = {
    fontFamily: font.body, fontWeight: weight.bold, lineHeight: 1,
    fontSize: s.fontSize, padding: variant === 'secondary' ? '11px 23px' : s.padding,
    borderRadius: radius.pill, border: v.border || 'none', cursor: disabled ? 'not-allowed' : 'pointer',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    width: block ? '100%' : undefined,
    transition: 'background .18s ease, color .18s ease',
    background: disabled ? color.border : (hover && !disabled ? v.hover : v.background),
    color: disabled ? '#A9A9A1' : (hover && v.hoverColor ? v.hoverColor : v.color),
    ...style,
  };
  return (
    <button
      style={base} disabled={disabled}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      {...rest}
    >{children}</button>
  );
}
export default Button;
