# Emoji Match – Scrolly Game Jam

A kid-friendly word-to-emoji matching game with 7 themed levels and progressive difficulty.

---

## Gameplay Demo

<video src="./gameplay_video.mp4" controls width="100%"></video>

[Watch Gameplay Video](./gameplay_video.mp4)

---

## Submission Contents

```
README.md                              ← You are here
src/views/home/index.tsx               ← Entry point
src/components/game/
├── EmojiMatch.tsx                     ← Main game component
├── GameUI.tsx                         ← Playing screen UI
├── VisualComponents.tsx               ← Icons, transitions, theme selector
├── SharedComponents.tsx               ← Button components
└── config/themes.ts                   ← Theme definitions & settings
public/icons/                          ← Game icons (by theme folder)
public/images/                         ← Background images
```

---

## Quick Setup

### 1. Copy these files/folders into your scaffold:
```
public/icons/             → your-project/public/icons/
public/images/            → your-project/public/images/
src/components/game/      → your-project/src/components/game/
src/views/home/index.tsx  → your-project/src/views/home/index.tsx
```

### 2. Install required dependencies:
```bash
pnpm install
pnpm i @radix-ui/react-slot clsx class-variance-authority tailwind-merge motion
```

### 3. Run:
```bash
pnpm dev
```

---

## Game Overview

| Feature | Description |
|---------|-------------|
| **Themes** | Animals, Food, Space, Tech, Sports, Emotions, Nature |
| **Difficulty** | Timer: 5s → 5s → 4s → 3s → 2s per round |
| **Sound** | Web Audio API (toggle in-game) |
| **Rounds** | 5 questions per game, 3+ correct = win |

---

## Progressive Difficulty (Learning-First Design)

Emoji Match is designed as a **learning-first kids game (ages ~4–10)**.  
Each theme follows a clear cognitive progression, where difficulty increases by *thinking*, not trickery.

### Difficulty Framework

| Level | Cognitive Skill | Timer | Design Principle |
|-------|-----------------|-------|------------------|
| L1 | Obvious recognition | 5s | Completely distinct objects |
| L2 | Same-category choices | 5s | Same category, different subtypes |
| L3 | Visual similarity | 4s | Similar appearance, careful observation |
| L4 | Functional distinction | 3s | Similar look, different purpose |
| L5 | Abstract / symbolic | 2s | Conceptual understanding required |

This progression is inspired by established child-learning research:
- Recognition → categorization → perceptual discrimination
- Functional reasoning → abstract / symbolic understanding
- Gradual time pressure aligned with cognitive load principles

---

## How to Play

1. Select theme → Click **PLAY**
2. Tap the icon matching the word
3. Get 3+ correct to win
4. Choose next theme or go home

---

Made for the Scrolly Game Jam by Aman Satyawani
