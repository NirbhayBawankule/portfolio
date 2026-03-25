"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skills } from "@/lib/data";

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 100,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 * index,
    },
  }),
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="mb-28 max-w-[53rem] scroll-mt-28 text-center sm:mb-40 w-full"
    >
      <SectionHeading>My skills</SectionHeading>
      <div className="flex flex-col gap-10 mt-10 w-full">
        {Object.entries(skills).map(([category, categorySkills], categoryIndex) => (
          <div key={category} className="text-left w-full">
            <h3 className="text-xl font-medium mb-5 text-neutral-300 border-b border-white/10 pb-2">{category}</h3>
            <ul className="flex flex-wrap justify-start gap-3">
              {categorySkills.map((skill, index) => (
                <motion.li
                  className="bg-neutral-900 border border-neutral-800 text-neutral-200 rounded-xl px-5 py-2.5 text-sm sm:text-base font-medium shadow-sm hover:bg-neutral-800 hover:border-neutral-700 transition"
                  key={index}
                  variants={fadeInAnimationVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{
                    once: true,
                  }}
                  custom={index}
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
