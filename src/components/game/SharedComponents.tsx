/**
 * Shared Button Components for Emoji Match Game
 * Combines: Button, ConfettiButton
 * Purpose: Consolidate files for easier game jam submission
 */

"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "lib/utils";

// ============================================================================
// BUTTON - Base button component with variants
// ============================================================================

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-colors outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring/70 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    {
        variants: {
            variant: {
                default: "bg-primary text-primary-foreground shadow-sm shadow-black/5 hover:bg-primary/90",
                destructive:
                    "bg-destructive text-destructive-foreground shadow-sm shadow-black/5 hover:bg-destructive/90",
                outline:
                    "border border-input bg-background shadow-sm shadow-black/5 hover:bg-accent hover:text-accent-foreground",
                secondary:
                    "bg-secondary text-secondary-foreground shadow-sm shadow-black/5 hover:bg-secondary/80",
                ghost: "hover:bg-accent hover:text-accent-foreground",
                link: "text-primary underline-offset-4 hover:underline",
            },
            size: {
                default: "h-9 px-4 py-2",
                sm: "h-8 rounded-lg px-3 text-xs",
                lg: "h-10 rounded-lg px-8",
                icon: "h-9 w-9",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button";
        return (
            <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
        );
    },
);
Button.displayName = "Button";

// ============================================================================
// CONFETTI BUTTON - Button with confetti animation on click
// ============================================================================

interface ConfettiButtonProps {
    label?: string;
    onClick?: () => void;
    className?: string;
}

interface ConfettiParticle {
    id: number;
    rotate: number;
    color: string;
}

const colors = ["#facc15", "#22c55e", "#3b82f6", "#f472b6", "#f97316"];

export const ConfettiButton: React.FC<ConfettiButtonProps> = ({
    label = "Submit",
    onClick,
    className,
}) => {
    const [particles, setParticles] = React.useState<ConfettiParticle[]>([]);
    const [buttonWidth, setButtonWidth] = React.useState(0);

    // Use callback ref pattern to measure button width when it mounts
    const buttonRef = React.useCallback((node: HTMLButtonElement | null) => {
        if (node) {
            setButtonWidth(node.offsetWidth);
        }
    }, []);

    const fireConfetti = () => {
        const newParticles: ConfettiParticle[] = Array.from({ length: 20 }).map((_, i) => ({
            id: Date.now() + i,
            rotate: Math.random() * 360,
            color: colors[Math.floor(Math.random() * colors.length)],
        }));
        setParticles(newParticles);
        onClick?.();
        setTimeout(() => setParticles([]), 800);
    };

    return (
        <div className="relative inline-block">
            <Button
                ref={buttonRef}
                className={`relative overflow-hidden ${className}`}
                onClick={fireConfetti}
            >
                {label}
            </Button>

            <AnimatePresence>
                {particles.map((p) => (
                    <motion.div
                        key={p.id}
                        className="absolute w-2 h-2 rounded-full bottom-0"
                        style={{
                            backgroundColor: p.color,
                            left: buttonWidth / 2,
                            transform: "translateX(-50%)",
                        }}
                        initial={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: p.rotate }}
                        animate={{
                            x: (Math.random() - 0.5) * 100,
                            y: -Math.random() * 100,
                            scale: 0,
                            opacity: 0,
                            rotate: p.rotate + Math.random() * 360,
                        }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

export { buttonVariants };
