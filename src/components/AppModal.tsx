'use client';

import { AppData } from '@/data/apps';
import { clsx } from 'clsx';
import { useEffect, useState } from 'react';
import { IoClose } from 'react-icons/io5';

interface AppModalProps {
    app: AppData | null;
    onClose: () => void;
}

export default function AppModal({ app, onClose }: AppModalProps) {
    // Simple transition state
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (app) {
            setVisible(true);
        } else {
            setVisible(false);
        }
    }, [app]);

    if (!app && !visible) return null;

    return (
        <div
            className={clsx(
                'fixed inset-0 z-50 flex items-center justify-center p-4',
                'transition-all duration-300',
                app ? 'bg-black/40 backdrop-blur-sm pointer-events-auto' : 'bg-transparent backdrop-blur-none pointer-events-none opacity-0'
            )}
            onClick={onClose}
        >
            <div
                className={clsx(
                    'relative w-full max-w-md p-8 rounded-3xl',
                    'bg-white/10 border border-white/20 shadow-[0_0_40px_rgba(0,0,0,0.5)]',
                    'backdrop-blur-xl text-white',
                    'transform transition-all duration-500 ease-out',
                    app ? 'scale-100 translate-y-0 opacity-100' : 'scale-90 translate-y-10 opacity-0'
                )}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors"
                >
                    <IoClose size={24} />
                </button>

                <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/20 to-white/5 border border-white/30 flex items-center justify-center text-2xl shadow-inner">
                        {/* Placeholder Icon */}
                        {app?.title.substring(0, 1)}
                    </div>
                    <div>
                        <span className="text-xs font-mono opacity-60 uppercase tracking-widest border border-white/20 px-2 py-0.5 rounded-full">
                            {app?.category}
                        </span>
                        <h2 className="text-2xl font-bold mt-1">{app?.title}</h2>
                    </div>
                </div>

                <p className="text-white/80 leading-relaxed mb-6">
                    {app?.description}
                </p>

                <div className="space-y-2">
                    <h3 className="text-xs font-bold opacity-50 uppercase tracking-wider">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                        {app?.techStack.map((tech) => (
                            <span key={tech} className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded-lg">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                    {/* Future Link Button */}
                    <button className="px-6 py-2 bg-white text-black rounded-full font-bold hover:scale-105 transition-transform">
                        Visit
                    </button>
                </div>
            </div>
        </div>
    );
}
