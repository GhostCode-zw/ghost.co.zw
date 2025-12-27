import { motion } from "framer-motion";
import { Server, Layout, Database } from "lucide-react";

const capabilities = [
  {
    icon: Server,
    title: "Full-Stack Web Development",
    desc: "End-to-end web applications using Django, React, and MySQL — built with structure and clarity.",
    points: [
      "Django backend architecture",
      "REST APIs & authentication",
      "React integration",
      "HTML & CSS responsive layouts",
    ],
  },
  {
    icon: Layout,
    title: "Frontend Engineering",
    desc: "Clean, responsive interfaces with a focus on usability and performance.",
    points: [
      "React components & hooks",
      "Modern CSS (Flexbox & Grid)",
      "Mobile-first layouts",
      "UI polish & subtle animations",
    ],
  },
  {
    icon: Database,
    title: "Backend & Data Systems",
    desc: "Reliable backend logic and structured data handling.",
    points: [
      "Django ORM",
      "MySQL database design",
      "CRUD operations",
      "Validation & security fundamentals",
    ],
  },
];

export default function PortfolioCapabilities() {
  return (
    <section className="py-36 px-24 bg-zinc-950 text-white">
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-5xl font-extrabold tracking-tight">
          What I Build
        </h2>
        <p className="mt-6 text-zinc-400 text-lg">
          Practical systems. Clean interfaces. Real-world thinking.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="mt-20 grid grid-cols-3 gap-10 max-w-6xl mx-auto">
        {capabilities.map((cap, i) => (
          <motion.div
            key={cap.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className="bg-zinc-900/60 backdrop-blur-xl
                       rounded-3xl p-8
                       shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
          >
            <div className="w-12 h-12 rounded-2xl bg-orange-500/20
                            flex items-center justify-center mb-6">
              <cap.icon className="text-orange-400" />
            </div>

            <h3 className="text-xl font-semibold mb-3">
              {cap.title}
            </h3>

            <p className="text-zinc-400 text-sm mb-5">
              {cap.desc}
            </p>

            <ul className="space-y-2 text-sm text-zinc-300">
              {cap.points.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
