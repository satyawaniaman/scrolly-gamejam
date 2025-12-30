"use client";

import { FC, useState, useEffect } from 'react';

// Questions organized by difficulty level
const QUESTIONS_BY_LEVEL = {
    1: [ // Easy - simple common words
        { word: "Dog", correct: "🐕", options: ["🐕", "🐱", "🐭"] },
        { word: "Cat", correct: "🐱", options: ["🐶", "🐱", "🐰"] },
        { word: "Sun", correct: "☀️", options: ["🌙", "☀️", "⭐"] },
        { word: "Apple", correct: "🍎", options: ["🍎", "🍊", "🍋"] },
        { word: "Car", correct: "🚗", options: ["🚗", "🚌", "🚂"] },
        { word: "Star", correct: "⭐", options: ["🌙", "☀️", "⭐"] },
        { word: "Heart", correct: "❤️", options: ["💙", "❤️", "💚"] },
        { word: "Moon", correct: "🌙", options: ["🌙", "☀️", "⭐"] },
    ],
    2: [ // Medium
        { word: "Pizza", correct: "🍕", options: ["🍕", "🍔", "🌮"] },
        { word: "Book", correct: "📚", options: ["📚", "📱", "💻"] },
        { word: "Rocket", correct: "🚀", options: ["🚀", "✈️", "🚁"] },
        { word: "Rainbow", correct: "🌈", options: ["🌈", "☀️", "🌧️"] },
        { word: "House", correct: "🏠", options: ["🏠", "🏢", "🏭"] },
        { word: "Flower", correct: "🌸", options: ["🌸", "🌵", "🌲"] },
        { word: "Fish", correct: "🐟", options: ["🐟", "🦈", "🐢"] },
        { word: "Banana", correct: "🍌", options: ["🍌", "🍇", "🍓"] },
    ],
    3: [ // Hard - 4 options
        { word: "Butterfly", correct: "🦋", options: ["🦋", "🐝", "🐞", "🦗"] },
        { word: "Football", correct: "⚽", options: ["⚽", "🏀", "🎾", "🏐"] },
        { word: "Music", correct: "🎵", options: ["🎵", "🎬", "📺", "🎮"] },
        { word: "Crown", correct: "👑", options: ["👑", "🎩", "🎓", "🧢"] },
        { word: "Lightning", correct: "⚡", options: ["⚡", "🔥", "💧", "🌊"] },
        { word: "Elephant", correct: "🐘", options: ["🐘", "🦁", "🐵", "🦒"] },
        { word: "Ghost", correct: "👻", options: ["👻", "👽", "🤖", "💀"] },
        { word: "Ice Cream", correct: "🍦", options: ["🍦", "🍰", "🍩", "🧁"] },
    ],
    4: [ // Expert - hardest words, 4 options
        { word: "Shopping Cart", correct: "🛒", options: ["🛒", "🛍️", "💼", "🎒"] },
        { word: "Headphones", correct: "🎧", options: ["🎧", "🎵", "📻", "🔊"] },
        { word: "Microscope", correct: "🔬", options: ["🔬", "🔭", "💉", "🧪"] },
        { word: "Volcano", correct: "🌋", options: ["🌋", "⛰️", "🏔️", "🗻"] },
        { word: "Octopus", correct: "🐙", options: ["🐙", "🦑", "🦐", "🦀"] },
        { word: "Compass", correct: "🧭", options: ["🧭", "⏰", "📍", "🗺️"] },
        { word: "Saxophone", correct: "🎷", options: ["🎷", "🎺", "🎸", "🎹"] },
        { word: "Unicorn", correct: "🦄", options: ["🦄", "🐴", "🦓", "🐎"] },
    ],
};

// Difficulty config
const DIFFICULTY_CONFIG = {
    1: { name: 'Easy', timer: 5, color: 'emerald' },
    2: { name: 'Medium', timer: 4, color: 'amber' },
    3: { name: 'Hard', timer: 3, color: 'orange' },
    4: { name: 'Expert', timer: 2, color: 'red' },
};

