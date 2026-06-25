import React from "react";
import { motion } from "framer-motion";
import { steps } from "../data/mockData";

const HowItWorks: React.FC = () => {
  return (
    <section id="processus" className="relative py-20 sm:py-28 bg-[#060a14] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#007BFF]/5 to-[#7B1FA2]/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#40E0D0] text-sm font-medium tracking-wider uppercase mb-4 block">
            Processus
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            De l&apos;idée au déploiement
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">
            Un flux de travail structuré pour livrer une solution complète et
            performante.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 relative">
          <div className="hidden md:block absolute top-16 left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] opacity-30" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="relative text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] flex items-center justify-center shadow-lg shadow-[#007BFF]/20 group-hover:shadow-[#007BFF]/40 transition-shadow duration-300 group-hover:scale-110 transform">
                <span className="text-white font-bold text-lg">{step.number}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#40E0D0] transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { tech: "React Native", desc: "iOS & Android" },
            { tech: "React.js", desc: "Dashboard web" },
            { tech: "Node.js", desc: "API REST" },
            { tech: "MongoDB", desc: "Base de données" },
          ].map((item) => (
            <div
              key={item.tech}
              className="p-4 rounded-xl bg-white/5 border border-white/10 text-center hover:border-[#40E0D0]/30 transition-colors duration-300"
            >
              <p className="text-white font-semibold text-sm">{item.tech}</p>
              <p className="text-white/40 text-xs mt-1">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
