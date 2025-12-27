import { motion } from "framer-motion";
import { Code2, Palette, Zap, Users, Globe, Sparkles } from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Engineering First",
    desc: "Clean, scalable code with a strong foundation in backend and frontend systems.",
  },
  {
    icon: Palette,
    title: "Design Sensibility",
    desc: "Interfaces that feel natural, intentional, and smooth — not overdesigned.",
  },
  {
    icon: Zap,
    title: "Performance Minded",
    desc: "Fast load times, optimized builds, and smooth interactions by default.",
  },
  {
    icon: Users,
    title: "User Focused",
    desc: "Every feature exists for a reason — usability always comes first.",
  },
  {
    icon: Globe,
    title: "Future Ready",
    desc: "Built with modern tools and patterns that scale with ambition.",
  },
  {
    icon: Sparkles,
    title: "Creative Energy",
    desc: "Fresh ideas, experimental motion, and no copy-paste vibes.",
  },
];

export default function AboutGhost() {
  return (
    <section className="py-40 px-24 bg-white relative">
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-6xl font-extrabold tracking-tight">
          Who Is <span className="text-orange-500">Ghost</span>
        </h2>

        <p className="mt-6 text-xl text-zinc-500 leading-relaxed">
          I’m not chasing trends — I’m building skills, systems,
          and experiences that last.
        </p>

        <p className="mt-4 text-zinc-400">
          A focused software developer blending engineering discipline,
          clean UI, and modern motion.
        </p>
      </motion.div>

      {/* Feature Grid */}
      <div className="mt-24 grid grid-cols-3 gap-12 max-w-6xl mx-auto">
        {features.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="rounded-3xl bg-white
                       shadow-[0_20px_60px_rgba(0,0,0,0.08)]
                       p-8 transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10
                            flex items-center justify-center mb-6">
              <item.icon className="text-orange-500" />
            </div>

            <h3 className="text-xl font-semibold mb-2">
              {item.title}
            </h3>

            <p className="text-zinc-500 text-sm leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="mt-32 grid grid-cols-4 max-w-5xl mx-auto text-center"
      >
        {[
          { value: "10+", label: "Projects Built" },
          { value: "100%", label: "Commitment to Quality" },
          { value: "24/7", label: "Learning Mode" },
          { value: "∞", label: "Growth Mindset" },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="text-5xl font-extrabold text-orange-500">
              {stat.value}
            </div>
            <p className="mt-2 text-zinc-500">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
