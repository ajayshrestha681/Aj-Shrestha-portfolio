import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import portfolioPhoto from '../../assets/portfolioPhoto1.jpg';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const imageContainerRef = useRef<HTMLDivElement>(null);
    const revealPanelRef = useRef<HTMLDivElement>(null);
    const ghostFrameRef = useRef<HTMLDivElement>(null);
    const textContainerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.set(".word-mask", { yPercent: 110, rotate: 3 });
        gsap.set(imageContainerRef.current, { scale: 0.8, opacity: 0 });
        gsap.set(imageRef.current, { scale: 1.4 });
        gsap.set(revealPanelRef.current, { yPercent: 100 });
        gsap.set(".stat-number", { innerText: 0 });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 65%",
                end: "bottom bottom",
                toggleActions: "play none none reverse",
            }
        });

        tl
            .to(imageContainerRef.current, {
                scale: 1,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out"
            })
            .to(revealPanelRef.current, {
                yPercent: -100,
                duration: 0.8,
                ease: "circ.inOut"
            }, "<")
            .to(revealPanelRef.current, {
                opacity: 0,
                duration: 0.1
            }, ">-0.3")
            .to(imageRef.current, {
                scale: 1,
                duration: 1.5,
                ease: "power4.out"
            }, "<")

            .to(".word-mask", {
                yPercent: 0,
                rotate: 0,
                duration: 1.2,
                stagger: 0.05,
                ease: "power3.out"
            }, "-=1.2")

            .fromTo(ghostFrameRef.current,
                { scaleX: 0, opacity: 0 },
                { scaleX: 1, opacity: 1, duration: 1.2, ease: "expo.out" },
                "-=1"
            )
            .to(".stat-number", {
                textContent: 4,
                duration: 2,
                ease: "power1.out",
                snap: { textContent: 1 },
                stagger: 0.2,
            }, "<");


        gsap.to(textContainerRef.current, {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });

        gsap.to(ghostFrameRef.current, {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5
            }
        });

        gsap.to(imageRef.current, {
            yPercent: 10,
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-32 lg:py-48 px-6 min-h-[110vh] bg-[#050505] text-white relative z-10 flex items-center overflow-hidden selection:bg-white selection:text-black">

            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

            <div className="absolute top-20 left-0 w-full overflow-hidden pointer-events-none opacity-[0.03]">
                <h1 className="text-[20vw] leading-none font-bold text-white whitespace-nowrap tracking-tighter translate-x-[-10%]">
                    DEVELOPER
                </h1>
            </div>

            <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-center relative">

                <div ref={textContainerRef} className="lg:col-span-7 relative z-30 lg:pr-20 order-2 lg:order-1">

                    <div className="flex items-center gap-4 mb-12 border-b border-white/10 pb-6 max-w-xs">
                        <span className="text-xs font-mono text-neutral-400">002</span>
                        <span className="h-px w-8 bg-indigo-500"></span>
                        <span className="text-xs font-mono text-white tracking-widest uppercase">Profile</span>
                    </div>

                    <h2 className="text-5xl md:text-7xl xl:text-8xl font-semibold leading-[0.9] tracking-tight mb-12">
                        <div className="overflow-hidden">
                            <div className="word-mask origin-top-left">Redefining</div>
                        </div>
                        <div className="overflow-hidden">
                            <div className="word-mask origin-top-left text-neutral-500 italic font-serif pr-4">
                                Digital
                            </div>
                        </div>
                        <div className="overflow-hidden">
                            <div className="word-mask origin-top-left">Experiences.</div>
                        </div>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-neutral-400 text-lg font-light leading-relaxed">
                        <div className="overflow-hidden">
                            <p className="word-mask">
                                I’m a full-stack developer who blends creativity with technical precision. With expertise in <strong className="text-white">MERN Stack, React native, Supabase, PostgreSQL, Django, and Node.js</strong>, I craft systems that don’t just work - they inspire.
                            </p>
                        </div>
                        <div className="overflow-hidden">
                            <p className="word-mask delay-75">
                                From backend architectures to immersive front-end interactions, I approach every product with ambition, originality, and intention. My ideas turn into living, breathing software experiences.
                            </p>
                        </div>
                    </div>

                    <div className="mt-16 flex items-end gap-12">
                        <div>
                            <div className="text-5xl font-light text-white mb-1">
                                <span className="stat-number">0</span>+
                            </div>
                            <div className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Years Experience</div>
                        </div>

                        <button className="group relative px-10 py-5 bg-transparent border border-white/20 overflow-hidden">
                            <div className="absolute inset-0 w-full h-full bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"></div>
                            <span className="relative z-10 text-xs font-bold uppercase tracking-[0.2em] group-hover:text-black transition-colors duration-500">
                                View Resume
                            </span>
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-5 relative order-1 lg:order-2 flex justify-center lg:justify-end">

                    <div
                        ref={ghostFrameRef}
                        className="absolute top-8 -right-4 w-full h-full border border-indigo-500/30 rounded-sm hidden lg:block z-0"
                        style={{ maxWidth: '500px', height: '100%' }}
                    ></div>

                    <div
                        ref={imageContainerRef}
                        className="relative w-full max-w-[500px] overflow-hidden rounded-sm z-10 shadow-2xl shadow-black/50"
                        style={{ aspectRatio: '0.92/1' }}
                    >
                        <div
                            ref={revealPanelRef}
                            className="absolute inset-0 bg-white z-30 pointer-events-none"
                        ></div>

                        <img
                            ref={imageRef}
                            src={portfolioPhoto}
                            alt="Portrait"
                            className="w-full h-[115%] object-cover object-top"
                        />

                        <div className="absolute bottom-6 left-6 bg-black/30 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full z-20">
                            <p className="text-[10px] font-mono text-white uppercase tracking-widest">
                                System: Online
                            </p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}