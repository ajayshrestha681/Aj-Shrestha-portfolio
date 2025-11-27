import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function FluidCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        const xSet = gsap.quickSetter(cursor, "x", "px");
        const ySet = gsap.quickSetter(cursor, "y", "px");
        const rotSet = gsap.quickSetter(cursor, "rotation", "deg");
        const scaleXSet = gsap.quickSetter(cursor, "scaleX");
        const scaleYSet = gsap.quickSetter(cursor, "scaleY");

        let x = 0;
        let y = 0;
        let targetX = 0;
        let targetY = 0;

        let velX = 0;
        let velY = 0;
        let drag = 0.15;

        window.addEventListener('mousemove', (e) => {
            targetX = e.clientX - 20;
            targetY = e.clientY - 20;
        });

        const loop = () => {
            const diffX = targetX - x;
            const diffY = targetY - y;

            x += diffX * drag;
            y += diffY * drag;

            xSet(x);
            ySet(y);

            velX = x - targetX;
            velY = y - targetY;

            const angle = Math.atan2(velY, velX) * (180 / Math.PI);

            const speed = Math.sqrt(velX * velX + velY * velY);
            const stretch = Math.min(speed * 0.005, 0.5);

            if (speed > 0.1) {
                rotSet(angle);
                scaleXSet(1 + stretch);
                scaleYSet(1 - stretch * 0.5);
            } else {
                scaleXSet(1);
                scaleYSet(1);
            }

            requestAnimationFrame(loop);
        };

        const anim = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(anim);
            window.removeEventListener('mousemove', () => { });
        };
    }, []);

    return (
        <>
            <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
                <div
                    ref={cursorRef}
                    className="absolute top-0 left-0 w-10 h-10 rounded-full pointer-events-none mix-blend-difference"
                    style={{
                        background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0.4))',
                        boxShadow: '0 0 20px 5px rgba(255, 255, 255, 0.3)',
                        transformOrigin: 'center center',
                        filter: 'blur(2px)'
                    }}
                >
                </div>
            </div>

            <CursorGlow />
        </>
    );
}

function CursorGlow() {
    const glowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const xTo = gsap.quickTo(glowRef.current, "x", { duration: 0.8, ease: "power3" });
        const yTo = gsap.quickTo(glowRef.current, "y", { duration: 0.8, ease: "power3" });

        const move = (e: MouseEvent) => {
            xTo(e.clientX - 150);
            yTo(e.clientY - 150);
        };
        window.addEventListener('mousemove', move);
        return () => window.removeEventListener('mousemove', move);
    }, []);

    return (
        <div
            ref={glowRef}
            className="fixed top-0 left-0 w-[300px] h-[300px] bg-white rounded-full mix-blend-overlay blur-[80px] opacity-20 z-[99] pointer-events-none"
        />
    )
}