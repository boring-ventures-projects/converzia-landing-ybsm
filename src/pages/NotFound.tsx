import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

declare global {
  interface Window {
    Tally?: any;
  }
}

const NotFound = () => {
  const location = useLocation();
  const { t } = useLanguage();
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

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

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {!showForm ? (
        // Pantalla inicial con botón CTA
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center max-w-2xl mx-auto px-4">
            <h1 className="text-6xl font-bold mb-6 text-gray-800 dark:text-white">
              404
            </h1>
            <p className="text-2xl text-gray-600 dark:text-gray-300 mb-8">
              {t('404.title')}
            </p>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-12">
              {t('404.description')}
            </p>
            
            {/* Botón CTA que abre el formulario */}
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-12 py-4 rounded-xl transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              {t('404.cta')} →
            </button>
            
            <div className="mt-8">
              <a 
                href="/" 
                className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline text-lg"
              >
                {t('404.backHome')}
              </a>
            </div>
          </div>
        </div>
      ) : (
        // Formulario de Tally integrado
        <div className="min-h-screen relative">
          {/* Header con botón de cerrar */}
          <div className="absolute top-4 right-4 z-10">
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
          <div className="absolute top-4 left-4 z-10">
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
    </div>
  );
};

export default NotFound;
