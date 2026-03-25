"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { projects } from "@/lib/data";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 mb-28 sm:mb-40 w-full max-w-[60rem]">
      <SectionHeading>My projects</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="group relative bg-neutral-900/50 hover:bg-neutral-800/80 transition-colors border border-white/5 hover:border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col h-full shadow-lg hover:shadow-xl"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-semibold text-neutral-100 group-hover:text-white transition">
                {project.title}
              </h3>
              <span className="text-xs font-medium text-neutral-400 bg-neutral-950 px-3 py-1 rounded-full border border-neutral-800 whitespace-nowrap ml-4 mt-1">
                {project.year}
              </span>
            </div>
            
            <p className="mt-2 text-neutral-400 mb-8 flex-grow leading-relaxed">
              {project.description}
            </p>
            
            <ul className="flex flex-wrap gap-2 mb-8">
              {project.techStack.map((tech, i) => (
                <li
                  className="bg-neutral-950 text-neutral-300 px-3 py-1.5 text-[0.75rem] uppercase tracking-wider rounded-full border border-neutral-800 font-medium"
                  key={i}
                >
                  {tech}
                </li>
              ))}
            </ul>
            
            <Link 
              href={project.githubUrl} 
              target="_blank" 
              className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition mt-auto font-medium text-sm group/link w-fit"
            >
              <FaGithub size={18} className="group-hover/link:text-white transition" />
              View Source
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
