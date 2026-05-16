'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useDarkMode } from '@/contexts/dark-mode-context';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function AboutTeam() {
  const t = useTranslations('aboutPage.team');
  const { isDarkMode } = useDarkMode();
  
  const members = t.raw('members') as { name: string; role: string; image: string }[];

  const glassCard = isDarkMode
    ? "bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
    : "bg-white/60 backdrop-blur-xl border border-black/5 shadow-[0_8px_32px_rgba(0,0,0,0.05)]";

  return (
    <section className="py-24 px-6 md:px-10 lg:px-16 z-10 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold tracking-widest text-indigo-500 uppercase mb-3 block"
          >
            {t("eyebrow")}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-foreground mb-6"
          >
            {t("title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">{t("highlight")}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/70 max-w-2xl mx-auto text-lg"
          >
            {t("description")}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={cn(
                "group relative rounded-[2rem] p-4 transition-all duration-500",
                glassCard
              )}
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-6">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Info */}
              <div className="px-2 pb-2">
                <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-indigo-400 transition-colors">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-foreground/50 uppercase tracking-widest">
                  {member.role}
                </p>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
