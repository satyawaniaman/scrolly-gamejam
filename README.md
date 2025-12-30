# 🎯 Emoji Match - Scrolly No-Code Game Jam

A fun word-to-emoji matching game with 4 difficulty levels!

## 🎮 Game Features

- **4 Difficulty Levels**: Easy → Medium → Hard → Expert
- **Coin System**: Earn coins for correct answers
- **Progressive Difficulty**: Timer decreases from 5s to 2s
- **Continue/Restart**: Spend coins to advance or restart fresh
- **Sound Effects**: Audio feedback using Web Audio API
- **Confetti Animation**: Visual celebrations for correct answers

## 📁 Project Structure

```
ENTRY FILE:
src/views/home/index.tsx

GAME LOGIC:
src/components/game/EmojiMatch.tsx   ← Main game component
src/components/game/button.tsx
src/components/game/confetti-button.tsx

ASSETS:
No external assets used (sounds generated via Web Audio API)
```

## 🚀 Getting Started

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Open http://localhost:3000
```

## 🎯 How to Play

1. Click **START** to begin
2. Match the word to the correct emoji
3. Earn 1 coin 🪙 per correct answer
4. Get 4+ coins to unlock **CONTINUE** (harder level)
5. Or click **RESTART** to go back to Level 1

## 📦 Tech Stack

- Next.js + TypeScript
- Tailwind CSS
- React Hooks (useState, useEffect)
- Web Audio API (sound effects)

---

# Original Solana dApp Scaffold

The Solana dApp Scaffold repos are meant to house good starting scaffolds for ecosystem developers to get up and running quickly with a front end client UI that integrates several common features found in dApps with some basic usage examples.

## Installation

```bash
npm install
# or
yarn install
```

## Build and Run

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Solana Cookbook](https://solanacookbook.com/)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).
