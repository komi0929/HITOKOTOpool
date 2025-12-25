'use client';

import { AppData, CATEGORY_COLORS, SAMPLE_APPS } from '@/data/apps';
import { getConvexHull, Point } from '@/utils/convexHull';
import { useEffect, useRef } from 'react';

interface MembraneLayerProps {
    bodies: Matter.Body[];
}

// Category colors for the membrane fill. 
// Using brighter colors because the blend mode and opacity will darken them.
const HULL_COLORS: Record<string, string> = {
    SaaS: '#38bdf8', // Sky
    AI: '#a855f7',   // Purple
    Design: '#ec4899', // Pink
    Game: '#22c55e',    // Green
    Other: '#94a3b8' // Slate
};

export default function MembraneLayer({ bodies }: MembraneLayerProps) {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        let animationFrameId: number;

        const animate = () => {
            if (!svgRef.current) return;

            const categories: Record<string, Point[]> = {};

            bodies.forEach((body: any) => {
                const app = SAMPLE_APPS.find(a => a.id === body.appId);
                if (app) {
                    const category = app.category;
                    if (!categories[category]) categories[category] = [];

                    const r = body.circleRadius * 1.8; // Larger padding for better "stickiness"
                    const { x, y } = body.position;

                    // Add 8 points around the circle
                    for (let i = 0; i < 8; i++) {
                        const theta = (i / 8) * Math.PI * 2;
                        categories[category].push({
                            x: x + Math.cos(theta) * r,
                            y: y + Math.sin(theta) * r
                        });
                    }
                }
            });

            const pathsToDelete = new Set(Array.from(svgRef.current.children).map(c => c.id));
            // Dont delete defs
            pathsToDelete.delete('goo-filters');

            Object.entries(categories).forEach(([category, points]) => {
                const hull = getConvexHull(points);
                if (hull.length < 3) return;

                // Smooth the path? For now, linear is okay with high blur.
                const pathData = hull.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') + ' Z';

                const id = `membrane-${category}`;
                let path = document.getElementById(id) as SVGPathElement | null;

                if (!path) {
                    path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                    path.id = id;
                    path.setAttribute('fill', HULL_COLORS[category] || '#ffffff');
                    path.setAttribute('opacity', '0.4');
                    // Group ID for filter? No, we apply filter to the whole group/SVG usually, or direct.
                    // We'll rely on the SVG container's filter.
                    if (svgRef.current) {
                        svgRef.current.appendChild(path);
                    }
                }

                if (path) {
                    path.setAttribute('d', pathData);
                }
                pathsToDelete.delete(id);
            });

            pathsToDelete.forEach(id => {
                const el = document.getElementById(id);
                el?.remove();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();
        return () => cancelAnimationFrame(animationFrameId);
    }, [bodies]);

    return (
        <svg
            ref={svgRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            style={{ filter: 'url(#goo)' }} // Apply the filter
        >
            <defs id="goo-filters">
                <filter id="goo">
                    {/* Blur the input image */}
                    <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="blur" />
                    {/* Contrast boost to threshold the blur */}
                    <feColorMatrix
                        in="blur"
                        mode="matrix"
                        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
                        result="goo"
                    />
                    {/* Composite with source to handle colors? 
                    The color matrix above messes up colors (making them high contrast).
                    Simple goo usually works on alpha.
                */}
                    <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                </filter>
            </defs>
        </svg>
    );
}
