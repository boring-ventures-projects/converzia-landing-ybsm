import { useEffect, useState } from 'react';

interface Section {
  id: string;
  name: string;
}

export const useActiveSection = (sections: Section[]) => {
  const [activeSection, setActiveSection] = useState<string>('top');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = 100; // Offset para mejor detección

      let currentSection = 'top';

      // Encontrar la sección actual
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const element = document.getElementById(section.id);
        
        if (element) {
          const sectionTop = element.offsetTop;
          if (scrollY + threshold >= sectionTop) {
            currentSection = section.id;
            break;
          }
        }
      }

      if (currentSection !== activeSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Ejecutar una vez al montar

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections, activeSection]);

  return activeSection;
};
