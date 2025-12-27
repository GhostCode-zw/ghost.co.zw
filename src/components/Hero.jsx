
import { motion } from "framer-motion";
import OrbitCard from "./OrbitCard";
import { scrollToSection } from "../utils";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-24">
      <div className="grid grid-cols-2 gap-20 items-center w-full">

        {/* Text */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-7xl font-extrabold leading-tight">
            Code.<br />
            Create.<br />
            <span className="text-orange-500">Transform.</span>
          </h1>

          <p className="mt-6 text-lg text-zinc-500 max-w-lg">
           I’m not a magician, I’m a developer. (Though sometimes they look the same.)
            <span className="text-orange-500 italic"> "Code is like humor. When you have to explain it, it’s bad." — Cory House.</span>
          </p>

          <div className="mt-10 flex gap-4">
            <button
              onClick={() => scrollToSection('portfolio')}
              className="bg-orange-500 text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
            >
              Explore Work →
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="border border-zinc-300 px-6 py-3 rounded-full hover:bg-zinc-100 transition"
            >
              ▶ Build With Us
            </button>
          </div>
        </motion.div>

        {/* Visual */}
        <div className="flex justify-end">
          <OrbitCard />
        </div>
      </div>
    </section>
  );
}
