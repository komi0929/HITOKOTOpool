'use client';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import {
  FaRobot,
  FaGamepad,
  FaPalette,
  FaCloud,
  FaFileContract,
  FaMicrophone,
  FaBoxOpen,
  FaRegSmile,
  FaRocket
} from 'react-icons/fa';
import {
  MdOutlineInventory,
  MdBrush
} from 'react-icons/md';
import { IconType } from 'react-icons';

const ICONS: Record<string, IconType> = {
  'SaaS': FaCloud,
  'AI': FaRobot,
  'Design': FaPalette,
  'Game': FaGamepad,
  'Other': FaRegSmile,
  'Contract AI': FaFileContract,
  'Voice Notes': FaMicrophone,
  'Inventory Ops': MdOutlineInventory,
  'Pixel Editor': MdBrush,
  'Dungeon Manager': FaGamepad,
  'Recipe Gacha': FaBoxOpen
};

interface BubbleProps {
  id: string;
  appId: string;
  title: string;
  category: string;
  x: number;
  y: number;
  radius: number;
  angle: number;
  onClick: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export default function Bubble({
  id,
  appId,
  title,
  category,
  x,
  y,
  radius,
  angle,
  onClick,
  className,
  style,
}: BubbleProps) {

  const Icon = ICONS[title] || ICONS[category] || FaRocket;

  // Use ID to determine random animation offset/duration to keep it consistent
  const randomDuration = 3 + (parseInt(id.replace(/\D/g, '') || '0') % 5);

  return (
    <div
      id={`bubble-${id}`}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={twMerge(
        'absolute flex items-center justify-center cursor-pointer',
        className
      )}
      style={{
        ...style,
        width: radius * 2,
        height: radius * 2,
        left: 0,
        top: 0,
        // TRANSFORM CONTROLLED BY PHYSICS ENGINE
        transform: `translate(${x - radius}px, ${y - radius}px) rotate(${angle}rad)`,
      }}
    >
      {/* INNER ANIMATION CONTAINER (Breathing) */}
      <div
        className="w-full h-full rounded-full flex items-center justify-center transition-transform active:scale-95"
        style={{
          // 3D Bubble Styling
          background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4), rgba(255,255,255,0.1) 20%, rgba(255,255,255,0.05) 60%, rgba(255,255,255,0) 100%)',
          boxShadow: `
                    inset -10px -10px 20px rgba(0,0,0,0.2), 
                    inset 10px 10px 20px rgba(255,255,255,0.4), 
                    0 10px 20px rgba(0,0,0,0.2), 
                    0 0 15px rgba(255,255,255,0.2)
                `,
          backdropFilter: 'blur(4px)',
          border: '1px solid rgba(255,255,255,0.3)',
          animation: `breathing ${randomDuration}s ease-in-out infinite alternate`
        }}
      >
        <style jsx>{`
                @keyframes breathing {
                0% { transform: scale(1); border-radius: 50%; }
                100% { transform: scale(1.05); border-radius: 48% 52% 51% 49% / 51% 48% 53% 49%; }
                }
            `}</style>

        <div className="relative z-10 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] opacity-90">
          <Icon size={radius} />
        </div>

        {/* Reflection Highlight */}
        <div className="absolute top-[15%] left-[15%] w-[25%] h-[15%] rounded-[50%] bg-white blur-[2px] opacity-60" />
      </div>
    </div>
  );
}
