"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { personalInfo } from "@/lib/data";

export default function About() {
  return (
    <motion.section
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      viewport={{ once: true }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3 text-neutral-300">
        {personalInfo.about}
      </p>
      <div className="mt-12">
        <h3 className="text-2xl font-semibold mb-6 text-neutral-200">Education</h3>
        {personalInfo.education.map((edu, index) => (
          <div key={index} className="bg-neutral-900/50 border border-white/5 p-6 rounded-2xl text-left shadow-lg hover:border-white/10 transition">
            <h4 className="font-semibold text-neutral-100 text-lg">{edu.degree}</h4>
            <p className="text-neutral-400 mt-1">{edu.institution}</p>
            <p className="text-neutral-500 text-sm mt-3">{edu.year}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
