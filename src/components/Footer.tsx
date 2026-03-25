import { personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mb-10 px-4 text-center text-neutral-500">
      <small className="mb-2 block text-xs">
        &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
      </small>
      <p className="text-xs">
        <span className="font-semibold text-neutral-400">About this website:</span> built with
        React & Next.js (App Router), Tailwind CSS, Framer Motion, and Vercel hosting.
      </p>
    </footer>
  );
}
