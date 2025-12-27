import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Danai Receipting System",
    problem:
      "Businesses needed a reliable way to generate, store, and distribute digital receipts while supporting printed copies.",
    stack: ["Python", "Django", "MySQL", "HTML", "CSS"],
    role:
      "Designed and built a full-stack receipting system with database-backed receipt storage and print-ready outputs.",
  },
  {
    title: "Marisa Banking Prototype",
    problem:
      "Microfinance institutions required a simple internal system to manage accounts and transactions securely.",
    stack: ["Django", "MySQL", "HTML", "CSS"],
    role:
      "Developed backend logic, database models, and secure workflows for account and transaction management.",
  },
  {
    title: "Developer Portfolio",
    problem:
      "Needed a professional online presence to showcase skills, projects, and technical thinking.",
    stack: ["React", "CSS", "Framer Motion"],
    role:
      "Built a modern portfolio with smooth animations, responsive layouts, and iOS-inspired UI design.",
  },
];

export default function ProjectsSection() {
  return (
    <section className="py-40 px-24 bg-[#f5f5f7] text-[#111]">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto text-center"
      >
        <p className="text-sm uppercase tracking-widest text-[#6e6e73]">
          Selected Work
        </p>

        <h2 className="mt-4 text-5xl font-extrabold tracking-tight">
          Real Projects. Real Solutions.
        </h2>

        <p className="mt-6 text-lg text-[#6e6e73]">
          A selection of projects where I designed and built full-stack web
          applications with clarity, performance, and clean user experience.
        </p>
      </motion.div>

      {/* Projects */}
      <div className="mt-24 max-w-6xl mx-auto space-y-14">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ scale: 1.015 }}
            className="
              bg-white/70 backdrop-blur-xl
              rounded-3xl p-10
              shadow-[0_20px_50px_rgba(0,0,0,0.12)]
              border border-black/5
            "
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-semibold">
                  {project.title}
                </h3>

                <p className="mt-4 text-[#6e6e73] max-w-3xl">
                  <span className="font-medium text-[#111]">
                    Problem:
                  </span>{" "}
                  {project.problem}
                </p>

                <p className="mt-3 text-[#6e6e73] max-w-3xl">
                  <span className="font-medium text-[#111]">
                    Contribution:
                  </span>{" "}
                  {project.role}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="
                        px-4 py-1.5 rounded-full
                        bg-black/5 text-sm text-[#111]
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <ExternalLink className="text-[#6e6e73]" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