const TOTAL_ROUNDS = 5;
const COINS_TO_CONTINUE = 4;

export const EmojiMatch: FC = () => {
    // Game state
    const [gameState, setGameState] = useState<'start' | 'playing' | 'feedback' | 'ended'>('start');
    const [difficulty, setDifficulty] = useState(1);
    const [coins, setCoins] = useState(0);
    const [roundCoins, setRoundCoins] = useState(0);
    const [currentRound, setCurrentRound] = useState(0);
    const [timeLeft, setTimeLeft] = useState(5);
    const [lastAnswer, setLastAnswer] = useState<'correct' | 'wrong' | null>(null);
    const [shuffledQuestions, setShuffledQuestions] = useState<typeof QUESTIONS_BY_LEVEL[1]>([]);
    const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
    const [shakeWrong, setShakeWrong] = useState(false);
    const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);
    const [showConfetti, setShowConfetti] = useState(false);

    const currentConfig = DIFFICULTY_CONFIG[difficulty as keyof typeof DIFFICULTY_CONFIG];

    // Sound effects using Web Audio API
    const playSound = (type: 'correct' | 'wrong' | 'win' | 'tick') => {
        try {
            const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);

            if (type === 'correct') {
                osc.type = 'sine';
                osc.frequency.setValueAtTime(523.25, ctx.currentTime);
                osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
                osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
                gain.gain.setValueAtTime(0.3, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 0.4);
            } else if (type === 'wrong') {
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(200, ctx.currentTime);
                osc.frequency.setValueAtTime(150, ctx.currentTime + 0.1);
                gain.gain.setValueAtTime(0.2, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 0.3);
            } else if (type === 'win') {
                const notes = [523.25, 659.25, 783.99, 1046.50];
                notes.forEach((freq, i) => {
                    const o = ctx.createOscillator();
                    const g = ctx.createGain();
                    o.connect(g);
                    g.connect(ctx.destination);
                    o.type = 'sine';
                    o.frequency.value = freq;
                    g.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.15);
                    g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.15 + 0.3);
                    o.start(ctx.currentTime + i * 0.15);
                    o.stop(ctx.currentTime + i * 0.15 + 0.3);
                });
            } else if (type === 'tick') {
                osc.type = 'sine';
                osc.frequency.value = 440;
                gain.gain.setValueAtTime(0.05, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 0.05);
            }
        } catch (e) { }
    };

    // Shuffle helper
    const shuffleArray = <T,>(array: T[]): T[] => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    };

    // Start game at current difficulty
    const startGame = () => {
        const questions = QUESTIONS_BY_LEVEL[difficulty as keyof typeof QUESTIONS_BY_LEVEL];
        const shuffled = shuffleArray(questions).slice(0, TOTAL_ROUNDS);
        setShuffledQuestions(shuffled);
        setShuffledOptions(shuffleArray(shuffled[0].options));
        setCurrentRound(0);
        setRoundCoins(0);
        setTimeLeft(currentConfig.timer);
        setGameState('playing');
        setLastAnswer(null);
        setShakeWrong(false);
        setSelectedEmoji(null);
    };

    // Continue to next difficulty (costs coins)
    const continueGame = () => {
        if (coins >= COINS_TO_CONTINUE && difficulty < 4) {
            setCoins(prev => prev - COINS_TO_CONTINUE);
            setDifficulty(prev => Math.min(prev + 1, 4));
            setGameState('start');
        }
    };

    // Restart from level 1
    const restartGame = () => {
        setDifficulty(1);
        setCoins(0);
        setGameState('start');
    };

    // Handle answer selection
    const handleAnswer = (clickedEmoji: string, isTimeout = false) => {
        if (gameState !== 'playing') return;

        const isCorrect = clickedEmoji === shuffledQuestions[currentRound]?.correct;
        setLastAnswer(isCorrect ? 'correct' : 'wrong');
        setSelectedEmoji(clickedEmoji);

        if (isCorrect) {
            setRoundCoins(prev => prev + 1);
            setCoins(prev => prev + 1);
            playSound('correct');
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 800);
        } else {
            playSound('wrong');
            setShakeWrong(true);
            setTimeout(() => setShakeWrong(false), 500);
        }

        setGameState('feedback');

        setTimeout(() => {
            const nextRound = currentRound + 1;
            if (nextRound >= TOTAL_ROUNDS) {
                if (roundCoins + (isCorrect ? 1 : 0) >= COINS_TO_CONTINUE) {
                    playSound('win');
                }
                setGameState('ended');
            } else {
                setCurrentRound(nextRound);
                setShuffledOptions(shuffleArray(shuffledQuestions[nextRound].options));
                setTimeLeft(currentConfig.timer);
                setGameState('playing');
                setLastAnswer(null);
                setSelectedEmoji(null);
            }
        }, 800);
    };

    // Timer effect
    useEffect(() => {
        if (gameState !== 'playing') return;
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    handleAnswer('', true);
                    return currentConfig.timer;
                }
                if (prev <= 3) playSound('tick');
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [gameState, currentRound]);

    // Timer bar color
    const getTimerColor = () => {
        const ratio = timeLeft / currentConfig.timer;
        if (ratio > 0.6) return 'bg-emerald-500';
        if (ratio > 0.3) return 'bg-amber-500';
        return 'bg-red-500';
    };

    // Level badge color
    const getLevelColor = () => {
        if (difficulty === 1) return 'bg-emerald-500/20 text-emerald-400';
        if (difficulty === 2) return 'bg-amber-500/20 text-amber-400';
        if (difficulty === 3) return 'bg-orange-500/20 text-orange-400';
        return 'bg-red-500/20 text-red-400';
    };

    // START SCREEN
    if (gameState === 'start') {
        return (
            <div className="flex h-full w-full flex-col items-center justify-between py-4 px-3">
                {/* Top: Coins */}
                <div className="flex w-full justify-end">
                    <div className="flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1">
                        <span className="text-lg">🪙</span>
                        <span className="font-bold text-amber-400 tabular-nums">{coins}</span>
                    </div>
                </div>

                {/* Center: Game Title */}
                <div className="flex flex-col items-center gap-4">
                    <div className="text-6xl">🎯</div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">
                        EMOJI MATCH
                    </h1>
                    <div className={`rounded-full px-4 py-1 text-sm font-medium ${getLevelColor()}`}>
                        Level {difficulty} • {currentConfig.name}
                    </div>
                    <p className="text-xs text-slate-500">
                        {currentConfig.timer}s per round • {TOTAL_ROUNDS} rounds
                    </p>
                </div>

                {/* Bottom: Start Button */}
                <button
                    onClick={startGame}
                    className="w-full max-w-[200px] rounded-2xl bg-white py-4 text-lg font-bold text-slate-900 transition-all duration-200 hover:scale-105 active:scale-95"
                >
                    START
                </button>
            </div>
        );
    }

    // GAME OVER SCREEN
    if (gameState === 'ended') {
        const canContinue = coins >= COINS_TO_CONTINUE && difficulty < 4;

        return (
            <div className="flex h-full w-full flex-col items-center justify-between py-4 px-3">
                {/* Top: Coins */}
                <div className="flex w-full justify-end">
                    <div className="flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1">
                        <span className="text-lg">🪙</span>
                        <span className="font-bold text-amber-400 tabular-nums">{coins}</span>
                    </div>
                </div>

                {/* Center: Results */}
                <div className="flex flex-col items-center gap-3">
                    <h1 className="text-2xl font-bold text-white">GAME OVER</h1>
                    <div className="flex items-center gap-2 text-lg">
                        <span className="text-slate-400">This round:</span>
                        <span className="font-bold text-amber-400">{roundCoins}🪙</span>
                    </div>
                    <div className="flex gap-1.5 text-xl">
                        {Array.from({ length: TOTAL_ROUNDS }).map((_, i) => (
                            <span key={i} className={i < roundCoins ? 'opacity-100' : 'opacity-20'}>
                                {i < roundCoins ? '⭐' : '☆'}
                            </span>
                        ))}
                    </div>
                    <div className={`mt-2 rounded-full px-3 py-1 text-xs font-medium ${getLevelColor()}`}>
                        Level {difficulty} • {currentConfig.name}
                    </div>
                </div>

                {/* Bottom: Buttons */}
                <div className="flex w-full flex-col gap-3">
                    <button
                        onClick={continueGame}
                        disabled={!canContinue}
                        className={`flex w-full items-center justify-center gap-2 rounded-2xl py-3 font-bold transition-all duration-200
              ${canContinue
                                ? 'bg-amber-500 text-white hover:scale-105 active:scale-95'
                                : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
                    >
                        <span className="text-lg">🪙{COINS_TO_CONTINUE}</span>
                        <span>CONTINUE</span>
                    </button>

                    <button
                        onClick={restartGame}
                        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 py-3 font-bold text-white transition-all duration-200 hover:bg-white/10 active:scale-95"
                    >
                        <span>🔄</span>
                        <span>RESTART</span>
                    </button>
                </div>
            </div>
        );
    }

    // PLAYING / FEEDBACK SCREEN
    const currentQ = shuffledQuestions[currentRound];

    return (
        <div className={`flex h-full w-full flex-col items-center gap-3 ${shakeWrong ? 'animate-shake' : ''}`}>
            {/* Header */}
            <div className="flex w-full items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                    <span className="text-lg">🪙</span>
                    <span className="font-semibold text-amber-400 tabular-nums">{coins}</span>
                </div>
                <div className={`rounded-full px-2 py-0.5 text-xs font-medium ${getLevelColor()}`}>
                    Lv.{difficulty}
                </div>
                <div className="rounded-full border border-white/10 px-2 py-0.5 text-xs text-slate-400">
                    {currentRound + 1}/{TOTAL_ROUNDS}
                </div>
            </div>

            {/* Timer Bar */}
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                    className={`h-full rounded-full ${getTimerColor()} transition-all duration-1000`}
                    style={{ width: `${(timeLeft / currentConfig.timer) * 100}%` }}
                />
            </div>

            {/* Time Display */}
            <div className={`text-2xl font-bold tabular-nums ${timeLeft <= 2 ? 'text-red-500' : 'text-white'}`}>
                {timeLeft}
            </div>

            {/* Word Display */}
            <div className="flex flex-1 items-center justify-center">
                <div className="rounded-2xl border border-white/10 bg-slate-900/50 px-8 py-5">
                    <h2 className="text-center text-2xl font-bold text-white">
                        {currentQ?.word}
                    </h2>
                </div>
            </div>

            {/* Emoji Options */}
            <div className="flex w-full justify-center gap-3 pb-2">
                {shuffledOptions.map((emoji, idx) => {
                    const isSelected = selectedEmoji === emoji;
                    const showCorrectStyle = gameState === 'feedback' && isSelected && lastAnswer === 'correct';
                    const showWrong = gameState === 'feedback' && isSelected && lastAnswer === 'wrong';

                    return (
                        <div key={idx} className="relative">
                            <button
                                onClick={() => handleAnswer(emoji)}
                                disabled={gameState !== 'playing'}
                                className={`flex h-14 w-14 items-center justify-center rounded-xl border text-3xl transition-all duration-200 
                  ${showWrong
                                        ? 'border-red-500 bg-red-500/20 animate-shake'
                                        : showCorrectStyle
                                            ? 'border-emerald-500 bg-emerald-500/20 scale-110'
                                            : 'border-white/10 bg-slate-900/50 hover:scale-110 hover:border-white/30'
                                    } 
                  active:scale-95 disabled:opacity-60`}
                            >
                                {emoji}
                            </button>
                            {showCorrectStyle && showConfetti && (
                                <div className="absolute inset-0 pointer-events-none overflow-visible">
                                    {[...Array(12)].map((_, i) => (
                                        <div
                                            key={i}
                                            className="absolute w-2 h-2 rounded-full animate-confetti-burst"
                                            style={{
                                                backgroundColor: ['#facc15', '#22c55e', '#3b82f6', '#f472b6', '#f97316'][i % 5],
                                                left: '50%',
                                                top: '50%',
                                            }}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake { animation: shake 0.5s ease-in-out; }
        .animate-confetti-burst:nth-child(1) { animation: b1 0.6s ease-out forwards; }
        .animate-confetti-burst:nth-child(2) { animation: b2 0.6s ease-out forwards; }
        .animate-confetti-burst:nth-child(3) { animation: b3 0.6s ease-out forwards; }
        .animate-confetti-burst:nth-child(4) { animation: b4 0.6s ease-out forwards; }
        .animate-confetti-burst:nth-child(5) { animation: b5 0.6s ease-out forwards; }
        .animate-confetti-burst:nth-child(6) { animation: b6 0.6s ease-out forwards; }
        .animate-confetti-burst:nth-child(7) { animation: b7 0.6s ease-out forwards; }
        .animate-confetti-burst:nth-child(8) { animation: b8 0.6s ease-out forwards; }
        .animate-confetti-burst:nth-child(9) { animation: b9 0.6s ease-out forwards; }
        .animate-confetti-burst:nth-child(10) { animation: b10 0.6s ease-out forwards; }
        .animate-confetti-burst:nth-child(11) { animation: b11 0.6s ease-out forwards; }
        .animate-confetti-burst:nth-child(12) { animation: b12 0.6s ease-out forwards; }
        @keyframes b1 { 0% { transform: translate(-50%,-50%); opacity:1; } 100% { transform: translate(-40px,-35px); opacity:0; } }
        @keyframes b2 { 0% { transform: translate(-50%,-50%); opacity:1; } 100% { transform: translate(0,-45px); opacity:0; } }
        @keyframes b3 { 0% { transform: translate(-50%,-50%); opacity:1; } 100% { transform: translate(40px,-35px); opacity:0; } }
        @keyframes b4 { 0% { transform: translate(-50%,-50%); opacity:1; } 100% { transform: translate(50px,0); opacity:0; } }
        @keyframes b5 { 0% { transform: translate(-50%,-50%); opacity:1; } 100% { transform: translate(40px,35px); opacity:0; } }
        @keyframes b6 { 0% { transform: translate(-50%,-50%); opacity:1; } 100% { transform: translate(0,45px); opacity:0; } }
        @keyframes b7 { 0% { transform: translate(-50%,-50%); opacity:1; } 100% { transform: translate(-40px,35px); opacity:0; } }
        @keyframes b8 { 0% { transform: translate(-50%,-50%); opacity:1; } 100% { transform: translate(-50px,0); opacity:0; } }
        @keyframes b9 { 0% { transform: translate(-50%,-50%); opacity:1; } 100% { transform: translate(-25px,-45px); opacity:0; } }
        @keyframes b10 { 0% { transform: translate(-50%,-50%); opacity:1; } 100% { transform: translate(25px,-45px); opacity:0; } }
        @keyframes b11 { 0% { transform: translate(-50%,-50%); opacity:1; } 100% { transform: translate(-35px,25px); opacity:0; } }
        @keyframes b12 { 0% { transform: translate(-50%,-50%); opacity:1; } 100% { transform: translate(35px,25px); opacity:0; } }
      `}</style>
        </div>
    );
};

export default EmojiMatch;
