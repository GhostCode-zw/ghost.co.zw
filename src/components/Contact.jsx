import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Reset after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };
  return (
    <section className="min-h-screen bg-[#f5f5f7] px-24 py-40 flex items-center">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-20">

        {/* LEFT — INFO */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-widest text-[#6e6e73]">
            Contact
          </p>

          <h2 className="mt-4 text-5xl font-extrabold tracking-tight text-[#111]">
            Let’s Build Something Solid.
          </h2>

          <p className="mt-6 text-lg text-[#6e6e73] max-w-xl">
            I’m open to internships, junior roles, freelance work, and
            collaboration opportunities. If you’re looking for a developer
            who cares about clean systems and real-world solutions —
            reach out.
          </p>

          {/* CONTACT DETAILS */}
          <div className="mt-10 space-y-5">
            <div className="flex items-center gap-4">
              <Mail className="text-[#ff6a00]" />
              <span className="text-[#111] font-medium">
                calvinmaponde23@gmail.com
              </span>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-[#25D366]" />
              <span className="text-[#111] font-medium">
                078 640 6008
              </span>
            </div>

            <div className="flex items-center gap-4">
              <MessageCircle className="text-[#25D366]" />
              <span className="text-[#6e6e73]">
                Calls & WhatsApp available
              </span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT — FORM */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="
            bg-white/70 backdrop-blur-xl
            rounded-3xl p-12
            shadow-[0_25px_60px_rgba(0,0,0,0.12)]
            border border-black/5
          "
        >
          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block text-sm text-[#6e6e73]">
                Your Name
              </label>
              <input
                type="text"
                required
                className="mt-2 w-full px-4 py-3 rounded-xl
                  bg-white border border-black/10
                  focus:outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>

            <div>
              <label className="block text-sm text-[#6e6e73]">
                Email Address
              </label>
              <input
                type="email"
                required
                className="mt-2 w-full px-4 py-3 rounded-xl
                  bg-white border border-black/10
                  focus:outline-none focus:ring-2 focus:ring-black/10"
              />
            </div>

            <div>
              <label className="block text-sm text-[#6e6e73]">
                Message
              </label>
              <textarea
                rows="5"
                required
                className="mt-2 w-full px-4 py-3 rounded-xl
                  bg-white border border-black/10
                  focus:outline-none focus:ring-2 focus:ring-black/10"
                placeholder="Tell me about the role, project, or idea…"
              />
            </div>

            <button
              type="submit"
              className="
                w-full py-4 rounded-xl font-medium
                bg-black text-white
                hover:bg-[#111]
                transition
              "
            >
              {isSubmitted ? "Message Sent!" : "Send Message"}
            </button>

          </form>
        </motion.div>

      </div>
    </section>
  );
}
