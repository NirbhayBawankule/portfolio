"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-28 mb-28 sm:mb-40 w-full max-w-[45rem]">
      <SectionHeading>My experience</SectionHeading>
      <div className="mt-10 flex flex-col gap-6">
        {experience.map((exp, index) => (
          <motion.div
            key={index}
            className="bg-neutral-900/50 border border-white/5 hover:border-white/10 transition p-6 rounded-2xl text-left shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-between items-start mb-2 flex-col sm:flex-row gap-2">
              <h3 className="text-xl font-bold text-neutral-100">{exp.role}</h3>
              <span className="text-sm font-medium text-neutral-400 bg-neutral-950 px-3 py-1 rounded-full border border-neutral-800">
                {exp.year}
              </span>
            </div>
            <p className="font-medium text-neutral-300 mb-4">{exp.organization}</p>
            <p className="mt-2 text-neutral-400 leading-relaxed">
              {exp.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
