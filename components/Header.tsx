
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  searchTerm: string;
  setSearchTerm: (val: string) => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick, searchTerm, setSearchTerm }) => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="bg-emerald-600 p-2 rounded-lg">
            <i className="fas fa-hand-holding-medical text-white text-xl"></i>
          </div>
          <span className="text-2xl font-bold tracking-tight text-emerald-800">BOTI<span className="text-blue-600">MIN</span></span>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-lg relative">
          <input
            type="text"
            placeholder="Buscar medicamentos (Paracetamol, Ventolin...)"
            className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <a 
            href={WHATSAPP_LINK} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-emerald-600 font-medium hover:text-emerald-700 transition-colors"
          >
            <i className="fab fa-whatsapp text-xl"></i>
            <span className="hidden lg:inline">Consulta Farmacéutica</span>
          </a>
          
          <button 
            onClick={onCartClick}
            className="relative p-2 text-slate-600 hover:text-emerald-600 transition-colors"
          >
            <i className="fas fa-shopping-cart text-xl"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
      
      {/* Search Bar - Mobile */}
      <div className="md:hidden px-4 pb-3 flex">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Buscar medicamentos..."
            className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
        </div>
      </div>
    </header>
  );
};

export default Header;
