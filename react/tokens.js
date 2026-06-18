// Coloriginz Design System — JS tokens (v1.0.0)
// Mirror of tokens/design-tokens.json for use in React/JS.

export const color = {
  navy: '#1F2B42', gold: '#C2A25F', green: '#43544C', sky: '#BAC8CA',
  mauve: '#BCB5B3', lightgrey: '#F1F2F2', midgrey: '#BBBAB1', darkgrey: '#3D3935',
  // semantic
  text: '#3D3935', textHeading: '#1F2B42', textMuted: '#6E6E68', textSubtle: '#9A9A90', textInverse: '#FFFFFF',
  surface: '#FFFFFF', surfaceSoft: '#FBFBF9', surfaceMuted: '#F1F2F2', surfaceInverse: '#1F2B42',
  border: '#E6E6E0', borderStrong: '#DEDED8', borderSubtle: '#EFEFEA',
  focusRing: 'rgba(194,162,95,0.18)',
  navyHover: '#16203a', goldHover: '#b08f49',
};

export const tints = {
  navy:      { 100:'#1F2B42',80:'#4C5568',60:'#79808E',40:'#A5AAB3',20:'#D2D5D9',10:'#E9EAEC' },
  gold:      { 100:'#C2A25F',80:'#CEB57F',60:'#DAC79F',40:'#E7DABF',20:'#F3ECDF',10:'#F9F6EF' },
  green:     { 100:'#43544C',80:'#697670',60:'#8E9894',40:'#B4BBB7',20:'#D9DDDB',10:'#ECEEED' },
  sky:       { 100:'#BAC8CA',80:'#C8D3D5',60:'#D6DEDF',40:'#E3E9EA',20:'#F1F4F4',10:'#F8FAFA' },
  mauve:     { 100:'#BCB5B3',80:'#C9C4C2',60:'#D7D3D1',40:'#E4E1E1',20:'#F2F0F0',10:'#F8F8F7' },
  lightgrey: { 100:'#F1F2F2',80:'#F4F5F5',60:'#F7F7F7',40:'#F9FAFA',20:'#FCFCFC',10:'#FEFEFE' },
  midgrey:   { 100:'#BBBAB1',80:'#C9C8C1',60:'#D6D6D0',40:'#E4E3E0',20:'#F1F1EF',10:'#F8F8F7' },
  darkgrey:  { 100:'#3D3935',80:'#64615D',60:'#8B8886',40:'#B1B0AE',20:'#D8D7D7',10:'#ECEBEB' },
};

export const font = {
  heading: "'DM Serif Display', Georgia, 'Times New Roman', serif",
  body: "'Hanken Grotesk', system-ui, Arial, sans-serif",
};

export const fontSize = { display:'72px', h1:'42px', h2:'32px', h3:'24px', body:'16px', small:'13px', label:'12px' };
export const weight = { light:300, book:400, medium:500, bold:700, black:800 };
export const space = { xs:'4px', sm:'8px', md:'16px', lg:'24px', xl:'32px', '2xl':'48px', '3xl':'64px' };
export const radius = { sm:'6px', md:'14px', lg:'24px', pill:'999px' };
export const shadow = {
  sm:'0 1px 2px rgba(0,0,0,0.12)', md:'0 8px 22px rgba(0,0,0,0.10)',
  lg:'0 14px 34px rgba(0,0,0,0.28)', card:'0 12px 30px rgba(31,43,66,0.16)',
};

export default { color, tints, font, fontSize, weight, space, radius, shadow };
