import React from 'react';
import { color, radius } from './tokens.js';

/** Controlled toggle. @param {boolean} checked @param {(v:boolean)=>void} onChange */
export function Toggle({ checked = false, onChange, style, ...rest }) {
  return (
    <button
      type="button" role="switch" aria-checked={checked}
      onClick={() => onChange && onChange(!checked)}
      style={{
        position: 'relative', width: 46, height: 26, border: 'none', borderRadius: radius.pill,
        padding: 0, cursor: 'pointer', transition: 'background .2s ease',
        background: checked ? color.green : color.midgrey, ...style,
      }}
      {...rest}
    >
      <span style={{
        position: 'absolute', top: 3, left: 3, width: 20, height: 20, borderRadius: '50%',
        background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,.3)',
        transition: 'transform .2s ease', transform: checked ? 'translateX(20px)' : 'translateX(0)',
      }} />
    </button>
  );
}
export default Toggle;
