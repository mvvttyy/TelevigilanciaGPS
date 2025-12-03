import { Facebook, Linkedin, Instagram } from "lucide-react";
import LogoWhite from "../assets/LogoWhite.png";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={LogoWhite} alt="Logotipo Televigilancia GPS" className="h-footer" />
            </div>
            <p className="text-gray-400 mb-4">
              Soluciones avanzadas de rastreo GPS para flotas de camiones y vehículos comerciales.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              {/* Twitter eliminado */}
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white mb-4">Producto</h4>
            <ul className="space-y-2">
              <li>
                <a href="#caracteristicas" className="hover:text-blue-400 transition-colors">
                  Características
                </a>
              </li>
              {/* Precios, Casos de Uso e Integraciones eliminados */}
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Empresa</h4>
            <ul className="space-y-2">
              <li>
                <a href="/nosotros.html" className="hover:text-blue-400 transition-colors">
                  Nosotros
                </a>
              </li>
              {/* Blog y Carreras eliminados */}
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="/privacidad.html" className="hover:text-blue-400 transition-colors">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="/terminos.html" className="hover:text-blue-400 transition-colors">
                  Términos de Servicio
                </a>
              </li>
              <li>
                <a href="/cookies.html" className="hover:text-blue-400 transition-colors">
                  Cookies
                </a>
              </li>
              <li>
                <a href="/licencias.html" className="hover:text-blue-400 transition-colors">
                  Licencias
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Televigilancia GPS. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
