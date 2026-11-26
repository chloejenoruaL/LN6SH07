# LNGSHOT Premium Fan Website

A premium, futuristic K-pop fan website dedicated to the girl group **LNGSHOT**.

## Project Structure

```
lngshot-fan-site/
│
├── public/                           # Static assets (no media files)
│
├── src/
│   ├── components/                   # Reusable UI components
│   │   ├── EntryOverlay.tsx        # Full-screen welcome overlay with music control
│   │   ├── MusicPlayer.tsx         # Floating mini music player
│   │   ├── Navbar.tsx              # Minimalist premium navigation
│   │   ├── Hero.tsx                # Cinematic full-screen landing hero
│   │   ├── MemberSelector.tsx      # Responsive member card grid
│   │   ├── MemberCard.tsx          # Individual member card with hover effects
│   │   ├── MemberSpotlight.tsx     # Dynamic member profile section
│   │   ├── MemberGallery.tsx       # Member photo gallery with filtering
│   │   └── Lightbox.tsx            # Full-screen image lightbox modal
│   │
│   ├── data/                         # Centralized data files
│   │   └── members.ts              # All member information and image URLs
│   │
│   ├── hooks/                        # Custom React hooks
│   │   └── useAudioPlayer.ts       # Audio player hook with loop, volume, mute
│   │
│   ├── types/                        # TypeScript type definitions
│   │   └── member.ts               # Member and MemberImage interfaces
│   │
│   ├── styles/                       # Styles configuration
│   │   └── globals.css             # Tailwind directives and custom CSS variables
│   │
│   ├── App.tsx                       # Main application component
│   └── main.tsx                      # Entry point
│
├── index.html                        # HTML entry point
├── package.json                      # Project configuration and dependencies
├── package-lock.json                 # Dependency lockfile
├── tsconfig.json                     # TypeScript configuration
├── vite.config.ts                    # Vite build configuration
├── .gitignore                        # Git ignore rules
└── README.md                         # This file
```
## Technology Stack

- **React** - 18.3.0 for reusable UI components and dynamic member profiles
- **TypeScript** - For safer and more maintainable code
- **Vite** - For fast development and production builds
- **Tailwind CSS** - For responsive styling and consistent design
- **Framer Motion** - For polished transitions and animations
- **Lucide React** - For clean, professional icons

## Five Website Sections

1. **Entry Splash Screen** - Full-screen welcome overlay with background music option
2. **Cinematic Hero** - Full-screen background image with headline and CTA
3. **Member Selector** - Interactive grid of four member cards
4. **Member Spotlight** - Dynamic detailed member profiles
5. **Member Gallery** - Individual galleries with filtering and lightbox

## Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/lngshot-fan-site.git

# Install dependencies
cd lngshot-fan-site
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Configuration

### External Media URLs

All images and audio must load from external online hosting. Do not store images or audio locally.

#### Hero Image

Replace the hero image URL in `src/data/members.ts`:

```typescript
heroImageUrl: "https://your-image-host.com/lngshot-hero.jpg",
```

#### Background Music

Replace the background music URL in `src/hooks/useAudioPlayer.ts`:

```typescript
backgroundMusicUrl: "https://your-audio-host.com/lngshot-bgm.mp3",
```

#### Member Portraits

Replace member portrait URLs in `src/data/members.ts`:

```typescript
portrait: "https://your-image-host.com/ohyul-portrait.jpg",
```

#### Gallery Images

Replace gallery image URLs in `src/data/members.ts` for each member:

```typescript
images: [
  {
    src: "https://your-image-host.com/ohyul-01.jpg",
    category: "concept",
    alt: "Ohyul concept photograph"
  },
  # ... more images
]
```

### Adding New Members

1. Add a new entry to the `members` array in `src/data/members.ts`
2. Follow the existing Member interface structure
3. Add portrait and gallery images with external HTTPS URLs

### Editing Member Details

Update the following fields in `src/data/members.ts` for any member:

- `stageName` - Member's stage name
- `fullName` - Member's full name
- `position` - Group position
- `birthday` - Birthday date
- `dateJoined` - Date joined the group
- `debutDate` - Official debut date
- `height` - Height
- `mbti` - MBTI personality type
- `bio` - Short biography
- `facts` - Array of verified facts
- `portrait` - Portrait image URL
- `images` - Array of gallery images with categories