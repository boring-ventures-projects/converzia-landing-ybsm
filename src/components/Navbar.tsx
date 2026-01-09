import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Home, User, Briefcase, Phone, MessageSquare, BarChart3, Globe, Sun, Moon, Package } from "lucide-react";
import { SimpleNavBar } from "@/components/ui/simple-navbar";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";
import { useActiveSection } from "@/hooks/useActiveSection";
import { navigateToSection, navigateToTop } from "@/utils/navigation";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hideHeader, setHideHeader] = useState(false);
  const [showTube, setShowTube] = useState(false);
  const lastScrollY = useRef(0);
  const navEl = useRef<HTMLElement>(null);
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  // Order matches vertical scroll: Home → Services → Results → Benefits → Reviews → Contact
  const navItems = [
    { name: t('nav.home'), href: "#top", id: "top" },
    { name: t('nav.services'), href: "#services", id: "services" },
    { name: t('nav.results'), href: "#metrics", id: "metrics" },
    { name: t('nav.about'), href: "#benefits", id: "benefits" },
    { name: t('nav.reviews'), href: "#reviews", id: "reviews" },
    { name: t('nav.contact'), href: "#contact", id: "contact" },
  ];

  // Usar hook simple para detectar sección activa
  const activeSection = useActiveSection(navItems);

  // Controlar visibilidad del navbar basado en scroll
  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      if (current < 100) {
        setHideHeader(false);
        setShowTube(false);
      } else {
        setHideHeader(true);
        setShowTube(true);
        setIsOpen(false);
      }
      lastScrollY.current = current;
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Función de navegación simple
  const handleNavigation = (sectionId: string) => {
    if (sectionId === 'top') {
      navigateToTop();
    } else {
      navigateToSection(sectionId);
    }
  };

  // Función para navegar a la página de proyectos
  const handleProjectsNavigation = () => {
    navigate("/web-portfolio");
    setIsOpen(false);
  };

  const toggleLanguage = () => {
    setLanguage(language === "es" ? "en" : "es");
  };

  return (
    <nav ref={navEl} id="main-navbar" className={`fixed top-0 w-full bg-white/90 dark:bg-converzia-dark/95 backdrop-blur-sm z-50 transition-transform duration-300 pointer-events-none ${hideHeader ? "-translate-y-full" : "translate-y-0"}`} style={{ paddingTop: 'env(safe-area-inset-top, 0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center min-h-20 py-3">
          {/* Logo */}
          <div className="flex-shrink-0 pointer-events-auto">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Conver<span className="text-converzia-lime">zia</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block pointer-events-auto">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`transition-smooth font-medium relative ${
                      isActive 
                        ? "text-converzia-lime" 
                        : "text-gray-700 hover:text-converzia-lime dark:text-gray-300"
                    }`}
                    onClick={(e) => { 
                      e.preventDefault(); 
                      handleNavigation(item.id); 
                    }}
                  >
                    {item.name}
                    {isActive && (
                      <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-converzia-lime rounded-full" />
                    )}
                  </a>
                );
              })}
              
              {/* Projects Link */}
              <a
                href="/web-portfolio"
                className="transition-smooth font-medium text-gray-700 hover:text-converzia-lime dark:text-gray-300"
                onClick={(e) => {
                  e.preventDefault();
                  handleProjectsNavigation();
                }}
              >
                {t('nav.products')}
              </a>
            </div>
          </div>

          {/* Toggles */}
          <div className="hidden md:flex items-center space-x-2 pointer-events-auto">
            {/* Theme toggle solo en desktop */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-gray-300 hover:text-converzia-lime transition-smooth"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="text-gray-300 hover:text-converzia-lime transition-smooth"
            >
              <Globe className="w-4 h-4 mr-2" />
              {language === "es" ? "EN" : "ES"}
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden pointer-events-auto">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-converzia-lime"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden pointer-events-auto"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 dark:bg-converzia-dark/95 backdrop-blur-sm border-t border-gray-200 dark:border-white/10">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.id;
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-smooth ${
                    isActive
                      ? "text-converzia-lime bg-converzia-lime/10"
                      : "text-gray-700 hover:text-converzia-lime hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
                  }`}
                  onClick={(e) => { 
                    e.preventDefault(); 
                    handleNavigation(item.id); 
                    setIsOpen(false);
                  }}
                >
                  {item.name}
                </motion.a>
              );
            })}
            
                            {/* Projects Link in Mobile */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.1, duration: 0.3 }}
                  className="border-t border-white/10 pt-2 mt-2"
                >
                  <button
                    onClick={handleProjectsNavigation}
                    className="w-full flex items-center justify-start px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-converzia-lime hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5 transition-smooth"
                  >
                    {t('nav.products')}
                  </button>
                </motion.div>
            
            {/* Language toggle en móvil */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: (navItems.length + 1) * 0.1, duration: 0.3 }}
              className="border-t border-white/10 pt-2 mt-2"
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  toggleLanguage();
                  setIsOpen(false);
                }}
                className="w-full justify-start text-gray-300 hover:text-converzia-lime hover:bg-white/5"
              >
                <Globe className="w-4 h-4 mr-2" />
                {language === "es" ? "Cambiar a Inglés" : "Change to Spanish"}
              </Button>
            </motion.div>
          </div>
        </motion.div>
      )}
      
      {showTube && (
        <SimpleNavBar
          items={[
            { name: t('nav.home'), url: '/#top', icon: Home },
            { name: t('nav.services'), url: '/#services', icon: Briefcase },
            { name: t('nav.results'), url: '/#metrics', icon: BarChart3 },
            { name: t('nav.about'), url: '/#benefits', icon: User },
            { name: t('nav.reviews'), url: '/#reviews', icon: MessageSquare },
            { name: t('nav.contact'), url: '/#contact', icon: Phone },
          ]}
        />
      )}
    </nav>
  );
};

export default Navbar;