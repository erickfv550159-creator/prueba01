
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-emerald-700 text-white overflow-hidden py-12 lg:py-20">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/10 skew-x-[-20deg] translate-x-1/2"></div>
      <div className="absolute -bottom-10 left-10 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 relative flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left">
          <span className="inline-block bg-emerald-800/50 backdrop-blur-sm border border-emerald-400/30 text-emerald-100 px-4 py-1 rounded-full text-sm font-medium mb-6">
            📍 Tu Farmacia de Confianza en Cusco
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Salud y Bienestar a un solo <span className="text-blue-300">Click</span>
          </h1>
          <p className="text-lg text-emerald-50/80 mb-8 max-w-xl mx-auto lg:mx-0">
            Encuentra medicamentos genéricos y de laboratorio con la seguridad que mereces.
            Atención profesional, precios justos y entrega inmediata en todo Cusco.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button 
              onClick={() => document.getElementById('catalog')?.scrollIntoView({behavior: 'smooth'})}
              className="bg-white text-emerald-800 px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-emerald-50 transition-all flex items-center justify-center gap-2"
            >
              Ver Catálogo <i className="fas fa-arrow-right"></i>
            </button>
            <div className="flex items-center gap-4 px-4 py-2 bg-emerald-800/30 rounded-xl border border-emerald-600/50">
              <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                <i className="fas fa-truck text-white"></i>
              </div>
              <div className="text-left">
                <p className="text-xs font-medium text-emerald-200 uppercase tracking-wider">Delivery Hoy</p>
                <p className="text-sm font-bold">Coordinación Directa</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full max-w-md lg:max-w-none relative">
          <div className="relative z-10 bg-white p-6 rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
             <div className="flex items-center gap-4 mb-4 pb-4 border-b border-slate-100">
               <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                 <i className="fas fa-user-md text-2xl"></i>
               </div>
               <div>
                 <p className="font-bold text-slate-800 text-lg">Asesoría Farmacéutica</p>
                 <p className="text-slate-500 text-sm">Disponibles ahora mismo</p>
               </div>
             </div>
             <p className="text-slate-600 italic mb-6">
               "Nuestra misión es garantizar el acceso a medicamentos de calidad en la ciudad del Cusco con un servicio humano y profesional."
             </p>
             <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/${i+10}/40/40`} className="w-8 h-8 rounded-full border-2 border-white" />
                  ))}
                </div>
                <p className="text-xs font-medium text-slate-400">+500 clientes locales satisfechos</p>
             </div>
          </div>
          {/* Badge decorative */}
          <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-4 rounded-2xl shadow-xl z-20 flex flex-col items-center animate-bounce">
            <span className="text-2xl font-black">100%</span>
            <span className="text-[10px] uppercase font-bold tracking-tighter">Garantizado</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
