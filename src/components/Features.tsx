import { MapPin, Clock, Shield, BarChart3, Bell, Smartphone } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { AnimatedSection, ScaleIn } from "./AnimatedSection";

const features = [
  {
    icon: MapPin,
    title: "Rastreo en Tiempo Real",
    description: "Localización precisa de todos tus vehículos con actualización cada 10 segundos.",
  },
  {
    icon: Clock,
    title: "Historial de Rutas",
    description: "Accede a reportes detallados de todas las rutas realizadas por tu flota.",
  },
  {
    icon: Shield,
    title: "Alertas de Seguridad",
    description: "Notificaciones instantáneas ante eventos como exceso de velocidad o zonas restringidas.",
  },
  {
    icon: BarChart3,
    title: "Reportes Avanzados",
    description: "Análisis completo de rendimiento, consumo de combustible y productividad.",
  },
  {
    icon: Bell,
    title: "Alertas Personalizadas",
    description: "Configura alertas según las necesidades específicas de tu operación.",
  },
  {
    icon: Smartphone,
    title: "App Móvil",
    description: "Monitorea tu flota desde cualquier lugar con nuestra aplicación móvil.",
  },
];

export function Features() {
  return (
    <section id="caracteristicas" className="relative py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1666015212938-b96bb465f5b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncHMlMjB0cmFja2luZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY0NjI5NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Tecnología GPS"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-white mb-4">
            Características Principales
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto text-xl">
            Nuestro sistema de rastreo GPS ofrece todas las herramientas que necesitas 
            para gestionar tu flota de manera eficiente.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <ScaleIn key={index} delay={index * 0.1}>
              <div className="group p-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl hover:bg-white/20 transition-all hover:scale-105 h-full">
                <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-white mb-3">{feature.title}</h3>
                <p className="text-white/70">{feature.description}</p>
              </div>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  );
}