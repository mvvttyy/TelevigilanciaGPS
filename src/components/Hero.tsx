import { MapPin, ArrowRight, Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "framer-motion";
const truckVideo = "https://storage.googleapis.com/televigilancia-bucket/truck.mp4";
const truckVideo2 = "https://storage.googleapis.com/televigilancia-bucket/truck2.mp4";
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
      <div className="z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            className="grid grid-cols-3 gap-8 mb-16"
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
          {/* WhatsApp Buttons (replicados) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="absolute bottom-[-30px] left-1/2 -translate-x-1/2 z-20 flex flex-wrap gap-3"
          >
            <a
              href="https://wa.me/56997605659?text=Hola!%20Quiero%20informaci%C3%B3n%20sobre%20Televigilancia%20GPS"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp (Chile)"
              className="inline-flex items-center gap-2 text-white px-4 py-2 rounded-lg hover:bg-[#1EBE57] shadow-md border border-white/60 focus:outline-none focus:ring-2 focus:ring-green-300"
              style={{ backgroundColor: "#25D366" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                className="w-5 h-5"
                aria-hidden="true"
                fill="currentColor"
              >
                <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494 .654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445 .099-.133 .197-.513 .646-.627 .775-.114 .133-.232 .148-.43 .05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304 .088-.403 .087-.088 .197-.232 .296-.346 .1-.114 .133-.198 .198-.33 .065-.134 .034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a .73 .73 0 0 0-.529 .247c-.182 .198-.691 .677-.691 1.654s .71 1.916 .81 2.049c .098 .133 1.394 2.132 3.383 2.992 .47 .205 .84 .326 1.129 .418 .475 .152 .904 .129 1.246 .08 .38-.058 1.171-.48 1.338-.943 .164-.464 .164-.86 .114-.943-.049-.084-.182-.133-.38-.232" />
              </svg>
              <span className="font-medium">WhatsApp Chile</span>
            </a>
            <a
              href="https://wa.me/59169272720?text=Hola!%20Quiero%20informaci%C3%B3n%20sobre%20Televigilancia%20GPS"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp (Bolivia)"
              className="inline-flex items-center gap-2 text-white px-4 py-2 rounded-lg hover:bg-[#1EBE57] shadow-md border border-white/60 focus:outline-none focus:ring-2 focus:ring-green-300"
              style={{ backgroundColor: "#25D366" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                className="w-5 h-5"
                aria-hidden="true"
                fill="currentColor"
              >
                <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79 .965h .004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494 .654 .666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445 .099-.133 .197-.513 .646-.627 .775-.114 .133-.232 .148-.43 .05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304 .088-.403 .087-.088 .197-.232 .296-.346 .1-.114 .133-.198 .198-.33 .065-.134 .034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a .73 .73 0 0 0-.529 .247c-.182 .198-.691 .677-.691 1.654s .71 1.916 .81 2.049c .098 .133 1.394 2.132 3.383 2.992 .47 .205 .84 .326 1.129 .418 .475 .152 .904 .129 1.246 .08 .38-.058 1.171-.48 1.338-.943 .164-.464 .164-.86 .114-.943-.049-.084-.182-.133-.38-.232" />
              </svg>
              <span className="font-medium">WhatsApp Bolivia</span>
            </a>
          </motion.div>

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
        </div>
      </div>
    </section>
  );
}