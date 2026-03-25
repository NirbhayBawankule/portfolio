"use client";

import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import Link from "next/link";
import { personalInfo } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="mb-28 max-w-[50rem] text-center sm:mb-0 scroll-mt-[100rem] pt-28 sm:pt-36 mx-auto flex flex-col items-center justify-center min-h-[85vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-6xl text-white">
          Hi, I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-500">{personalInfo.name}</span>.
        </h1>
        
        <p className="mb-6 text-xl sm:text-2xl font-medium text-neutral-300">
          {personalInfo.title}
        </p>
        
        <p className="mb-10 text-neutral-400 max-w-2xl mx-auto text-lg px-4">
          {personalInfo.tagline}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 font-medium">
          <Link
            href="#projects"
            className="group bg-white text-neutral-950 px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-110 hover:scale-105 active:scale-95 transition-all text-sm sm:text-base font-semibold"
          >
            View Projects 
            <ArrowRight className="opacity-70 group-hover:translate-x-1 transition" size={18} />
          </Link>

          <a
            className="group bg-neutral-900 border border-neutral-800 text-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-110 hover:scale-105 hover:bg-neutral-800 active:scale-95 transition-all text-sm sm:text-base"
            href="/resume.pdf"
            download
          >
            Download Resume 
            <Download className="opacity-70 group-hover:translate-y-1 transition" size={18} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
