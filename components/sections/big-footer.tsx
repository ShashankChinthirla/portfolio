"use client";
import React from "react";
import { motion } from "framer-motion";

export const BigFooter = () => {
  return (
    <section className="relative py-20 overflow-hidden border-t border-zinc-900 mt-20 bg-zinc-950">
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none">
        <h1 className="text-[15vw] leading-[0.8] font-black text-zinc-500 uppercase whitespace-nowrap">
          VARUN DEV
        </h1>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-end gap-10">
        <div>
          <h2 className="text-4xl font-bold mb-4 uppercase text-white font-oswald">Let's Connect</h2>
          <p className="text-zinc-500 max-w-md font-sans">
            Open for opportunities in Java Backend & Full Stack Development.
            Based in Tirupati, available globally.
          </p>
        </div>
        
        <div className="flex gap-4">
            {["GitHub", "LinkedIn", "Email"].map((link) => (
                <button key={link} className="px-6 py-2 border border-zinc-800 rounded-full text-zinc-300 hover:bg-white hover:text-black transition-all font-medium text-sm uppercase tracking-wider">
                    {link}
                </button>
            ))}
        </div>
      </div>
    </section>
  );
};