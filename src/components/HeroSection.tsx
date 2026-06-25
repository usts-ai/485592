import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const words = ["Connectez.", "Engagez.", "Fidélisez."];

const HeroSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#060a14]"
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#007BFF]/20 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#7B1FA2]/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#40E0D0]/10 rounded-full blur-[180px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#92FE9D] animate-pulse" />
              <span className="text-white/70 text-xs sm:text-sm">
                Application mobile & Dashboard web
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6">
              {words.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.2 + i * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {i === 2 ? (
                    <span className="bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] bg-clip-text text-transparent">
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-white/60 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              La plateforme de mise en relation entre entités et clients.
              Carte interactive, réseau social et programme de fidélité QR —
              le tout dans une expérience mobile et un dashboard de gestion.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button className="px-8 py-4 text-white font-medium bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] rounded-full hover:shadow-xl hover:shadow-[#007BFF]/30 transition-all duration-300 hover:scale-105 text-sm sm:text-base">
                Découvrir la plateforme
              </button>
              <button className="px-8 py-4 text-white/80 font-medium border border-white/20 rounded-full hover:bg-white/5 hover:border-white/40 transition-all duration-300 text-sm sm:text-base">
                Voir la démo
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="w-[260px] sm:w-[300px] h-[520px] sm:h-[600px] bg-gradient-to-b from-[#1a1f35] to-[#0d1120] rounded-[3rem] border-4 border-white/10 shadow-2xl shadow-[#007BFF]/20 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-b-2xl z-10" />
                <div className="h-full pt-8 px-3 pb-3">
                  <div className="h-full rounded-[2.2rem] overflow-hidden bg-[#0f1629]">
                    <img
                      src="https://images.unsplash.com/photo-1556745753-b290d2d04048?w=600&q=80"
                      alt="Interface mobile"
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-4 space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#007BFF] to-[#40E0D0]" />
                        <div>
                          <p className="text-white text-xs font-medium">Bonjour, Marie</p>
                          <p className="text-white/40 text-[10px]">3 entités à proximité</p>
                        </div>
                      </div>
                      <div className="h-24 rounded-xl bg-[#1a2240] border border-white/5 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-8 h-8 mx-auto mb-1 rounded-lg bg-[#007BFF]/20 flex items-center justify-center">
                            <svg className="w-4 h-4 text-[#40E0D0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            </svg>
                          </div>
                          <p className="text-white/50 text-[10px]">Carte interactive</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {["Carte", "Messages", "QR"].map((item) => (
                          <div key={item} className="py-2 rounded-lg bg-white/5 text-center">
                            <p className="text-white/60 text-[9px]">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -right-4 sm:-right-16 top-20 w-44 sm:w-52 bg-[#0f1629]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-xl"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-[#92FE9D]/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-[#92FE9D]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-white text-[10px] font-medium">QR scanné !</p>
                </div>
                <p className="text-[#40E0D0] text-lg font-bold">+50 pts</p>
                <p className="text-white/40 text-[9px]">Café des Arts</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -left-4 sm:-left-12 bottom-32 w-40 sm:w-48 bg-[#0f1629]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-xl"
              >
                <p className="text-white/50 text-[9px] mb-1">Nouveau message</p>
                <p className="text-white text-[10px]">Spa Zenith vous a répondu</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
        >
          <span className="text-white/30 text-xs">Défiler</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center pt-1.5"
          >
            <div className="w-1 h-2 bg-white/40 rounded-full" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
