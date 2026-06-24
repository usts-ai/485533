import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { heroImage } from '../data/mockData';

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ['Votre', 'bien-être', 'mental,', 'enfin', 'entre', 'de', 'bonnes', 'mains.'];

  return (
    <section id="accueil" ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5F5F5] via-[#E6E6FA]/40 to-[#ADD8E6]/30" />

      <motion.div
        className="absolute top-20 right-0 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#98FF98]/30 blur-3xl"
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-20 left-0 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#ADD8E6]/40 blur-3xl"
        animate={{ scale: [1, 1.3, 1], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-[#98FF98]/50 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#66BB6A] animate-pulse" />
              <span className="text-sm font-medium text-[#333333]">Application bien-être & réseau social</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#333333] leading-tight mb-6">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                  className={`inline-block mr-2 sm:mr-3 ${
                    i >= 1 && i <= 3 ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#66BB6A] to-[#40E0D0]' : ''
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="text-lg sm:text-xl text-[#555555] mb-8 max-w-lg leading-relaxed"
            >
              Franchement Ça Va réinvente le soutien émotionnel avec une roue d&apos;humeur interactive,
              un journal bienveillant et une communauté qui vous accompagne au quotidien.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href="#telecharger"
                whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(152,255,152,0.35)' }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-[#98FF98] to-[#66BB6A] rounded-2xl shadow-xl"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                App Store
              </motion.a>
              <motion.a
                href="#fonctionnalites"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-[#333333] bg-white/80 backdrop-blur-sm border-2 border-[#ADD8E6] rounded-2xl hover:bg-white transition-colors"
              >
                Découvrir
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="flex items-center gap-6 mt-10"
            >
              <div className="flex -space-x-3">
                {[
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
                  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} className="w-4 h-4 text-[#FFD700]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-[#555555]">
                  <span className="font-bold text-[#333333]">12 500+</span> personnes nous font confiance
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative flex justify-center"
          >
            <div className="relative w-64 sm:w-72 lg:w-80">
              <div className="absolute inset-0 bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] rounded-[3rem] blur-2xl opacity-50 scale-110" />
              <div className="relative bg-[#1a1a1a] rounded-[3rem] p-3 shadow-2xl">
                <div className="bg-white rounded-[2.5rem] overflow-hidden">
                  <div className="h-6 bg-[#F5F5F5] flex items-center justify-center">
                    <div className="w-20 h-4 bg-[#E6E6FA] rounded-full" />
                  </div>
                  <img
                    src={heroImage}
                    alt="Personne en méditation"
                    className="w-full h-80 sm:h-96 object-cover"
                  />
                  <div className="p-4 bg-gradient-to-t from-[#E6E6FA] to-white">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] flex items-center justify-center">
                        <span className="text-white text-xs font-bold">FCV</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#333333]">Comment vous sentez-vous ?</p>
                        <p className="text-xs text-[#7D7D7D]">Touchez la roue pour commencer</p>
                      </div>
                    </div>
                    <div className="h-2 bg-[#F5F5F5] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#98FF98] to-[#66BB6A] rounded-full"
                        initial={{ width: '0%' }}
                        animate={{ width: '72%' }}
                        transition={{ delay: 1.5, duration: 1.5, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 sm:-right-8 bg-white rounded-2xl shadow-xl p-3 border border-[#98FF98]/30"
              >
                <p className="text-2xl font-bold text-[#66BB6A]">+34%</p>
                <p className="text-xs text-[#555555]">Bien-être cette semaine</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 sm:-left-8 bg-white rounded-2xl shadow-xl p-3 border border-[#ADD8E6]/30"
              >
                <p className="text-sm font-bold text-[#333333]">IA Claude</p>
                <p className="text-xs text-[#555555]">Recommandations personnalisées</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#fonctionnalites" className="flex flex-col items-center gap-2 text-[#7D7D7D] hover:text-[#333333] transition-colors">
          <span className="text-xs font-medium">Défiler</span>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
