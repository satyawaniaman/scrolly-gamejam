"use client";

import { FC, useState, useEffect, useCallback } from 'react';
import { VictoryBanner } from './VictoryBanner';
import { GameIcon } from './GameIcon';
import { GoldenGate } from './GoldenGate';

// --- Configuration ---

// Available Themes with matching Assets
// Icons are organized in public/icons/{theme}/ folders
const THEMES = {
    nature: {
        id: 'nature',
        name: 'Nature',
        bg: '/images/level1_nature_bg.png',
        icon: 'nature/tree',
        color: 'emerald',
        questions: [
            { word: "Dog", correct: "nature/dog", options: ["nature/dog", "nature/horse", "nature/owl"] },
            { word: "Horse", correct: "nature/horse", options: ["nature/horse", "nature/dog", "nature/parrot"] },
            { word: "Owl", correct: "nature/owl", options: ["nature/owl", "nature/parrot", "nature/dog"] },
            { word: "Parrot", correct: "nature/parrot", options: ["nature/parrot", "nature/owl", "nature/horse"] },
            { word: "Tree", correct: "nature/tree", options: ["nature/tree", "nature/flower", "nature/leaf"] },
            { word: "Flower", correct: "nature/flower", options: ["nature/flower", "nature/tree", "nature/leaf"] },
            { word: "Leaf", correct: "nature/leaf", options: ["nature/leaf", "nature/tree", "nature/flower"] }
        ]
    },
    food: {
        id: 'food',
        name: 'Food',
        bg: '/images/level2_food_bg.png',
        icon: 'food/burger',
        color: 'amber',
        questions: [
            { word: "Burger", correct: "food/burger", options: ["food/burger", "food/pizza", "food/noodles"] },
            { word: "Pizza", correct: "food/pizza", options: ["food/pizza", "food/burger", "food/sushi"] },
            { word: "Noodles", correct: "food/noodles", options: ["food/noodles", "food/sushi", "food/muffin"] },
            { word: "Sushi", correct: "food/sushi", options: ["food/sushi", "food/noodles", "food/bread"] },
            { word: "Muffin", correct: "food/muffin", options: ["food/muffin", "food/coffee-bean", "food/colddrink"] },
            { word: "Coffee", correct: "food/coffee-bean", options: ["food/coffee-bean", "food/colddrink", "food/muffin"] },
            { word: "Drink", correct: "food/colddrink", options: ["food/colddrink", "food/coffee-bean", "food/pizza"] },
            { word: "Bread", correct: "food/bread", options: ["food/bread", "food/sushi", "food/burger"] }
        ]
    },
    space: {
        id: 'space',
        name: 'Space',
        bg: '/images/level3_space_bg.png',
        icon: 'space/rocket',
        color: 'purple',
        questions: [
            { word: "Rocket", correct: "space/rocket", options: ["space/rocket", "space/earth", "space/mars"] },
            { word: "Earth", correct: "space/earth", options: ["space/earth", "space/mars", "space/jupiter"] },
            { word: "Mars", correct: "space/mars", options: ["space/mars", "space/earth", "space/saturn"] },
            { word: "Jupiter", correct: "space/jupiter", options: ["space/jupiter", "space/saturn", "space/mars"] },
            { word: "Saturn", correct: "space/saturn", options: ["space/saturn", "space/jupiter", "space/earth"] },
            { word: "Moon", correct: "space/moon", options: ["space/moon", "space/earth", "space/rocket"] },
            { word: "Star", correct: "space/falling-star", options: ["space/falling-star", "space/moon", "space/sun"] }
        ]
    },
    tech: {
        id: 'tech',
        name: 'Tech',
        bg: '/images/level4_tech_bg.png',
        icon: 'tech/laptop',
        color: 'blue',
        questions: [
            { word: "Laptop", correct: "tech/laptop", options: ["tech/laptop", "tech/mobile", "tech/keyboard"] },
            { word: "Phone", correct: "tech/mobile", options: ["tech/mobile", "tech/laptop", "tech/headphone"] },
            { word: "Keyboard", correct: "tech/keyboard", options: ["tech/keyboard", "tech/mouse", "tech/desktop"] },
            { word: "Mouse", correct: "tech/mouse", options: ["tech/mouse", "tech/keyboard", "tech/laptop"] },
            { word: "Monitor", correct: "tech/desktop", options: ["tech/desktop", "tech/laptop", "tech/mobile"] },
            { word: "Headphones", correct: "tech/headphone", options: ["tech/headphone", "tech/mobile", "tech/keyboard"] }
        ]
    },
    sports: {
        id: 'sports',
        name: 'Sports',
        bg: '/images/level5_sports_bg.png',
        icon: 'sports/trophy',
        color: 'orange',
        questions: [
            { word: "Basketball", correct: "sports/basketball", options: ["sports/basketball", "sports/football", "sports/swimming"] },
            { word: "Football", correct: "sports/football", options: ["sports/football", "sports/basketball", "sports/running-person"] },
            { word: "Swimming", correct: "sports/swimming", options: ["sports/swimming", "sports/workout", "sports/medal"] },
            { word: "Running", correct: "sports/running-person", options: ["sports/running-person", "sports/football", "sports/swimming"] },
            { word: "Workout", correct: "sports/workout", options: ["sports/workout", "sports/running-person", "sports/football"] },
            { word: "Medal", correct: "sports/medal", options: ["sports/medal", "sports/trophy", "sports/basketball"] },
            { word: "Trophy", correct: "sports/trophy", options: ["sports/trophy", "sports/medal", "sports/football"] }
        ]
    }
};

