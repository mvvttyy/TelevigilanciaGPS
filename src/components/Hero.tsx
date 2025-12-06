import { MapPin, ArrowRight, Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "framer-motion";
const truckVideo = "https://storage.googleapis.com/televigilancia-bucket/truck.mov";
const truckVideo2 = "https://storage.googleapis.com/televigilancia-bucket/truck2.mov";
import { useRef, useState } from "react";

export function Hero() {
  // Intercalar dos videos con transición suave
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState<0 | 1>(0); // 0: truck.mov, 1: truck2.mov
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [incoming, setIncoming] = useState<0 | 1>(1);

  const handleTimeUpdate = () => {
    const currentVideo = active === 0 ? videoARef.current : videoBRef.current;
    if (!currentVideo || isTransitioning) return;
    const { duration, currentTime } = currentVideo;
    if (!duration || !isFinite(duration)) return;
    // Iniciar crossfade ~0.6s antes del final
    if (duration - currentTime <= 0.6) {
      const nextIdx: 0 | 1 = active === 0 ? 1 : 0;
      const nextVideo = nextIdx === 0 ? videoARef.current : videoBRef.current;
      if (!nextVideo) return;
      setIncoming(nextIdx);
      setIsTransitioning(true);
      nextVideo.currentTime = 0;
      nextVideo.play();
      // Completar transición y alternar activo
      setTimeout(() => {
        currentVideo.pause();
        setActive(nextIdx);
        setIsTransitioning(false);
      }, 700);
    }
  };

  return (
    <section id="inicio" className="relative h-screen min-h-[600px] flex items-center">
      {/* Background Videos */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoARef}
          src={truckVideo}
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${active === 0 ? "opacity-100" : "opacity-0"} ${isTransitioning && active === 0 ? "opacity-0" : ""}`}
        />
        <video
          ref={videoBRef}
          src={truckVideo2}
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${active === 1 ? "opacity-100" : "opacity-0"} ${isTransitioning && incoming === 1 ? "opacity-100" : ""}`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-blue-600/90 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6"
          >
            <MapPin className="w-4 h-4" />
            <span>Rastreo GPS en Tiempo Real</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white mb-6"
          >
            Control Total de Tu Flota de Camiones
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-white/90 mb-8 text-xl"
          >
            Optimiza tus operaciones con nuestro sistema avanzado de rastreo GPS. 
            Monitorea tu flota en tiempo real, reduce costos y mejora la seguridad 
            de tus vehículos.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all hover:scale-105"
            >
              Solicitar Cotización
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#caracteristicas"
              className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              <Play className="w-5 h-5" />
              Conocer mas
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="grid grid-cols-3 gap-8"
          >
            <div className="border-l-2 border-blue-500 pl-4">
              <div className="text-white text-4xl mb-1">500+</div>
              <p className="text-white/80">Clientes Activos</p>
            </div>
            <div className="border-l-2 border-blue-500 pl-4">
              <div className="text-white text-4xl mb-1">10K+</div>
              <p className="text-white/80">Vehículos Rastreados</p>
            </div>
            <div className="border-l-2 border-blue-500 pl-4">
              <div className="text-white text-4xl mb-1">99.9%</div>
              <p className="text-white/80">Uptime</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce"
      >
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/60 rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
}