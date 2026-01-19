# Syrian Longread: Between Revolution and Freedom

An interactive longread article telling the stories of Wissam and Salam, two Syrians who fled their homeland and built new lives in the Netherlands.

## Features

### Editorial & Narrative
- **Dual perspective storytelling** - Following both Wissam (from Aleppo) and Salam (from Yarmouk)
- **8 story chapters** - From celebrating in Utrecht to childhood, departure, and building a new life
- **Audio testimony integration** - Audio quotes from both protagonists with timecodes
- **Narrative journalism style** - Inspired by de Volkskrant longreads

### Interactive Elements
- **Scroll-driven storytelling** - Content reveals progressively as you scroll
- **Interactive maps** - Mapbox GL JS integration showing:
  - Utrecht ↔ Aleppo ↔ Yarmouk
  - Flight routes from Syria to Netherlands
  - Scroll-triggered map animations
- **Civil War Timeline** - Vertical timeline of key events (2011-2024)
- **Data visualizations** - Syrian asylum applications chart using Recharts
- **Audio players** - Embedded audio quotes with play/pause controls and progress bars

### Design & UX
- **Volkskrant-inspired typography** - Serif body font, generous spacing
- **Responsive layout** - Mobile-first design
- **Accessibility** - Keyboard navigation, reduced motion support, proper ARIA labels
- **Performance** - Lazy loading for maps, charts, and media

## Tech Stack

- **Framework**: Next.js 16 (App Router) with Turbopack
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Maps**: Mapbox GL JS
- **Charts**: Recharts
- **Package Manager**: pnpm

## Getting Started

### Prerequisites
- Node.js 20+
- pnpm (installed globally)

### Installation

```bash
cd ~/longread-syria
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the longread.

### Build

```bash
pnpm build
pnpm start
```

## Project Structure

```
longread-syria/
├── app/
│   ├── globals.css          # Global styles + typography system
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Redirects to /story
│   └── story/
│       └── page.tsx          # Main longread article
├── components/
│   ├── story/
│   │   ├── AudioQuote.tsx    # Audio player component
│   │   ├── Chapter.tsx       # Chapter wrapper
│   │   ├── DataVisualization.tsx  # Charts
│   │   ├── StoryMap.tsx      # Mapbox integration
│   │   └── Timeline.tsx      # Event timeline
│   └── ui/
│       └── Inset.tsx         # Context boxes & captions
├── hooks/
│   └── useScrollObserver.ts  # Scroll progress tracking
├── lib/
│   └── data/
│       └── storyData.ts      # Locations, timeline events
└── public/
    ├── audio/                # Audio files (to be added)
    └── images/               # Story images (to be added)
```

## Key Components

### ScrollObserver Hook
Tracks scroll progress for each chapter, enabling scroll-driven interactions:
- Progress calculation (0-1)
- Visibility detection
- Active state tracking

### StoryMap Component
Reusable Mapbox component with:
- Multiple location support
- Route visualization
- Scroll-triggered camera movements
- Mini-map variant for insets

### AudioQuote Component
Displays audio testimony with:
- Speaker identification (Wissam/Salam)
- Timecode references
- Optional audio playback
- Visual progress indicator

### Timeline Component
Vertical/horizontal timeline for civil war events:
- Scroll-based progressive reveal
- 12 key events from 2011-2024
- Responsive design

## Adding Content

### Audio Files
Place audio files in `public/audio/` and reference them:

```tsx
<AudioQuote
  speaker="Wissam"
  timecode="00:55–03:51"
  description="Childhood memories"
  audioSrc="/audio/wissam-childhood.mp3"
/>
```

### Images
Add images to `public/images/` and use Next.js Image component:

```tsx
<Image
  src="/images/dom-square.jpg"
  alt="Syrians celebrating on Dom Square"
  width={1200}
  height={800}
/>
```

## Environment Variables

The project includes a Mapbox access token in `.env.local`:

```env
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
```

## Design Principles

Following the technical requirements:

1. **Calm transitions** - No jarring animations
2. **Reading flow first** - Interaction should feel invisible
3. **No gamification** - Serious journalism tone
4. **Trauma-sensitive** - Respectful visual treatment
5. **Performance** - Lazy loading, optimized assets

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Reduced motion support for accessibility

## Future Enhancements

- Add actual audio files from interviews
- Include photojournalism images
- Add more data visualizations (refugee distribution, etc.)
- Implement chapter navigation sidebar
- Add social sharing metadata
- Translations (Dutch/Arabic)

## Credits

**Story**: Wissam & Salam
**Development**: Next.js, Mapbox, Recharts
**Data Sources**: CBS (Statistics Netherlands), UNHCR
**Inspired by**: de Volkskrant longread style

---

Built with Next.js • 2025
