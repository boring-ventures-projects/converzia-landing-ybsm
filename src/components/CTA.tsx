import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Calendar, Phone, Sparkles, Zap, Target } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

declare global {
  interface Window {
    Tally?: any;
  }
}

const CTA = () => {
  const { t } = useLanguage();
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (showForm) {
      // Cargar el script de Tally cuando se muestre el formulario
      const script = document.createElement('script');
      script.src = 'https://tally.so/widgets/embed.js';
      script.onload = () => {
        if (typeof window.Tally !== 'undefined') {
          window.Tally.loadEmbeds();
        }
      };
      document.body.appendChild(script);

      return () => {
        if (document.body.contains(script)) {
          document.body.removeChild(script);
        }
      };
    }
  }, [showForm]);
  
  const guarantees = [
    { text: t('cta.guarantee1'), icon: Sparkles },
    { text: t('cta.guarantee2'), icon: Zap },
    { text: t('cta.guarantee3'), icon: Target },
    { text: t('cta.guarantee4'), icon: CheckCircle }
  ];



  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      opacity: [0.5, 0.8, 0.5],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  };

  return (
    <section id="contact" className="bg-gray-100 dark:gradient-hero text-gray-900 dark:text-white relative overflow-hidden min-h-[90vh] sm:min-h-[100svh] section-scroll-fix flex items-start sm:items-center justify-center pt-12 sm:pt-16 md:pt-20 lg:pt-24 pb-6 sm:pb-8 md:pb-10 cta-section-mobile">
      {/* Enhanced Background decorations */}
      <motion.div 
        className="absolute top-10 right-10 w-40 h-40 bg-converzia-lime/10 rounded-full blur-3xl"
        variants={pulseVariants}
        animate="animate"
      />
      <motion.div 
        className="absolute bottom-10 left-10 w-32 h-32 bg-converzia-lime/20 rounded-full blur-2xl"
        variants={pulseVariants}
        animate="animate"
        style={{ animationDelay: '1s' }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/4 w-24 h-24 bg-converzia-lime/5 rounded-full blur-2xl"
        variants={floatingVariants}
        animate="animate"
      />
      <motion.div 
        className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-converzia-lime/8 rounded-full blur-xl"
        variants={floatingVariants}
        animate="animate"
        style={{ animationDelay: '1.5s' }}
      />
      
      <div className="w-full h-full flex items-start sm:items-center justify-center relative z-20 px-4 sm:px-6 lg:px-8 pt-8 sm:pt-0">
        <motion.div 
          className="w-full max-w-4xl text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          {/* Left Column - Main CTA */}
          <motion.div variants={itemVariants}>
            <motion.h2 
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-5xl font-extrabold mb-3 md:mb-5 leading-[1.1] md:leading-snug tracking-tight max-w-[24ch] sm:max-w-[26ch] md:max-w-[28ch] mx-auto px-2 sm:px-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, ease: "easeOut" as const }}
            >
              {t('cta.title')} <span className="text-converzia-lime">{t('cta.subtitle')}</span> {t('cta.subtitle2')}
            </motion.h2>
            <motion.p 
              className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 dark:text-gray-300 mb-3 sm:mb-4 md:mb-6 lg:mb-7 leading-relaxed max-w-3xl sm:max-w-3xl md:max-w-4xl mx-auto px-2 sm:px-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {t('cta.description')}
            </motion.p>
            
            {/* Enhanced Guarantees */}
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5 mb-4 sm:mb-6 md:mb-8 max-w-3xl mx-auto px-2 sm:px-0"
              variants={containerVariants}
            >
              {guarantees.map((guarantee, index) => {
                const IconComponent = guarantee.icon;
                return (
                  <motion.div 
                    key={index} 
                    className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-3 md:p-4 rounded-lg bg-gray-50 border border-gray-200 hover:bg-gray-100 dark:bg-white/5 dark:backdrop-blur-sm dark:border-white/10 dark:hover:bg-white/10 transition-all duration-300 group relative z-10"
                    variants={itemVariants}
                    whileHover={{ 
                      scale: 1.02, 
                      x: 5,
                      transition: { duration: 0.2 }
                    }}
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-converzia-lime flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    </motion.div>
                    <span className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm md:text-base group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300">{guarantee.text}</span>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Enhanced CTA Buttons */}
            <motion.div 
              className="flex flex-col gap-3 sm:gap-4 relative z-10 max-w-2xl sm:max-w-3xl mx-auto px-2 sm:px-0 mb-4 sm:mb-6"
              variants={itemVariants}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <Button variant="lime-outline" size="lg" className="w-full h-12 md:h-14 group relative overflow-hidden text-xs sm:text-base">
                  <motion.div
                    className="absolute inset-0 bg-converzia-lime/20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 0.3 }}
                  />
                   <div className="flex items-center justify-center w-full h-full px-4">
                     <Phone className="w-4 h-4 sm:w-4 sm:h-4 md:w-5 md:h-5 group-hover:animate-bounce mr-2 flex-shrink-0" />
                     <span className="relative z-10 text-center flex-1">{t('cta.call.bolivia')}</span>
                     <div className="w-4 h-3 sm:w-5 sm:h-3 md:w-5 md:h-3 rounded-sm overflow-hidden flex-shrink-0 ml-2">
                      <svg viewBox="0 0 750 500" className="w-full h-full">
                        <defs>
                          <clipPath id="a">
                            <path fillOpacity=".7" d="M-56 0h862v500h-862z"/>
                          </clipPath>
                        </defs>
                        <g clipPath="url(#a)" transform="translate(56)">
                          <path fill="#da121a" d="M0 0h750v167H0z"/>
                          <path fill="#f4e400" d="M0 167h750v167H0z"/>
                          <path fill="#118c59" d="M0 334h750v166H0z"/>
                        </g>
                      </svg>
                    </div>
                  </div>
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <Button variant="lime-outline" size="lg" className="w-full h-12 md:h-14 group relative overflow-hidden text-xs sm:text-base">
                  <motion.div
                    className="absolute inset-0 bg-converzia-lime/20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 0.3 }}
                  />
                   <div className="flex items-center justify-center w-full h-full px-4">
                     <Phone className="w-4 h-4 sm:w-4 sm:h-4 md:w-5 md:h-5 group-hover:animate-bounce mr-2 flex-shrink-0" />
                     <span className="relative z-10 text-center flex-1">{t('cta.call.spain')}</span>
                     <div className="w-4 h-3 sm:w-5 sm:h-3 md:w-5 md:h-3 rounded-sm overflow-hidden flex-shrink-0 ml-2">
                      <svg viewBox="0 0 750 500" className="w-full h-full">
                        <defs>
                          <clipPath id="b">
                            <path fillOpacity=".7" d="M-56 0h862v500h-862z"/>
                          </clipPath>
                        </defs>
                        <g clipPath="url(#b)" transform="translate(56)">
                          <path fill="#c60b1e" d="M0 0h750v250H0z"/>
                          <path fill="#ffc400" d="M0 250h750v250H0z"/>
                        </g>
                      </svg>
                    </div>
                  </div>
                </Button>
              </motion.div>
            </motion.div>

            {/* Tally Form Button */}
            <motion.div 
              className="text-center mt-4 sm:mt-6 md:mt-8 max-w-3xl mx-auto"
              variants={itemVariants}
            >
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Button 
                  variant="lime" 
                  size="xl" 
                  className="w-full h-12 md:h-14 text-base md:text-lg font-semibold relative overflow-hidden shadow-xl"
                  onClick={() => setShowForm(true)}
                >
                  <Calendar className="w-5 h-5 md:w-6 md:h-6 mr-3" />
                  <span className="relative z-10">{t('cta.form.submit')}</span>
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6 ml-3 relative z-10" />
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>


        </motion.div>
      </div>

      {/* Modal del formulario de Tally integrado */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999]">
          {/* Header con botón de cerrar */}
          <div className="absolute top-4 right-4 z-[10000]">
            <button
              onClick={() => setShowForm(false)}
              className="bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 p-3 rounded-full shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Título del formulario */}
          <div className="absolute top-4 left-4 z-[10000]">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white bg-white/90 dark:bg-gray-800/90 px-4 py-2 rounded-lg shadow-lg">
              {t('form.title')}
            </h2>
          </div>
          
          {/* Iframe del formulario de Tally */}
          <iframe 
            data-tally-src="https://tally.so/r/wz96QR" 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            title={t('form.title')}
            className="absolute inset-0"
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
              border: 0
            }}
          />
        </div>
      )}
    </section>
  );
};

export default CTA;