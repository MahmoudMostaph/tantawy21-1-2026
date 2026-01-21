
import React, { useState, useEffect, useMemo } from 'react';
import { Product } from '../types';
// Import SparklesIcon from Icons
import { XMarkIcon, ShoppingCartIcon, PlusIcon, MinusIcon, SparklesIcon } from './Icons';

interface ProductDetailModalProps {
  product: Product;
  allProducts: Product[]; // نحتاج كل القائمة هنا أيضاً للبحث عن المتغيرات
  onClose: () => void;
  cart: Map<string, number>;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onViewProduct: (product: Product) => void;
  recommendations: Product[];
  isLoadingRecs: boolean;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ 
  product: initialProduct, 
  allProducts,
  onClose, 
  cart, 
  onUpdateQuantity,
  onViewProduct,
  recommendations,
  isLoadingRecs,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<Product>(initialProduct);
  
  const variants = useMemo(() => 
    allProducts.filter(p => p.variantGroupId && p.variantGroupId === selectedProduct.variantGroupId),
  [selectedProduct.variantGroupId, allProducts]);

  const availableFlavors = Array.from(new Set(variants.map(v => v.flavor).filter(Boolean)));
  const availableSizes = Array.from(new Set(variants.map(v => v.size).filter(Boolean)));

  const handleVariantChange = (flavor?: string, size?: string) => {
    const targetFlavor = flavor || selectedProduct.flavor;
    const targetSize = size || selectedProduct.size;
    const match = variants.find(v => v.flavor === targetFlavor && v.size === targetSize);
    if (match) setSelectedProduct(match);
  };

  const quantity = cart.get(selectedProduct.id) || 0;
  const isInCart = quantity > 0;
  const hasSale = selectedProduct.salePrice && selectedProduct.salePrice < selectedProduct.price;

