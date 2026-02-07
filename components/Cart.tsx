
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove, onCheckout }) => {
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-left">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-emerald-50/50">
          <h2 className="text-2xl font-bold text-emerald-800 flex items-center gap-3">
            <i className="fas fa-shopping-bag"></i> Tu Carrito
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors text-slate-400">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <i className="fas fa-cart-arrow-down text-3xl text-slate-300"></i>
              </div>
              <p className="text-slate-500 font-medium">Tu carrito está vacío</p>
              <button 
                onClick={onClose}
                className="mt-4 text-emerald-600 font-bold hover:underline"
              >
                Seguir comprando
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-800 truncate">{item.name}</h4>
                  <p className="text-xs text-slate-500 mb-2">{item.presentation}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="px-2 py-1 text-slate-500 hover:text-emerald-600"
                      >
                        <i className="fas fa-minus text-xs"></i>
                      </button>
                      <span className="px-3 py-1 font-bold text-sm text-slate-700">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="px-2 py-1 text-slate-500 hover:text-emerald-600"
                      >
                        <i className="fas fa-plus text-xs"></i>
                      </button>
                    </div>
                    <p className="font-bold text-emerald-600">S/ {(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
                <button 
                  onClick={() => onRemove(item.id)}
                  className="text-slate-300 hover:text-red-500 self-start p-1 transition-colors"
                >
                  <i className="fas fa-trash-alt"></i>
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 bg-slate-50 border-t border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <span className="text-slate-500 font-medium">Total Estimado</span>
              <span className="text-2xl font-black text-slate-900">S/ {total.toFixed(2)}</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-3"
            >
              Confirmar Pedido <i className="fas fa-whatsapp"></i>
            </button>
            <p className="text-[10px] text-center text-slate-400 mt-4 uppercase tracking-widest font-bold">
              Coordinación de pago y entrega vía WhatsApp
            </p>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes slide-left {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-left {
          animation: slide-left 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Cart;
