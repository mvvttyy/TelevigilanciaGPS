import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "figma:asset/21c4dfff5160bd859f9d9506b5869d36aff4cfaf.png";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    const target = document.querySelector(href);
    if (target) {
      const navHeight = 80; // height of the nav
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Televigilancia GPS" className="h-32 w-auto" />
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a 
              href="#inicio" 
              className="text-gray-700 hover:text-blue-600 transition-colors"
              onClick={(e) => handleNavClick(e, '#inicio')}
            >
              Inicio
            </a>
            <a 
              href="#caracteristicas" 
              className="text-gray-700 hover:text-blue-600 transition-colors"
              onClick={(e) => handleNavClick(e, '#caracteristicas')}
            >
              Características
            </a>
            <a 
              href="#beneficios" 
              className="text-gray-700 hover:text-blue-600 transition-colors"
              onClick={(e) => handleNavClick(e, '#beneficios')}
            >
              Beneficios
            </a>
            <a 
              href="#clientes" 
              className="text-gray-700 hover:text-blue-600 transition-colors"
              onClick={(e) => handleNavClick(e, '#clientes')}
            >
              Colaboradores
            </a>
            <a 
              href="#contacto" 
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all hover:scale-105 shadow-lg shadow-blue-600/30"
              onClick={(e) => handleNavClick(e, '#contacto')}
            >
              Contáctanos
            </a>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white/95 backdrop-blur-md">
          <div className="px-4 py-4 space-y-3">
            <a
              href="#inicio"
              className="block text-gray-700 hover:text-blue-600 transition-colors py-2"
              onClick={(e) => handleNavClick(e, '#inicio')}
            >
              Inicio
            </a>
            <a
              href="#caracteristicas"
              className="block text-gray-700 hover:text-blue-600 transition-colors py-2"
              onClick={(e) => handleNavClick(e, '#caracteristicas')}
            >
              Características
            </a>
            <a
              href="#beneficios"
              className="block text-gray-700 hover:text-blue-600 transition-colors py-2"
              onClick={(e) => handleNavClick(e, '#beneficios')}
            >
              Beneficios
            </a>
            <a
              href="#clientes"
              className="block text-gray-700 hover:text-blue-600 transition-colors py-2"
              onClick={(e) => handleNavClick(e, '#clientes')}
            >
              Clientes
            </a>
            <a
              href="#contacto"
              className="block bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors text-center mt-2"
              onClick={(e) => handleNavClick(e, '#contacto')}
            >
              Contáctanos
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}