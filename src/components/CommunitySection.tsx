import React from 'react';
import { motion } from 'framer-motion';
import { communityPosts, communityImage } from '../data/mockData';

const CommunitySection: React.FC = () => {
  return (
    <section id="communaute" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={communityImage}
          alt="Communauté"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/95 to-[#F5F5F5]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#98FF98]/30 text-sm font-semibold text-[#2E7D32] mb-4">
            Ensemble, on va mieux
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#333333] mb-4">
            Une communauté bienveillante
          </h2>
          <p className="text-lg text-[#555555] max-w-2xl mx-auto">
            Partagez vos expériences, trouvez du soutien et connectez-vous avec des personnes qui comprennent votre parcours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {communityPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="bg-white rounded-3xl p-6 shadow-lg border border-[#E6E6FA]/50 hover:shadow-2xl transition-shadow duration-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={post.avatar}
                  alt={post.author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#98FF98]/50"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[#333333] truncate">{post.author}</p>
                  <p className="text-xs text-[#7D7D7D]">{post.time}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E6E6FA] text-xs font-semibold text-[#333333]">
                  {post.mood}
                </span>
              </div>
              <p className="text-[#555555] leading-relaxed mb-4">{post.content}</p>
              <div className="flex items-center gap-4 pt-4 border-t border-[#F5F5F5]">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex items-center gap-1.5 text-[#7D7D7D] hover:text-[#E2725B] transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span className="text-sm font-medium">{post.likes}</span>
                </motion.button>
                <button type="button" className="flex items-center gap-1.5 text-[#7D7D7D] hover:text-[#ADD8E6] transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span className="text-sm font-medium">Répondre</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
