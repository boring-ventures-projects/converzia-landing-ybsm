import React from "react";
import { HeroParallax } from "@/components/ui/hero-parallax";
// Importando las imágenes de los proyectos
import capiImage from "@/assets/projects/capiscreenshot.png";
import ubicacionImage from "@/assets/projects/ubigroupsch.png";
import minkascImage from "@/assets/projects/minkasc.png";
import cerdareImage from "@/assets/projects/cerdarescreen.png";
import boringImage from "@/assets/projects/boringscreenshot.png";
import simpleImage from "@/assets/projects/simplescreenshot.png";

export default function HeroParallaxDemo() {
  return <HeroParallax products={products} />;
}

export const products = [
  // Proyectos principales
  {
    title: "Capi",
    link: "https://capiservices.lat/",
    thumbnail: capiImage,
  },
  {
    title: "Ubicación Grupos",
    link: "https://ubigroup.vercel.app/",
    thumbnail: ubicacionImage,
  },
  {
    title: "Minkasc",
    link: "https://minka-gamma.vercel.app/",
    thumbnail: minkascImage,
  },
  {
    title: "Cerdare",
    link: "https://cedare.lat/",
    thumbnail: cerdareImage,
  },
  {
    title: "Boring",
    link: "https://www.boring.lat/",
    thumbnail: boringImage,
  },
  {
    title: "Simple",
    link: "https://ciberseguridadsimple.com/",
    thumbnail: simpleImage,
  },
  // Repeticiones exactas de los mismos proyectos
  {
    title: "Capi",
    link: "https://capiservices.lat/",
    thumbnail: capiImage,
  },
  {
    title: "Ubicación Grupos",
    link: "https://ubigroup.vercel.app/",
    thumbnail: ubicacionImage,
  },
  {
    title: "Minkasc",
    link: "https://minka-gamma.vercel.app/",
    thumbnail: minkascImage,
  },
  {
    title: "Cerdare",
    link: "https://cedare.lat/",
    thumbnail: cerdareImage,
  },
  {
    title: "Boring",
    link: "https://www.boring.lat/",
    thumbnail: boringImage,
  },
  {
    title: "Simple",
    link: "https://ciberseguridadsimple.com/",
    thumbnail: simpleImage,
  },
];
