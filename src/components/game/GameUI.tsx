import { FC } from 'react';
import { GameIcon } from './VisualComponents';
import type { Question } from './config/themes';

interface GameUIProps {
    currentQuestion: Question;
    currentOptions: string[];
    currentRound: number;
    totalRounds: number;
    currentLevel: number;
    themeName: string;
    timeLeft: number;
    selectedIcon: string | null;
    shakeWrong: boolean;
    gameState: 'playing' | 'feedback';
    onIconClick: (iconName: string) => void;
}

export const GameUI: FC<GameUIProps> = ({
    currentQuestion,
    currentOptions,
    currentRound,
    totalRounds,
    currentLevel,
    themeName,
    timeLeft,
    selectedIcon,
    shakeWrong,
    gameState,
    onIconClick
}) => {
    const showResult = gameState === 'feedback';

    // Exact positioning matching the mockup - triangular layout
    const getBubbleLayout = (count: number) => {
        if (count === 3) {
            // Triangle: top-left, top-right, bottom-center
            return [
                { row: 1, col: 'left', size: 100 },
                { row: 1, col: 'right', size: 95 },
                { row: 2, col: 'center', size: 100 },
            ];
        }
        if (count === 4) {
            // 2x2 grid
            return [
                { row: 1, col: 'left', size: 95 },
                { row: 1, col: 'right', size: 90 },
                { row: 2, col: 'left', size: 90 },
                { row: 2, col: 'right', size: 95 },
            ];
        }
        // 5-6 options: 2 rows of 2 + bottom row
        return [
            { row: 1, col: 'left', size: 80 },
            { row: 1, col: 'right', size: 75 },
            { row: 2, col: 'left', size: 75 },
            { row: 2, col: 'right', size: 80 },
            { row: 3, col: 'center', size: 80 },
            { row: 3, col: 'right', size: 70 },
        ];
    };

    const bubbles = getBubbleLayout(currentOptions.length);

    return (
        <div className="flex h-full w-full flex-1 flex-col relative overflow-hidden">
            {/* Header Badge - Fixed Height */}
            <div className="flex items-center justify-center pt-3 pb-2 h-[40px] overflow-hidden">
                <div className="bg-emerald-500 text-white text-[10px] font-bold px-4 py-1.5 rounded-full shadow-md uppercase tracking-wide whitespace-nowrap overflow-hidden text-ellipsis max-w-[180px]">
                    Level {currentLevel}: {themeName}
                </div>
            </div>

            {/* Question Text - Fixed Height Container */}
            <div className="text-center px-4 pb-2 h-[85px] flex flex-col items-center justify-center overflow-hidden w-full">
                <h2 className="text-base font-medium text-slate-600 whitespace-nowrap">
                    Can you find the...
                </h2>
                <div className="text-2xl font-black text-slate-800 w-full max-w-[260px] text-center leading-tight line-clamp-2">
                    {currentQuestion?.word}?
                </div>
            </div>


            {/* Timer - shows when time is low */}
            {timeLeft <= 3 && (
                <div className="absolute top-3 right-3 z-30">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full border-2 shadow transition-all ${timeLeft <= 2 ? 'bg-red-100 border-red-400 animate-pulse' : 'bg-orange-100 border-orange-400'
                        }`}>
                        <span className={`text-sm font-black ${timeLeft <= 2 ? 'text-red-600' : 'text-orange-600'}`}>
                            {timeLeft}
                        </span>
                    </div>
                </div>
            )}

            {/* Bubble Grid - Structured Layout */}
            <div className="flex-1 flex flex-col justify-center gap-4 px-4 pb-2">
                {/* Row 1 */}
                <div className="flex justify-center gap-6">
                    {bubbles.filter(b => b.row === 1).map((bubble, idx) => {
                        const optionIdx = bubbles.findIndex(b => b === bubble);
                        const iconName = currentOptions[optionIdx];
                        if (!iconName) return null;

                        const isSelected = selectedIcon === iconName;
                        const isCorrect = iconName === currentQuestion?.correct;

                        return (
                            <BubbleButton
                                key={iconName}
                                iconName={iconName}
                                size={bubble.size}
                                isSelected={isSelected}
                                isCorrect={isCorrect}
                                showResult={showResult}
                                shakeWrong={shakeWrong}
                                onClick={() => !showResult && onIconClick(iconName)}
                                delay={idx * 0.2}
                            />
                        );
                    })}
                </div>

                {/* Row 2 */}
                <div className="flex justify-center gap-6">
                    {bubbles.filter(b => b.row === 2).map((bubble, idx) => {
                        const optionIdx = bubbles.findIndex(b => b === bubble);
                        const iconName = currentOptions[optionIdx];
                        if (!iconName) return null;

                        const isSelected = selectedIcon === iconName;
                        const isCorrect = iconName === currentQuestion?.correct;

                        return (
                            <BubbleButton
                                key={iconName}
                                iconName={iconName}
                                size={bubble.size}
                                isSelected={isSelected}
                                isCorrect={isCorrect}
                                showResult={showResult}
                                shakeWrong={shakeWrong}
                                onClick={() => !showResult && onIconClick(iconName)}
                                delay={0.4 + idx * 0.2}
                            />
                        );
                    })}
                </div>

                {/* Row 3 (if exists) */}
                {bubbles.some(b => b.row === 3) && (
                    <div className="flex justify-center gap-6">
                        {bubbles.filter(b => b.row === 3).map((bubble, idx) => {
                            const optionIdx = bubbles.findIndex(b => b === bubble);
                            const iconName = currentOptions[optionIdx];
                            if (!iconName) return null;

                            const isSelected = selectedIcon === iconName;
                            const isCorrect = iconName === currentQuestion?.correct;

                            return (
                                <BubbleButton
                                    key={iconName}
                                    iconName={iconName}
                                    size={bubble.size}
                                    isSelected={isSelected}
                                    isCorrect={isCorrect}
                                    showResult={showResult}
                                    shakeWrong={shakeWrong}
                                    onClick={() => !showResult && onIconClick(iconName)}
                                    delay={0.8 + idx * 0.2}
                                />
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

// Bubble Button Component
interface BubbleProps {
    iconName: string;
    size: number;
    isSelected: boolean;
    isCorrect: boolean;
    showResult: boolean;
    shakeWrong: boolean;
    onClick: () => void;
    delay: number;
}

const BubbleButton: FC<BubbleProps> = ({
    iconName,
    size,
    isSelected,
    isCorrect,
    showResult,
    shakeWrong,
    onClick,
    delay
}) => {
    let stateClass = '';
    if (showResult) {
        if (isSelected && isCorrect) stateClass = 'ring-4 ring-green-400 scale-110';
        else if (isSelected && !isCorrect) stateClass = 'ring-4 ring-red-400 opacity-50 scale-90';
        else if (isCorrect) stateClass = 'ring-2 ring-green-300 scale-105';
        else stateClass = 'opacity-30';
    }

    return (
        <button
            onClick={onClick}
            disabled={showResult}
            style={{
                width: size,
                height: size,
                animationDelay: `${delay}s`,
            }}
            className={`
                rounded-full flex items-center justify-center relative
                transition-all duration-300 ease-out
                ${!showResult && 'hover:scale-110 active:scale-95 cursor-pointer'}
                ${shakeWrong && isSelected && !isCorrect ? 'animate-shake' : ''}
                ${stateClass}
            `}
        >
            {/* Bubble Effect - Blue Tinted */}
            <div className="absolute inset-0 rounded-full overflow-hidden">
                {/* Base gradient */}
                <div
                    className="absolute inset-0 rounded-full"
                    style={{
                        background: 'radial-gradient(ellipse at 30% 25%, rgba(255,255,255,0.95) 0%, rgba(210,235,255,0.7) 25%, rgba(170,210,245,0.5) 50%, rgba(140,195,240,0.4) 75%, rgba(120,180,235,0.35) 100%)'
                    }}
                />

                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border-2 border-sky-300/60" />

                {/* Inner ring */}
                <div className="absolute inset-1 rounded-full border border-white/30" />

                {/* Main shine */}
                <div
                    className="absolute rounded-full bg-white/90 blur-[1px]"
                    style={{ top: '8%', left: '15%', width: '35%', height: '20%' }}
                />

                {/* Small shine */}
                <div
                    className="absolute rounded-full bg-white/60 blur-[1px]"
                    style={{ top: '20%', right: '18%', width: '12%', height: '8%' }}
                />

                {/* Bottom reflection */}
                <div
                    className="absolute rounded-full bg-cyan-200/40 blur-sm"
                    style={{ bottom: '12%', right: '15%', width: '20%', height: '8%' }}
                />
            </div>

            {/* Icon */}
            <GameIcon
                name={iconName}
                size={size * 0.55}
                className="relative z-10 drop-shadow"
            />

            {/* Result Badge */}
            {showResult && isSelected && (
                <div className="absolute -top-1 -right-1 text-base z-20">
                    {isCorrect ? '✅' : '❌'}
                </div>
            )}
        </button>
    );
};
