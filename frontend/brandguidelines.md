# Brand Guidelines (Company-neutral)

These standards consolidate color, typography, iconography, data visualization, and SMS guidance into one reference for teams. Values and rules are drawn from internal PDFs provided by the user. 

## 1) Colors
- Primary palette: Navy `#1A3673`, Cyan `#44B8F3`, White `#FFFFFF`, Text Dark Gray `#231E33`. Lead with White, Navy, and Cyan for hero applications; maintain ADA-compliant contrast. citeturn1search3
- Secondary palette: Turquoise `#00BBBA`, Terra Cotta `#E3725F` with defined tints (Medium/Light/Pale). Use secondarily for energy and accents in icons, illustrations, and infographics. citeturn1search3
- Accessible text-only colors: Cyan `#0C7DB6`, Turquoise `#028283`, Terra Cotta `#D04348` (for text over light backgrounds). citeturn1search3
- Do not tint Navy to create its tints; use specified values. Avoid decorative color use and gradients. citeturn1search3

## 2) Typography
- Primary type: Custom Sans; fallback: licensed Arial weights when the primary isn’t available externally. citeturn1search1
- Hierarchy: Headlines/Subheads in Medium weight, Title Case; body copy minimum 9pt (print) / 16px (digital). Prefer flush-left alignment; limit emphasis styles; avoid ALL CAPS except specific design cases. citeturn1search1

## 3) Iconography
- Two kinds: **Categorical** (used larger, more detail) and **Functional** (simple, small, for actions). Use consistent stroke weight; mix soft and hard forms with rounded joints allowed. citeturn3search1
- Color: Categorical icons may use primary/secondary colors; Functional icons should be Navy, Dark Gray, or White. Keep sets to a single color. citeturn3search1
- Sourcing functional icons: Material Design library (SVG/Webfont, CC-BY 4.0). citeturn3search1
- Incorrect use: Don’t use icons in sentences, don’t tint icons over color (use White), don’t mix categorical and functional styles, don’t use inconsistent stroke weights or multiple colors. citeturn3search1

## 4) Data Visualization
- Principles: Less is more; show only essential data. Use primary colors for simple sets; add secondary for complex sets. Ensure contrast and use simple 2D forms; for >2 colors, separate segments with a 1pt white rule. citeturn1search2
- Incorrect use: No random colors; don’t color-code text to match data segments; avoid complex backgrounds; maintain clear hierarchy. citeturn1search2

## 5) SMS Guidance (for platform-neutral campaigns)
- Limit each message to **160 characters** (including spaces, brand ID, opt-out, and URLs). For variable URLs, count using the longest possible URL. citeturn3search2
- Begin with `[Brand Name]:` for identification; maintain conversational, clear tone; avoid overly promotional language. citeturn3search2
- Opt-out language: “Reply HELP for help or STOP to end.” (Legal requirements may vary; first message in a series may include opt-out). citeturn3search2
- URLs: Use `https://`; don’t embed hypertext—show full paths; indicate destination (“Visit…”, “Learn about…”). Shorteners may be used where allowed. Identify PDFs/videos for 508 compliance when linking. citeturn3search2
- Content: Avoid abbreviations unless universal; avoid symbols/emojis; no slang/shorthand; keep reading level appropriate to audience. citeturn3search2
- Compliance: Ensure GSM character set support; route campaigns through required compliance reviews where applicable. citeturn3search2

## 6) Quick Implementation Tips
- Use CSS variables from `brand.css` to theme components.
- Import `brand.json` into apps to configure charts, components, and SMS validators.
- Keep layouts bright/open by using color sparingly and thematically (warm → Terra Cotta; cool → Turquoise). citeturn1search3

---
**File List**
- `brand.json` → machine-readable values and rules
- `brand.css` → variables and utility classes
- `brandguidelines.md` → narrative guidance with citations
