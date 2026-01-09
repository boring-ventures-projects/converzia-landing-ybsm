// Sistema de navegación simple y directo
export const navigateToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (!element) return;

  if (sectionId === 'top') {
    // Para el top, ir al inicio
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  } else {
    // Para otras secciones: ir directamente al elemento
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  // Actualizar URL
  window.history.pushState(null, '', `#${sectionId}`);
};

export const navigateToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
  
  window.history.pushState(null, '', '#top');
};
