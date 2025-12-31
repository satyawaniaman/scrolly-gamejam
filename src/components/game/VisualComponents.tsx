/**
 * Shared Visual Components for Emoji Match Game
 * Combines: TimerIcon, GoldenGate, VictoryBanner, GameIcon
 * Purpose: Consolidate files for easier game jam submission
 */

import { FC, useEffect, useState, useMemo } from 'react';
import Image from 'next/image';

// ============================================================================
// GAME ICON - Icon renderer with rounded corners
// ============================================================================

interface GameIconProps {
    name: string;
    size?: number;
    className?: string;
}

export const GameIcon: FC<GameIconProps> = ({ name, size = 100, className = '' }) => {
    return (
        <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
            <Image
                src={`/icons/${name.toLowerCase()}.png`}
                alt={name}
                width={size}
                height={size}
                className="w-full h-full object-cover drop-shadow-md rounded-2xl"
            />
        </div>
    );
};

// ============================================================================
// TIMER ICON - Animated alarm clock
// ============================================================================

interface TimerIconProps {
    size?: number;
    urgent?: boolean;
    className?: string;
}

export const TimerIcon: FC<TimerIconProps> = ({
    size = 24,
    urgent = false,
    className = ''
}) => {
    return (
        <div className={`inline-flex ${urgent ? 'animate-timer-shake' : ''} ${className}`}>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width={size}
                height={size}
                viewBox="0 0 430 430"
                className="transition-transform"
            >
                {/* Clock legs */}
                <path
                    fill="none"
                    stroke="#232323"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="7"
                    d="m-149.999 23.734 47.469-47.468m252.529 47.468L102.53-23.734"
                    transform="translate(215 351.266)"
                />
                {/* Clock face */}
                <path
                    fill="#EBE6EE"
                    d="M0 145c80.081 0 145-64.919 145-145S80.081-145 0-145-145-80.081-145 0-80.081 145 0 145"
                    transform="translate(215 225.001)"
                />
                {/* Pink ring */}
                <path
                    fill="#F18AA8"
                    d="M215 370c80.081 0 145-64.919 145-145S295.081 80 215 80 70 144.919 70 225s64.919 145 145 145m125-145c0 69.036-55.964 125-125 125S90 294.036 90 225s55.964-125 125-125 125 55.964 125 125"
                />
                {/* Clock outline */}
                <path
                    fill="none"
                    stroke="#232323"
                    strokeWidth="7"
                    d="M0 145c80.081 0 145-64.919 145-145S80.081-145 0-145-145-80.081-145 0-80.081 145 0 145z"
                    transform="translate(215 225.001)"
                />
                {/* Left bell */}
                <path
                    fill="#FFC638"
                    d="M-35.085 49.664c1.113 1.228 3.018 1.224 4.19.052l80.611-80.611c1.172-1.172 1.176-3.077-.052-4.19-23.551-21.341-59.96-20.651-82.68 2.069s-23.41 59.129-2.069 82.68"
                    transform="translate(91.802 101.802)"
                    className={urgent ? 'origin-center animate-bell-ring' : ''}
                />
                <path
                    fill="none"
                    stroke="#232323"
                    strokeWidth="7"
                    d="M-35.085 49.664c1.113 1.228 3.018 1.224 4.19.052l80.611-80.611c1.172-1.172 1.176-3.077-.052-4.19-23.551-21.341-59.96-20.651-82.68 2.069s-23.41 59.129-2.069 82.68z"
                    transform="translate(91.802 101.802)"
                />
                {/* Clock hands */}
                <path
                    fill="none"
                    stroke="#232323"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="7"
                    d="M22.5 45h-45m0 0v-90"
                    transform="translate(237.5 185.001)"
                />
                {/* Right bell */}
                <path
                    fill="#FFC638"
                    d="M35.085 49.664c-1.113 1.228-3.018 1.224-4.19.052l-80.611-80.611c-1.172-1.172-1.176-3.077.052-4.19 23.551-21.341 59.96-20.651 82.68 2.069s23.41 59.129 2.069 82.68"
                    transform="translate(338.197 101.804)"
                    className={urgent ? 'origin-center animate-bell-ring-reverse' : ''}
                />
                <path
                    fill="none"
                    stroke="#232323"
                    strokeWidth="7"
                    d="M35.085 49.664c-1.113 1.228-3.018 1.224-4.19.052l-80.611-80.611c-1.172-1.172-1.176-3.077.052-4.19 23.551-21.341 59.96-20.651 82.68 2.069s23.41 59.129 2.069 82.68z"
                    transform="translate(338.197 101.804)"
                />
            </svg>

            <style jsx>{`
                @keyframes timer-shake {
                    0%, 100% { transform: translateX(0) rotate(0deg); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-2px) rotate(-2deg); }
                    20%, 40%, 60%, 80% { transform: translateX(2px) rotate(2deg); }
                }
                .animate-timer-shake { 
                    animation: timer-shake 0.4s ease-in-out infinite; 
                }
                
                @keyframes bell-ring {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(8deg); }
                    75% { transform: rotate(-8deg); }
                }
                .animate-bell-ring {
                    animation: bell-ring 0.3s ease-in-out infinite;
                    transform-origin: bottom right;
                }
                .animate-bell-ring-reverse {
                    animation: bell-ring 0.3s ease-in-out infinite reverse;
                    transform-origin: bottom left;
                }
            `}</style>
        </div>
    );
};

