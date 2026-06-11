# Drape in a Minute — Interactive Saree Showcase

A full-screen React + TypeScript interactive layout inspired by [Drape in a Minute Sarees](https://www.drapeinaminutesarees.com/).

## Design
- **Primary colour**: `#254f30` (deep forest green)
- **Accent**: `#c9a84c` (antique gold)
- **Fonts**: Cormorant Garamond (display) + Jost (UI)
- **Two expandable panels**: Pre-Draped Sarees & The Slow Drape
- **Smooth flex-based animation** on panel expand/collapse

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
```

## Project Structure

```
src/
  components/
    Header.tsx                 # Fixed top navigation
    Panel.tsx                  # Expandable panel with animation
    Divider.tsx                # Gold divider between panels
    PreDrapedIllustration.tsx  # SVG saree figure - pre-draped style
    SlowDrapedIllustration.tsx # SVG saree figure - traditional slow drape
  App.tsx                      # Root layout & state
  index.css                    # Global styles & CSS variables
  index.tsx                    # React entry point
```

## Interaction
- **Click** either panel → expands to ~80% width, other collapses to slim strip
- **Click ✕** → resets both panels to equal halves
- **Hover** nav links → gold highlight transition
