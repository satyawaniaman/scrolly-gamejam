"use client";

import { FC } from 'react';

interface TimerIconProps {
    size?: number;
    urgent?: boolean;
    className?: string;
}

/**
 * TimerIcon - Alarm clock icon from Lordicon
 * Displays with shake animation when urgent (time running low)
 * 
 * Colors:
 * - Primary: #232323 (outlines)
 * - Secondary: #FFC638 (bells - golden)
 * - Tertiary: #EBE6EE (clock face)
 * - Quaternary: #F18AA8 (pink ring)
 */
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

                {/* Clock face - tertiary */}
                <path
                    fill="#EBE6EE"
                    d="M0 145c80.081 0 145-64.919 145-145S80.081-145 0-145-145-80.081-145 0-80.081 145 0 145"
                    transform="translate(215 225.001)"
                />

                {/* Pink ring - quaternary */}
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

                {/* Left bell - secondary (golden) */}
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

                {/* Right bell - secondary (golden) */}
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

export default TimerIcon;