  const categoryMap = {
      'athlete': 'منتجات رياضيين',
      'slimming': 'منتجات تنحيف',
      'protein': 'بروتين وضخامة',
      'creatine': 'كرياتين وأداء',
      'energy': 'طاقة وباور',
      'vitamins': 'فيتامينات وصحة',
      'accessories': 'اكسسوارات النادي',
      'snacks': 'سناكات صحية'
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[150] p-4" onClick={onClose}>
      <div 
        className="bg-gray-800 rounded-[2.5rem] shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-300"
        onClick={e => e.stopPropagation()}
      >
        <header className="p-6 flex justify-between items-center border-b border-gray-700 flex-shrink-0 bg-gray-900/50 backdrop-blur-md">
          <h2 className="text-xl font-black text-white truncate">تفاصيل المكمل</h2>
          <button onClick={onClose} className="p-3 rounded-2xl bg-white/5 hover:bg-red-500/20 hover:text-red-400 transition-all">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </header>

        <main className="flex-grow overflow-y-auto p-8 custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gray-900/50 rounded-[2.5rem] p-8 flex items-center justify-center border border-white/5 shadow-inner relative group">
              <img 
                src={selectedProduct.imageUrl} 
                alt={selectedProduct.name} 
                className="max-w-full max-h-[500px] object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
              />
              {hasSale && (
                <div className="absolute top-6 right-6 bg-red-600 text-white px-4 py-2 rounded-xl font-black text-sm shadow-xl">خصم حلم</div>
              )}
            </div>
            
            <div className="flex flex-col">
              <span className="bg-yellow-500/10 text-yellow-500 text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full self-start mb-6 border border-yellow-500/20">
                {categoryMap[selectedProduct.category] || selectedProduct.category}
              </span>
              
              <h1 className="text-4xl font-black text-white mb-4 leading-tight">
                {selectedProduct.name}
              </h1>

              {/* اختيار النكهة والحجم في التفاصيل */}
              {variants.length > 1 && (
                <div className="mb-8 space-y-6">
                  {availableFlavors.length > 1 && (
                    <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-3">اختر النكهة المفضلة</label>
                      <div className="flex flex-wrap gap-2">
                        {availableFlavors.map(f => (
                          <button 
                            key={f} 
                            onClick={() => handleVariantChange(f)}
                            className={`px-5 py-2.5 rounded-xl text-xs font-black border transition-all ${selectedProduct.flavor === f ? 'bg-yellow-500 border-yellow-400 text-black shadow-lg shadow-yellow-500/20' : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30'}`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {availableSizes.length > 1 && (
                    <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-3">اختر حجم العبوة</label>
                      <div className="flex flex-wrap gap-2">
                        {availableSizes.map(s => (
                          <button 
                            key={s} 
                            onClick={() => handleVariantChange(undefined, s)}
                            className={`px-5 py-2.5 rounded-xl text-xs font-black border transition-all ${selectedProduct.size === s ? 'bg-white text-black border-white shadow-lg' : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30'}`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="prose prose-invert max-w-none mb-10">
                <p className="text-gray-400 text-lg leading-relaxed">{selectedProduct.description}</p>
              </div>
              
              <div className="bg-gray-900/80 rounded-[2rem] p-8 border border-white/5 mt-auto shadow-xl">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div className="flex flex-col items-center sm:items-start gap-1">
                    <div className="flex items-baseline space-x-3 rtl:space-x-reverse">
                        <span className="text-4xl font-black text-yellow-500">{selectedProduct.salePrice || selectedProduct.price}</span>
                        <span className="text-sm font-bold text-gray-500 uppercase">ريال سعودي</span>
                    </div>
                    {hasSale && (
                      <span className="text-lg text-gray-500 line-through font-bold">{selectedProduct.price} ريال</span>
                    )}
                  </div>
                  
                  {!isInCart ? (
                    <button
                      onClick={() => onUpdateQuantity(selectedProduct.id, 1)}
                      disabled={selectedProduct.stock <= 0}
                      className="w-full sm:w-auto flex items-center justify-center space-x-3 rtl:space-x-reverse bg-yellow-500 hover:bg-yellow-400 text-gray-950 font-black py-5 px-10 rounded-2xl shadow-xl shadow-yellow-500/10 transition-all active:scale-95 disabled:opacity-50"
                    >
                      <ShoppingCartIcon className="w-6 h-6" />
                      <span className="text-lg">{selectedProduct.stock <= 0 ? 'نفد المخزون' : 'إضافة للسلة'}</span>
                    </button>
                  ) : (
                    <div className="flex items-center space-x-4 rtl:space-x-reverse bg-gray-800 rounded-2xl p-2 border border-white/5">
                      <button 
                        onClick={() => onUpdateQuantity(selectedProduct.id, quantity + 1)}
                        disabled={quantity >= selectedProduct.stock}
                        className="p-3 text-white hover:bg-yellow-500 hover:text-black rounded-xl transition-all disabled:opacity-30"
                      >
                        <PlusIcon className="w-6 h-6" />
                      </button>
                      <span className="px-4 text-2xl font-black text-white w-12 text-center">{quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(selectedProduct.id, quantity - 1)}
                        className="p-3 text-white hover:bg-red-500 hover:text-white rounded-xl transition-all"
                      >
                        <MinusIcon className="w-6 h-6" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 border-t border-white/5 pt-12">
            <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
               <SparklesIcon className="w-6 h-6 text-yellow-500" />
               مقترحات كابتن حلم
            </h3>
            {isLoadingRecs ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 animate-pulse">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="bg-gray-800/50 rounded-3xl h-32"></div>
                ))}
              </div>
            ) : recommendations.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {recommendations.map(rec => (
                  <button 
                    key={rec.id} 
                    onClick={() => onViewProduct(rec)}
                    className="bg-gray-900/40 hover:bg-gray-700/30 p-5 rounded-[2rem] flex items-center space-x-4 rtl:space-x-reverse transition-all border border-white/5 text-right w-full group"
                  >
                    <div className="w-20 h-20 bg-black/40 rounded-2xl flex-shrink-0 overflow-hidden p-2">
                        <img src={rec.imageUrl} alt={rec.name} className="w-full h-full object-contain transition-transform group-hover:scale-110" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="font-black text-white text-sm truncate mb-1">{rec.name}</h4>
                      <p className="text-xs text-yellow-500 font-bold">{rec.salePrice || rec.price} ريال</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
                <p className="text-gray-500 text-sm italic font-bold">لا توجد مقترحات بديلة حالياً.</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProductDetailModal;
