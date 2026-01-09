import { memo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  MousePointer, 
  BarChart3, 
  MessageSquare, 
  Megaphone, 
  PenTool,
  ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

// Componente de servicio individual memoizado para mejor rendimiento
const ServiceCard = memo(({ service, index, isLast }: { service: any; index: number; isLast: boolean }) => {
  const { t } = useLanguage();
  const IconComponent = service.icon;
  const isWebDesignCard = index === 4; // Tarjeta de Diseño Web

  return (
    <div className={`relative p-4 -m-4 rounded-xl z-0 hover-safe hover-animation-safe ${isLast ? 'lg:col-span-4' : ''}`}>
      <div className="transform-gpu relative h-full transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 z-10">
        <Card 
          className={`group relative overflow-clip border border-gray-200 dark:border-white/10 hover:border-converzia-lime/30 transition-all duration-300 hover:shadow-elegant bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 backdrop-blur-sm ${isLast ? 'lg:grid lg:grid-cols-5 lg:gap-8' : 'h-full flex flex-col min-h-[240px]'}`}
        >
          <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-converzia-lime/5 blur-3xl group-hover:bg-converzia-lime/10 transition-all duration-300" aria-hidden />
          
          <CardHeader className={`pb-4 ${isWebDesignCard ? '' : 'text-center'} ${isLast ? 'lg:col-span-2 lg:p-8' : ''}`}>
            {/* Emoji - grande y centrado para otras tarjetas, normal para web design */}
            <div className={`${isLast ? 'w-24 h-24' : isWebDesignCard ? 'w-16 h-16' : 'w-20 h-20'} bg-converzia-lime/10 rounded-2xl flex items-center justify-center ${isWebDesignCard ? 'mb-4' : 'mb-6 mt-8'} ring-1 ring-inset ring-converzia-lime/20 group-hover:bg-converzia-lime/20 transition-all duration-300 overflow-hidden ${isWebDesignCard ? '' : 'mx-auto'}`}>
              <div className="group-hover:animate-bounce transition-all duration-300">
                <IconComponent className={`${isLast ? 'w-12 h-12' : isWebDesignCard ? 'w-8 h-8' : 'w-10 h-10'} text-converzia-lime`} />
              </div>
            </div>
            
            {/* Nombre del servicio */}
            <CardTitle className={`${isLast ? 'text-2xl lg:text-3xl' : 'text-xl'} text-gray-900 dark:text-white group-hover:text-converzia-lime transition-all duration-300 ${isWebDesignCard ? '' : 'mb-4'}`}>
              {service.title}
            </CardTitle>
            
            {/* Descripción */}
            <CardDescription className={`text-gray-600 dark:text-gray-300 leading-relaxed ${isWebDesignCard ? '' : 'mb-2'}`}>
              {service.description}
            </CardDescription>
          </CardHeader>
          
          <CardContent className={`pt-0 ${isLast ? 'lg:col-span-3 lg:p-8' : 'flex-1 flex flex-col'}`}>
            {/* Para tarjeta de web design: mostrar features con bullet points */}
            {isWebDesignCard && (
              <ul className={`${isLast ? 'lg:grid lg:grid-cols-2 lg:gap-3' : 'space-y-2'} mb-6`}>
                {service.features.map((feature: string, featureIndex: number) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <div className="w-1.5 h-1.5 bg-converzia-lime rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            )}
            
            {/* Precio */}
            {service.price && (
              <div className={`border-t border-gray-200 dark:border-white/10 pt-2 ${isLast ? '' : 'mt-auto'}`}>
                <div className={`flex items-center ${isWebDesignCard ? 'justify-between' : 'justify-center'} mb-2`}>
                  {/* Light mode: gradiente */}
                  <span className={`font-bold bg-gradient-to-r from-converzia-lime via-gray-800 to-converzia-lime bg-clip-text text-transparent animate-pulse drop-shadow-[0_0_10px_rgba(132,204,22,0.5)] dark:hidden ${isWebDesignCard ? 'text-lg' : 'text-xl'}`}>
                    {service.price}
                  </span>
                  {/* Dark mode: estilo original lime */}
                  <span className={`hidden dark:inline font-bold text-converzia-lime animate-pulse drop-shadow-[0_0_10px_rgba(132,204,22,0.5)] ${isWebDesignCard ? 'text-lg' : 'text-xl'}`}>
                    {service.price}
                  </span>
                </div>
              </div>
            )}
            
            {/* Botón Saber Más solo para Diseño Web */}
            {isWebDesignCard && (
              <div className={`border-t border-gray-200 dark:border-white/10 pt-6 ${isLast ? '' : 'mt-auto'} relative z-10 pointer-events-auto`}>
                <Button asChild className="w-full bg-converzia-lime text-converzia-dark font-semibold py-3 px-4 rounded-lg hover:bg-converzia-lime/90 transition-colors duration-300 flex items-center justify-center">
                  <Link to="/web-portfolio" className="relative z-[80] pointer-events-auto flex items-center justify-center w-full">
                    {t('services.saberMas')}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
});

ServiceCard.displayName = 'ServiceCard';

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: BarChart3,
      title: t('services.digitalStrategy.title'),
      description: t('services.digitalStrategy.desc'),
      features: [
        t('services.digitalStrategy.feature1'),
        t('services.digitalStrategy.feature2'),
        t('services.digitalStrategy.feature3'),
        t('services.digitalStrategy.feature4'),
      ],
      price: t('services.price.consultation')
    },
    {
      icon: MessageSquare,
      title: t('services.leadNurturing.title'),
      description: t('services.leadNurturing.desc'),
      features: [
        t('services.leadNurturing.feature1'),
        t('services.leadNurturing.feature2'),
        t('services.leadNurturing.feature3'),
        t('services.leadNurturing.feature4'),
      ],
      price: t('services.price.leads')
    },
    {
      icon: MousePointer,
      title: t('services.leadAcquisition.title'),
      description: t('services.leadAcquisition.desc'),
      features: [
        t('services.leadAcquisition.feature1'),
        t('services.leadAcquisition.feature2'),
        t('services.leadAcquisition.feature3'),
        t('services.leadAcquisition.feature4'),
      ],
      price: t('services.price.consultation')
    },
    {
      icon: Megaphone,
      title: t('services.crmAutomation.title'),
      description: t('services.crmAutomation.desc'),
      features: [
        t('services.crmAutomation.feature1'),
        t('services.crmAutomation.feature2'),
        t('services.crmAutomation.feature3'),
        t('services.crmAutomation.feature4'),
        t('services.crmAutomation.feature5'),
      ],
      price: t('services.price.leads')
    },
    {
      icon: PenTool,
      title: t('services.webDesign.title'),
      description: t('services.webDesign.desc'),
      features: [
        t('services.webDesign.feature1'),
        t('services.webDesign.feature2'),
        t('services.webDesign.feature3'),
        t('services.webDesign.feature4'),
        t('services.webDesign.feature5'),
      ]
    },
  ];

  return (
    <section className="pt-20 pb-40 md:pb-20 bg-white dark:bg-black min-h-screen section-scroll-fix relative" id="services">
      {/* Degradado de transición desde el hero */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white via-white/90 to-transparent dark:from-black dark:via-black/90 dark:to-transparent pointer-events-none z-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t('services.title')} <span className="text-converzia-lime">{t('services.subtitle')}</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('services.description')}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
          variants={{ hidden: { opacity: 1 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch"
        >
          {services.map((service, index) => (
            <ServiceCard 
              key={index} 
              service={service} 
              index={index} 
              isLast={index === services.length - 1} 
            />
          ))}
        </motion.div>

      </div>
      
      {/* Degradado de transición hacia la siguiente sección */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/90 to-transparent dark:from-black dark:via-black/90 dark:to-transparent pointer-events-none z-10"></div>
    </section>
  );
};

export default memo(Services);