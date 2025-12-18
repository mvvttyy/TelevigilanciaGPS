import { AnimatedSection, ScaleIn } from "./AnimatedSection";
import BM from "../assets/brands/BM.png";
import CT from "../assets/brands/CT.png";
import DT from "../assets/brands/DT.png";
import EM from "../assets/brands/EM.png";
import MB from "../assets/brands/MB.png";
import ML from "../assets/brands/ML.png";
import MS from "../assets/brands/MS.png";
import QA from "../assets/brands/QA.png";
import TF from "../assets/brands/TF.png";
import UL from "../assets/brands/UL.png";
import UP from "../assets/brands/UP.png";
import WL from "../assets/brands/WL.png";
import ZY from "../assets/brands/ZY.png";

export function ClientLogos() {
  const logos = [
    { alt: "BM", src: BM },
    { alt: "CT", src: CT },
    { alt: "DT", src: DT },
    { alt: "EM", src: EM },
    { alt: "MB", src: MB },
    { alt: "ML", src: ML },
    { alt: "MS", src: MS },
    { alt: "QA", src: QA },
    { alt: "TF", src: TF },
    { alt: "UL", src: UL },
    { alt: "UP", src: UP },
    { alt: "WL", src: WL },
    { alt: "ZY", src: ZY },
  ];

  return (
    <section id="clientes" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">Empresas que Confían en Nosotros</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-xl">
            Más de 500 empresas líderes en logística y transporte confían en Televigilancia GPS
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8">
          {logos.map((logo, index) => (
            <ScaleIn key={logo.alt} delay={index * 0.05}>
              <div className="flex items-center justify-center p-8 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all hover:scale-105 group">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-12 w-auto object-contain grayscale group-hover:grayscale-0 transition"
                  loading="lazy"
                />
              </div>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  );
}