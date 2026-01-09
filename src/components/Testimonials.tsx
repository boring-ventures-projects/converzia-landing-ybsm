import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { TestimonialCard } from '@/components/ui/testimonial-cards';
import { Marquee } from '@/components/ui/marquee';
import { Testimonial, TestimonialPosition } from '@/types/testimonials';

// Importar las imágenes de reviews
import gastonReview from '@/assets/gaston_review.png';
import bariuReview from '@/assets/bariu_review.jpg';
import lavenderReview from '@/assets/lavender_review.webp';

const Testimonials: React.FC = () => {
  const { t } = useLanguage();
  const [positions, setPositions] = useState<TestimonialPosition[]>(["front", "middle", "back"]);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      testimonial: t('testimonials.medecin.testimonial') || 'Trabajar con Milenka Montes de Oca de Converzia, ha sido clave para que Medecin se posicione en el mercado boliviano. Su equipo nos guió en la estrategia digital y la optimización de campañas en Meta Ads y contar con campañas de email marketing, logrando que nuestras ventas de productos médicos aumentaran en más del 30% en solo tres meses. Hoy contamos con una base sólida de clientes gracias a su acompañamiento.',
      author: 'Medecin',
      role: t('testimonials.medecin.role') || 'Gerente Comercial @ Medecin',
      avatar: gastonReview
    },
    {
      id: 2,
      testimonial: t('testimonials.bairu.testimonial') || 'En las etapas iniciales de Bairu, necesitábamos alguien que entendiera tanto el mundo startup como el marketing digital B2B. Milenka Montes de Oca de Converzia, no solo diseñó nuestras campañas de adquisición, sino que nos enseñó a medir y optimizar resultados desde el primer día. Gracias a su aporte, conseguimos nuestros primeros clientes potenciales y validamos nuestro modelo de negocio, alcanzando nuevos mercados.',
      author: 'Bairu',
      role: t('testimonials.bairu.role') || 'CEO @ Bairu',
      avatar: bariuReview
    },
    {
      id: 3,
      testimonial: t('testimonials.labrender.testimonial') || 'Confiamos en Converzia para gestionar nuestra presencia digital y no nos equivocamos. Su metodología de trabajo, clara y orientada a resultados, nos permitió profesionalizar nuestras campañas en Google Ads y aumentar significativamente los leads calificados. Más que un proveedor, se ha convertido en un socio estratégico de Labrender.',
      author: 'Labrender',
      role: t('testimonials.labrender.role') || 'CEO @ Labrender',
      avatar: lavenderReview
    }
  ];

  const handleShuffle = () => {
    const newPositions = [...positions];
    const lastPosition = newPositions.pop();
    if (lastPosition) {
      newPositions.unshift(lastPosition);
    }
    setPositions(newPositions);
  };

  return (
    <section 
      id="reviews" 
      className="py-20 sm:py-24 md:py-28 lg:py-32 xl:py-36 pb-28 md:pb-32 lg:pb-36 bg-gray-50 dark:bg-zinc-950 relative overflow-hidden snap-start min-h-screen section-scroll-fix reviews-section-mobile"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Título de la sección */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14 pt-6 sm:pt-8 md:pt-10 lg:pt-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 sm:mb-7 md:mb-8 text-gray-900 dark:text-white">
            {t('reviews.title')} <span className="text-converzia-lime animate-pulse-smooth">{t('reviews.subtitle')}</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-zinc-300 max-w-2xl md:max-w-3xl mx-auto px-2 sm:px-0">
            {t('reviews.description')}
          </p>
        </div>
        
        {/* Tarjetas interactivas */}
        <div className="flex items-center justify-center">
          <div className="relative -ml-[50px] sm:-ml-[70px] md:-ml-[150px] lg:-ml-[180px] h-[450px] sm:h-[470px] md:h-[550px] lg:h-[600px] w-[260px] sm:w-[300px] md:w-[450px] lg:w-[500px]">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                {...testimonial}
                handleShuffle={handleShuffle}
                position={positions[index]}
              />
            ))}
          </div>
        </div>
        
        {/* Instrucciones */}
        <div className="text-center mt-6 sm:mt-8 md:mt-10 lg:mt-12 text-gray-600 dark:text-zinc-400 text-sm">
          <p>{t('reviews.dragInstruction')}</p>
        </div>
      </div>
      
      {/* Carrusel de palabras al final de la sección */}
      <div className="mt-0 w-full overflow-hidden -mb-8 md:-mb-12 lg:-mb-16 py-4">
        <Marquee speed={40} pauseOnHover={false}>
          <div className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide">
            <span className="mr-12">{t('carousel.leadNurturing')} {t('carousel.leads')} • </span>
            <span className="text-converzia-lime mr-12">{t('carousel.automation')} {t('carousel.crm')} • </span>
            <span className="mr-12">{t('carousel.webDesign')} {t('carousel.web')} • </span>
            <span className="text-converzia-lime mr-12">{t('carousel.conversion')} • </span>
            <span className="mr-12">{t('carousel.seo')} {t('carousel.technical')} • </span>
            <span className="mr-12">{t('carousel.funnelOptimization')} {t('carousel.funnels')} • </span>
            <span className="mr-12">{t('carousel.paidCampaigns')} {t('carousel.paid')} • </span>
            <span className="text-converzia-lime mr-12">{t('carousel.analytics')} {t('carousel.advanced')} • </span>
            <span className="mr-12">{t('carousel.strategy')} {t('carousel.digital')} • </span>
            <span className="mr-12">{t('carousel.leadAcquisition')} {t('carousel.leads')} • </span>
          </div>
        </Marquee>
      </div>
    </section>
  );
};

export default Testimonials;
