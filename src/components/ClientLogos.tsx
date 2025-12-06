import { AnimatedSection, ScaleIn } from "./AnimatedSection";

export function ClientLogos() {
  // Simulación de logos de clientes
  const clients = [
    { name: "TransLogistics", color: "from-blue-600 to-blue-800" },
    { name: "RapidFleet", color: "from-purple-600 to-purple-800" },
    { name: "CargoExpress", color: "from-green-600 to-green-800" },
    { name: "MegaTrans", color: "from-orange-600 to-orange-800" },
    { name: "FleetPro", color: "from-red-600 to-red-800" },
    { name: "LogiSpeed", color: "from-indigo-600 to-indigo-800" },
    { name: "TransNacional", color: "from-teal-600 to-teal-800" },
    { name: "CargoPlus", color: "from-pink-600 to-pink-800" },
    { name: "ExpressLogix", color: "from-cyan-600 to-cyan-800" },
    { name: "FastCargo", color: "from-amber-600 to-amber-800" },
    { name: "TruckMaster", color: "from-lime-600 to-lime-800" },
    { name: "GlobalFleet", color: "from-violet-600 to-violet-800" },
  ];

  return (
    <section id="clientes" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">
            Empresas que Confían en Nosotros
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-xl">
            Más de 500 empresas líderes en logística y transporte confían en Televigilancia GPS
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8">
          {clients.map((client, index) => (
            <ScaleIn key={index} delay={index * 0.05}>
              <div className="flex items-center justify-center p-8 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all hover:scale-105 group">
                <div className="text-center">
                  <div className={`w-16 h-16 bg-gradient-to-br ${client.color} rounded-xl mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-700 text-sm font-medium">{client.name}</p>
                </div>
              </div>
            </ScaleIn>
          ))}
        </div>

        <AnimatedSection delay={0.6} className="mt-16 text-center">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-gray-600">
            <div>
              <div className="text-3xl md:text-4xl text-blue-600 mb-2">500+</div>
              <p>Clientes Activos</p>
            </div>
            <div className="hidden md:block w-px h-16 bg-gray-300"></div>
            <div>
              <div className="text-3xl md:text-4xl text-blue-600 mb-2">10,000+</div>
              <p>Vehículos Monitoreados</p>
            </div>
            <div className="hidden md:block w-px h-16 bg-gray-300"></div>
            <div>
              <div className="text-3xl md:text-4xl text-blue-600 mb-2">15+</div>
              <p className="break-words">Años de Experiencia</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}