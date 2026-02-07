
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Footer from './components/Footer';
import AIHealthAssistant from './components/AIHealthAssistant';
import { MOCK_PRODUCTS, WHATSAPP_LINK, PHONE_NUMBER } from './constants';
import { Product, CartItem, Category } from './types';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Todos'>('Todos');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Filter Logic
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    // Visual feedback could be added here
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const message = `Hola BOTIMIN! Me gustaría realizar un pedido:\n\n` + 
      cartItems.map(item => `- ${item.name} (${item.presentation}) x${item.quantity}: S/ ${(item.price * item.quantity).toFixed(2)}`).join('\n') +
      `\n\nTotal estimado: S/ ${total.toFixed(2)}\n` +
      `¿Podrían confirmarme disponibilidad y coordinar la entrega en Cusco?\n` +
      `Mi pago será vía (Yape / Efectivo): _________`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`${WHATSAPP_LINK}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <main className="flex-1">
        <Hero />

        {/* Catalog Section */}
        <section id="catalog" className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-black text-slate-900 mb-2">Catálogo de Salud</h2>
              <p className="text-slate-500">Medicamentos regulados y suministros médicos esenciales.</p>
            </div>

            {/* Category Pills */}
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {['Todos', ...Object.values(Category)].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as any)}
                  className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat 
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
                    : 'bg-white text-slate-500 border border-slate-200 hover:border-emerald-300 hover:text-emerald-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <i className="fas fa-search text-slate-200 text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-slate-800">No encontramos resultados</h3>
              <p className="text-slate-500 mb-6">Intenta con otra palabra clave o categoría.</p>
              <button 
                onClick={() => {setSearchTerm(''); setSelectedCategory('Todos');}}
                className="text-emerald-600 font-bold hover:underline"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </section>

        {/* Location & Map Preview */}
        <section className="bg-emerald-50 py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col lg:flex-row">
              <div className="lg:w-1/3 p-8 lg:p-12">
                <span className="text-emerald-600 font-bold uppercase tracking-widest text-xs mb-4 block">Visítanos</span>
                <h3 className="text-3xl font-black text-slate-900 mb-6">Estamos en el Corazón de Cusco</h3>
                <p className="text-slate-600 mb-8">
                  Nuestra farmacia física cuenta con stock completo y atención de farmacéuticos colegiados. 
                  Ven y recibe asesoría personalizada.
                </p>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center shrink-0 text-emerald-600">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Dirección</p>
                      <p className="text-sm text-slate-500">Av. 555, Cusco – Perú</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center shrink-0 text-blue-600">
                      <i className="fab fa-whatsapp"></i>
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">WhatsApp de Atención</p>
                      <p className="text-sm text-slate-500">+51 {PHONE_NUMBER}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:w-2/3 h-[400px] lg:h-auto bg-slate-200 relative">
                {/* Simulated Google Map Integration */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                     <i className="fas fa-map-marked-alt text-5xl text-slate-400 mb-4"></i>
                     <p className="text-slate-500 font-medium">Interactivo Google Maps Cusco</p>
                     <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Av. 555, Cusco, Peru")}`} 
                      target="_blank" 
                      rel="noopener"
                      className="mt-4 inline-block bg-slate-900 text-white px-6 py-2 rounded-full text-sm font-bold"
                     >
                       Abrir en Google Maps
                     </a>
                  </div>
                </div>
                <img 
                  src="https://picsum.photos/seed/cusco-map/1200/800" 
                  className="w-full h-full object-cover opacity-30 pointer-events-none"
                  alt="Ubicación Cusco"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Row */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600">
                <i className="fas fa-shield-alt text-2xl"></i>
              </div>
              <h4 className="text-lg font-black text-slate-900 mb-3">Seguridad Sanitaria</h4>
              <p className="text-slate-600 text-sm">Productos 100% originales con registro sanitario de DIGEMID.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                <i className="fas fa-shipping-fast text-2xl"></i>
              </div>
              <h4 className="text-lg font-black text-slate-900 mb-3">Envío Veloz</h4>
              <p className="text-slate-600 text-sm">Despachos coordinados en menos de 2 horas para el radio urbano de Cusco.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6 text-amber-600">
                <i className="fas fa-qrcode text-2xl"></i>
              </div>
              <h4 className="text-lg font-black text-slate-900 mb-3">Pago Fácil</h4>
              <p className="text-slate-600 text-sm">Aceptamos Yape, Plin y efectivo contra entrega para tu comodidad.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <AIHealthAssistant />

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;
