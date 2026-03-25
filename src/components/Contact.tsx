"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { personalInfo } from "@/lib/data";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="mb-20 sm:mb-28 w-full max-w-[38rem] text-center"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <SectionHeading>Contact me</SectionHeading>
      <p className="text-neutral-400 -mt-4">
        Please contact me directly at{" "}
        <a className="text-neutral-300 underline underline-offset-4 hover:text-white transition" href={`mailto:${personalInfo.contact.email}`}>
          {personalInfo.contact.email}
        </a>{" "}
        or through my social profiles.
      </p>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-10">
        <a
          href={`mailto:${personalInfo.contact.email}`}
          className="group flex items-center justify-center gap-2 h-[3rem] w-full sm:w-[12rem] bg-neutral-900 text-white rounded-full outline-none transition-all focus:scale-110 hover:scale-105 hover:bg-neutral-800 active:scale-95 border border-white/10 font-medium"
        >
          Email <Mail className="opacity-70 transition-all group-hover:translate-x-1" size={18} />
        </a>
        
        <Link
          href={personalInfo.contact.linkedin}
          target="_blank"
          className="group flex items-center justify-center gap-2 h-[3rem] w-full sm:w-[12rem] bg-neutral-900 text-white rounded-full outline-none transition-all focus:scale-110 hover:scale-105 hover:bg-neutral-800 active:scale-95 border border-white/10 font-medium"
        >
          LinkedIn <FaLinkedin className="opacity-70 transition-all group-hover:scale-110" size={18} />
        </Link>

        <Link
          href={personalInfo.contact.github}
          target="_blank"
          className="group flex items-center justify-center gap-2 h-[3rem] w-full sm:w-[12rem] bg-neutral-900 text-white rounded-full outline-none transition-all focus:scale-110 hover:scale-105 hover:bg-neutral-800 active:scale-95 border border-white/10 font-medium"
        >
          GitHub <FaGithub className="opacity-70 transition-all group-hover:scale-110" size={18} />
        </Link>
      </div>
    </motion.section>
  );
}
