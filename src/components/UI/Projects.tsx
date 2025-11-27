import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

import purpleImg from '../../assets/purple.jpg';
import awakenImg from '../../assets/awaken.jpg';

import progresthaVideo from '../../assets/progrestha.mp4';
import awakenVideo from '../../assets/awaken.mp4';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: "01",
        title: "Progrestha",
        category: "FinTech Core",
        tags: ["React", "Django", "PostgreSQL"],
        year: "2025",
        orientation: "landscape",
        description: "A streamlined accounting ecosystem specifically designed for small businesses.",
        image: purpleImg,
        details: {
            video: progresthaVideo,
            overview: "Progrestha is a comprehensive web-based accounting solution designed to streamline financial operations for small businesses. The platform replaces manual spreadsheets with an intuitive dashboard that offers real-time insights.",
            features: [
                "Interactive Dashboard with data visualization.",
                "Automated P&L, Balance Sheets, and Cash Flow.",
                "Full CRUD Invoice & Transaction Management.",
                "Integrated CRM & Inventory database.",
                "Configurable Tax & Compliance settings."
            ],
            tech: [
                "Implemented complex data aggregation for Net Profit.",
                "Real-time calculations for Cash Flow analysis.",
                "Scalable schema for invoices and inventory."
            ]
        }
    },
    {
        id: "02",
        title: "Awaken",
        category: "Spiritual AI",
        tags: ["React Native", "Supabase", "Gemini API"],
        year: "2025",
        orientation: "portrait",
        description: "A holistic spiritual platform blending AI conversation, yoga, and guided journeys.",
        image: awakenImg,
        details: {
            video: awakenVideo,
            overview: "Awaken is a digital sanctuary designed to guide users through their inner spiritual path. At its core lies an empathetic AI companion powered by Gemini, capable of deep philosophical and emotional conversation. The app unifies physical wellness with spiritual growth by combining adaptive Yoga flows, deep Meditation sessions, and structured 'Journeys' for long-term self-discovery.",
            features: [
                "Context-aware AI Spiritual Conversations (Gemini).",
                "Personalized Yoga flows & Meditation library.",
                "Structured 'Journey' tracks for growth.",
                "Daily emotional check-ins & reflection."
            ],
            tech: [
                "Google Gemini API integration for conversational AI.",
                "Supabase for real-time database & auth.",
                "React Native Reanimated for fluid UI interactions."
            ]
        }
    },
];

