"use client";

import { FC, useState, useEffect, useCallback, useRef } from 'react';
import { VictoryBanner, GoldenGate, GameIcon, ThemeSelector } from './VisualComponents';
import { GameUI } from './GameUI';

// --- Configuration ---
import { THEMES, ROUND_SETTINGS, TOTAL_ROUNDS, type ThemeId } from './config/themes';

// --- Constants ---
const FEEDBACK_DELAY_MS = 800;
const WIN_THRESHOLD = 3;
const CONFETTI_DURATION_MS = 800;
const VICTORY_BANNER_DURATION_MS = 2000;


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
    const [currentThemeId, setCurrentThemeId] = useState<keyof typeof THEMES>('animals');

    // Theme Rotation tracking to avoid repeats if possible
    const [playedThemes, setPlayedThemes] = useState<string[]>([]);

    const [coins, setCoins] = useState(0);
    const [roundCoins, setRoundCoins] = useState(0);
    const [currentRound, setCurrentRound] = useState(0);
    const [timeLeft, setTimeLeft] = useState(5);
    const [lastAnswer, setLastAnswer] = useState<'correct' | 'wrong' | null>(null);
    const [shuffledQuestions, setShuffledQuestions] = useState<typeof THEMES['animals']['questions']>([]);
    const [currentOptions, setCurrentOptions] = useState<string[]>([]); // Current round options
    const [shakeWrong, setShakeWrong] = useState(false);
    const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
    const [showConfetti, setShowConfetti] = useState(false);
    const [showVictoryBanner, setShowVictoryBanner] = useState(false);

    // Sound and theme selection state
    const [isMuted, setIsMuted] = useState(false);
    const [selectedStartTheme, setSelectedStartTheme] = useState<keyof typeof THEMES>('animals');
    const themeKeys = Object.keys(THEMES) as (keyof typeof THEMES)[];

    // Gate transition state
    const [showGate, setShowGate] = useState(false);
    const [pendingGameStart, setPendingGameStart] = useState(false);

    // AudioContext singleton ref to prevent memory leaks
    const audioContextRef = useRef<AudioContext | null>(null);

    // Derived config
    const currentTheme = THEMES[currentThemeId];
    const currentSettings = ROUND_SETTINGS[currentRound] ?? ROUND_SETTINGS[4];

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
        // IMPORTANT: Do NOT shuffle - progressive difficulty requires fixed order (L1→L2→L3→L4→L5)
        const orderedQuestions = themeQ.slice(0, TOTAL_ROUNDS);
        setShuffledQuestions(orderedQuestions);

        // Prepare first round options
        if (orderedQuestions.length > 0) {
            const opts = getOptionsForLevel(themeId, orderedQuestions[0].correct, ROUND_SETTINGS[0].optionsCount);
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
        // IMPORTANT: Do NOT shuffle - progressive difficulty requires fixed order
        const orderedQuestions = themeQ.slice(0, TOTAL_ROUNDS);
        setShuffledQuestions(orderedQuestions);

        // Prepare first round options
        if (orderedQuestions.length > 0) {
            const opts = getOptionsForLevel(newTheme, orderedQuestions[0].correct, ROUND_SETTINGS[0].optionsCount);
            setCurrentOptions(opts);
        }

        setGameState('playing');
        setTimeLeft(ROUND_SETTINGS[0].timer);
        setLastAnswer(null);
        setSelectedIcon(null);
        setShowVictoryBanner(false);
    };

    // Sound effects using Web Audio API - memoized with singleton AudioContext
    const playSound = useCallback((type: 'correct' | 'wrong' | 'win' | 'tick') => {
        if (isMuted) return; // Respect mute setting
        try {
            // Reuse existing AudioContext or create new one
            if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
                const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
                audioContextRef.current = new AudioContextClass();
            }
            const ctx = audioContextRef.current;

            // Resume context if suspended (browser autoplay policy)
            if (ctx.state === 'suspended') {
                ctx.resume();
            }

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
        } catch {
            // Ignore audio errors
        }
    }, [isMuted]);

    // Handle user answer selection - memoized to be used in useEffect
    const handleAnswer = useCallback((clickedIcon: string, isTimeout = false) => {
        if (gameState !== 'playing') return;

        const currentQ = shuffledQuestions[currentRound];
        if (!currentQ) return; // Safety

        const isCorrect = clickedIcon === currentQ.correct;
        setLastAnswer(isCorrect ? 'correct' : 'wrong');
        setSelectedIcon(clickedIcon);

        if (isCorrect) {
            setRoundCoins(prev => prev + 1);
            setCoins(prev => prev + 1);
            playSound('correct');
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), CONFETTI_DURATION_MS);
        } else {
            playSound('wrong');
            setShakeWrong(true);
            setTimeout(() => setShakeWrong(false), 500);
        }

        setGameState('feedback');

        setTimeout(() => {
            const nextRound = currentRound + 1;
            if (nextRound >= TOTAL_ROUNDS) {
                if (roundCoins + (isCorrect ? 1 : 0) >= WIN_THRESHOLD) {
                    playSound('win');
                    setShowVictoryBanner(true);
                    setTimeout(() => setShowVictoryBanner(false), VICTORY_BANNER_DURATION_MS);
                }
                setGameState('ended');
            } else {
                setCurrentRound(nextRound);
                // Get NEXT round's settings for progressive difficulty
                const nextSettings = ROUND_SETTINGS[nextRound] ?? ROUND_SETTINGS[4];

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
        }, FEEDBACK_DELAY_MS);
    }, [gameState, shuffledQuestions, currentRound, roundCoins, currentThemeId, playSound]);

    // Timer Logic - with proper dependencies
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
    }, [gameState, currentSettings.timer, handleAnswer, playSound]);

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
            <div className="h-full w-full flex-shrink-0">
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
                            aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
                            className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border-2 border-white flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                        >
                            <GameIcon name={isMuted ? 'ui/sound-off' : 'ui/sound-on'} size={28} />
                        </button>
                    </div>

                    {/* Title Section */}
                    <div className="flex flex-col items-center pt-10 mb-6 relative z-10">
                        <div className="relative">
                            {/* Glow effect */}
                            <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-pink-400 to-orange-400 opacity-50 rounded-full scale-150" />
                            <h1 className="relative text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-400 via-orange-500 to-red-500 tracking-tight drop-shadow-lg"
                                style={{
                                    WebkitTextStroke: '2px rgba(139, 69, 19, 0.3)',
                                    textShadow: '0 4px 0 rgba(139, 69, 19, 0.4), 0 8px 20px rgba(0,0,0,0.2)'
                                }}
                            >
                                EMOJI
                            </h1>
                            <h1 className="relative text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-green-400 via-emerald-500 to-green-600 tracking-wide -mt-1"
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
                    <ThemeSelector
                        selectedTheme={selectedThemeData}
                        themeIndex={themeIndex}
                        totalThemes={themeKeys.length}
                        onPrev={prevTheme}
                        onNext={nextTheme}
                    />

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
            </div>
        );
    }

    // PLAYING / FEEDBACK SCREEN
    if (gameState === 'playing' || gameState === 'feedback') {
        const currentQ = shuffledQuestions[currentRound];

        return (
            <div className="h-full w-full flex-shrink-0">
                <GoldenGate isOpen={!showGate} onTransitionEnd={onGateTransitionEnd} />
                <div
                    className="flex h-full w-full flex-col items-center  justify-start py-6 px-8 relative overflow-hidden"
                    style={{
                        backgroundImage: `url(${currentTheme.bg})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]" />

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

                    {/* Use GameUI Component */}
                    <GameUI
                        currentQuestion={currentQ!}
                        currentOptions={currentOptions}
                        currentRound={currentRound}
                        totalRounds={TOTAL_ROUNDS}
                        currentLevel={currentLevel}
                        themeName={currentTheme.name}
                        timeLeft={timeLeft}
                        selectedIcon={selectedIcon}
                        shakeWrong={shakeWrong}
                        gameState={gameState}
                        onIconClick={handleAnswer}
                    />
                </div>
            </div>
        );
    }

    // GAME OVER SCREEN - Playful Cartoon Style
    if (gameState === 'ended') {
        const isWin = roundCoins >= 3;
        const earnedStars = roundCoins;

        // Enhanced Confetti particles - more and varied
        const confetti = [...Array(50)].map((_, i) => ({
            color: ['#facc15', '#22c55e', '#3b82f6', '#f472b6', '#f97316', '#a855f7', '#ef4444', '#06b6d4'][i % 8],
            left: `${5 + Math.random() * 90}%`,
            delay: Math.random() * 1.5,
            size: 8 + Math.random() * 10,
            duration: 2 + Math.random() * 2,
            rotation: Math.random() * 360,
            shape: i % 3, // 0 = square, 1 = rectangle, 2 = circle
        }));

        return (
            <div className="h-full w-full flex-shrink-0">
                <GoldenGate isOpen={!showGate} onTransitionEnd={onGateTransitionEnd} />
                <div
                    className="flex h-full w-full flex-col items-center justify-between py-6 px-4 relative overflow-hidden"
                    style={{
                        backgroundImage: 'url(/images/end_bg.png)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    {/* Enhanced Confetti */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
                        {confetti.map((c, i) => (
                            <div
                                key={i}
                                className="absolute animate-confetti-fall"
                                style={{
                                    backgroundColor: c.color,
                                    left: c.left,
                                    top: '-20px',
                                    width: c.shape === 1 ? c.size * 0.5 : c.size,
                                    height: c.shape === 1 ? c.size * 1.5 : c.size,
                                    borderRadius: c.shape === 2 ? '50%' : '2px',
                                    animationDelay: `${c.delay}s`,
                                    animationDuration: `${c.duration}s`,
                                    transform: `rotate(${c.rotation}deg)`,
                                }}
                            />
                        ))}
                    </div>

                    {/* Sound Toggle - Top Right */}
                    <div className="absolute top-4 right-4 z-20">
                        <button
                            onClick={() => setIsMuted(!isMuted)}
                            aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
                            className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border-2 border-white flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                        >
                            <GameIcon name={isMuted ? 'ui/sound-off' : 'ui/sound-on'} size={24} />
                        </button>
                    </div>

                    {/* Score - Top Left */}
                    <div className="absolute top-4 left-4 z-20">
                        <div className="bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-md border-2 border-white">
                            <span className="text-xl font-black text-slate-700">{roundCoins}/{TOTAL_ROUNDS}</span>
                        </div>
                    </div>

                    {/* Title Section */}
                    <div className="flex flex-col items-center pt-12 relative z-10">
                        <div className="relative">
                            {/* Glow effect */}
                            <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-pink-400 to-orange-400 opacity-50 rounded-full scale-150" />
                            <h1 className="relative text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-400 via-orange-500 to-red-500 tracking-tight drop-shadow-lg"
                                style={{
                                    WebkitTextStroke: '2px rgba(139, 69, 19, 0.3)',
                                    textShadow: '0 4px 0 rgba(139, 69, 19, 0.4), 0 8px 20px rgba(0,0,0,0.2)'
                                }}
                            >
                                {isWin ? 'YOU WIN!' : 'GAME OVER'}
                            </h1>
                        </div>
                    </div>

                    {/* Theme Selector */}
                    <ThemeSelector
                        selectedTheme={THEMES[selectedStartTheme]}
                        themeIndex={themeKeys.indexOf(selectedStartTheme)}
                        totalThemes={themeKeys.length}
                        onPrev={() => {
                            const idx = themeKeys.indexOf(selectedStartTheme);
                            const newIndex = idx === 0 ? themeKeys.length - 1 : idx - 1;
                            setSelectedStartTheme(themeKeys[newIndex]);
                        }}
                        onNext={() => {
                            const idx = themeKeys.indexOf(selectedStartTheme);
                            const newIndex = idx === themeKeys.length - 1 ? 0 : idx + 1;
                            setSelectedStartTheme(themeKeys[newIndex]);
                        }}
                        label="Choose Next Theme"
                    />

                    {/* Buttons - Grid Layout */}
                    <div className="w-full px-2 pb-4 mt-1 relative z-10 flex gap-3">
                        {/* Home Button */}
                        <button
                            onClick={() => {
                                setShowGate(true);
                                setTimeout(() => {
                                    setGameState('start');
                                    setShowGate(false);
                                }, 600);
                            }}
                            className="flex-1 rounded-xl bg-gradient-to-b from-rose-400 to-rose-500 py-3 px-3 text-sm font-bold text-white shadow-md transition-all duration-200 hover:scale-105 active:scale-95 border-b-3 border-rose-600 uppercase tracking-wide flex items-center justify-center gap-1"
                            style={{
                                boxShadow: '0 3px 0 #e11d48, 0 5px 10px rgba(0,0,0,0.12)'
                            }}
                        >
                            <GameIcon name="ui/home" size={28} /> Home
                        </button>

                        {/* Play Button */}
                        <button
                            onClick={() => {
                                setShowGate(true);
                                setPendingGameStart(true);
                            }}
                            className="flex-1 rounded-xl bg-gradient-to-b from-green-400 to-green-500 py-3 text-lg font-black px-3 text-white shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 border-b-3 border-green-600 uppercase tracking-wider"
                            style={{
                                boxShadow: '0 4px 0 #16a34a, 0 6px 12px rgba(0,0,0,0.15)'
                            }}
                        >
                            Play
                        </button>
                    </div>

                    {/* Confetti Animation Styles */}
                    <style jsx>{`
                        @keyframes confetti-fall {
                            0% { transform: translateY(0) rotate(0deg); opacity: 1; }
                            100% { transform: translateY(400px) rotate(720deg); opacity: 0; }
                        }
                        .animate-confetti-fall {
                            animation: confetti-fall ease-out forwards;
                        }
                    `}</style>
                </div>
            </div>
        );
    }
    return null;
};

export default EmojiMatch;
