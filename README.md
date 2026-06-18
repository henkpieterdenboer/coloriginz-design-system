![Coloriginz](assets/logo-lockup-navy.png)

# Coloriginz Design System

> Specialty Flower House — **v1.0.0**
> One source of truth for colour, typography, logo, tokens and components, so
> designers and developers apply the brand consistently from packaging to interface.

This repository ships the system in two interchangeable forms:

| Form | Path | Use it when… |
|------|------|--------------|
| **Design tokens + plain CSS** | `tokens/`, `css/` | Any stack — static sites, Vue, Svelte, plain HTML, emails. |
| **React component library** | `react/` | You build in React and want ready components. |

Both are generated from the same values, so they never drift.

---

## 1 · Design tokens

`tokens/design-tokens.json` is the canonical source — colour, tints, type scale,
spacing, radius and elevation as structured data. Feed it into Style Dictionary,
Figma Tokens, or your own pipeline.

```jsonc
"color": {
  "brand": {
    "navy": { "value": "#1F2B42", "name": "Coloriginz Donkerblauw", "role": "Primair" },
    "gold": { "value": "#C2A25F", "name": "Coloriginz Goud", "role": "Accent" }
  }
}
```

### Brand palette

| Token | Hex | Rol |
|-------|-----|-----|
| `navy` — Donkerblauw | `#1F2B42` | Primair · drager van het merk |
| `gold` — Goud | `#C2A25F` | Accent · warmte & detail |
| `green` — Groen | `#43544C` | Steun |
| `sky` — Lucht | `#BAC8CA` | Steun |
| `mauve` — Mauve | `#BCB5B3` | Steun |
| `lightgrey` — Lichtgrijs | `#F1F2F2` | Neutraal |
| `midgrey` — Middengrijs | `#BBBAB1` | Neutraal |
| `darkgrey` — Donkergrijs | `#3D3935` | Neutraal / tekst |

Every brand colour has tint stops at **100 / 80 / 60 / 40 / 20 / 10 %** (mixed toward white) — see `tokens/design-tokens.json` → `color.tints`.

### Typografie

- **Titels** — Dashiell Fine → web fallback **DM Serif Display** (serif).
- **Copy / UI** — Arboria → web fallback **Hanken Grotesk** (sans). Office/PowerPoint fallback: **Arial**.
- Scale: Display 72 · H1 42 · H2 32 · H3 24 · Body 16 · Small 13 · Label 12.

### Spacing · radius · elevatie

- Spacing volgt een **8-punts ritme**: 4 · 8 · 16 · 24 · 32 · 48 · 64.
- Radius: 6 (sm) · 14 (md) · 24 (lg) · pill.
- Shadow: sm · md · lg · card.

---

## 2 · Plain CSS

```html
<!-- alles-in-één: fonts + tokens + componenten -->
<link rel="stylesheet" href="css/coloriginz.css">
```

Or import the layers separately (tokens first):

```css
@import "css/tokens.css";      /* CSS custom properties: --cz-* */
@import "css/components.css";  /* component classes: .cz-* */
```

```html
<button class="cz-btn">Bestel nu</button>
<button class="cz-btn cz-btn--accent">Accent</button>
<button class="cz-btn cz-btn--secondary">Secundair</button>
<span class="cz-badge cz-badge--gold">Specialty</span>
<input class="cz-input" placeholder="Jouw naam">
```

Use the tokens directly anywhere:

```css
.promo { background: var(--cz-color-navy); color: #fff; padding: var(--cz-space-2xl); border-radius: var(--cz-radius-md); }
```

---

## 3 · React

```jsx
import { Button, Badge, Tag, Card, Field, Input, Toggle, color, space } from '@coloriginz/design-system';

function Example() {
  const [on, setOn] = React.useState(true);
  return (
    <Card pad elevated>
      <Button variant="primary">Bestel nu</Button>
      <Button variant="accent">Accent</Button>
      <Badge tone="gold">Specialty</Badge>
      <Tag dotColor={color.green}>Tulp</Tag>
      <Field label="Naam" hint="Zoals op de levering.">
        <Input placeholder="Jouw naam" />
      </Field>
      <Toggle checked={on} onChange={setOn} />
    </Card>
  );
}
```

Components are self-contained (inline styles from `react/tokens.js`) — no CSS import required. Load the brand fonts once in your `<head>`:

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Hanken+Grotesk:wght@300..800&display=swap" rel="stylesheet">
```

**Components:** `Button` · `Badge` · `Tag` · `Card` · `Field` / `Input` / `Textarea` / `Select` · `Toggle`.

---

## 4 · Logo & assets

`assets/` holds the master logo (light/dark), the wordmark, the botanical mark and the navy lockup. Keep clear space around the mark and never recolour it outside the brand palette.

## 5 · Visual reference

Open `docs/index.html` in a browser for the full living style guide (the page these tokens were extracted from).

---

## Repo structure

```
coloriginz-design-system/
├── tokens/
│   └── design-tokens.json     # canonical values
├── css/
│   ├── tokens.css             # --cz-* custom properties
│   ├── components.css         # .cz-* component classes
│   └── coloriginz.css         # fonts + tokens + components
├── react/
│   ├── tokens.js              # JS token export
│   ├── Button.jsx  Badge.jsx  Tag.jsx
│   ├── Field.jsx   Toggle.jsx Card.jsx
│   └── index.js               # barrel export
├── assets/                    # logos & marks
├── docs/index.html            # living style guide
├── package.json
└── README.md
```

© Coloriginz — Specialty Flower House. Brand assets are proprietary; see LICENSE.