export default function Projects() {
    const containerRef = useRef<HTMLDivElement>(null);
    const modalRef = useRef<HTMLDivElement>(null);
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

    useGSAP(() => {
        const cards = gsap.utils.toArray<HTMLElement>('.project-card');

        ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top top",
            end: "bottom bottom",
            pin: ".section-header",
            pinSpacing: false,
        });

        cards.forEach((card, index) => {
            const inner = card.querySelector('.card-inner');
            const img = card.querySelector('.card-img');

            if (index < cards.length - 1) {
                ScrollTrigger.create({
                    trigger: card,
                    start: "top top",
                    end: "bottom top",
                    pin: true,
                    pinSpacing: false,
                    scrub: true,
                    animation: gsap.to(inner, {
                        scale: 0.9,
                        opacity: 0.4,
                        filter: "blur(8px)",
                        y: -30,
                        ease: "power1.inOut",
                    })
                });
            }

            if (img) {
                gsap.fromTo(img,
                    { scale: 1.2, y: -20 },
                    {
                        y: 20,
                        ease: "none",
                        scrollTrigger: {
                            trigger: card,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true
                        }
                    }
                );
            }
        });
    }, { scope: containerRef });

    useEffect(() => {
        if (selectedProject && modalRef.current) {
            document.body.style.overflow = 'hidden';

            const ctx = gsap.context(() => {
                const tl = gsap.timeline();
                tl.fromTo(modalRef.current,
                    { opacity: 0 },
                    { opacity: 1, duration: 0.4, ease: "power2.out" }
                )
                    .fromTo('.modal-inner',
                        { y: 40, opacity: 0, scale: 0.96 },
                        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.2)" },
                        "-=0.2"
                    );
            }, modalRef);

            return () => ctx.revert();
        } else {
            document.body.style.overflow = '';
        }
    }, [selectedProject]);

    const handleClose = () => {
        if (modalRef.current) {
            gsap.to(modalRef.current, {
                opacity: 0,
                duration: 0.3,
                onComplete: () => setSelectedProject(null)
            });
        }
    };

    return (
        <section ref={containerRef} className="relative z-50 bg-[#050505] text-white min-h-[250vh]">

            <style>{`
                .custom-scrollbar::-webkit-scrollbar { 
                    width: 10px; 
                }
                .custom-scrollbar::-webkit-scrollbar-track { 
                    background: #111; 
                    border-left: 1px solid rgba(255,255,255,0.05);
                }
                
                .custom-scrollbar::-webkit-scrollbar-thumb { 
                    background: #555; 
                    border: 2px solid #111;
                    border-radius: 99px; 
                }
                
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { 
                    background: #34d399; 
                }
                
                .custom-scrollbar {
                    scrollbar-width: thin;
                    scrollbar-color: #555 #111;
                }

                .overscroll-contain { overscroll-behavior: contain; }
            `}</style>

            <div className="fixed inset-0 z-[60] pointer-events-none opacity-[0.04] mix-blend-overlay"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
            </div>

            <div className="section-header absolute top-0 left-0 w-full h-screen flex flex-col justify-center items-center z-0 pointer-events-none">
                <h2 className="text-[15vw] md:text-[15vw] font-bold leading-none text-white/5 select-none tracking-tighter">
                    WORKS
                </h2>
            </div>

            <div className="relative z-10 flex flex-col items-center w-full pt-24 pb-32">
                {projects.map((project, index) => (
                    <div key={index} className="project-card w-full h-screen flex items-center justify-center sticky top-0 perspective-1000 px-4 md:px-0">
                        <div className="card-inner relative w-full md:w-[1200px] h-[75vh] md:h-[75vh] bg-[#111] border border-white/10 rounded-[2rem] overflow-hidden flex flex-col-reverse md:flex-row shadow-[0_20px_50px_rgba(0,0,0,0.5)] group transition-transform">

                            <div className="w-full md:w-[45%] p-6 md:p-12 flex flex-col justify-between relative border-t md:border-t-0 md:border-r border-white/5 bg-[#0a0a0a] z-20">
                                <div>
                                    <div className="flex justify-between items-start mb-6 md:mb-12">
                                        <span className="text-2xl md:text-4xl font-light text-white/20 font-mono">{project.id}</span>
                                        <div className="flex flex-col items-end">
                                            <span className="text-[10px] md:text-xs font-mono text-emerald-400 uppercase tracking-widest border border-emerald-400/20 bg-emerald-400/5 px-2 py-1 rounded-full mb-2">{project.category}</span>
                                            <span className="text-xs font-mono text-white/40">{project.year}</span>
                                        </div>
                                    </div>
                                    <h3 className="text-3xl md:text-6xl font-bold leading-[0.9] mb-4 md:mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-white/40">{project.title}</h3>
                                    <p className="text-white/60 font-light leading-relaxed text-sm md:text-lg line-clamp-3 md:line-clamp-none">{project.description}</p>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-6 md:mt-8">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-[10px] md:text-xs font-mono border border-white/10 px-3 py-1 rounded-full text-white/40">{tag}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="w-full md:w-[55%] h-full relative overflow-hidden flex-1">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                                <img src={project.image} alt={project.title} className="card-img w-full h-[115%] object-cover" />

                                <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 z-30">
                                    <button
                                        onClick={() => setSelectedProject(project)}
                                        className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/40 bg-black/30 backdrop-blur-md flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-all duration-500 hover:scale-110 shadow-lg"
                                        aria-label="View Project Details"
                                    >
                                        <svg className="w-5 h-5 md:w-6 md:h-6 transform -rotate-45 group-hover:rotate-0 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {selectedProject && createPortal(
                <div ref={modalRef} className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-6 text-white">

                    <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={handleClose}></div>

                    <div className={`modal-inner relative w-full h-full max-h-[100%] md:max-h-[95vh] bg-[#0f0f0f] border border-white/10 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl transition-all duration-500 ${selectedProject.orientation === 'portrait' ? 'max-w-[1400px]' : 'max-w-7xl'}`}>

                        <div className="absolute top-4 right-4 md:top-6 md:right-6 z-50">
                            <button
                                onClick={handleClose}
                                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black hover:rotate-90 transition-all duration-300 shadow-xl"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto custom-scrollbar overscroll-contain">

                            {selectedProject.orientation === 'landscape' ? (
                                <div className="flex flex-col">
                                    <div className="relative w-full aspect-video bg-black group">
                                        <video
                                            src={selectedProject.details.video}
                                            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700"
                                            autoPlay loop muted playsInline
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/20 to-transparent pointer-events-none"></div>

                                        <div className="absolute bottom-6 left-4 md:bottom-12 md:left-12 pr-4">
                                            <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-2 md:mb-4">
                                                <span className="text-[10px] md:text-xs font-mono text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 md:px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
                                                    Live Demo
                                                </span>
                                                <span className="text-[10px] md:text-xs font-mono text-white/70 border border-white/10 bg-black/30 px-2 md:px-3 py-1 rounded-full backdrop-blur-sm">
                                                    {selectedProject.category}
                                                </span>
                                            </div>
                                            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight leading-tight">{selectedProject.title}</h2>
                                        </div>
                                    </div>

                                    <div className="p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16">
                                        <div className="lg:col-span-7 flex flex-col gap-8 md:gap-12">
                                            <p className="text-lg md:text-2xl font-light text-white/80 leading-relaxed">
                                                {selectedProject.details.overview}
                                            </p>

                                            <div>
                                                <h4 className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                                                    <span className="w-8 h-[1px] bg-white/20"></span> Technical Highlights
                                                </h4>
                                                <div className="bg-[#151515] border border-white/5 rounded-xl p-5 md:p-8">
                                                    <ul className="grid grid-cols-1 gap-3 md:gap-4">
                                                        {selectedProject.details.tech.map((tech, i) => (
                                                            <li key={i} className="flex items-start gap-3 font-mono text-xs md:text-sm text-white/70">
                                                                <span className="text-emerald-500 mt-0.5">❯</span> {tech}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="lg:col-span-5">
                                            <h4 className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                                                <span className="w-8 h-[1px] bg-white/20"></span> Key Features
                                            </h4>
                                            <div className="space-y-3 md:space-y-4">
                                                {selectedProject.details.features.map((feature, i) => (
                                                    <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                                                        <span className="text-emerald-400 font-mono text-xs md:text-sm mt-0.5">0{i + 1}</span>
                                                        <p className="text-white/80 text-sm leading-relaxed">{feature}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (

                                <div className="flex flex-col lg:flex-row min-h-full">

                                    <div className="w-full lg:w-1/2 py-12 lg:py-0 bg-[#050505] relative flex items-center justify-center lg:sticky lg:top-0 h-auto lg:h-auto">
                                        <div className="relative z-10 w-[240px] md:w-[300px] aspect-[9/19.5] rounded-[2rem] border-[6px] md:border-[8px] border-[#222] bg-black shadow-2xl overflow-hidden ring-1 ring-white/10 transform transition-transform hover:scale-[1.02] duration-500">
                                            <video
                                                src={selectedProject.details.video}
                                                className="w-full h-full object-cover"
                                                autoPlay loop muted playsInline
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-[1.8rem]"></div>
                                        </div>

                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[500px] bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none"></div>
                                    </div>

                                    <div className="w-full lg:w-1/2 p-6 md:p-12 lg:p-16 flex flex-col justify-center bg-[#0f0f0f]">
                                        <div className="mb-8 md:mb-12">
                                            <div className="flex items-center gap-3 mb-4 md:mb-6">
                                                <span className="text-[10px] md:text-xs font-mono text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full uppercase tracking-wider">
                                                    Mobile App
                                                </span>
                                                <span className="text-[10px] md:text-xs font-mono text-white/40">{selectedProject.year}</span>
                                            </div>
                                            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 md:mb-6">{selectedProject.title}</h2>
                                            <p className="text-base md:text-xl font-light text-white/70 leading-relaxed">
                                                {selectedProject.details.overview}
                                            </p>
                                        </div>

                                        <div className="space-y-8 md:space-y-12">
                                            <div>
                                                <h4 className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                                                    <span className="w-8 h-[1px] bg-white/20"></span> Core Features
                                                </h4>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                                                    {selectedProject.details.features.map((feature, i) => (
                                                        <div key={i} className="p-4 rounded-lg bg-[#151515] border border-white/5 text-sm text-white/80 hover:border-emerald-500/30 transition-colors">
                                                            {feature}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <h4 className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                                                    <span className="w-8 h-[1px] bg-white/20"></span> Tech Stack
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {selectedProject.details.tech.map((tech, i) => (
                                                        <span key={i} className="text-xs font-mono border border-white/10 px-3 py-2 rounded-lg text-white/60 bg-[#111]">
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                </div>,
                document.body
            )}
        </section>
    );
}