// Progressive Difficulty per Round (within each theme)
// Timer decreases: 5, 5, 4, 3, 2 seconds
// Options: Always 3 for visual consistency
const ROUND_SETTINGS = {
    0: { timer: 5, optionsCount: 3 },  // Round 1
    1: { timer: 5, optionsCount: 3 },  // Round 2
    2: { timer: 4, optionsCount: 3 },  // Round 3
    3: { timer: 3, optionsCount: 3 },  // Round 4
    4: { timer: 2, optionsCount: 3 }   // Round 5
};

const TOTAL_ROUNDS = 5;

// Helper to get random items from array
const shuffleArray = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
};

// Helper: Get random distractors to fill options if needed, but here options are pre-defined in questions.
// However, we want dynamic options count based on level.
const getOptionsForLevel = (themeId: keyof typeof THEMES, correct: string, count: number): string[] => {
    const theme = THEMES[themeId];
    // Get all unique icons in this theme
    const allIcons = Array.from(new Set(theme.questions.map(q => q.correct)));
    // Filter out correct one
    const distractors = allIcons.filter(icon => icon !== correct);
    // Shuffle and slice
    const selectedDistractors = shuffleArray(distractors).slice(0, count - 1);
    // Add correct and shuffle again
    return shuffleArray([...selectedDistractors, correct]);
};

