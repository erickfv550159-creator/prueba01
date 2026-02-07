
import React from 'react';
import { PHONE_NUMBER, LOCATION_ADDRESS, WHATSAPP_LINK } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-8 border-emerald-600">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-emerald-600 p-2 rounded-lg">
              <i className="fas fa-hand-holding-medical text-white text-xl"></i>
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">BOTIMIN</span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Farmacia profesional dedicada al bienestar de la comunidad en Cusco. 
            Calidad garantizada, atención personalizada y precios éticos.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition-colors">
              <i className="fab fa-instagram"></i>
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 transition-colors">
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Atención al Cliente</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Cómo comprar</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Métodos de envío en Cusco</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Políticas de devoluciones</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Preguntas frecuentes</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Legal y Ética</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Aviso de Privacidad</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Términos y Condiciones</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Libro de Reclamaciones</a></li>
            <li className="text-xs text-slate-500 italic">"La automedicación es un riesgo para la salud."</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Contacto Directo</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <i className="fas fa-map-marker-alt text-emerald-500 mt-1"></i>
              <span>{LOCATION_ADDRESS}</span>
            </li>
            <li className="flex items-start gap-3">
              <i className="fas fa-phone-alt text-emerald-500 mt-1"></i>
              <span>+51 {PHONE_NUMBER}</span>
            </li>
            <li className="flex items-start gap-3">
              <i className="fas fa-clock text-emerald-500 mt-1"></i>
              <div>
                <p>Lun - Sáb: 8:00 AM - 9:00 PM</p>
                <p>Dom: 9:00 AM - 1:00 PM</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-slate-800 text-center">
        <div className="bg-slate-800/50 p-4 rounded-xl inline-block mb-6">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-2 font-bold">Aviso Importante</p>
          <p className="text-xs max-w-2xl text-slate-300 mx-auto italic">
            BOTIMIN cumple estrictamente con la normativa de DIGEMID. No se expenden medicamentos que requieren receta médica sin la validación física del documento original por nuestro farmacéutico regente.
          </p>
        </div>
        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} BOTIMIN Cusco. Todos los derechos reservados. Diseñado por Senior Dev Team.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
