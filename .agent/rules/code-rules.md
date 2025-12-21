---
trigger: always_on
---

I am entering the Scrolly No-Code Game Jam.

I am using the Solana dApp Scaffold:
- Next.js (TypeScript)
- The Home screen imports and uses <GameSandbox />.
- At the bottom of my file I have:

const GameSandbox: FC = () => {
  return (
    <div>
      Your No-Code Jam Game
    </div>
  );
};

I need you to REPLACE ONLY that GameSandbox component
with a fully working mini-game using React + Tailwind CSS.

Rules:
• Keep the function name and type EXACTLY:
  const GameSandbox: FC = () => { ... }
• Do NOT add any new imports.
• Do NOT change HomeView or anything else in the file.
• Use only React hooks (like useState) and Tailwind classes.
• Must compile in a Next.js + TypeScript project.
• Must fit inside a vertical phone card (9:16 ratio).
• Must show a SCORE.
• Must have a clear GAME OVER or WIN condition.
• Must have a RESTART button.
• Must be playable with mouse or touch (click / tap).
• No external libraries, no canvas, no backend, no wallet logic.
Design: 'Go wild with any designs you can think of that would be fun' (tip kids games are very underated in our opinion ;)
Output:
Return ONLY the full GameSandbox component:

const GameSandbox: FC = () => {
  // ...
};

Nothing else before or after.

the main file is index.tsx inside src/views/home.

This file controls what appears on the home screen.

## IMPORTANT: What You’re Allowed To Edit

You will **only** edit this part at the bottom of the file:

```tsx
// 👉 THIS IS THE ONLY PART YOU EDIT FOR THE JAM 👈
const GameSandbox: FC = () => {
  return (
    <div>
      Your No-Code Jam Game
    </div>
  );
};

```

You can **replace everything inside this `GameSandbox` block**.

❌ You **must not** change `HomeView`, imports, or anything above it.

❌ Do **not** add extra files or imports.

Think of `GameSandbox` as your “play area” where your game lives.