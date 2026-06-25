import React from "react";
import { motion } from "framer-motion";
import { features } from "../data/mockData";

const FeaturesSection: React.FC = () => {
  return (
    <section id="fonctionnalites" className="relative py-20 sm:py-28 bg-[#060a14] overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#7B1FA2]/10 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#40E0D0] text-sm font-medium tracking-wider uppercase mb-4 block">
            Fonctionnalités
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Tout ce dont vous avez besoin
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">
            Une suite complète pour connecter, engager et fidéliser votre
            communauté de clients.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, i) => (
            <motion.article
              key={feature.id}
              id={feature.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative bg-[#0f1629]/80 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-500"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${feature.gradient} opacity-60 mix-blend-multiply`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1629] via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#40E0D0] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-white/50 text-sm sm:text-base leading-relaxed mb-4">
                  {feature.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {feature.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs text-white/60 bg-white/5 rounded-full border border-white/10 group-hover:border-[#40E0D0]/30 transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
