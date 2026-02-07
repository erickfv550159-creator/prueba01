
import React from 'react';
import { Product, Category } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const isGeneric = product.category === Category.GENERICO;

  return (
    <div className="group bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            isGeneric ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
          }`}>
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-slate-800 text-lg leading-tight group-hover:text-emerald-700 transition-colors">
            {product.name}
          </h3>
          <p className="font-black text-emerald-600 text-xl">
            S/ {product.price.toFixed(2)}
          </p>
        </div>
        
        <p className="text-slate-500 text-xs mb-3 font-medium">
          {product.presentation}
        </p>

        <p className="text-slate-600 text-sm line-clamp-2 mb-4 h-10">
          {product.description}
        </p>

        <div className="bg-amber-50 border-l-4 border-amber-400 p-2 mb-4">
          <p className="text-[10px] text-amber-800 font-bold leading-tight uppercase">
            ⚠️ Advertencia:
          </p>
          <p className="text-[10px] text-amber-700 italic leading-tight">
            {product.warnings}
          </p>
        </div>

        <button 
          onClick={() => onAddToCart(product)}
          className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-600 transition-colors shadow-lg active:scale-95 transform"
        >
          <i className="fas fa-plus"></i> Añadir al Carrito
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
