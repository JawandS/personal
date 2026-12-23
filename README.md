# Shoreline

The production website at [jawand.dev](https://jawand.dev) is served by `server.mjs`. Railway uses the build and start commands in `railway.toml`. Run `node server.mjs` on Node 22+ to preview at http://localhost:3000. Run `node --test server.test.mjs` before publishing.

Edit `site/index.html` and `site/style.css`. Restart the server to inline CSS and compress the page. Use a new filename when replacing a versioned asset. The AVIF backgrounds come from public/nature.webp. The WOFF2 subsets of Newsreader and Source Sans 3 have licenses in site/. Only the public page and its assets are served. Use LinkedIn and GitHub for contact.

The original Next.js project and npm commands remain available below.

# Personal Site

Next.js personal website for Jawand Singh, deployed on Railway. Components from [React Bits](https://reactbits.dev/).

## Color Palette

| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| Deep Blue | `#0A1628` | `10, 22, 40` | Dark backgrounds, headers |
| Electric Blue | `#3B82F6` | `59, 130, 246` | Primary accent, links, buttons |
| Bright Blue | `#60A5FA` | `96, 165, 250` | Hover states, highlights, particles |
| Sky Blue | `#DBEAFE` | `219, 234, 254` | Light accents, borders |
| Slate | `#1E293B` | `30, 41, 59` | Body text |
| Light Grey | `#F1F5F9` | `241, 245, 249` | Background sections |
| White | `#FFFFFF` | `255, 255, 255` | Main background |

### CSS Variables

```css
:root {
  --blue-deep: #0A1628;
  --blue-electric: #3B82F6;
  --blue-bright: #60A5FA;
  --blue-sky: #DBEAFE;
  --text: #1E293B;
  --text-muted: #64748B;
  --background: #FFFFFF;
  --background-alt: #F1F5F9;
}
```