// ============================================================================
// GOLDEN GATE - Screen transition effect
// ============================================================================

interface GoldenGateProps {
    isOpen: boolean;
    onTransitionEnd?: () => void;
}

export const GoldenGate: FC<GoldenGateProps> = ({ isOpen, onTransitionEnd }) => {
    const [phase, setPhase] = useState<'idle' | 'closing' | 'closed' | 'opening'>('idle');

    useEffect(() => {
        if (!isOpen && phase === 'idle') {
            setPhase('closing');
            setTimeout(() => {
                setPhase('closed');
                setTimeout(() => {
                    setPhase('opening');
                    setTimeout(() => {
                        setPhase('idle');
                        onTransitionEnd?.();
                    }, 500);
                }, 200);
            }, 400);
        }
    }, [isOpen, phase, onTransitionEnd]);

    if (phase === 'idle') return null;

    return (
        <div className="absolute inset-0 z-[100] pointer-events-none overflow-hidden">
            {/* Left Door */}
            <div
                className="absolute top-0 bottom-0 left-0 w-1/2"
                style={{
                    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #b45309 100%)',
                    boxShadow: 'inset -10px 0 30px rgba(0,0,0,0.3), 4px 0 10px rgba(0,0,0,0.2)',
                    transform: phase === 'closing' || phase === 'closed' ? 'translateX(0)' : 'translateX(-100%)',
                    transition: 'transform 0.4s ease-in-out',
                }}
            >
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-1/2 right-4 -translate-y-1/2 w-8 h-32 rounded-full bg-gradient-to-b from-yellow-300 to-amber-600 shadow-inner" />
                    <div className="absolute top-1/4 right-8 w-4 h-4 rounded-full bg-yellow-300/50" />
                    <div className="absolute top-3/4 right-8 w-4 h-4 rounded-full bg-yellow-300/50" />
                </div>
                <div className="absolute top-0 bottom-0 right-0 w-1 bg-gradient-to-b from-yellow-400 via-amber-500 to-yellow-400" />
            </div>

            {/* Right Door */}
            <div
                className="absolute top-0 bottom-0 right-0 w-1/2"
                style={{
                    background: 'linear-gradient(225deg, #f59e0b 0%, #d97706 50%, #b45309 100%)',
                    boxShadow: 'inset 10px 0 30px rgba(0,0,0,0.3), -4px 0 10px rgba(0,0,0,0.2)',
                    transform: phase === 'closing' || phase === 'closed' ? 'translateX(0)' : 'translateX(100%)',
                    transition: 'transform 0.4s ease-in-out',
                }}
            >
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-1/2 left-4 -translate-y-1/2 w-8 h-32 rounded-full bg-gradient-to-b from-yellow-300 to-amber-600 shadow-inner" />
                    <div className="absolute top-1/4 left-8 w-4 h-4 rounded-full bg-yellow-300/50" />
                    <div className="absolute top-3/4 left-8 w-4 h-4 rounded-full bg-yellow-300/50" />
                </div>
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-yellow-400 via-amber-500 to-yellow-400" />
            </div>

            {/* Center glow */}
            {phase === 'closed' && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4 h-full bg-gradient-to-b from-transparent via-yellow-400/50 to-transparent animate-pulse" />
                </div>
            )}
        </div>
    );
};

// ============================================================================
// VICTORY BANNER - Celebration card with confetti
// ============================================================================

interface VictoryBannerProps {
    score?: number;
    totalRounds?: number;
    themeName?: string;
}

