"use client";

import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Button } from "@/components/ui/button";
import { PulsatingButton } from "@/components/ui/pulsating-button";
import { ArrowRight, X } from "lucide-react";
import { BackgroundPathsLayer } from "@/components/ui/background-paths";
import { TextAnimate } from "@/components/ui/text-animate";
import { useLanguage } from "@/contexts/LanguageContext";
import { Marquee } from "@/components/ui/marquee";
import { Logos } from "@/components/ui/marquee-demo";
import { Logos3 } from "@/components/ui/logos3";
import { useIsMobile } from "@/hooks/use-mobile";

declare global {
  interface Window {
    Tally?: any;
  }
}

export function ConverziaAuroraHero() {
  const { t } = useLanguage();
  const arr = [Logos.tailwindcss, Logos.framer, Logos.nextjs, Logos.aws];
  const isMobile = useIsMobile();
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
        document.body.removeChild(script);
      };
    }
  }, [showForm]);

  return (
    <AuroraBackground className={`bg-white dark:bg-converzia-dark overflow-x-hidden flex flex-col pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-6 sm:pb-8 ${
      isMobile 
        ? 'min-h-screen' // En mobile, usa toda la altura
        : 'min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)]' // En desktop, mantiene el comportamiento original
    }`}>
      <BackgroundPathsLayer className="opacity-25" />
      
      {/* Contenedor principal del hero - Sin flex-1 para mobile */}
      <motion.div
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className={`relative z-30 flex flex-col items-center justify-center px-2 sm:px-4 text-center w-full max-w-6xl mx-auto ${
          isMobile ? 'gap-12 pt-20' : 'gap-6 pt-8'
        }`}
      >
		{/* Main Heading */}
		<motion.div 
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.4, duration: 0.8 }}
			className="text-3xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl max-[380px]:text-2xl font-extrabold text-gray-900 dark:text-white text-center leading-[1.05] sm:leading-[1.08] md:leading-snug tracking-tight w-full max-w-[95%] sm:max-w-[28ch] md:max-w-6xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
		>
          {t('hero.title')}{' '}
          <span className="text-converzia-lime text-glow">{t('hero.subtitle')}</span>
          {' '}{t('hero.titleEnd')}
        </motion.div>

		{/* Subheading */}
		<motion.div 
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.6, duration: 0.8 }}
			className={`font-light text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-600 dark:text-gray-300 w-full max-w-[95%] sm:max-w-[40ch] md:max-w-[48ch] lg:max-w-[56ch] leading-relaxed mx-auto px-2 sm:px-4 ${
        isMobile ? 'py-8' : 'py-2 sm:py-3'
      }`}
		>
          {t('hero.description')}
        </motion.div>

        {/* Botón Pulsante */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className={`${isMobile ? 'mt-12' : 'mt-6 sm:mt-8'}`}
        >
          <PulsatingButton
            className="bg-converzia-lime text-converzia-dark font-bold text-base sm:text-lg px-12 py-4 rounded-xl hover:bg-converzia-lime/90 transition-colors duration-300"
            pulseColor="hsl(var(--converzia-lime))"
            duration="3.5s"
            onClick={() => setShowForm(true)}
          >
            {t('hero.button')} →
          </PulsatingButton>
        </motion.div>

        {/* Social Proof animated */}
        <div className={`${isMobile ? 'mt-14' : 'mt-6 sm:mt-8'}`}>
          <TextAnimate
            by="character"
            animation="slideLeft"
            delay={1}
            duration={1.4}
            once={false}
            className="text-gray-400 text-sm text-center w-full max-w-[95%] sm:max-w-none whitespace-nowrap"
            segmentClassName="will-change-transform"
            as="p"
          >
            {t('hero.trusted')}
          </TextAnimate>
        </div>
      </motion.div>

      {/* Brand Marquee - Ahora posicionado de manera fija para mobile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className={`relative z-30 w-full ${
          isMobile 
            ? 'mt-32' // Espaciado mucho mayor para mobile - se ve al hacer scroll
            : 'mt-2 sm:mt-4 md:mt-5' // En desktop, mantiene el espaciado original
        }`}
      >
        <Logos3 
          heading={t('hero.marquee.heading')}
        />
      </motion.div>

      {/* Degradado de transición mejorado al final del hero */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/90 to-transparent dark:from-black dark:via-black/90 dark:to-transparent pointer-events-none z-10"></div>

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
            title="Formulario de solicitud de asesoría gratuita."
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
    </AuroraBackground>
  );
}