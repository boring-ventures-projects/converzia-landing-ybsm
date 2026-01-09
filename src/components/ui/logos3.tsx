"use client";

import { Marquee } from "@/components/ui/marquee";

// Importar los logos reales
import bairuLogo from "@/assets/logos/bairu.png";
import creatiboLogo from "@/assets/logos/creatibo.png";
import labenderLogo from "@/assets/logos/labender.png";
import mantosLogo from "@/assets/logos/mantos.png";
import medecinLogo from "@/assets/logos/medecin.png";

interface Logo {
  id: string;
  description: string;
  image: string;
  alt: string;
}

interface Logos3Props {
  heading?: string;
  logos?: Logo[];
  className?: string;
}

const Logos3 = ({
  logos = [
    {
      id: "bairu",
      description: "Bairu",
      image: bairuLogo,
      alt: "Logo de Bairu",
    },
    {
      id: "creatibo",
      description: "Creatibo",
      image: creatiboLogo,
      alt: "Logo de Creatibo",
    },
    {
      id: "labender",
      description: "Labender",
      image: labenderLogo,
      alt: "Logo de Labender",
    },
    {
      id: "mantos",
      description: "Mantos",
      image: mantosLogo,
      alt: "Logo de Mantos",
    },
    {
      id: "medecin",
      description: "Medecin",
      image: medecinLogo,
      alt: "Logo de Medecin",
    },
  ],
}: Logos3Props) => {
  return (
    <section className="py-2 sm:py-4 md:py-6 lg:py-8 w-full overflow-hidden">
      <div className="w-full">
        <Marquee speed={40} pauseOnHover={false}>
          {logos.map((logo) => (
            <div
              key={logo.id}
              className="relative h-full w-fit mx-[2rem] sm:mx-[3rem] md:mx-[4rem] lg:mx-[5rem] flex items-center justify-center"
            >
              <img
                src={logo.image}
                alt={logo.alt}
                className={`w-auto object-contain filter dark:brightness-0 dark:invert ${
                  logo.id === 'medecin' || logo.id === 'bairu'
                    ? 'h-5 w-auto sm:h-6 sm:w-auto md:h-7 md:w-auto lg:h-8 lg:w-auto xl:h-9 xl:w-auto'
                    : 'h-6 w-auto sm:h-7 sm:w-auto md:h-8 md:w-auto lg:h-9 lg:w-auto xl:h-10 xl:w-auto'
                }`}
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export { Logos3 };
