import React from 'react';
import { color, font, weight } from './tokens.js';

const controlBase = {
  fontFamily: font.body, width: '100%', fontSize: 14, color: color.navy,
  padding: '12px 14px', border: '1.5px solid ' + color.borderStrong,
  borderRadius: 10, background: '#fff', outline: 'none',
  transition: 'border-color .15s ease, box-shadow .15s ease',
};

function useFocusRing() {
  const [focus, setFocus] = React.useState(false);
  const ring = focus ? { borderColor: color.gold, boxShadow: '0 0 0 3px ' + color.focusRing } : null;
  return [ring, { onFocus: () => setFocus(true), onBlur: () => setFocus(false) }];
}

/** Labelled wrapper. */
export function Field({ label, hint, children }) {
  return (
    <label style={{ display: 'block' }}>
      {label && <span style={{ display: 'block', fontFamily: font.body, fontSize: 13, fontWeight: weight.medium, color: color.navy, marginBottom: 8 }}>{label}</span>}
      {children}
      {hint && <span style={{ display: 'block', fontFamily: font.body, fontSize: 12, color: color.textSubtle, marginTop: 7 }}>{hint}</span>}
    </label>
  );
}

export function Input({ style, ...rest }) {
  const [ring, handlers] = useFocusRing();
  return <input style={{ ...controlBase, ...ring, ...style }} {...handlers} {...rest} />;
}

export function Textarea({ style, ...rest }) {
  const [ring, handlers] = useFocusRing();
  return <textarea style={{ ...controlBase, resize: 'vertical', minHeight: 46, ...ring, ...style }} {...handlers} {...rest} />;
}

export function Select({ style, children, ...rest }) {
  const [ring, handlers] = useFocusRing();
  return <select style={{ ...controlBase, appearance: 'none', ...ring, ...style }} {...handlers} {...rest}>{children}</select>;
}
export default Field;