export const VictoryBanner: FC<VictoryBannerProps> = ({ score, totalRounds = 5, themeName }) => {
    const confetti = useMemo(() =>
        [...Array(40)].map((_, i) => ({
            color: ['#facc15', '#22c55e', '#3b82f6', '#f472b6', '#f97316', '#a855f7', '#ef4444', '#06b6d4'][i % 8],
            left: `${Math.random() * 100}%`,
            delay: `${Math.random() * 0.5}s`,
            rotation: Math.random() * 360,
            size: 8 + Math.random() * 8,
            duration: 2 + Math.random() * 2,
            distance: 300 + Math.random() * 200,
        })), []
    );

    const isWin = score !== undefined && score >= 3;

    // Star rating = score (0-5)
    const earnedStars = score || 0;

    return (
        <div className="relative flex flex-col items-center z-50 pt-10 px-4 w-full">
            {/* Confetti */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
                {confetti.map((conf, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full animate-confetti-fall"
                        style={{
                            backgroundColor: conf.color,
                            left: conf.left,
                            top: '-20px',
                            width: `${conf.size}px`,
                            height: `${conf.size}px`,
                            animationDelay: conf.delay,
                            animationDuration: `${conf.duration}s`,
                            '--fall-distance': `${conf.distance}px`,
                            '--rotation': `${conf.rotation}deg`,
                        } as React.CSSProperties}
                    />
                ))}
            </div>

            {/* Bouncy Banner Card */}
            <div
                className={`
                    relative w-full max-w-sm rounded-3xl p-6 text-center transform transition-all duration-500 animate-in zoom-in-50 slide-in-from-bottom-10
                    ${isWin
                        ? 'bg-gradient-to-b from-yellow-300 via-amber-200 to-amber-300 border-4 border-white shadow-[0_10px_40px_-10px_rgba(245,158,11,0.6)]'
                        : 'bg-gradient-to-b from-blue-200 via-slate-200 to-slate-300 border-4 border-white shadow-xl'}
                `}
                style={{
                    animation: 'bounce-custom 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
            >
                {/* Floating Stars Header - 5 stars for 5 levels */}
                <div className="flex justify-center gap-1 -mt-10 mb-3">
                    {[1, 2, 3, 4, 5].map((star, i) => (
                        <div
                            key={i}
                            className={`
                                text-3xl drop-shadow-md transform transition-all duration-500
                                ${i < earnedStars ? 'scale-105 animate-bounce' : 'opacity-30 grayscale scale-90'}
                            `}
                            style={{ animationDelay: `${i * 0.1}s` }}
                        >
                            ⭐
                        </div>
                    ))}
                </div>

                {/* Title */}
                <h2 className={`
                    text-3xl font-black uppercase tracking-wider mb-2 transform -rotate-2
                    ${isWin
                        ? 'text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600 drop-shadow-sm'
                        : 'text-slate-600'}
                `}
                    style={{
                        textShadow: isWin ? '2px 2px 0px rgba(255,255,255,0.8)' : '1px 1px 0px white'
                    }}>
                    {isWin ? 'Awesome!' : 'Good Try!'}
                </h2>

                {/* Score Circle */}
                <div className="relative inline-block my-4">
                    <div className={`
                        w-24 h-24 rounded-full flex items-center justify-center border-4 border-white shadow-inner
                        ${isWin ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'}
                    `}>
                        <div className="flex flex-col leading-none">
                            <span className="text-4xl font-black">{score}</span>
                            <span className="text-xs font-bold opacity-60">SCORE</span>
                        </div>
                    </div>
                    {/* Decorative badge */}
                    <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1.5 shadow-md text-xl animate-pulse">
                        {isWin ? '🏆' : '💪'}
                    </div>
                </div>

                {/* Theme Name Badge */}
                <div className="mt-2">
                    <span className={`
                        inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest border-2
                        ${isWin
                            ? 'bg-amber-400 border-amber-500 text-amber-900'
                            : 'bg-slate-300 border-slate-400 text-slate-700'}
                    `}>
                        {themeName}
                    </span>
                </div>
            </div>

            <style jsx>{`
                @keyframes bounce-custom {
                    0% { transform: scale(0.3) translateY(100px); opacity: 0; }
                    60% { transform: scale(1.1) translateY(-20px); opacity: 1; }
                    100% { transform: scale(1) translateY(0); opacity: 1; }
                }
                @keyframes confetti-fall {
                    0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 1; }
                    100% { transform: translateY(var(--fall-distance)) rotate(var(--rotation)) scale(0.6); opacity: 0; }
                }
                .animate-confetti-fall { 
                    animation: confetti-fall ease-out forwards; 
                }
            `}</style>
        </div>
    );
};

// ============================================================================
// THEME SELECTOR - Reusable theme selection carousel
// ============================================================================

// Color mapping for theme backgrounds and glows
const THEME_COLOR_MAP: Record<string, { bg: string; glow: string }> = {
    emerald: {
        bg: 'linear-gradient(135deg, rgba(209,250,229,0.95) 0%, rgba(167,243,208,0.9) 100%)',
        glow: '#10b981'
    },
    amber: {
        bg: 'linear-gradient(135deg, rgba(254,243,199,0.95) 0%, rgba(253,224,166,0.9) 100%)',
        glow: '#f59e0b'
    },
    purple: {
        bg: 'linear-gradient(135deg, rgba(237,233,254,0.95) 0%, rgba(221,214,254,0.9) 100%)',
        glow: '#8b5cf6'
    },
    blue: {
        bg: 'linear-gradient(135deg, rgba(219,234,254,0.95) 0%, rgba(191,219,254,0.9) 100%)',
        glow: '#3b82f6'
    },
    pink: {
        bg: 'linear-gradient(135deg, rgba(252,231,243,0.95) 0%, rgba(251,207,232,0.9) 100%)',
        glow: '#ec4899'
    },
    lime: {
        bg: 'linear-gradient(135deg, rgba(236,252,203,0.95) 0%, rgba(217,249,157,0.9) 100%)',
        glow: '#84cc16'
    },
    orange: {
        bg: 'linear-gradient(135deg, rgba(255,237,213,0.95) 0%, rgba(254,215,170,0.9) 100%)',
        glow: '#f97316'
    }
};

interface ThemeSelectorProps {
    selectedTheme: {
        name: string;
        icon: string;
        color: string;
    };
    themeIndex: number;
    totalThemes: number;
    onPrev: () => void;
    onNext: () => void;
    label?: string;
}

export const ThemeSelector: FC<ThemeSelectorProps> = ({
    selectedTheme,
    themeIndex,
    totalThemes,
    onPrev,
    onNext,
    label = "Choose Theme"
}) => {
    const colorConfig = THEME_COLOR_MAP[selectedTheme.color] || THEME_COLOR_MAP.orange;

    return (
        <div className="flex flex-col items-center gap-3 w-full max-w-sm relative z-10">
            <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">{label}</p>

            <div className="flex items-center gap-3 w-full justify-center">
                {/* Left Arrow */}
                <button
                    onClick={onPrev}
                    aria-label="Previous theme"
                    className="w-10 h-10 rounded-full bg-gradient-to-b from-sky-400 to-sky-500 shadow-lg border-b-3 border-sky-600 flex items-center justify-center text-white text-xl font-bold transition-all duration-200 hover:scale-110 active:scale-95"
                >
                    ‹
                </button>

                {/* Theme Preview Card */}
                <div
                    className="w-[180px] flex flex-col items-center justify-center gap-2 py-4 px-3 rounded-2xl backdrop-blur-sm shadow-xl border-4 border-white/80 transition-all duration-300 h-[140px]"
                    style={{
                        background: colorConfig.bg,
                        boxShadow: '0 6px 0 rgba(0,0,0,0.1), 0 10px 25px rgba(0,0,0,0.15)'
                    }}
                >
                    <div className="relative">
                        <div
                            className="absolute inset-0 blur-xl rounded-full opacity-40"
                            style={{ backgroundColor: colorConfig.glow }}
                        />
                        <GameIcon name={selectedTheme.icon} size={60} className="relative z-10" />
                    </div>
                    <h3 className="text-sm font-black text-slate-700 uppercase tracking-wide text-center max-w-[150px] truncate">
                        {selectedTheme.name}
                    </h3>
                    <div className="flex gap-1">
                        {Array.from({ length: totalThemes }).map((_, i) => (
                            <div
                                key={i}
                                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === themeIndex ? 'bg-slate-700 scale-125' : 'bg-slate-400/50'}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Right Arrow */}
                <button
                    onClick={onNext}
                    aria-label="Next theme"
                    className="w-10 h-10 rounded-full bg-gradient-to-b from-sky-400 to-sky-500 shadow-lg border-b-3 border-sky-600 flex items-center justify-center text-white text-xl font-bold transition-all duration-200 hover:scale-110 active:scale-95"
                >
                    ›
                </button>
            </div>
        </div>
    );
};
