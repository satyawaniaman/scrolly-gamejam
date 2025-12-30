# 🎯 Emoji Match - Scrolly No-Code Game Jam

A fun word-to-emoji matching game with 5 themed levels and progressive difficulty!

## 🎮 Game Features

- **5 Unique Themes**: Nature, Food, Space, Tech, Sports
- **Progressive Difficulty**: Timer decreases from 5s → 2s across rounds
- **Theme Selection**: Choose your preferred theme before playing
- **Sound Effects**: Audio feedback using Web Audio API (with mute toggle)
- **Confetti Animation**: Visual celebrations for correct answers
- **Golden Gate Transition**: Dramatic door animation between screens

## 📁 Project Structure

```
ENTRY FILE:
src/views/home/index.tsx

MAIN GAME COMPONENT:
src/components/game/EmojiMatch.tsx

SUPPORTING COMPONENTS:
src/components/game/GameIcon.tsx        ← Icon renderer
src/components/game/VictoryBanner.tsx   ← End screen banner
src/components/game/GoldenGate.tsx      ← Transition animation

ASSETS:
public/icons/                           ← SVG icons organized by theme
├── nature/                             (dog, horse, owl, parrot, tree, flower, leaf)
├── food/                               (burger, pizza, sushi, noodles, muffin, etc.)
├── space/                              (rocket, earth, mars, jupiter, saturn, moon, sun, etc.)
├── tech/                               (laptop, mobile, keyboard, mouse, desktop, headphone)
├── sports/                             (basketball, football, swimming, running, workout, medal, trophy)
└── ui/                                 (sound-on, sound-off, settings, coin, alarm-clock)

public/images/                          ← Background images
├── start_bg.png                        (Start screen background)
├── end_bg.png                          (End screen background)
├── level1_nature_bg.png - level5_sports_bg.png
```

## 🚀 Getting Started

```bash
# 1. Install dependencies
pnpm install

# 2. Run development server
pnpm dev

# 3. Open http://localhost:3000
```

## 📦 Submission Files

To set up from the submission folder:

1. Clone/download the scaffold repository
2. Copy the following folders/files from the submission:
   - `public/icons/` → Contains all SVG icons organized by theme
   - `public/images/` → Contains background images
   - `src/components/game/` → Contains game components
   - `src/views/home/index.tsx` → Entry point

3. Run `pnpm install` and `pnpm dev`

## 🎯 How to Play

1. **Start Screen**: Choose a theme using left/right arrows
2. Click **PLAY** to begin the gate transition
3. Match the word to the correct emoji icon
4. Timer decreases each round (5→5→4→3→2 seconds)
5. Get 3+ correct to see "GREAT JOB!" celebration
6. Choose next theme and **PLAY AGAIN** or go **HOME**

## 📦 Tech Stack

- Next.js 13+ with TypeScript
- Tailwind CSS
- React Hooks (useState, useEffect, useCallback)
- Web Audio API (procedural sound effects)

## 🔧 Adding New Themes

1. Create new folder in `public/icons/{theme-name}/`
2. Add SVG icons to the folder
3. Add theme config to `THEMES` object in `EmojiMatch.tsx`:

```tsx
themeName: {
    id: 'themeName',
    name: 'Theme Name',
    bg: '/images/your_bg.png',
    icon: 'themeName/icon-name',
    color: 'tailwind-color',
    questions: [
        { word: "Word", correct: "themeName/icon", options: ["themeName/icon1", "themeName/icon2", "themeName/icon3"] },
        // ... more questions
    ]
}
```

---

Made for the Scrolly No-Code Game Jam 🎮
