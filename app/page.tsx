"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Asterisk, Code2, Terminal, Activity } from "lucide-react";
import { CustomCursor } from "@/components/ui/custom-cursor";
import Image from "next/image";

export default function Portfolio() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-65%"]);

  return (
    <main className="bg-[#050505] text-neutral-200 font-sans selection:bg-purple-500/30 relative">
      <CustomCursor />
      
      {/* --- NEW BACKGROUND LAYERS (Texture & Grid) --- */}
      {/* 1. Noise Grain */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.04] mix-blend-overlay" 
           style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}>
      </div>
      
      {/* 2. Technical Grid Pattern (Only on Hero/Home) */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>

      {/* 3. Ambient Light Blurs (Enhanced) */}
      <div className="fixed top-[-10%] right-[-5%] w-[700px] h-[700px] bg-purple-900/20 blur-[150px] pointer-events-none opacity-60" />
      <div className="fixed bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-blue-900/10 blur-[150px] pointer-events-none opacity-50" />


      {/* --- NAVIGATION (SHARP) --- */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex justify-between items-center px-6 md:px-12 py-6 text-white backdrop-blur-[2px] border-b border-white/5">
         <div className="text-xl font-black tracking-tighter flex items-center gap-1">
            kv<span className="w-1.5 h-1.5 bg-purple-500 mt-1"></span>
         </div>
         <div className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.15em] text-neutral-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="mailto:kvarun9492@gmail.com" className="px-5 py-2.5 border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-300">Let's Talk</a>
         </div>
      </nav>

      {/* --- SECTION 1: HERO --- */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-16 relative pt-20 overflow-hidden">
        <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* LEFT: Typography */}
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1"
            >
                <div className="flex items-center gap-3 mb-8">
                   <span className="h-[1px] w-8 bg-neutral-700"></span>
                   <span className="text-lg text-neutral-400 font-serif italic">Hello, I'm Varun</span>
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-[5rem] font-bold tracking-tight text-white mb-8 leading-[1.1] -ml-1">
                    I Engineer <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-300 to-white">Bulletproof</span> <br />
                    Backends.
                </h1>
                
                <p className="max-w-lg text-base text-neutral-400 leading-relaxed mb-10 font-light border-l border-neutral-800 pl-6">
                   <strong className="text-white font-medium">Senior Java Architect</strong> specializing in high-performance Cryptography & Database Systems.
                </p>

                <div className="flex flex-wrap gap-5 items-center">
                     <button className="group relative px-8 py-4 bg-white text-black transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center gap-3 font-bold text-sm tracking-wide">
                        <span>Download CV</span>
                        <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300"/>
                    </button>
                    <div className="flex gap-2 px-4">
                        <a href="#" className="p-3 border border-white/10 hover:bg-white hover:text-black transition-all duration-300"><Github size={20}/></a>
                        <a href="#" className="p-3 border border-white/10 hover:bg-white hover:text-black transition-all duration-300"><Linkedin size={20}/></a>
                    </div>
                </div>
            </motion.div>

            {/* RIGHT: SHARP IMAGE CARD */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex justify-center lg:justify-end order-1 lg:order-2 lg:col-span-5"
            >
                 {/* REMOVED THE YELLOW BADGE FROM HERE */}

                 {/* Main Photo Card */}
                 <div className="relative w-[320px] h-[420px] md:w-[360px] md:h-[480px] bg-[#111] border border-white/10 shadow-2xl group overflow-hidden">
                    
                    {/* Inner Image */}
                    <div className="absolute inset-0 bg-neutral-800">
                        <Image 
                            src="https://avatars.githubusercontent.com/u/1?v=4" 
                            alt="Varun"
                            fill
                            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                        />
                    </div>

                    {/* --- NEW: Sleek Status Bar (Replaces yellow badge) --- */}
                    <div className="absolute top-0 left-0 w-full p-4 bg-gradient-to-b from-black/80 to-transparent z-20 flex justify-between items-center">
                        <div className="flex items-center gap-3 px-3 py-1.5 bg-black/50 backdrop-blur-md border border-white/10">
                            <div className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex h-2.5 w-2.5 bg-green-500"></span>
                            </div>
                             <span className="text-[10px] font-bold uppercase tracking-widest text-white">Open to Work</span>
                        </div>
                        <Activity size={16} className="text-neutral-500"/>
                    </div>
                    
                    {/* Bottom Tags */}
                    <div className="absolute bottom-8 left-[-10px] z-20">
                        <motion.div 
                            animate={{ y: [0, -5, 0] }} 
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="bg-[#1a1a1a] text-white px-5 py-2.5 border border-white/5 shadow-xl flex items-center gap-3 rotate-[-3deg] hover:rotate-0 transition-transform duration-300"
                        >
                            <Terminal size={14} className="text-purple-400"/>
                            <span className="text-xs font-bold tracking-wide">Logic Oriented</span>
                        </motion.div>
                    </div>

                    <div className="absolute bottom-20 right-[-10px] z-20">
                        <motion.div 
                             animate={{ y: [0, 8, 0] }} 
                             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                             className="bg-[#1a1a1a] text-white px-5 py-2.5 border border-white/5 shadow-xl flex items-center gap-3 rotate-[2deg] hover:rotate-0 transition-transform duration-300"
                        >
                            <Code2 size={14} className="text-green-400"/>
                            <span className="text-xs font-bold tracking-wide">Secure Code</span>
                        </motion.div>
                    </div>
                 </div>
            </motion.div>
        </div>

        {/* Scroll Hint */}
        <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
        >
             <span className="text-[10px] uppercase tracking-widest">Scroll</span>
             <div className="w-[1px] h-10 bg-gradient-to-b from-white to-transparent"></div>
        </motion.div>
      </section>

      {/* --- SECTION 2: PHILOSOPHY --- */}
      <section id="about" className="min-h-[80vh] flex items-center justify-center px-6 border-t border-white/5 bg-[#050505] z-20 relative">
        <div className="max-w-5xl w-full py-32">
            <h2 className="text-4xl md:text-6xl font-bold uppercase mb-20 tracking-tighter">
                Engineering <span className="text-transparent text-stroke">Philosophy</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                {[
                    { title: "01. Precision", desc: "Clean code is not a luxury. It is a necessity. I write Java that is readable, scalable, and crash-proof." },
                    { title: "02. Security", desc: "Security is not an afterthought. I build military-grade encryption layers into the core of my applications." },
                    { title: "03. Performance", desc: "Speed is a feature. I optimize SQL queries and algorithms to handle thousands of requests per second." }
                ].map((item) => (
                    <div key={item.title} className="group border-l-2 border-neutral-800 pl-8 hover:border-purple-500 transition-colors duration-500">
                        <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">{item.title}</h3>
                        <p className="text-neutral-400 text-sm leading-relaxed group-hover:text-neutral-200 transition-colors">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* --- SECTION 3: WORK GALLERY (SHARP CARDS) --- */}
      <section id="work" ref={targetRef} className="relative h-[300vh] bg-[#050505]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-12 md:gap-24 px-12 md:px-24">
            
            <div className="w-[30vw] flex-shrink-0 flex flex-col justify-center">
                <h2 className="text-7xl font-black uppercase text-transparent text-stroke opacity-30 leading-[0.9]">
                    Selected<br/>Works
                </h2>
            </div>
            
            {/* Project 1 (SHARP) */}
            <div className="group relative h-[55vh] w-[75vw] md:w-[55vw] flex-shrink-0 overflow-hidden bg-neutral-900 border border-white/5 hover:border-purple-500/30 transition-colors duration-500">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-90" />
              <div className="absolute bottom-0 left-0 p-8 md:p-12 z-20 w-full">
                 <div className="flex justify-between items-end">
                    <div>
                        <span className="text-purple-400 text-xs font-mono mb-4 block tracking-widest">001 / ENCRYPTION</span>
                        <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">Secure<br/>Video</h3>
                        <div className="flex gap-2">
                            {["Java", "AWS", "Socket.io"].map(t => <span key={t} className="px-3 py-1 border border-white/10 bg-white/5 text-[10px] uppercase tracking-wider">{t}</span>)}
                        </div>
                    </div>
                    <div className="w-14 h-14 bg-white text-black flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                        <ArrowUpRight size={28} />
                    </div>
                 </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] group-hover:opacity-10 transition-opacity duration-700 pointer-events-none">
                  <h1 className="text-[20vw] font-black text-white">AES</h1>
              </div>
            </div>

            {/* Project 2 (SHARP) */}
            <div className="group relative h-[55vh] w-[75vw] md:w-[55vw] flex-shrink-0 overflow-hidden bg-neutral-900 border border-white/5 hover:border-blue-500/30 transition-colors duration-500">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-90" />
              <div className="absolute bottom-0 left-0 p-8 md:p-12 z-20 w-full">
                 <div className="flex justify-between items-end">
                    <div>
                        <span className="text-blue-400 text-xs font-mono mb-4 block tracking-widest">002 / DATABASE</span>
                        <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">Library<br/>OS</h3>
                        <div className="flex gap-2">
                            {["MySQL", "Spring", "Redis"].map(t => <span key={t} className="px-3 py-1 border border-white/10 bg-white/5 text-[10px] uppercase tracking-wider">{t}</span>)}
                        </div>
                    </div>
                    <div className="w-14 h-14 bg-white text-black flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                        <ArrowUpRight size={28} />
                    </div>
                 </div>
              </div>
               <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] group-hover:opacity-10 transition-opacity duration-700 pointer-events-none">
                  <h1 className="text-[20vw] font-black text-white">SQL</h1>
              </div>
            </div>

             {/* The Arsenal (SHARP) */}
             <div className="h-[55vh] w-[40vw] flex-shrink-0 flex flex-col justify-center items-center bg-white text-black p-10">
                <h3 className="text-5xl font-black uppercase text-center leading-[0.9] mb-12 tracking-tighter">
                    The<br/>Arsenal
                </h3>
                <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
                    {["Java", "Python", "Docker", "Git", "Linux"].map(t => (
                        <div key={t} className="border border-black/10 p-4 text-center font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors duration-300 cursor-default text-xs">
                            {t}
                        </div>
                    ))}
                </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* --- SECTION 4: FOOTER --- */}
      <section className="h-screen flex flex-col justify-between p-6 md:p-24 bg-white text-black relative z-20">
         <div className="flex justify-between items-start">
             <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <Asterisk className="animate-spin" /> Available for Work
             </span>
             <span className="text-xs font-bold uppercase tracking-widest">Tirupati, India</span>
         </div>

         <div>
             <h2 className="text-[12vw] leading-[0.8] font-black uppercase tracking-tighter mb-12">
                 Let's Build<br/>The Future.
             </h2>
             <div className="flex flex-col md:flex-row gap-12 border-t border-black pt-12">
                 <a href="mailto:kvarun9492@gmail.com" className="text-2xl font-bold hover:text-neutral-500 transition-colors">kvarun9492@gmail.com</a>
                 <div className="flex gap-8">
                     <a href="#" className="uppercase font-bold text-sm tracking-widest hover:text-neutral-500 transition-colors">LinkedIn</a>
                     <a href="#" className="uppercase font-bold text-sm tracking-widest hover:text-neutral-500 transition-colors">GitHub</a>
                 </div>
             </div>
         </div>
      </section>

    </main>
  );
}