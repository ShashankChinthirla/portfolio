"use client";
import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, MoveRight, Coffee, Database, Code2, Terminal, Server, LayoutTemplate, BrainCircuit } from "lucide-react";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { FluidBackground } from "@/components/ui/fluid-background";
import Image from "next/image";
import { BrandIcons } from "@/components/BrandIcons";

// --- MAGNETIC BUTTON COMPONENT ---
const MagneticButton = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current!.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        x.set((clientX - centerX) * 0.3); // Magnetic strength
        y.set((clientY - centerY) * 0.3);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: mouseX, y: mouseY }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default function Portfolio() {
    return (
        <main className="bg-[#050505] text-neutral-100 font-sans min-h-screen relative selection:bg-purple-500/30 overflow-x-hidden">
            <CustomCursor />
            <FluidBackground />

            {/* --- NAVIGATION --- */}
            <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12 py-8 mix-blend-exclusion pointer-events-none">
                <div className="text-xl font-bold tracking-tighter text-white pointer-events-auto cursor-pointer">
                    KV.
                </div>
                <div className="flex gap-6 pointer-events-auto items-center">
                    <MagneticButton className="cursor-pointer">
                        <a href="/resume.pdf" download className="text-xs font-bold uppercase tracking-widest hover:text-cyan-400 transition-colors text-white border border-white/20 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md">Download Resume</a>
                    </MagneticButton>
                    <MagneticButton className="cursor-pointer">
                        <a href="mailto:kvarun9492@gmail.com" className="text-xs font-bold uppercase tracking-widest hover:text-cyan-400 transition-colors text-white">Contact</a>
                    </MagneticButton>
                </div>
            </nav>

            {/* --- HERO SECTION (CLEAN STUDIO) --- */}
            <section className="min-h-screen relative z-10 px-6 md:px-12 flex items-center justify-center pt-20">

                {/* Ambient Glow */}
                <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none"></div>

                <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">

                    {/* LEFT CONTENT (Clean Typography) */}
                    <div className="order-2 md:order-1 flex flex-col items-start text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <span className="text-cyan-400 font-mono text-xs md:text-sm tracking-[0.2em] uppercase mb-6 block">Experience Engineer</span>
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                                Building <br />
                                <span className="text-neutral-500">Digital Perfection.</span>
                            </h1>
                            <p className="text-neutral-400 text-lg leading-relaxed max-w-lg mb-10">
                                I design and code beautifully simple things, and I love what I do. Senior Web Developer creating high-performance, cryptographic-grade applications.
                            </p>

                            <div className="flex flex-wrap items-center gap-4">
                                <MagneticButton>
                                    <div className="h-12 px-8 rounded-full bg-white text-black font-bold flex items-center justify-center hover:bg-cyan-400 transition-colors cursor-pointer text-sm tracking-widest uppercase shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)]">
                                        View Work
                                    </div>
                                </MagneticButton>
                                <MagneticButton>
                                    <a href="mailto:kvarun9492@gmail.com" className="h-12 px-6 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-2 text-white hover:bg-white hover:text-black transition-all text-sm font-bold uppercase tracking-widest cursor-pointer">
                                        Contact <ArrowUpRight size={16} />
                                    </a>
                                </MagneticButton>

                                {/* Social Icons */}
                                <div className="flex gap-2 ml-2 border-l border-white/10 pl-6 h-12 items-center">
                                    <MagneticButton>
                                        <a href="https://linkedin.com/in/kondapalli-varun" target="_blank" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#0077b5] hover:text-white transition-colors border border-white/10 text-neutral-400">
                                            <Linkedin size={18} />
                                        </a>
                                    </MagneticButton>
                                    <MagneticButton>
                                        <a href="https://github.com/varun" target="_blank" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#333] hover:text-white transition-colors border border-white/10 text-neutral-400">
                                            <Github size={18} />
                                        </a>
                                    </MagneticButton>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* RIGHT IMAGE (Framed Glass) */}
                    <div className="order-1 md:order-2 flex justify-center md:justify-end relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.2, ease: "circOut" }}
                            className="relative w-full max-w-[280px] md:max-w-[320px] aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl"
                        >
                            <Image
                                src="/varun-profile-pic.JPG"
                                alt="Varun Portrait"
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-[1.5s]"
                                priority
                            />
                            {/* Simple clean gradient, no heavy effects */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        </motion.div>

                        {/* Decorative Element */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            transition={{ delay: 1 }}
                            className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-500/20 blur-[50px] rounded-full"
                        ></motion.div>
                    </div>

                </div>
            </section>

            {/* --- SELECTED WORKS (GALLERY GRID) --- */}
            <section className="py-32 px-6 relative z-10">
                {/* REMOVED: All hard background divs and faulty gradients */}

                <div className="max-w-[1400px] w-full mx-auto">
                    <div className="flex flex-col gap-2 mb-20">
                        <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-white">SELECTED <span className="text-neutral-600">WORKS</span></h2>
                        <div className="h-1 w-24 bg-cyan-500 mt-4"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

                        {/* PROJECT 1: FULL WIDTH (Featured) */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -10, scale: 1.01, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.5)" }}
                            transition={{ duration: 0.5, ease: "backOut" }}
                            className="md:col-span-2 group relative h-[60vh] rounded-3xl overflow-hidden border border-white/10 cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-neutral-900 group-hover:bg-neutral-800 transition-colors duration-500"></div>
                            {/* Placeholder for Project Image - Using Gradient for now */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 to-cyan-900/40 opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>

                            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full flex flex-col md:flex-row justify-between items-end">
                                <div>
                                    <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2 block">PHP / SQL</span>
                                    <h3 className="text-4xl md:text-6xl font-bold text-white mb-4">STUDENT RESULT SYSTEM</h3>
                                    <p className="text-neutral-400 max-w-lg">A comprehensive full-stack solution for managing academic records with robust authentication.</p>
                                </div>
                                <div className="h-16 w-16 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                    <ArrowUpRight size={24} />
                                </div>
                            </div>
                        </motion.div>

                        {/* PROJECT 2 & 3: SPLIT GRID */}
                        {[
                            { name: "ZOMATO CLONE", cat: "Frontend", desc: "Pixel-perfect e-commerce replica." },
                            { name: "FLIPKART PAGE", cat: "UI Design", desc: "High-fidelity static implementation." }
                        ].map((project, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                whileHover={{ y: -10, scale: 1.02, boxShadow: "0 20px 40px -10px rgba(34, 211, 238, 0.1)" }}
                                transition={{ duration: 0.5, delay: 0.2 * i, ease: "backOut" }}
                                className="group relative h-[50vh] rounded-3xl overflow-hidden border border-white/10 cursor-pointer bg-neutral-900/50 hover:bg-neutral-800/80 transition-colors"
                            >
                                <div className="absolute top-8 right-8 h-12 w-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-black group-hover:border-transparent transition-all duration-300">
                                    <ArrowUpRight size={18} />
                                </div>
                                <div className="absolute bottom-0 left-0 p-8">
                                    <span className="text-neutral-500 font-mono text-xs tracking-widest uppercase mb-2 block group-hover:text-cyan-400 transition-colors">{project.cat}</span>
                                    <h3 className="text-3xl font-bold text-white mb-2">{project.name}</h3>
                                    <p className="text-neutral-400 text-sm">{project.desc}</p>
                                </div>
                            </motion.div>
                        ))}

                    </div>
                </div>
            </section>

            {/* --- THE ARSENAL (Glassmorphic Cards) --- */}
            <section className="py-24 px-6 relative z-10">
                {/* REMOVED: Faulty overlays. Keeping it simple. */}
                <div className="max-w-[1400px] w-full mx-auto">
                    <h2 className="text-[10vw] font-black text-white/5 uppercase leading-none mb-12 select-none">
                        EXPERTISE
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { name: "Java", icon: BrandIcons.Java },
                            { name: "Python", icon: BrandIcons.Python },
                            { name: "HTML/CSS", icon: BrandIcons.HTML },
                            { name: "PHP", icon: BrandIcons.PHP },
                            { name: "MySQL", icon: BrandIcons.MySQL },
                            { name: "VS Code", icon: BrandIcons.VSCode },
                            { name: "GitHub", icon: BrandIcons.Github },
                            { name: "Problem Solving", icon: BrandIcons.Brain }
                        ].map((skill, i) => (
                            <motion.div
                                key={skill.name}
                                whileHover="hover"
                                initial="initial"
                                className="relative h-36 border border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-center overflow-hidden group hover:border-cyan-500/50 transition-colors cursor-pointer rounded-xl"
                            >
                                {/* Background Icon (Left Sided & Vertically Centered via Flex) */}
                                <motion.div
                                    variants={{
                                        initial: { opacity: 0, x: -30, scale: 0.8 },
                                        hover: { opacity: 0.4, x: 0, scale: 1 }
                                    }}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                    className="absolute inset-y-0 left-4 flex items-center pointer-events-none"
                                >
                                    {/* Fixed dimensions container to ensure SVG centers within it if aspect ratio differs */}
                                    <div className="w-16 h-16 flex items-center justify-center">
                                        <skill.icon className="w-full h-full text-cyan-400" />
                                    </div>
                                </motion.div>

                                {/* Text (Centered but offset slightly right to balance with the icon) */}
                                <span className="relative z-10 text-sm font-bold uppercase tracking-widest text-neutral-400 group-hover:text-white transition-colors pl-8">
                                    {skill.name}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- FOOTER (Big Impact) --- */}
            <section className="h-[70vh] flex flex-col justify-center items-center px-6 relative z-10 mt-24">
                {/* Changed to a subtle glow instead of a full hard gradient that causes cuts */}
                <div className="absolute bottom-0 left-0 right-0 h-[80%] bg-gradient-to-t from-purple-900/20 to-transparent pointer-events-none"></div>

                <MagneticButton className="cursor-pointer">
                    <h2 className="text-[12vw] font-black text-white leading-none tracking-tighter hover:text-purple-300 transition-colors duration-500 text-center">
                        LET'S TALK
                    </h2>
                </MagneticButton>
                <div className="mt-12 flex gap-12 z-20">
                    <a href="mailto:kvarun9492@gmail.com" className="text-sm font-bold uppercase tracking-widest hover:text-white text-neutral-500 transition-colors">Email</a>
                    <a href="https://linkedin.com/in/kondapalli-varun" target="_blank" className="text-sm font-bold uppercase tracking-widest hover:text-white text-neutral-500 transition-colors">LinkedIn</a>
                    <a href="https://github.com/varun" target="_blank" className="text-sm font-bold uppercase tracking-widest hover:text-white text-neutral-500 transition-colors">GitHub</a>
                </div>
                <div className="absolute bottom-8 text-[10px] font-mono text-neutral-600 uppercase tracking-widest">
                    © 2026 by Kondapalli Varun. All rights reserved.
                </div>
            </section>

        </main>
    );
}