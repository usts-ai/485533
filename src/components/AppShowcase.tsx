import React from 'react';
import { motion } from 'framer-motion';
import { showcaseImage } from '../data/mockData';

const chartBars = [40, 65, 45, 80, 55, 90, 70];

const AppShowcase: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden bg-gradient-to-br from-[#E6E6FA]/50 via-white to-[#ADD8E6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#E6E6FA] text-sm font-semibold text-[#333333] mb-4">
              Votre espace personnel
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#333333] mb-4">
              Un tableau de bord qui vous comprend
            </h2>
            <p className="text-lg text-[#555555] mb-8 leading-relaxed">
              Visualisez votre évolution émotionnelle semaine après semaine. Des graphiques clairs,
              des indicateurs motivants et un parcours d&apos;onboarding convivial pour bien démarrer.
            </p>

            <div className="space-y-4">
              {[
                { label: 'Onboarding guidé en 3 étapes', icon: '1' },
                { label: 'Connexion Google, Apple ou email', icon: '2' },
                { label: 'Notifications bienveillantes', icon: '3' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-[#ADD8E6]/20"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] flex items-center justify-center text-white font-bold text-sm">
                    {item.icon}
                  </div>
                  <span className="font-semibold text-[#333333]">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-[#98FF98]/30 to-[#ADD8E6]/30 rounded-[2.5rem] blur-2xl scale-105" />
              <div className="relative bg-[#1a1a1a] rounded-[2.5rem] p-2.5 shadow-2xl">
                <div className="bg-[#F5F5F5] rounded-[2rem] overflow-hidden">
                  <div className="px-5 pt-4 pb-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#7D7D7D]">Bonjour, Sophie</p>
                      <p className="text-lg font-bold text-[#333333]">Votre semaine</p>
                    </div>
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      <img
                        src={showcaseImage}
                        alt="Bien-être"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="px-5 pb-4">
                    <div className="bg-white rounded-2xl p-4 shadow-sm mb-3">
                      <p className="text-xs font-semibold text-[#7D7D7D] mb-3">Évolution de l&apos;humeur</p>
                      <div className="flex items-end justify-between gap-1.5 h-24">
                        {chartBars.map((h, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            whileInView={{ height: `${h}%` }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: 'easeOut' }}
                            className="flex-1 rounded-t-lg bg-gradient-to-t from-[#66BB6A] to-[#98FF98]"
                          />
                        ))}
                      </div>
                      <div className="flex justify-between mt-2">
                        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
                          <span key={i} className="text-[10px] text-[#7D7D7D] flex-1 text-center">{d}</span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white rounded-2xl p-3 shadow-sm">
                        <p className="text-2xl font-bold text-[#66BB6A]">7</p>
                        <p className="text-[10px] text-[#7D7D7D]">Jours de suite</p>
                      </div>
                      <div className="bg-white rounded-2xl p-3 shadow-sm">
                        <p className="text-2xl font-bold text-[#ADD8E6]">12</p>
                        <p className="text-[10px] text-[#7D7D7D]">Entrées journal</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border-t border-[#E6E6FA] px-5 py-3 flex justify-around">
                    {['Accueil', 'Journal', 'Roue', 'Communauté', 'Profil'].map((tab, i) => (
                      <div key={tab} className="flex flex-col items-center gap-0.5">
                        <div className={`w-5 h-5 rounded-full ${i === 0 ? 'bg-[#98FF98]' : 'bg-[#E6E6FA]'}`} />
                        <span className={`text-[8px] ${i === 0 ? 'text-[#66BB6A] font-bold' : 'text-[#7D7D7D]'}`}>
                          {tab}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
