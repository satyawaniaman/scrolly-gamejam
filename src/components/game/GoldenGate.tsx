"use client";

import { FC, useEffect, useState } from 'react';

interface GoldenGateProps {
    isOpen: boolean;
    onTransitionEnd?: () => void;
}

/**
 * GoldenGate - Screen transition effect
 * Two golden/ornate doors that close from left and right, then open to reveal content
 */
export const GoldenGate: FC<GoldenGateProps> = ({ isOpen, onTransitionEnd }) => {
    const [phase, setPhase] = useState<'idle' | 'closing' | 'closed' | 'opening'>('idle');

    useEffect(() => {
        if (!isOpen && phase === 'idle') {
            // Start closing
            setPhase('closing');
            setTimeout(() => {
                setPhase('closed');
                // Brief pause while closed
                setTimeout(() => {
                    setPhase('opening');
                    setTimeout(() => {
                        setPhase('idle');
                        onTransitionEnd?.();
                    }, 500); // Opening duration
                }, 200); // Pause while closed
            }, 400); // Closing duration
        }
    }, [isOpen, phase, onTransitionEnd]);

    if (phase === 'idle') return null;

    return (
        <div className="absolute inset-0 z-[100] pointer-events-none overflow-hidden">
            {/* Left Door */}
            <div
                className={`absolute top-0 bottom-0 left-0 w-1/2 transition-transform duration-400 ease-in-out
                    ${phase === 'closing' ? 'translate-x-0' : ''}
                    ${phase === 'closed' ? 'translate-x-0' : ''}
                    ${phase === 'opening' ? '-translate-x-full' : '-translate-x-full'}
                    ${phase === 'closing' ? '!translate-x-0' : ''}
                `}
                style={{
                    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #b45309 100%)',
                    boxShadow: 'inset -10px 0 30px rgba(0,0,0,0.3), 4px 0 10px rgba(0,0,0,0.2)',
                    transform: phase === 'closing' || phase === 'closed' ? 'translateX(0)' : 'translateX(-100%)',
                    transition: 'transform 0.4s ease-in-out',
                }}
            >
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-1/2 right-4 -translate-y-1/2 w-8 h-32 rounded-full bg-gradient-to-b from-yellow-300 to-amber-600 shadow-inner" />
                    <div className="absolute top-1/4 right-8 w-4 h-4 rounded-full bg-yellow-300/50" />
                    <div className="absolute top-3/4 right-8 w-4 h-4 rounded-full bg-yellow-300/50" />
                </div>
                {/* Center line */}
                <div className="absolute top-0 bottom-0 right-0 w-1 bg-gradient-to-b from-yellow-400 via-amber-500 to-yellow-400" />
            </div>

            {/* Right Door */}
            <div
                className={`absolute top-0 bottom-0 right-0 w-1/2 transition-transform duration-400 ease-in-out`}
                style={{
                    background: 'linear-gradient(225deg, #f59e0b 0%, #d97706 50%, #b45309 100%)',
                    boxShadow: 'inset 10px 0 30px rgba(0,0,0,0.3), -4px 0 10px rgba(0,0,0,0.2)',
                    transform: phase === 'closing' || phase === 'closed' ? 'translateX(0)' : 'translateX(100%)',
                    transition: 'transform 0.4s ease-in-out',
                }}
            >
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-1/2 left-4 -translate-y-1/2 w-8 h-32 rounded-full bg-gradient-to-b from-yellow-300 to-amber-600 shadow-inner" />
                    <div className="absolute top-1/4 left-8 w-4 h-4 rounded-full bg-yellow-300/50" />
                    <div className="absolute top-3/4 left-8 w-4 h-4 rounded-full bg-yellow-300/50" />
                </div>
                {/* Center line */}
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-yellow-400 via-amber-500 to-yellow-400" />
            </div>

            {/* Center glow when closed */}
            {phase === 'closed' && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4 h-full bg-gradient-to-b from-transparent via-yellow-400/50 to-transparent animate-pulse" />
                </div>
            )}
        </div>
    );
};

export default GoldenGate;