export const EmojiMatch: FC = () => {
    // Game state
    const [gameState, setGameState] = useState<'start' | 'playing' | 'feedback' | 'ended'>('start');
    const [currentLevel, setCurrentLevel] = useState(1); // Difficulty Level 1-5
    const [currentThemeId, setCurrentThemeId] = useState<keyof typeof THEMES>('nature');

    // Theme Rotation tracking to avoid repeats if possible
    const [playedThemes, setPlayedThemes] = useState<string[]>([]);

    const [coins, setCoins] = useState(0);
    const [roundCoins, setRoundCoins] = useState(0);
    const [currentRound, setCurrentRound] = useState(0);
    const [timeLeft, setTimeLeft] = useState(5);
    const [lastAnswer, setLastAnswer] = useState<'correct' | 'wrong' | null>(null);
    const [shuffledQuestions, setShuffledQuestions] = useState<typeof THEMES['nature']['questions']>([]);
    const [currentOptions, setCurrentOptions] = useState<string[]>([]); // Current round options
    const [shakeWrong, setShakeWrong] = useState(false);
    const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
    const [showConfetti, setShowConfetti] = useState(false);
    const [showVictoryBanner, setShowVictoryBanner] = useState(false);

    // Sound and theme selection state
    const [isMuted, setIsMuted] = useState(false);
    const [selectedStartTheme, setSelectedStartTheme] = useState<keyof typeof THEMES>('nature');
    const themeKeys = Object.keys(THEMES) as (keyof typeof THEMES)[];

    // Gate transition state
    const [showGate, setShowGate] = useState(false);
    const [pendingGameStart, setPendingGameStart] = useState(false);

    // Derived config
    const currentTheme = THEMES[currentThemeId];
    const currentSettings = ROUND_SETTINGS[currentRound as keyof typeof ROUND_SETTINGS] || ROUND_SETTINGS[4];

    // Helper: Pick a new random theme
    const pickRandomTheme = (exclude: string[] = []): keyof typeof THEMES => {
        const allThemes = Object.keys(THEMES) as (keyof typeof THEMES)[];
        const available = allThemes.filter(t => !exclude.includes(t));
        // If we exhausted all, reset available
        const pool = available.length > 0 ? available : allThemes;
        const random = pool[Math.floor(Math.random() * pool.length)];
        return random;
    };

    const startGame = () => {
        // Trigger gate transition
        setShowGate(true);
        setPendingGameStart(true);
    };

    const onGateTransitionEnd = useCallback(() => {
        if (pendingGameStart) {
            setCoins(0);
            setPlayedThemes([]);
            setCurrentThemeId(selectedStartTheme);
            startLevelWithTheme(1, selectedStartTheme);
            setPendingGameStart(false);
        }
        setShowGate(false);
    }, [pendingGameStart, selectedStartTheme]);

    const startLevelWithTheme = (level: number, themeId: keyof typeof THEMES) => {
        setCurrentLevel(level);
        setRoundCoins(0);
        setCurrentRound(0);

        // Prepare questions
        const themeQ = THEMES[themeId].questions;
        const shuffled = shuffleArray(themeQ).slice(0, TOTAL_ROUNDS);
        setShuffledQuestions(shuffled);

        // Prepare first round options
        if (shuffled.length > 0) {
            const opts = getOptionsForLevel(themeId, shuffled[0].correct, ROUND_SETTINGS[0].optionsCount);
            setCurrentOptions(opts);
        }

        setGameState('playing');
        setTimeLeft(ROUND_SETTINGS[0].timer);
        setLastAnswer(null);
        setSelectedIcon(null);
        setShowVictoryBanner(false);
    };

    const startLevel = (level: number) => {
        // Pick new theme, ideally one not played recently if possible
        // But since we restart themes array on start game, we just avoid the *current* one maybe?
        // Let's rely on random choice but try to avoid immediate repetition if levels > themes
        const newTheme = pickRandomTheme([currentThemeId]);
        setCurrentThemeId(newTheme);
        setCurrentLevel(level);
        setRoundCoins(0);
        setCurrentRound(0);

        // Prepare questions
        const themeQ = THEMES[newTheme].questions;
        const shuffled = shuffleArray(themeQ).slice(0, TOTAL_ROUNDS); // Take 5 random questions
        setShuffledQuestions(shuffled);

        // Prepare first round options
        if (shuffled.length > 0) {
            const opts = getOptionsForLevel(newTheme, shuffled[0].correct, ROUND_SETTINGS[0].optionsCount);
            setCurrentOptions(opts);
        }

        setGameState('playing');
        setTimeLeft(ROUND_SETTINGS[0].timer);
        setLastAnswer(null);
        setSelectedIcon(null);
        setShowVictoryBanner(false);
    };

    const restartGame = () => {
        startGame();
    };

    const getLevelColor = () => {
        switch (currentTheme.color) {
            case 'emerald': return 'bg-emerald-500/20 text-emerald-100 border border-emerald-500/30';
            case 'amber': return 'bg-amber-500/20 text-amber-100 border border-amber-500/30';
            case 'purple': return 'bg-purple-500/20 text-purple-100 border border-purple-500/30';
            case 'blue': return 'bg-blue-500/20 text-blue-100 border border-blue-500/30';
            case 'orange': return 'bg-orange-500/20 text-orange-100 border border-orange-500/30';
            default: return 'bg-slate-500/20 text-slate-100 border border-slate-500/30';
        }
    };

    // Sound effects using Web Audio API
    const playSound = (type: 'correct' | 'wrong' | 'win' | 'tick') => {
        if (isMuted) return; // Respect mute setting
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
                osc.frequency.setValueAtTime(800, ctx.currentTime);
                gain.gain.setValueAtTime(0.1, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 0.1);
            }
        } catch (e) {
            // Ignore audio errors
        }
    };

    // Timer Logic
    useEffect(() => {
        if (gameState !== 'playing') return;
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    handleAnswer('', true);
                    return currentSettings.timer;
                }
                if (prev <= 3) playSound('tick');
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [gameState, currentRound, currentLevel]);

    const handleAnswer = (clickedIcon: string, isTimeout = false) => {
        if (gameState !== 'playing') return;

        const currentQ = shuffledQuestions[currentRound];
        if (!currentQ) return; // Safety

        const isCorrect = clickedIcon === currentQ.correct;
        setLastAnswer(isCorrect ? 'correct' : 'wrong');
        setSelectedIcon(clickedIcon);

        if (isCorrect) {
            setRoundCoins(prev => prev + 1);
            // setCoins(prev => prev + 1); // Only add to round coins? No, global coins too? 
            // Previous logic added to both.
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
                if (roundCoins + (isCorrect ? 1 : 0) >= 3) {
                    playSound('win');
                    setShowVictoryBanner(true);
                    setTimeout(() => setShowVictoryBanner(false), 2000);
                }
                setGameState('ended');
            } else {
                setCurrentRound(nextRound);
                // Get NEXT round's settings for progressive difficulty
                const nextSettings = ROUND_SETTINGS[nextRound as keyof typeof ROUND_SETTINGS] || ROUND_SETTINGS[4];

                // Prepare next round options with increased count
                const nextQ = shuffledQuestions[nextRound];
                const opts = getOptionsForLevel(currentThemeId, nextQ.correct, nextSettings.optionsCount);
                setCurrentOptions(opts);

                // Set timer based on next round's difficulty
                setTimeLeft(nextSettings.timer);
                setGameState('playing');
                setLastAnswer(null);
                setSelectedIcon(null);
            }
        }, 800);
    };

    // START SCREEN
    if (gameState === 'start') {
        const selectedThemeData = THEMES[selectedStartTheme];
        const themeIndex = themeKeys.indexOf(selectedStartTheme);

        const prevTheme = () => {
            const newIndex = themeIndex === 0 ? themeKeys.length - 1 : themeIndex - 1;
            setSelectedStartTheme(themeKeys[newIndex]);
        };

        const nextTheme = () => {
            const newIndex = themeIndex === themeKeys.length - 1 ? 0 : themeIndex + 1;
            setSelectedStartTheme(themeKeys[newIndex]);
        };

        return (
            <>
                <GoldenGate isOpen={!showGate} onTransitionEnd={onGateTransitionEnd} />
                <div
                    className="flex h-full w-full flex-col items-center justify-between py-6 px-4 relative overflow-hidden"
                    style={{
                        backgroundImage: `url(/images/start_bg.png)`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    {/* Sound Toggle - Top Right */}
                    <div className="absolute top-4 right-4 z-20">
                        <button
                            onClick={() => setIsMuted(!isMuted)}
                            className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border-2 border-white flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                        >
                            <GameIcon name={isMuted ? 'ui/sound-off' : 'ui/sound-on'} size={28} />
                        </button>
                    </div>

                    {/* Title Section */}
                    <div className="flex flex-col items-center pt-8 relative z-10">
                        <div className="relative">
                            {/* Glow effect */}
                            <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-pink-400 to-orange-400 opacity-50 rounded-full scale-150" />
                            <h1 className="relative text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-400 via-orange-500 to-red-500 tracking-tight drop-shadow-lg"
                                style={{
                                    WebkitTextStroke: '2px rgba(139, 69, 19, 0.3)',
                                    textShadow: '0 4px 0 rgba(139, 69, 19, 0.4), 0 8px 20px rgba(0,0,0,0.2)'
                                }}
                            >
                                EMOJI
                            </h1>
                            <h1 className="relative text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-green-400 via-emerald-500 to-green-600 tracking-wide -mt-2"
                                style={{
                                    WebkitTextStroke: '2px rgba(0, 80, 0, 0.3)',
                                    textShadow: '0 4px 0 rgba(0, 80, 0, 0.4), 0 8px 20px rgba(0,0,0,0.2)'
                                }}
                            >
                                MATCH
                            </h1>
                        </div>
                    </div>

                    {/* Theme Selector */}
                    <div className="flex flex-col items-center gap-4 w-full max-w-sm relative z-10">
                        <p className="text-sm font-bold text-slate-700 uppercase tracking-widest">Choose Theme</p>

                        <div className="flex items-center gap-4 w-full">
                            {/* Left Arrow */}
                            <button
                                onClick={prevTheme}
                                className="w-12 h-12 rounded-full bg-gradient-to-b from-sky-400 to-sky-500 shadow-lg border-b-4 border-sky-600 flex items-center justify-center text-white text-2xl font-bold transition-all duration-200 hover:scale-110 active:scale-95 active:border-b-2"
                            >
                                ‹
                            </button>

                            {/* Theme Preview Card */}
                            <div
                                className="flex-1 flex flex-col items-center gap-3 py-6 px-4 rounded-3xl bg-white/90 backdrop-blur-sm shadow-xl border-4 border-white transition-all duration-300 min-h-[180px]"
                                style={{
                                    boxShadow: '0 8px 0 rgba(0,0,0,0.1), 0 12px 30px rgba(0,0,0,0.15)'
                                }}
                            >
                                <div className="relative">
                                    <div
                                        className="absolute inset-0 blur-xl rounded-full opacity-50"
                                        style={{
                                            backgroundColor: selectedThemeData.color === 'emerald' ? '#10b981' :
                                                selectedThemeData.color === 'amber' ? '#f59e0b' :
                                                    selectedThemeData.color === 'purple' ? '#8b5cf6' :
                                                        selectedThemeData.color === 'blue' ? '#3b82f6' : '#f97316'
                                        }}
                                    />
                                    <GameIcon name={selectedThemeData.icon} size={80} className="relative z-10" />
                                </div>
                                <h3 className="text-xl font-black text-slate-800 uppercase tracking-wide min-w-[80px] text-center">
                                    {selectedThemeData.name}
                                </h3>
                                <div className="flex gap-1">
                                    {themeKeys.map((_, i) => (
                                        <div
                                            key={i}
                                            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === themeIndex ? 'bg-slate-800 scale-125' : 'bg-slate-300'}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Right Arrow */}
                            <button
                                onClick={nextTheme}
                                className="w-12 h-12 rounded-full bg-gradient-to-b from-sky-400 to-sky-500 shadow-lg border-b-4 border-sky-600 flex items-center justify-center text-white text-2xl font-bold transition-all duration-200 hover:scale-110 active:scale-95 active:border-b-2"
                            >
                                ›
                            </button>
                        </div>
                    </div>

                    {/* Play Button */}
                    <div className="w-full px-4 pb-4 relative z-10">
                        <button
                            onClick={startGame}
                            className="w-full rounded-2xl bg-gradient-to-b from-green-400 to-green-500 py-4 text-2xl font-black text-white shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 border-b-4 border-green-600 active:border-b-2 uppercase tracking-wider"
                            style={{
                                boxShadow: '0 6px 0 #16a34a, 0 10px 20px rgba(0,0,0,0.2)'
                            }}
                        >
                            Play
                        </button>
                    </div>
                </div>
            </>
        );
    }

    // PLAYING / FEEDBACK SCREEN
    if (gameState === 'playing' || gameState === 'feedback') {
        const currentQ = shuffledQuestions[currentRound];

        return (
            <div
                className="flex h-full w-full flex-col items-center py-4 px-4 relative overflow-hidden transition-colors duration-500"
                style={{
                    backgroundImage: `url(${currentTheme.bg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

                {/* Confetti */}
                {showConfetti && (
                    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
                        {[...Array(20)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute animate-confetti"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `-10px`,
                                    backgroundColor: ['#ff0', '#f0f', '#0ff', '#0f0'][Math.floor(Math.random() * 4)],
                                    width: '8px',
                                    height: '8px',
                                    animationDelay: `${Math.random() * 0.5}s`,
                                    animationDuration: `${0.5 + Math.random() * 1}s`
                                }}
                            />
                        ))}
                    </div>
                )}

                {/* Header */}
                <div className="relative z-10 flex items-center justify-center p-4 pt-4">
                    <div className={`flex items-center gap-2 rounded-full px-3 py-1.5 backdrop-blur-md ${getLevelColor()}`}>
                        <span>Level {currentLevel}</span>
                        <div className="h-1 w-1 rounded-full bg-current opacity-50" />
                        <span className="uppercase text-xs font-bold tracking-wider">{currentTheme.name}</span>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="relative z-10 px-4 w-full">
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                            className="h-full bg-white transition-all duration-300 ease-out"
                            style={{ width: `${((currentRound) / TOTAL_ROUNDS) * 100}%` }}
                        />
                    </div>
                </div>

                {/* Timer */}
                <div className="relative z-10 flex justify-center py-4">
                    <div className={`relative flex h-16 w-16 items-center justify-center rounded-full border-4 backdrop-blur-md transition-colors duration-300
                        ${timeLeft <= 2 ? 'border-red-500 bg-red-500/20' : 'border-white bg-white/10'}`}>
                        <span className={`text-2xl font-black ${timeLeft <= 2 ? 'text-red-400 animate-pulse' : 'text-white'}`}>
                            {timeLeft}
                        </span>
                        {/* Circular progress could go here */}
                    </div>
                </div>

                {/* Question */}
                <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 px-4 pb-4">
                    <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h2 className="text-sm font-medium text-slate-300 uppercase tracking-widest mb-2">Find The</h2>
                        <div className="text-4xl font-black text-white drop-shadow-lg scale-110">
                            {currentQ?.word}
                        </div>
                    </div>

                    {/* Options - Centered Flex Layout */}
                    <div className="flex flex-wrap items-center justify-center gap-4 w-full max-w-sm">
                        {currentOptions.map((iconName, idx) => {
                            const isSelected = selectedIcon === iconName;
                            const isCorrect = iconName === currentQ?.correct;
                            const showResult = gameState === 'feedback';

                            // Determine style state
                            let stateClass = 'bg-white/10 border-white/20 hover:bg-white/20'; // default

                            if (showResult) {
                                if (isSelected && isCorrect) stateClass = 'bg-green-500 border-green-400 ring-2 ring-green-300 shadow-[0_0_20px_rgba(74,222,128,0.5)] scale-105';
                                else if (isSelected && !isCorrect) stateClass = 'bg-red-500 border-red-400 ring-2 ring-red-300 shadow-[0_0_20px_rgba(248,113,113,0.5)] opacity-50'; // Wrong selection
                                else if (isCorrect) stateClass = 'bg-green-500/50 border-green-400/50 scale-105'; // Reveal correct
                                else stateClass = 'opacity-30 bg-white/5'; // Dim others
                            }

                            return (
                                <button
                                    key={`${idx}-${iconName}`}
                                    onClick={() => !showResult && handleAnswer(iconName)}
                                    disabled={showResult}
                                    className={`
                                        aspect-square group relative flex items-center justify-center rounded-2xl border-2 backdrop-blur-sm transition-all duration-300
                                        ${stateClass}
                                        ${shakeWrong && isSelected && !isCorrect ? 'animate-shake' : ''}
                                    `}
                                >
                                    <GameIcon
                                        name={iconName}
                                        size={currentSettings.optionsCount > 6 ? 50 : 70}
                                        className={`transition-transform duration-300 ${!showResult && 'group-hover:scale-110 group-active:scale-90'}`}
                                    />

                                    {/* Status Badges */}
                                    {showResult && isSelected && (
                                        <div className="absolute -top-2 -right-2 rounded-full bg-white p-1 shadow-md animate-in zoom-in duration-300">
                                            {isCorrect ? '✅' : '❌'}
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    }

    // GAME OVER SCREEN
    if (gameState === 'ended') {
        const selectedThemeData = THEMES[selectedStartTheme];
        const themeIndex = themeKeys.indexOf(selectedStartTheme);

        const prevTheme = () => {
            const newIndex = themeIndex === 0 ? themeKeys.length - 1 : themeIndex - 1;
            setSelectedStartTheme(themeKeys[newIndex]);
        };

        const nextTheme = () => {
            const newIndex = themeIndex === themeKeys.length - 1 ? 0 : themeIndex + 1;
            setSelectedStartTheme(themeKeys[newIndex]);
        };

        const playWithNewTheme = () => {
            setShowGate(true);
            setPendingGameStart(true);
        };

        const goHome = () => {
            setShowGate(true);
            // Set a flag to go home after transition
            setTimeout(() => {
                setGameState('start');
                setShowGate(false);
            }, 600); // Wait for gate to close then open
        };

        return (
            <>
                <GoldenGate isOpen={!showGate} onTransitionEnd={onGateTransitionEnd} />
                <div
                    className="flex h-full w-full flex-col items-center justify-between py-6 px-4 relative overflow-hidden"
                    style={{
                        backgroundImage: `url(/images/end_bg.png)`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    {/* Sound Toggle - Top Right */}
                    <div className="absolute top-4 right-4 z-20">
                        <button
                            onClick={() => setIsMuted(!isMuted)}
                            className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border-2 border-white flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                        >
                            <GameIcon name={isMuted ? 'ui/sound-off' : 'ui/sound-on'} size={28} />
                        </button>
                    </div>

                    {/* Victory Banner with Score */}
                    <div className="flex flex-col items-center pt-6 relative z-10">
                        <VictoryBanner score={roundCoins} totalRounds={TOTAL_ROUNDS} themeName={currentTheme.name} />
                    </div>

                    {/* Theme Selector for Next Round */}
                    <div className="flex flex-col items-center gap-3 w-full max-w-sm relative z-10">
                        <p className="text-sm font-bold text-slate-600 uppercase tracking-widest">Next Theme</p>

                        <div className="flex items-center gap-3 w-full">
                            {/* Left Arrow */}
                            <button
                                onClick={prevTheme}
                                className="w-11 h-11 rounded-full bg-gradient-to-b from-sky-400 to-sky-500 shadow-lg border-b-4 border-sky-600 flex items-center justify-center text-white text-xl font-bold transition-all duration-200 hover:scale-110 active:scale-95"
                            >
                                ‹
                            </button>

                            {/* Theme Preview Card */}
                            <div className="flex-1 flex items-center gap-3 py-3 px-4 rounded-2xl bg-white/95 backdrop-blur-sm shadow-lg border-2 border-white min-h-[68px]">
                                <GameIcon name={selectedThemeData.icon} size={48} />
                                <div className="flex-1">
                                    <span className="text-base font-black text-slate-800 uppercase tracking-wide">{selectedThemeData.name}</span>
                                    <div className="flex gap-1 mt-1">
                                        {themeKeys.map((_, i) => (
                                            <div
                                                key={i}
                                                className={`w-2 h-2 rounded-full transition-all ${i === themeIndex ? 'bg-slate-700 scale-110' : 'bg-slate-300'}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Right Arrow */}
                            <button
                                onClick={nextTheme}
                                className="w-11 h-11 rounded-full bg-gradient-to-b from-sky-400 to-sky-500 shadow-lg border-b-4 border-sky-600 flex items-center justify-center text-white text-xl font-bold transition-all duration-200 hover:scale-110 active:scale-95"
                            >
                                ›
                            </button>
                        </div>
                    </div>

                    {/* Buttons - Flex Row */}
                    <div className="flex w-full gap-3 relative z-10">
                        {/* Home Button */}
                        <button
                            onClick={goHome}
                            className="flex-1 rounded-xl bg-gradient-to-b from-slate-200 to-slate-300 py-3 text-sm font-bold text-slate-700 shadow-md transition-all duration-200 hover:scale-105 active:scale-95 border-b-3 border-slate-400 uppercase tracking-wide"
                        >
                            🏠 Home
                        </button>

                        {/* Play Again Button */}
                        <button
                            onClick={playWithNewTheme}
                            className="flex-[2] rounded-xl bg-gradient-to-b from-green-400 to-green-500 py-3 text-sm font-black text-white shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 border-b-3 border-green-600 uppercase tracking-wide"
                            style={{ boxShadow: '0 4px 0 #16a34a' }}
                        >
                            ▶ Play Again
                        </button>
                    </div>
                </div>
            </>
        );
    }
    return null;
};

export default EmojiMatch;
