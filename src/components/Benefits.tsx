import { TrendingDown, Users, Zap, Lock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { SlideInLeft, SlideInRight } from "./AnimatedSection";
import { useState } from "react";
const freightVideo = "https://storage.googleapis.com/televigilancia-bucket/freight1.mov";
import benefitsImg from "../assets/benefits.jpg";

const benefits = [
  {
    icon: TrendingDown,
    title: "Reduce Costos Operativos",
    description: "Ahorra hasta un 30% en combustible optimizando rutas y monitoreando el comportamiento de conducción.",
    stat: "30%",
    label: "Ahorro promedio"
  },
  {
    icon: Users,
    title: "Mejora la Productividad",
    description: "Aumenta la eficiencia de tu equipo con asignación inteligente de tareas y seguimiento en tiempo real.",
    stat: "40%",
    label: "Más eficiencia"
  },
  {
    icon: Zap,
    title: "Respuesta Inmediata",
    description: "Toma decisiones rápidas basadas en datos actualizados al instante desde cualquier dispositivo.",
    stat: "10seg",
    label: "Actualización"
  },
  {
    icon: Lock,
    title: "Mayor Seguridad",
    description: "Protege tus activos con geovallas, alertas de robo y bloqueo remoto del motor.",
    stat: "24/7",
    label: "Monitoreo"
  },
];

export function Benefits() {
  const [videoError, setVideoError] = useState(false);

  return (
    <section id="beneficios" className="relative">
      <div className="grid lg:grid-cols-2">
        {/* Video/Image Section */}
        <SlideInLeft className="relative h-[600px] lg:h-auto">
          {!videoError ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={benefitsImg}
              onError={() => setVideoError(true)}
              className="w-full h-full object-cover"
            >
              <source src={freightVideo} type="video/quicktime" />
            </video>
          ) : (
            <ImageWithFallback
              src={benefitsImg}
              alt="Centro de control logístico"
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20"></div>
        </SlideInLeft>

        {/* Content Section */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 py-16 lg:py-24 px-8 lg:px-16 flex items-center">
          <div className="w-full">
            <SlideInRight>
              <h2 className="text-white mb-6">
                Beneficios que Transforman Tu Negocio
              </h2>
              <p className="text-white/70 mb-12 text-xl">
                Descubre cómo Televigilancia GPS puede llevar la gestión de tu flota 
                al siguiente nivel con tecnología de punta.
              </p>
            </SlideInRight>

            <div className="space-y-8">
              {benefits.map((benefit, index) => (
                <SlideInRight key={index} delay={0.2 + index * 0.15}>
                  <div className="group">
                    <div className="flex gap-6">
                      <div className="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <benefit.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-white">{benefit.title}</h3>
                          <div className="text-right ml-4">
                            <div className="text-blue-400 text-2xl">{benefit.stat}</div>
                            <div className="text-white/50 text-sm">{benefit.label}</div>
                          </div>
                        </div>
                        <p className="text-white/70">{benefit.description}</p>
                      </div>
                    </div>
                  </div>
                </SlideInRight>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}