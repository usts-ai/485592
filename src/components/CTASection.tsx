import React from "react";
import { motion } from "framer-motion";

const CTASection: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#007BFF]/20 via-[#7B1FA2]/20 to-[#40E0D0]/20" />
      <div className="absolute inset-0 bg-[#060a14]/80" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Prêt à transformer votre{" "}
            <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              relation client
            </span>
            ?
          </h2>
          <p className="text-white/50 text-base sm:text-lg mb-10 max-w-2xl mx-auto">
            Rejoignez les entités qui utilisent LinkSphere pour créer des
            connexions durables avec leurs clients.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 text-white font-medium bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] rounded-full shadow-lg shadow-[#007BFF]/30 text-sm sm:text-base"
            >
              Demander une démo
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 text-white/80 font-medium border border-white/20 rounded-full hover:bg-white/5 text-sm sm:text-base"
            >
              Contacter l&apos;équipe
            </motion.button>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-white/30 text-xs sm:text-sm">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#92FE9D]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Sans engagement
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#92FE9D]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Déploiement rapide
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#92FE9D]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Support dédié
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
