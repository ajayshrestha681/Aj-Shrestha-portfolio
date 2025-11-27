import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CursorBlur() {
    const circleRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const xTo = gsap.quickTo(circleRef.current, "x", { duration: 0.4, ease: "power3" });
        const yTo = gsap.quickTo(circleRef.current, "y", { duration: 0.4, ease: "power3" });

        const handleMouseMove = (e: MouseEvent) => {
            xTo(e.clientX - 128);
            yTo(e.clientY - 128);
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
            <div
                ref={circleRef}
                className="absolute top-0 left-0 w-64 h-64 bg-purple-500/40 rounded-full blur-[100px] mix-blend-screen opacity-0 animate-fade-in"
                style={{ opacity: 0.8 }}
            />
        </div>
    );
}