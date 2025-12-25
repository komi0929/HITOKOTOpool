'use client';

import { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import Bubble from './Bubble';
import { SAMPLE_APPS, AppData } from '@/data/apps';
import AppModal from './AppModal';
import MembraneLayer from './MembraneLayer';

export default function PhysicsWorld() {
    const sceneRef = useRef<HTMLDivElement>(null);
    const engineRef = useRef<Matter.Engine | null>(null);
    const runnerRef = useRef<Matter.Runner | null>(null);

    // We keep a reference to current bodies for the MembraneLayer to read efficiently without re-renders
    const bodiesRef = useRef<Matter.Body[]>([]);

    const [bubbles, setBubbles] = useState<(Matter.Body & { appId: string })[]>([]);
    const [selectedApp, setSelectedApp] = useState<AppData | null>(null);

    useEffect(() => {
        if (!sceneRef.current) return;

        const Engine = Matter.Engine,
            Runner = Matter.Runner,
            Bodies = Matter.Bodies,
            Composite = Matter.Composite,
            Mouse = Matter.Mouse,
            MouseConstraint = Matter.MouseConstraint,
            Events = Matter.Events;

        // Create engine
        const engine = Engine.create({
            gravity: { x: 0, y: 0 }, // Zero gravity
        });
        engineRef.current = engine;

        // Boundaries
        const createBoundaries = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            const wallOptions = { isStatic: true, render: { visible: false } };
            const walls = [
                Bodies.rectangle(width / 2, -100, width, 200, wallOptions),
                Bodies.rectangle(width / 2, height + 100, width, 200, wallOptions),
                Bodies.rectangle(width + 100, height / 2, 200, height, wallOptions),
                Bodies.rectangle(-100, height / 2, 200, height, wallOptions),
            ];
            return walls;
        };

        // Create Bubbles from Data
        const initialBubbles: (Matter.Body & { appId: string })[] = [];

        SAMPLE_APPS.forEach(app => {
            const radius = 40 + Math.random() * 20; // Size variation
            // Spread them out initially
            const x = Math.random() * (window.innerWidth - 100) + 50;
            const y = Math.random() * (window.innerHeight - 100) + 50;

            const body = Bodies.circle(x, y, radius, {
                frictionAir: 0.05,
                restitution: 0.9,
                render: { visible: false }
            }) as Matter.Body & { appId: string };

            body.appId = app.id; // Attach App ID to physics body
            initialBubbles.push(body);
        });

        setBubbles(initialBubbles);
        bodiesRef.current = initialBubbles;

        // Add everything to world
        Composite.add(engine.world, [...createBoundaries(), ...initialBubbles]);

        // Mouse Control (Invisible, but interacts with bodies)
        const mouse = Mouse.create(sceneRef.current);
        mouse.pixelRatio = window.devicePixelRatio;

        // Important: Disable mouse scrolling interfering with page
        // mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
        // mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);

        const mouseConstraint = MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: {
                stiffness: 0.2,
                render: { visible: false },
            },
        });
        Composite.add(engine.world, mouseConstraint);

        // Organic Movement: Apply tiny random forces
        let time = 0;
        Events.on(engine, 'beforeUpdate', () => {
            time += 0.01;
            initialBubbles.forEach((body, index) => {
                if (body.isStatic) return;
                // Unique offset for each bubble
                const offset = index * 100;
                // Gentle drifting force (sine/cosine waves)
                const forceMagnitude = 0.00005 * body.mass;
                const fx = Math.sin(time + offset) * forceMagnitude;
                const fy = Math.cos(time + offset * 1.5) * forceMagnitude;

                Matter.Body.applyForce(body, body.position, { x: fx, y: fy });
            });
        });

        // Sync Loop
        Events.on(engine, 'afterUpdate', () => {
            initialBubbles.forEach(body => {
                const element = document.getElementById(`bubble-${body.id}`);
                if (element) {
                    const { x, y } = body.position;
                    const angle = body.angle;
                    const radius = (body as any).circleRadius;
                    element.style.transform = `translate(${x - radius}px, ${y - radius}px) rotate(${angle}rad)`;
                }
            });
        });

        // Run
        const runner = Runner.create();
        runnerRef.current = runner;
        Runner.run(runner, engine);

        // Resize Handler
        const handleResize = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;

            // Remove old walls
            const all = Composite.allBodies(engine.world);
            const walls = all.filter(b => b.isStatic);
            Composite.remove(engine.world, walls);

            // Add new walls
            Composite.add(engine.world, createBoundaries());
        };
        window.addEventListener('resize', handleResize);

        return () => {
            Runner.stop(runner);
            Engine.clear(engine);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const handleBubbleClick = (appId: string) => {
        const app = SAMPLE_APPS.find(a => a.id === appId) || null;
        setSelectedApp(app);
    };

    return (
        <>
            <div
                ref={sceneRef}
                className="fixed inset-0 w-full h-full overflow-hidden"
            >
                <MembraneLayer bodies={bubbles} />

                {bubbles.map(b => {
                    const app = SAMPLE_APPS.find(a => a.id === b.appId);
                    if (!app) return null;
                    return (
                        <Bubble
                            key={b.id}
                            id={b.id.toString()}
                            appId={b.appId}
                            title={app.title}
                            category={app.category}
                            x={b.position.x}
                            y={b.position.y}
                            radius={(b as any).circleRadius}
                            angle={b.angle}
                            onClick={() => handleBubbleClick(b.appId)}
                        />
                    );
                })}
            </div>
            <AppModal
                app={selectedApp}
                onClose={() => setSelectedApp(null)}
            />
        </>
    );
}
