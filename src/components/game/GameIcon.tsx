import Image from 'next/image';
import { FC } from 'react';

interface GameIconProps {
    name: string;
    size?: number;
    className?: string;
}

export const GameIcon: FC<GameIconProps> = ({ name, size = 100, className = '' }) => {
    // Ensure we handle potential missing icons gracefully or just let Image fail (it will show broken image)
    // We assume icons are in /icons/{name}.svg
    
    return (
        <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
            <Image
                src={`/icons/${name.toLowerCase()}.svg`}
                alt={name}
                width={size}
                height={size}
                className="w-full h-full object-contain drop-shadow-md"
            />
        </div>
    );
};
