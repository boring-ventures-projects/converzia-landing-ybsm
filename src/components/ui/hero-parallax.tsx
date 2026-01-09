import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export const HeroParallax = ({
  products,
}: {
  products: {
    title: string;
    link: string;
    thumbnail: string;
  }[];
}) => {
  // Orden exacto solicitado
  const firstRow = [
    products[1], // ubigroup
    products[4], // boring
    products[2], // minka
    products[0], // capi
  ];
  const secondRow = [
    products[0], // capi
    products[3], // cedare
    products[5], // simple
    products[2], // minka
  ];
  
  // Nueva distribución para móvil: 4 filas con más proyectos cada una
  const mobileFirstRow = [products[1], products[4], products[2], products[0]]; // ubigroup, boring, minka, capi
  const mobileSecondRow = [products[3], products[5], products[1], products[4]]; // cedare, simple, ubigroup, boring
  const mobileThirdRow = [products[0], products[2], products[3], products[5]]; // capi, minka, cedare, simple
  const mobileFourthRow = [products[4], products[1], products[5], products[3]]; // boring, ubigroup, simple, cedare
  
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 1000]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -1000]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [15, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.2, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [20, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-200, 80]),
    springConfig
  );
  
  return (
    <div
      ref={ref}
      className="min-h-screen md:min-h-screen lg:min-h-screen py-6 md:py-8 lg:py-12 pb-6 md:pb-8 lg:pb-10 overflow-visible antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className="mb-6 md:mb-8 lg:mb-12"
      >
        {/* Versión móvil: 4 filas */}
        <div className="block md:hidden">
          <motion.div className="flex flex-row space-x-2 mb-2 justify-center">
            {mobileFirstRow.map((product) => (
              <ProductCard
                product={product}
                translate={translateX}
                key={`mobile-1-${product.title}`}
              />
            ))}
          </motion.div>
          <motion.div className="flex flex-row space-x-2 mb-2 justify-center">
            {mobileSecondRow.map((product) => (
              <ProductCard
                product={product}
                translate={translateXReverse}
                key={`mobile-2-${product.title}`}
              />
            ))}
          </motion.div>
          <motion.div className="flex flex-row space-x-2 mb-2 justify-center">
            {mobileThirdRow.map((product) => (
              <ProductCard
                product={product}
                translate={translateX}
                key={`mobile-3-${product.title}`}
              />
            ))}
          </motion.div>
          <motion.div className="flex flex-row space-x-2 mb-2 justify-center">
            {mobileFourthRow.map((product) => (
              <ProductCard
                product={product}
                translate={translateXReverse}
                key={`mobile-4-${product.title}`}
              />
            ))}
          </motion.div>
        </div>
        
        {/* Versión desktop: 2 filas */}
        <div className="hidden md:block">
          <motion.div className="flex flex-row-reverse space-x-reverse space-x-8 lg:space-x-16 mb-2 md:mb-3 lg:mb-4">
            {firstRow.map((product) => (
              <ProductCard
                product={product}
                translate={translateX}
                key={`desktop-1-${product.title}`}
              />
            ))}
          </motion.div>
          <motion.div className="flex flex-row mb-4 md:mb-6 lg:mb-8 space-x-8 lg:space-x-16">
            {secondRow.map((product) => (
              <ProductCard
                product={product}
                translate={translateXReverse}
                key={`desktop-2-${product.title}`}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export const Header = () => {
  const { t } = useLanguage();
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -100]),
    { stiffness: 300, damping: 30, bounce: 100 }
  );

  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.8], [1, 0.2]),
    { stiffness: 300, damping: 30, bounce: 100 }
  );

  return (
    <motion.div 
      ref={ref}
      style={{
        y: translateY,
        opacity: opacity,
      }}
      className="max-w-7xl relative mx-auto py-4 md:py-6 lg:py-12 px-4 w-full left-0 top-0"
    >
      <h1 className="text-2xl md:text-7xl font-bold">
        <span className="text-white">{t('portfolio.title')}</span> <br /> 
        <span className="text-converzia-lime">{t('portfolio.subtitle')}</span>
      </h1>
      <p className="max-w-2xl text-base md:text-xl mt-4 md:mt-8 text-neutral-300">
        {t('portfolio.description')}
      </p>
    </motion.div>
  );
};

export const ProductCard = ({
  product,
  translate,
}: {
  product: {
    title: string;
    link: string;
    thumbnail: string;
  };
  translate: MotionValue<number>;
}) => {
  const { t } = useLanguage();
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
        scale: 1.05,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      key={product.title}
      className="group h-[16rem] w-[20rem] sm:h-[20rem] sm:w-[24rem] md:h-[24rem] md:w-[28rem] lg:h-[28rem] lg:w-[36rem] relative shrink-0 cursor-pointer"
    >
      <a
        href={product.link}
        className="block group-hover:shadow-2xl transition-all duration-300"
      >
        <img
          src={product.thumbnail}
          height="600"
          width="600"
          className="object-contain absolute h-full w-full inset-0 rounded-lg transition-all duration-300 group-hover/product:scale-105 bg-gradient-to-br from-gray-900/30 to-gray-800/20"
          alt={product.title}
        />
      </a>
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-90 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none rounded-lg transition-all duration-300 group-hover/product:scale-105"></div>
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-100 pointer-events-none rounded-lg transition-all duration-300 group-hover/product:scale-105">
        <div className="absolute bottom-4 left-4 right-4">
          <h2 className="text-converzia-lime font-bold text-sm sm:text-base md:text-lg mb-2">
            {product.title}
          </h2>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-converzia-lime rounded-full"></div>
            <span className="text-white/80 text-xs sm:text-sm">{t('portfolio.viewProject')}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
