import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState, useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLAnchorElement>(null);


    const [time, setTime] = useState("");


    const [location, setLocation] = useState("Locating...");

    useEffect(() => {

        const updateTime = () => {
            const now = new Date();
            setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);


        fetch('https://ipapi.co/json/')
            .then(res => res.json())
            .then(data => {
                if (data.city && data.country_name) {
                    setLocation(`${data.city}, ${data.country_name}`);
                } else {
                    setLocation("Earth, Milky Way");
                }
            })
            .catch(err => {
                console.error("Location fetch failed", err);
                setLocation("Earth, Milky Way");
            });

        return () => clearInterval(interval);
    }, []);


    const socialLinks = [
        {
            name: 'LinkedIn',
            url: 'https://www.linkedin.com/in/ajay-shrestha-59208b259/',
            path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
        },
        {
            name: 'GitHub',
            url: 'https://github.com/ajayshrestha681',
            path: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
        },
        {
            name: 'Twitter / X',
            url: '#',
            path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
        },
        {
            name: 'Instagram',
            url: 'https://www.instagram.com/iam_aj_stha/',
            path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
        }
    ];

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
                end: "bottom bottom",
                toggleActions: "play none none reverse",
            }
        });


        tl.fromTo(".divider-line",
            { scaleX: 0 },
            { scaleX: 1, duration: 1.5, ease: "expo.out", stagger: 0.1 }
        )

            .from(".reveal-text", {
                yPercent: 100,
                duration: 1,
                ease: "power4.out",
                stagger: 0.1
            }, "-=1.0")

            .from(buttonRef.current, {
                scale: 0,
                duration: 1,
                ease: "elastic.out(1, 0.5)"
            }, "-=0.8");

    }, { scope: containerRef });


    const handleMouseMove = (e: React.MouseEvent) => {
        const btn = buttonRef.current;
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, { x: x * 0.2, y: y * 0.2, duration: 0.3 });
        gsap.to(btn.querySelector('.btn-fill'), { x: x * 0.4, y: y * 0.4, duration: 0.3 });
    };

    const handleMouseLeave = () => {
        gsap.to(buttonRef.current, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
        gsap.to(".btn-fill", { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
    };

    return (
        <footer
            ref={containerRef}
            className="bg-[#050505] text-white pt-24 pb-10 px-6 md:px-12 relative z-50 overflow-hidden"
        >

            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <div className="max-w-[1400px] mx-auto w-full relative z-10 flex flex-col min-h-[80vh] justify-between">


                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20">


                    <div className="w-full lg:w-3/4">
                        <div className="overflow-hidden">
                            <h2 className="reveal-text text-[12vw] leading-[0.85] font-bold tracking-tighter uppercase mix-blend-difference text-white">
                                Let's Work
                            </h2>
                        </div>
                        <div className="overflow-hidden flex items-center gap-4 md:gap-8">
                            <h2 className="reveal-text text-[12vw] leading-[0.85] font-bold tracking-tighter uppercase text-neutral-600 font-serif italic">
                                Together
                            </h2>
                        </div>
                    </div>


                    <div className="mt-12 lg:mt-0 relative w-full lg:w-1/4 flex lg:justify-end">
                        <a
                            href="mailto:ajayanishstha2060@gmail.com"
                            ref={buttonRef}
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            className="group relative w-32 h-32 md:w-48 md:h-48 rounded-full border border-neutral-700 flex items-center justify-center cursor-pointer overflow-hidden transition-colors duration-300"
                        >

                            <div className="btn-fill absolute inset-0 bg-indigo-600 rounded-full scale-0 group-hover:scale-150 transition-transform duration-500 ease-in-out"></div>


                            <div className="relative z-10 flex flex-col items-center gap-1 group-hover:text-white transition-colors">
                                <span className="text-sm font-mono uppercase tracking-widest">Email Me</span>
                                <svg className="w-6 h-6 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>


                <div className="w-full">
                    <div className="divider-line w-full h-px bg-white/20 origin-left"></div>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-10">


                    <div className="space-y-4">
                        <div className="overflow-hidden">
                            <p className="reveal-text text-xs font-mono text-neutral-500 uppercase tracking-widest mb-2">Contact Details</p>
                        </div>
                        <div className="overflow-hidden">
                            <a href="mailto:ajayanishstha2060@gmail.com" className="reveal-text block text-lg md:text-xl lg:text-2xl hover:text-indigo-400 transition-colors break-words">
                                ajayanishstha2060@gmail.com
                            </a>
                        </div>
                        <div className="overflow-hidden">
                            <p className="reveal-text text-xl md:text-2xl text-neutral-400">+977 9818785577</p>
                        </div>
                    </div>


                    <div className="space-y-2">
                        <div className="overflow-hidden">
                            <p className="reveal-text text-xs font-mono text-neutral-500 uppercase tracking-widest mb-4">Socials</p>
                        </div>
                        {socialLinks.map((social) => (
                            <div key={social.name} className="overflow-hidden border-b border-white/10 pb-2">
                                <a
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="reveal-text flex items-center justify-between text-lg text-neutral-300 hover:text-white group py-1"
                                >
                                    <div className="flex items-center gap-3">

                                        <svg
                                            className="w-5 h-5 fill-current transition-colors duration-300 group-hover:fill-indigo-400"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path d={social.path} />
                                        </svg>
                                        <span>{social.name}</span>
                                    </div>
                                    <span className="transform translate-x-[-10px] opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-indigo-400">
                                        ↗
                                    </span>
                                </a>
                            </div>
                        ))}
                    </div>


                    <div className="md:text-right space-y-4">
                        <div className="overflow-hidden">
                            <p className="reveal-text text-xs font-mono text-neutral-500 uppercase tracking-widest mb-2">Location / Time</p>
                        </div>
                        <div className="overflow-hidden">

                            <p className="reveal-text text-xl md:text-2xl">{location}</p>
                        </div>
                        <div className="overflow-hidden">
                            <p className="reveal-text text-xl md:text-2xl font-mono text-indigo-400">{time}</p>
                        </div>
                    </div>
                </div>


                <div className="mt-20 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-neutral-600 uppercase tracking-widest">
                    <p>© 2024 Portfolio. All Rights Reserved.</p>
                    <p className="mt-2 md:mt-0">Designed & Built with Passion</p>
                </div>
            </div>
        </footer>
    );
}