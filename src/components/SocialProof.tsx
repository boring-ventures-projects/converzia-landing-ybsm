import { memo } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Star } from "lucide-react";

// Componente de tarjeta individual memoizado para mejor rendimiento
const ReviewCard = memo(({ review, index }: { review: any; index: number }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut" as const,
        delay: index * 0.1
      }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      className="group hover-safe hover-animation-safe"
    >
      <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 transition-all duration-300 hover:bg-gray-50 dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10 dark:hover:border-white/20 h-full flex flex-col relative z-10">
        {/* Rating stars */}
        <div className="flex items-center gap-1 mb-3 sm:mb-4">
          {Array.from({ length: review.rating }, (_, i) => (
            <Star 
              key={i}
              size={12} 
              className="sm:w-[14px] sm:h-[14px] fill-yellow-400 text-yellow-400" 
            />
          ))}
        </div>

        {/* Review text */}
        <p className="text-xs sm:text-sm text-gray-600 dark:text-zinc-300 leading-relaxed mb-3 sm:mb-4 line-clamp-4 flex-1">
          "{review.text}"
        </p>

        {/* User info */}
        <div className="flex items-center gap-2 sm:gap-3 mt-auto">
          <img 
            src={review.avatar} 
            alt={review.name} 
            className="h-8 w-8 sm:h-10 sm:w-10 rounded-full object-cover" 
            loading="lazy"
          />
          <div className="min-w-0 flex-1">
            <div className="font-medium text-gray-900 dark:text-white text-xs sm:text-sm truncate">
              {review.name}
            </div>
            <div className="text-xs text-zinc-400 truncate">
              {review.role}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

ReviewCard.displayName = 'ReviewCard';

const SocialProof = () => {
  const { t } = useLanguage();
  
  const reviews = [
    {
      name: t('reviews.maria.name'),
      role: t('reviews.maria.role'),
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=60",
      text: t('reviews.maria.text'),
      rating: 5
    },
    {
      name: t('reviews.carlos.name'),
      role: t('reviews.carlos.role'),
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=60",
      text: t('reviews.carlos.text'),
      rating: 5
    },
    {
      name: t('reviews.ana.name'),
      role: t('reviews.ana.role'),
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=60",
      text: t('reviews.ana.text'),
      rating: 5
    },
    {
      name: t('reviews.luis.name'),
      role: t('reviews.luis.role'),
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=60",
      text: t('reviews.luis.text'),
      rating: 5
    },
    {
      name: t('reviews.sofia.name'),
      role: t('reviews.sofia.role'),
      avatar: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=120&q=60",
      text: t('reviews.sofia.text'),
      rating: 5
    },
    {
      name: t('reviews.jason.name'),
      role: t('reviews.jason.role'),
      avatar: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=120&q=60",
      text: t('reviews.jason.text'),
      rating: 5
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  return (
    <section id="reviews" className="py-12 sm:py-16 md:py-20 bg-gray-50 dark:bg-zinc-950 relative overflow-hidden snap-start min-h-[90vh] sm:min-h-screen section-scroll-fix">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-gray-900 dark:text-white">
            {t('socialProof.title')} <span className="text-converzia-lime">{t('socialProof.subtitle')}</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-zinc-300 max-w-3xl mx-auto px-2 sm:px-0">
            {t('socialProof.description')}
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          {reviews.map((review, idx) => (
            <ReviewCard key={idx} review={review} index={idx} />
          ))}
        </motion.div>
        
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mt-12 sm:mt-16"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {t('socialProof.cta.title')}
          </h3>
          <p className="text-base sm:text-lg text-gray-600 dark:text-zinc-300 max-w-2xl mx-auto mb-8">
            {t('socialProof.cta.description')}
          </p>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <button
              onClick={() => window.open('https://tally.so/r/wz96QR', '_blank')}
              className="bg-converzia-lime text-converzia-dark font-bold text-lg px-8 py-4 rounded-xl hover:bg-converzia-lime/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              {t('cta.form.submit')}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default memo(SocialProof);