"use client";

import { FC, useMemo } from 'react';

interface VictoryBannerProps {
    score?: number;
    totalRounds?: number;
    themeName?: string;
}

/**
 * VictoryBanner - Celebration card with animated confetti
 * Now includes score display for end screen
 */
export const VictoryBanner: FC<VictoryBannerProps> = ({ score, totalRounds = 5, themeName }) => {
    // Generate random confetti positions once on mount - more particles for drama
    const confetti = useMemo(() =>
        [...Array(30)].map((_, i) => ({
            color: ['#facc15', '#22c55e', '#3b82f6', '#f472b6', '#f97316', '#a855f7', '#ef4444', '#06b6d4'][i % 8],
            left: `${Math.random() * 100}%`,
            delay: `${Math.random() * 1}s`,
            rotation: Math.random() * 360,
            size: 6 + Math.random() * 6, // Varied sizes 6-12px
            duration: 1.5 + Math.random() * 1.5, // Varied speeds 1.5-3s
            distance: 250 + Math.random() * 150, // Fall 250-400px
        })), []
    );

    const isWin = score !== undefined && score >= 3;

    return (
        <div className="relative flex flex-col items-center z-10 pt-8">
            {/* Confetti particles - contained within parent */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {confetti.map((conf, i) => (
                    <div
                        key={i}
                        className="absolute rounded-sm animate-confetti-fall"
                        style={{
                            backgroundColor: conf.color,
                            left: conf.left,
                            top: '0px',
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

            {/* Banner Card */}
            <div
                className={`relative px-10 py-5 rounded-2xl shadow-2xl border-4 ${isWin
                    ? 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 border-yellow-300'
                    : 'bg-gradient-to-r from-slate-400 via-slate-300 to-slate-400 border-slate-200'
                    }`}
                style={{ boxShadow: isWin ? '0 8px 0 #d97706, 0 12px 30px rgba(0,0,0,0.2)' : '0 6px 0 #94a3b8, 0 10px 25px rgba(0,0,0,0.15)' }}
            >
                {/* Glow effect */}
                <div className={`absolute inset-0 rounded-2xl blur-xl -z-10 scale-110 ${isWin ? 'bg-yellow-400/40' : 'bg-slate-300/40'}`} />

                <div className="text-center">
                    <h2 className={`text-xl font-black drop-shadow-sm tracking-wide ${isWin ? 'text-amber-900' : 'text-slate-700'}`}>
                        {isWin ? 'GREAT JOB!' : 'KEEP TRYING!'}
                    </h2>

                    {score !== undefined && (
                        <div className="mt-2 flex items-baseline justify-center gap-1">
                            <span className={`text-4xl font-black ${isWin ? 'text-amber-800' : 'text-slate-600'}`}>{score}</span>
                            <span className={`text-lg font-medium ${isWin ? 'text-amber-700' : 'text-slate-500'}`}>/ {totalRounds}</span>
                        </div>
                    )}

                    {themeName && (
                        <p className={`text-xs font-bold mt-2 uppercase tracking-wider ${isWin ? 'text-amber-700' : 'text-slate-500'}`}>
                            {themeName} Theme
                        </p>
                    )}
                </div>
            </div>

            <style jsx>{`
                @keyframes confetti-fall {
                    0% { 
                        transform: translateY(0) rotate(0deg) scale(1); 
                        opacity: 1; 
                    }
                    50% {
                        opacity: 1;
                    }
                    100% { 
                        transform: translateY(var(--fall-distance, 300px)) rotate(var(--rotation, 720deg)) scale(0.5); 
                        opacity: 0; 
                    }
                }
                .animate-confetti-fall { 
                    animation: confetti-fall ease-out forwards; 
                }
            `}</style>
        </div>
    );
};

export default VictoryBanner;


