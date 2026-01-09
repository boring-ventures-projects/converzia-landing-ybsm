import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Facebook } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { navigateToSection, navigateToTop } from "@/utils/navigation";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

declare global {
  interface Window {
    Tally?: any;
  }
}

const Footer = () => {
  const { t } = useLanguage();
  const [showForm, setShowForm] = useState(false);
  const location = useLocation();
  const isWebPortfolio = location.pathname === '/web-portfolio';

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

  // Mismas secciones que el navbar para navegación consistente
  const navigationSections = [
    { name: t('nav.home'), id: "top" },
    { name: t('nav.services'), id: "services" },
    { name: t('nav.results'), id: "metrics" },
    { name: t('nav.about'), id: "benefits" },
    { name: t('nav.reviews'), id: "reviews" },
    { name: t('nav.contact'), id: "contact" },
  ];

  // Función para manejar la navegación desde el footer
  const handleFooterNavigation = (sectionId: string) => {
    if (isWebPortfolio) {
      // En WebPortfolio, navegar a la página principal y luego a la sección
      if (sectionId === 'top') {
        window.location.href = '/';
      } else {
        window.location.href = `/#${sectionId}`;
      }
    } else {
      // En la página principal, usar la navegación normal
      if (sectionId === 'top') {
        navigateToTop();
      } else {
        navigateToSection(sectionId);
      }
    }
  };

  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/converziabolivia", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/converzia.marketing/", label: "Instagram" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/milenkamontesdeoca101", label: "LinkedIn" },
    { icon: Twitter, href: "https://vm.tiktok.com/ZNdCDpx92/", label: "TikTok" }
  ];

  return (
    <footer className="bg-white text-gray-900 dark:bg-converzia-dark dark:text-white relative z-10 pointer-events-auto">
        {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            {/* Logo and Description */}
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-3">
                Conver<span className="text-converzia-lime">zia</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                {t('footer.description')}
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-converzia-lime flex-shrink-0" />
                <span className="text-gray-700 dark:text-gray-300">{t('footer.phone')}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-converzia-lime flex-shrink-0" />
                <span className="text-gray-700 dark:text-gray-300">{t('footer.email')}</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-converzia-lime flex-shrink-0" />
                <span className="text-gray-700 dark:text-gray-300">{t('footer.location')}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                     target="_blank"
                     rel="noopener noreferrer"
                    aria-label={social.label}
                     className="w-12 h-12 bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-converzia-lime rounded-xl flex items-center justify-center hover:bg-converzia-lime hover:text-converzia-dark transition-all duration-300 hover:scale-110"
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Section - Reemplaza la sección de servicios */}
          <div className="lg:col-span-1">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-converzia-lime">
                {t('footer.navigation')}
              </h4>
              <ul className="space-y-2">
                {navigationSections.map((section, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleFooterNavigation(section.id)}
                      className="text-gray-600 dark:text-gray-400 text-sm block py-1 text-left w-full hover:text-converzia-lime dark:hover:text-white transition-colors duration-300"
                    >
                      {section.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Contact Section */}
          <div className="lg:col-span-1">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-converzia-lime">
                {t('footer.readyToGrow')}
              </h4>
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {t('footer.joinCompanies')}
                </p>
                <div className="flex flex-col space-y-3">
                  <button
                    onClick={() => setShowForm(true)}
                    className="w-full bg-transparent border-2 border-converzia-lime text-converzia-lime font-semibold py-3 px-4 rounded-lg hover:bg-converzia-lime hover:text-converzia-dark transition-all duration-300 hover:scale-105"
                  >
                    {t('cta.form.submit')}
                  </button>
                  <button
                    onClick={() => {
                      if (window.location.pathname !== '/web-portfolio') {
                        window.location.href = '/web-portfolio';
                      }
                    }}
                    className={`w-full font-semibold py-3 px-4 rounded-lg transition-all duration-300 hover:scale-105 ${
                      window.location.pathname === '/web-portfolio' 
                        ? 'bg-converzia-lime text-converzia-dark cursor-default' 
                        : 'bg-transparent border-2 border-converzia-lime text-converzia-lime hover:bg-converzia-lime hover:text-converzia-dark'
                    }`}
                  >
                    {t('nav.products')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* Bottom Bar */}
      <div className="border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-500 dark:text-gray-400 text-sm">
              {t('footer.copyright')}
            </div>
            <div className="flex space-x-8 text-sm">
              <a 
                href="/privacy-policy" 
                className="text-gray-500 dark:text-gray-400 hover:text-converzia-lime dark:hover:text-white transition-colors duration-300"
              >
                {t('footer.privacyPolicy')}
              </a>
            </div>
          </div>
        </div>
      </div>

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
    </footer>
  );
};

export default Footer;