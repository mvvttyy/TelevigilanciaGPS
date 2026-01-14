import { ArrowRight, Phone, Mail, MapPin as MapPinIcon } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { SlideInLeft, SlideInRight } from "./AnimatedSection";

export function CTA() {
  // Genera un transaction_id simple y establece dinámicamente los parámetros para la página de éxito
  const handleSubmitPrepareNext = (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const nextInput = form.querySelector('input[name="_next"]') as HTMLInputElement | null;
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://televigilanciagps.vercel.app';
    // transaction_id dinámico (lead + timestamp + número aleatorio)
    const transactionId = `lead-${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
    // Si en el futuro tienes un valor real, reemplaza estos datos
    const value = 1;
    const currency = 'CLP';
    if (nextInput) {
      nextInput.value = `${origin}/success.html?transaction_id=${encodeURIComponent(transactionId)}&value=${value}&currency=${encodeURIComponent(currency)}`;
    }
  };

  return (
    <section id="contacto" className="relative py-32">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1731531702939-0b0a9733501e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVjayUyMGRhc2hib2FyZCUyMG5pZ2h0fGVufDF8fHx8MTc2NDczNjQxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Dashboard nocturno"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-900/90 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <SlideInLeft className="space-y-8">
            <h2 className="text-white">
              ¿Listo para Optimizar Tu Flota?
            </h2>
            <p className="text-white/90 text-xl">
        
           Solicita una cotización y descubre cómo Televigilancia GPS 
               puede transformar la gestión de tu flota de camiones.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0 border border-white/20">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/70">Oficina Chile</p>
                  <p className="text-white text-xl">+56 9 9760 5659</p>
                </div>
                <div>
                  <p className="text-white/70">Oficina Bolivia</p>
                  <p className="text-white text-xl">+591 6927 2720</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0 border border-white/20">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/70">Envíanos un email</p>
                  <p className="text-white text-xl">contacto@televigilancia.net</p>
                </div>
                
              </div>
                            <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://wa.me/56997605659?text=Hola!%20Quiero%20informaci%C3%B3n%20sobre%20Televigilancia%20GPS"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contactar por WhatsApp (Chile)"
                  className="inline-flex items-center gap-2 text-white px-4 py-2 rounded-lg hover:bg-[#1EBE57] shadow-md border border-white/60 focus:outline-none focus:ring-2 focus:ring-green-300"
                  style={{ backgroundColor: "#25D366" }}
                >
                  {/* Ícono WhatsApp */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    className="w-5 h-5"
                    aria-hidden="true"
                    fill="currentColor"
                  >
                    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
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
                  {/* Ícono WhatsApp */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    className="w-5 h-5"
                    aria-hidden="true"
                    fill="currentColor"
                  >
                    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494 .654 .666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445 .099-.133 .197-.513 .646-.627 .775-.114 .133-.232 .148-.43 .05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304 .088-.403 .087-.088 .197-.232 .296-.346 .1-.114 .133-.198 .198-.33 .065-.134 .034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73 .73 0 0 0-.529 .247c-.182 .198-.691 .677-.691 1.654s.71 1.916 .81 2.049c.098 .133 1.394 2.132 3.383 2.992 .47 .205 .84 .326 1.129 .418 .475 .152 .904 .129 1.246 .08 .38-.058 1.171-.48 1.338-.943 .164-.464 .164-.86 .114-.943-.049-.084-.182-.133-.38-.232" />
                  </svg>
                  <span className="font-medium">WhatsApp Bolivia</span>
                </a>
              </div>


            </div>
          </SlideInLeft>

          <SlideInRight className="bg-white/95 backdrop-blur-lg rounded-3xl p-10 shadow-2xl">
            <h3 className="text-gray-900 mb-8">Solicita tu Cotización</h3>
            <form className="space-y-5" action="https://formsubmit.co/contacto@televigilancia.net" method="POST" onSubmit={handleSubmitPrepareNext}>
              {/* FormSubmit config */}
              <input type="hidden" name="_subject" value="Nueva solicitud de cotización - Televigilancia GPS" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_cc" value="matiasarcos@hotmail.com" />
              <input type="hidden" name="_next" value={`${typeof window !== 'undefined' ? window.location.origin : 'https://televigilanciagps.vercel.app'}/success.html`} />
              <input type="hidden" name="_url" value={`${typeof window !== 'undefined' ? window.location.href : 'https://televigilanciagps.vercel.app/'}`} />
              {/* Si no deseas reCAPTCHA automático de FormSubmit, descomenta la línea siguiente */}
              {/* <input type="hidden" name="_captcha" value="false" /> */}
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 bg-white"
                  placeholder="Juan Pérez"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  Email Corporativo
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 bg-white"
                  placeholder="juan@empresa.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 bg-white"
                  placeholder="+1 234 567 8900"
                />
              </div>

              <div>
                <label htmlFor="fleet-size" className="block text-gray-700 mb-2">
                  Tamaño de Flota
                </label>
                <select
                  id="fleet-size"
                  name="fleet_size"
                  className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 bg-white"
                >
                  <option value="">Selecciona una opción</option>
                  <option value="1-10">1-10 vehículos</option>
                  <option value="11-50">11-50 vehículos</option>
                  <option value="51-100">51-100 vehículos</option>
                  <option value="100+">Más de 100 vehículos</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-700 mb-2">
                  Mensaje (Opcional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 resize-none bg-white"
                  placeholder="Cuéntanos sobre tus necesidades..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                Solicitar Cotización
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
}