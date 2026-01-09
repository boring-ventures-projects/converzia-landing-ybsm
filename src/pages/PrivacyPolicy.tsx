import { useEffect } from "react";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { Home, Briefcase, Users, BarChart3, Phone, Package, ArrowLeft, Shield, Eye, Lock, Database, Globe, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

const PrivacyPolicy = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  const navItems = [
    { name: "Inicio", url: "/", icon: Home },
    { name: "Portfolio", url: "/web-portfolio", icon: Package },
    { name: "Servicios", url: "/#services", icon: Briefcase },
    { name: "Nosotros", url: "/#about", icon: Users },
    { name: "Resultados", url: "/#metrics", icon: BarChart3 },
    { name: "Contacto", url: "/#contact", icon: Phone },
  ];

  const handleNavigation = (url: string) => {
    if (url === "/privacy-policy") {
      return;
    } else if (url === "/") {
      navigate("/");
    } else if (url.includes("#")) {
      navigate("/");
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

  const sections = [
    {
      title: "Interpretación y Definiciones",
      icon: Shield,
      content: [
        {
          subtitle: "Interpretación",
          text: "Las palabras cuya letra inicial está en mayúscula tienen significados definidos bajo las siguientes condiciones. Las siguientes definiciones tendrán el mismo significado independientemente de si aparecen en singular o en plural."
        },
        {
          subtitle: "Definiciones",
          text: "Para los propósitos de esta Política de Privacidad:",
          list: [
            "Cuenta: significa una cuenta única creada para que Usted acceda a nuestro Servicio o partes de nuestro Servicio.",
            "Afiliado: significa una entidad que controla, es controlada por o está bajo control común con una parte, donde 'control' significa propiedad del 50% o más de las acciones, participación en el capital u otros valores con derecho a voto para la elección de directores u otra autoridad directiva.",
            "Compañía: se refiere a converzia.",
            "Cookies: son archivos pequeños que se colocan en Su computadora, dispositivo móvil o cualquier otro dispositivo por un sitio web, que contienen los detalles de Su historial de navegación en ese sitio web entre sus muchos usos.",
            "País: se refiere a España",
            "Dispositivo: significa cualquier dispositivo que pueda acceder al Servicio como una computadora, un teléfono celular o una tableta digital.",
            "Datos Personales: es cualquier información que se relacione con un individuo identificado o identificable.",
            "Servicio: se refiere al Sitio Web.",
            "Proveedor de Servicios: significa cualquier persona natural o jurídica que procese los datos en nombre de la Compañía.",
            "Datos de Uso: se refiere a los datos recopilados automáticamente, ya sea generados por el uso del Servicio o de la infraestructura del Servicio mismo.",
            "Sitio Web: se refiere a converzia, accesible desde convertir.es",
            "Usted: significa el individuo que accede o usa el Servicio, o la compañía, u otra entidad legal en nombre de la cual dicho individuo accede o usa el Servicio, según corresponda."
          ]
        }
      ]
    },
    {
      title: "Recopilación y Uso de Sus Datos Personales",
      icon: Database,
      content: [
        {
          subtitle: "Tipos de Datos Recopilados",
          text: "Mientras usa Nuestro Servicio, podemos pedirle que nos proporcione cierta información de identificación personal que puede usarse para contactarlo o identificarlo. La información de identificación personal puede incluir, pero no se limita a:",
          list: [
            "Dirección de correo electrónico",
            "Nombre y apellido",
            "Número de teléfono",
            "Dirección, Estado, Provincia, Código ZIP/Postal, Ciudad"
          ]
        },
        {
          subtitle: "Datos de Uso",
          text: "Los Datos de Uso se recopilan automáticamente cuando se usa el Servicio. Los Datos de Uso pueden incluir información como la dirección del Protocolo de Internet de Su Dispositivo (por ejemplo, dirección IP), tipo de navegador, versión del navegador, las páginas de nuestro Servicio que Usted visita, la hora y fecha de Su visita, el tiempo dedicado a esas páginas, identificadores únicos del dispositivo y otros datos de diagnóstico."
        }
      ]
    },
    {
      title: "Tecnologías de Seguimiento y Cookies",
      icon: Eye,
      content: [
        {
          subtitle: "Uso de Cookies",
          text: "Usamos Cookies y tecnologías de seguimiento similares para rastrear la actividad en Nuestro Servicio y almacenar cierta información. Las tecnologías de seguimiento utilizadas son balizas, etiquetas y scripts para recopilar y rastrear información y para mejorar y analizar Nuestro Servicio."
        },
        {
          subtitle: "Tipos de Cookies",
          text: "Los cookies pueden ser 'Persistentes' o 'Sesión'. Los Cookies Persistentes permanecen en Su computadora personal o dispositivo móvil cuando Usted se desconecta, mientras que los Cookies de Sesión se eliminan tan pronto como Usted cierra Su navegador web.",
          list: [
            "Cookies Necesarios / Esenciales: Estos Cookies son esenciales para proporcionarle servicios disponibles a través del Sitio Web y para permitirle usar algunas de sus funciones.",
            "Cookies de Política / Aviso de Aceptación: Estos Cookies identifican si los usuarios han aceptado el uso de cookies en el Sitio Web.",
            "Cookies de Funcionalidad: Estos Cookies nos permiten recordar las elecciones que Usted hace cuando usa el Sitio Web, como recordar sus detalles de inicio de sesión o preferencia de idioma."
          ]
        }
      ]
    },
    {
      title: "Uso de Sus Datos Personales",
      icon: Lock,
      content: [
        {
          subtitle: "Propósitos del Uso",
          text: "La Compañía puede usar los Datos Personales para los siguientes propósitos:",
          list: [
            "Para proporcionar y mantener nuestro Servicio, incluyendo para monitorear el uso de nuestro Servicio.",
            "Para gestionar Su Cuenta: para gestionar Su registro como usuario del Servicio.",
            "Para el cumplimiento de un contrato: el desarrollo, cumplimiento y emprendimiento del contrato de compra para los productos, artículos o servicios que Usted ha comprado.",
            "Para contactarlo: Para contactarlo por correo electrónico, llamadas telefónicas, SMS, u otras formas equivalentes de comunicación electrónica.",
            "Para proporcionarle noticias, ofertas especiales e información general sobre otros bienes, servicios y eventos que ofrecemos.",
            "Para gestionar Sus solicitudes: Para atender y gestionar Sus solicitudes hacia nosotros.",
            "Para transferencias comerciales: Podemos usar Su información para evaluar o realizar una fusión, desinversión, reestructuración, reorganización, disolución, u otra venta o transferencia de algunos o todos nuestros activos.",
            "Para otros propósitos: Podemos usar Su información para otros propósitos, como análisis de datos, identificación de tendencias de uso, determinación de la efectividad de nuestras campañas promocionales y para evaluar y mejorar nuestro Servicio."
          ]
        }
      ]
    },
    {
      title: "Retención de Sus Datos Personales",
      icon: Database,
      content: [
        {
          subtitle: "Período de Retención",
          text: "La Compañía retendrá Sus Datos Personales solo durante el tiempo que sea necesario para los propósitos establecidos en esta Política de Privacidad. Retendremos y usaremos Sus Datos Personales en la medida necesaria para cumplir con nuestras obligaciones legales, resolver disputas y hacer cumplir nuestros acuerdos y políticas legales."
        }
      ]
    },
    {
      title: "Transferencia de Sus Datos Personales",
      icon: Globe,
      content: [
        {
          subtitle: "Procesamiento de Datos",
          text: "Su información, incluyendo los Datos Personales, se procesa en las oficinas operativas de la Compañía y en cualquier otro lugar donde se encuentren las partes involucradas en el procesamiento. Esto significa que esta información puede transferirse a — y mantenerse en — computadoras ubicadas fuera de Su estado, provincia, país u otra jurisdicción gubernamental donde las leyes de protección de datos pueden diferir de las de Su jurisdicción."
        }
      ]
    },
    {
      title: "Eliminar Sus Datos Personales",
      icon: Lock,
      content: [
        {
          subtitle: "Derecho de Eliminación",
          text: "Usted tiene el derecho de eliminar o solicitar que le ayudemos a eliminar los Datos Personales que hemos recopilado sobre Usted. Nuestro Servicio puede darle la capacidad de eliminar cierta información sobre Usted desde dentro del Servicio."
        }
      ]
    },
    {
      title: "Divulgación de Sus Datos Personales",
      icon: Shield,
      content: [
        {
          subtitle: "Transacciones Comerciales",
          text: "Si la Compañía está involucrada en una fusión, adquisición o venta de activos, Sus Datos Personales pueden transferirse. Proporcionaremos aviso antes de que Sus Datos Personales se transfieran y estén sujetos a una Política de Privacidad diferente."
        },
        {
          subtitle: "Aplicación de la Ley",
          text: "Bajo ciertas circunstancias, la Compañía puede estar obligada a divulgar Sus Datos Personales si así lo requiere la ley o en respuesta a solicitudes válidas de autoridades públicas."
        }
      ]
    },
    {
      title: "Seguridad de Sus Datos Personales",
      icon: Lock,
      content: [
        {
          subtitle: "Protección de Datos",
          text: "La seguridad de Sus Datos Personales es importante para nosotros, pero recuerde que ningún método de transmisión a través de Internet, o método de almacenamiento electrónico es 100% seguro. Si bien nos esforzamos por usar medios comercialmente aceptables para proteger Sus Datos Personales, no podemos garantizar su seguridad absoluta."
        }
      ]
    },
    {
      title: "Privacidad de los Niños",
      icon: Shield,
      content: [
        {
          subtitle: "Edad Mínima",
          text: "Nuestro Servicio no se dirige a nadie menor de 13 años. No recopilamos conscientemente información de identificación personal de nadie menor de 13 años. Si Usted es un padre o tutor y sabe que Su hijo nos ha proporcionado Datos Personales, por favor contáctenos."
        }
      ]
    },
    {
      title: "Enlaces a Otros Sitios Web",
      icon: Globe,
      content: [
        {
          subtitle: "Sitios de Terceros",
          text: "Nuestro Servicio puede contener enlaces a otros sitios web que no son operados por nosotros. Si hace clic en un enlace de terceros, será dirigido al sitio de ese tercero. Le recomendamos encarecidamente que revise la Política de Privacidad de cada sitio que visite."
        }
      ]
    },
    {
      title: "Cambios a esta Política de Privacidad",
      icon: Shield,
      content: [
        {
          subtitle: "Actualizaciones",
          text: "Podemos actualizar Nuestra Política de Privacidad de vez en cuando. Le notificaremos cualquier cambio publicando la nueva Política de Privacidad en esta página. Le informaremos por correo electrónico y/o un aviso prominente en Nuestro Servicio, antes de que el cambio se vuelva efectivo y actualizaremos la fecha 'Última actualización' en la parte superior de esta Política de Privacidad."
        }
      ]
    }
  ];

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
            const isActive = item.url === "/privacy-policy";
            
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
      
      {/* Header Section */}
      <section className="relative z-20 pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-converzia-lime/20 rounded-full mb-6">
              <Shield className="w-8 h-8 text-converzia-lime" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-converzia-lime bg-clip-text text-transparent">
              Política de Privacidad
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-4">
              Última actualización: 20 de Abril, 2025
            </p>
            <p className="text-base text-white/60 max-w-2xl mx-auto">
              Esta Política de Privacidad describe Nuestras políticas y procedimientos sobre la recopilación, uso y divulgación de Su información cuando Usted usa el Servicio y le informa sobre Sus derechos de privacidad y cómo la ley lo protege.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Content Sections */}
      <section className="relative z-10 bg-black pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
              className="mb-12"
            >
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-converzia-lime/20 rounded-xl flex items-center justify-center">
                      <section.icon className="w-6 h-6 text-converzia-lime" />
                    </div>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white">
                    {section.title}
                  </h2>
                </div>
                
                <div className="space-y-6">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex} className="space-y-4">
                      {item.subtitle && (
                        <h3 className="text-xl font-semibold text-converzia-lime">
                          {item.subtitle}
                        </h3>
                      )}
                      {item.text && (
                        <p className="text-white/80 leading-relaxed">
                          {item.text}
                        </p>
                      )}
                      {item.list && (
                        <ul className="space-y-2">
                          {item.list.map((listItem, listIndex) => (
                            <li key={listIndex} className="flex items-start gap-3">
                              <div className="w-2 h-2 bg-converzia-lime rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-white/70 leading-relaxed">
                                {listItem}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-gradient-to-r from-converzia-lime/10 to-blue-500/10 backdrop-blur-sm border border-converzia-lime/20 rounded-2xl p-8 text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Contáctenos
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Si tiene alguna pregunta sobre esta Política de Privacidad, puede contactarnos:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div className="flex flex-col items-center space-y-3">
                <div className="w-12 h-12 bg-converzia-lime/20 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-converzia-lime" />
                </div>
                <div className="text-center">
                  <p className="text-white/60 text-sm">Email</p>
                  <p className="text-white font-medium">converzia.marketing@gmail.com</p>
                </div>
              </div>
              
              <div className="flex flex-col items-center space-y-3">
                <div className="w-12 h-12 bg-converzia-lime/20 rounded-xl flex items-center justify-center">
                  <Globe className="w-6 h-6 text-converzia-lime" />
                </div>
                <div className="text-center">
                  <p className="text-white/60 text-sm">Website</p>
                  <p className="text-white font-medium">www.converzia.es</p>
                </div>
              </div>
              
              <div className="flex flex-col items-center space-y-3">
                <div className="w-12 h-12 bg-converzia-lime/20 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-converzia-lime" />
                </div>
                <div className="text-center">
                  <p className="text-white/60 text-sm">Teléfono</p>
                  <p className="text-white font-medium">+34 637266736</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-white/60 text-sm">
                Generado usando Privacy Policies Generator
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
