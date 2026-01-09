import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { Home, Briefcase, Users, BarChart3, Phone, Package, ArrowLeft } from "lucide-react";
import HeroParallaxDemo from "@/components/ui/hero-parallax-demo";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

declare global {
  interface Window {
    Tally?: any;
  }
}

const WebPortfolio = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [showForm, setShowForm] = useState(false);
  
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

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

  const navItems = [
    { name: t('nav.home'), url: "/", icon: Home },
    { name: t('nav.products'), url: "/web-portfolio", icon: Package },
    { name: t('nav.services'), url: "/#services", icon: Briefcase },
    { name: t('nav.about'), url: "/#about", icon: Users },
    { name: t('nav.results'), url: "/#metrics", icon: BarChart3 },
    { name: t('nav.contact'), url: "/#contact", icon: Phone },
  ];

  const handleNavigation = (url: string) => {
    if (url === "/web-portfolio") {
      // Ya estamos en esta página
      return;
    } else if (url === "/") {
      navigate("/");
    } else if (url.includes("#")) {
      // Para enlaces con hash, navegar a la página principal y luego a la sección
      navigate("/");
      // Esperar un poco para que la página cargue y luego hacer scroll
      setTimeout(() => {
        const hash = url.split("#")[1];
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    } else {
      navigate(url);
    }
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-converzia-lime/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        
        {/* Floating Particles */}
        <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-white/20 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-white/15 rounded-full animate-bounce" style={{animationDelay: '3s'}}></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(132, 204, 22, 0.3) 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
      </div>
      
      {/* Back Arrow */}
      <div className="fixed top-4 left-4 z-30">
        <button
          onClick={() => navigate("/")}
          className="flex items-center justify-center w-10 h-10 rounded-full border text-white border-white/20 bg-gray-900/95 backdrop-blur shadow-lg hover:bg-white/10 transition-all duration-200"
        >
          <ArrowLeft size={18} />
        </button>
      </div>
      
      {/* Simple Navigation Bar */}
      <div className="fixed bottom-4 sm:top-4 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
        <div className="flex items-center gap-2 py-1 px-1 rounded-full border text-white border-white/20 bg-gray-900/95 backdrop-blur shadow-lg pointer-events-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.url === "/web-portfolio";
            
            return (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.url)}
                className={`relative cursor-pointer text-xs sm:text-sm font-semibold px-3 py-1 rounded-full transition-all duration-200 ${
                  isActive
                    ? "bg-converzia-lime text-converzia-dark"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <span className="hidden md:inline">{item.name}</span>
                <span className="md:hidden">
                  <Icon size={16} strokeWidth={2.2} />
                </span>
                {isActive && (
                  <div className="absolute inset-0 bg-converzia-lime/20 rounded-full -z-10" />
                )}
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Hero Parallax Section */}
      <section className="relative z-20 pt-16 sm:pt-20 md:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <HeroParallaxDemo />
        </motion.div>
      </section>
      
      {/* CTA Section */}
      <section className="relative z-10 bg-black pt-8 md:pt-12 lg:pt-16 pb-8 md:pb-10 lg:pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center text-white/60"
          >
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-2 md:mb-3 bg-gradient-to-r from-white to-converzia-lime bg-clip-text text-transparent">
              {t('portfolio.cta.title')}
            </h3>
            <p className="text-sm md:text-base lg:text-lg mb-2 md:mb-3 text-white/80 max-w-xl mx-auto">
              {t('portfolio.cta.description')}
            </p>
            
            {/* Dynamic CTA Button */}
            <div className="flex justify-center">
              <button 
                onClick={() => setShowForm(true)}
                className="group relative bg-converzia-lime text-converzia-dark px-5 py-2.5 rounded-lg font-semibold text-sm md:text-base hover:bg-converzia-lime/90 transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-converzia-lime/25 overflow-hidden inline-block"
              >
                <span className="relative z-10">{t('portfolio.cta.button')}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-converzia-lime to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute -inset-1 bg-gradient-to-r from-converzia-lime to-yellow-400 rounded-lg blur opacity-0 group-hover:opacity-75 transition-opacity duration-500"></div>
              </button>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Modal del formulario de Tally integrado */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999] pointer-events-auto">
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
      
      <div className="relative z-20">
        <Footer />
      </div>
    </div>
  );
};

export default WebPortfolio;
