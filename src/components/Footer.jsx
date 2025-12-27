import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#f5f5f7] border-t border-black/5 px-12 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto text-center"
      >
        {/* Brand */}
        <h3 className="text-3xl font-extrabold tracking-tight text-[#111]">
          Ghost
        </h3>

        <p className="mt-3 text-sm uppercase tracking-widest text-[#6e6e73]">
          Code. Systems. Impact.
        </p>

        <p className="mt-6 text-lg text-[#6e6e73] max-w-xl mx-auto">
          Building clean, scalable web applications with Python, Django,
          React, and modern web technologies.
        </p>

        {/* Divider */}
        <div className="mt-12 h-px bg-black/5 max-w-xs mx-auto" />

        {/* Copyright */}
        <p className="mt-8 text-sm text-[#6e6e73]">
          © {new Date().getFullYear()} Ghost — Calvin D. Maponde.
        </p>

        <p className="mt-2 text-sm text-[#6e6e73]">
          Let’s build meaningful software, the right way.
        </p>
      </motion.div>
     

    </footer>
  );
}
