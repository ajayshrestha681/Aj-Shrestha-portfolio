import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';
import Scene from '../Canvas/Scene';
import { Spotlight } from '../UI/Spotlight';

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.from(titleRef.current, {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: 'power4.out',
            delay: 0.5,
        })
            .from(subtitleRef.current, {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
            }, '-=0.5');
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 pointer-events-none overflow-hidden">

            <Scene />

            <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

            <h1 ref={titleRef} className="text-6xl md:text-8xl font-heading font-bold tracking-tighter mb-4 mix-blend-difference relative z-10 pointer-events-auto">
                DIGITAL<br />CRAFTSMAN
            </h1>

            <p ref={subtitleRef} className="text-xl md:text-2xl text-gray-400 max-w-lg font-light relative z-10 pointer-events-auto">
                Merging creativity and engineering to craft immersive experiences.
            </p>
        </section>
    );
}