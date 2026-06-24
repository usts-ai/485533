import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { moods } from '../data/mockData';

const MoodWheel: React.FC = () => {
  const [selected, setSelected] = useState(moods[1]);
  const size = 280;
  const center = size / 2;
  const radius = size / 2 - 10;
  const innerRadius = 60;

  const getSegmentPath = (startAngle: number, endAngle: number) => {
    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((endAngle - 90) * Math.PI) / 180;
    const x1 = center + radius * Math.cos(startRad);
    const y1 = center + radius * Math.sin(startRad);
    const x2 = center + radius * Math.cos(endRad);
    const y2 = center + radius * Math.sin(endRad);
    const x3 = center + innerRadius * Math.cos(endRad);
    const y3 = center + innerRadius * Math.sin(endRad);
    const x4 = center + innerRadius * Math.cos(startRad);
    const y4 = center + innerRadius * Math.sin(startRad);
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4} Z`;
  };

  const segmentAngle = 360 / moods.length;

  return (
    <section id="roue" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F5F5F5] to-[#E6E6FA]/30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#98FF98]/30 text-sm font-semibold text-[#2E7D32] mb-4">
            Fonctionnalité phare
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#333333] mb-4">
            La roue d&apos;humeur interactive
          </h2>
          <p className="text-lg text-[#555555] max-w-2xl mx-auto">
            Un geste simple pour visualiser votre état émotionnel et recevoir des conseils adaptés à votre ressenti du moment.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#98FF98]/20 to-[#ADD8E6]/20 blur-2xl scale-125"
              />
              <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                className="relative drop-shadow-2xl max-w-full"
              >
                {moods.map((mood, i) => {
                  const startAngle = i * segmentAngle;
                  const endAngle = (i + 1) * segmentAngle;
                  const isSelected = selected.id === mood.id;
                  return (
                    <motion.path
                      key={mood.id}
                      d={getSegmentPath(startAngle, endAngle)}
                      fill={mood.color}
                      stroke="white"
                      strokeWidth={2}
                      className="cursor-pointer"
                      initial={false}
                      animate={{
                        opacity: isSelected ? 1 : 0.7,
                        scale: isSelected ? 1.02 : 1,
                      }}
                      style={{ transformOrigin: `${center}px ${center}px` }}
                      whileHover={{ opacity: 1, scale: 1.03 }}
                      onClick={() => setSelected(mood)}
                    />
                  );
                })}
                <circle cx={center} cy={center} r={innerRadius - 5} fill="white" />
                <text
                  x={center}
                  y={center - 8}
                  textAnchor="middle"
                  className="text-sm font-bold fill-[#333333]"
                  style={{ fontSize: '14px' }}
                >
                  {selected.label}
                </text>
                <text
                  x={center}
                  y={center + 12}
                  textAnchor="middle"
                  className="fill-[#7D7D7D]"
                  style={{ fontSize: '11px' }}
                >
                  Sélectionné
                </text>
              </svg>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
              {moods.map((mood, i) => (
                <motion.button
                  key={mood.id}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelected(mood)}
                  className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all duration-300 ${
                    selected.id === mood.id
                      ? 'border-[#66BB6A] bg-white shadow-lg'
                      : 'border-transparent bg-white/60 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full flex-shrink-0"
                    style={{ backgroundColor: mood.color }}
                  />
                  <span className="text-sm font-semibold text-[#333333]">{mood.label}</span>
                </motion.button>
              ))}
            </div>

            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-3xl bg-white shadow-xl border border-[#ADD8E6]/30"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: `${selected.color}80` }}
                >
                  <svg className="w-6 h-6 text-[#333333]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-[#333333]">Recommandation IA</p>
                  <p className="text-xs text-[#7D7D7D]">Personnalisée pour vous</p>
                </div>
              </div>
              <p className="text-[#555555] leading-relaxed">
                {selected.id === 'joyeux' && 'Profitez de cette énergie positive ! Partagez un moment avec la communauté ou notez ce qui vous rend heureux dans votre journal.'}
                {selected.id === 'serein' && 'Un état de calme parfait pour une séance de respiration guidée de 5 minutes. Votre corps vous remerciera.'}
                {selected.id === 'anxieux' && 'Prenez un instant pour vous. Essayez notre exercice de cohérence cardiaque ou parlez à un membre bienveillant de la communauté.'}
                {selected.id === 'triste' && 'C\'est ok de ne pas aller bien. Votre journal vous attend, sans jugement. Nous sommes là pour vous.'}
                {selected.id === 'energique' && 'Canalisez cette énergie ! Une marche en pleine conscience ou un défi bien-être de la communauté pourrait vous plaire.'}
                {selected.id === 'fatigue' && 'Accordez-vous du repos. Découvrez nos méditations courtes pour vous ressourcer en douceur.'}
                {selected.id === 'grateful' && 'La gratitude est un super-pouvoir. Notez trois choses positives dans votre journal pour ancrer ce sentiment.'}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MoodWheel;
