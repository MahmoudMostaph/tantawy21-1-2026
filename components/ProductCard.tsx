import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { PencilIcon, TrashIcon, ShoppingCartIcon, PlusIcon, MinusIcon, EyeIcon, ArrowsRightLeftIcon, CheckIcon, SparklesIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  allProducts: Product[]; // قائمة المنتجات كاملة للبحث عن المتغيرات
  isAdmin: boolean;
  onEdit: (product: Product) => void;
  onDelete: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  quantity: number;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  isDevMode: boolean;
  onView: (product: Product) => void;
  isCompared?: boolean;
  onToggleCompare?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product: initialProduct, allProducts, isAdmin, onEdit, onDelete, onAddToCart, 
  quantity: cartQuantity, onUpdateQuantity, isDevMode, onView,
  isCompared, onToggleCompare
}) => {
  // تتبع المنتج المختار حالياً من ضمن المجموعة
  const [selectedProduct, setSelectedProduct] = useState<Product>(initialProduct);

  // إيجاد كافة المتغيرات لنفس المجموعة
  const variants = allProducts.filter(p => p.variantGroupId && p.variantGroupId === selectedProduct.variantGroupId);
  const hasVariants = variants.length > 0;

  // استخراج النكهات والأحجام الفريدة
  const availableFlavors = Array.from(new Set(variants.map(v => v.flavor).filter(Boolean)));
  const availableSizes = Array.from(new Set(variants.map(v => v.size).filter(Boolean)));

  const handleVariantChange = (flavor?: string, size?: string) => {
    const targetFlavor = flavor || selectedProduct.flavor;
    const targetSize = size || selectedProduct.size;
    
    const match = variants.find(v => v.flavor === targetFlavor && v.size === targetSize);
    if (match) setSelectedProduct(match);
  };

  const hasSale = selectedProduct.salePrice && selectedProduct.salePrice < selectedProduct.price;
  const isOutOfStock = selectedProduct.stock <= 0;

  return (
    <div className={`group relative bg-gray-800 rounded-2xl shadow-lg overflow-hidden flex flex-col transition-all duration-500 border ${
      isCompared 
        ? 'ring-2 ring-yellow-500 border-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.2)] scale-[1.02] md:scale-[1.03]' 
        : 'border-white/5 hover:border-white/10'
    } ${isOutOfStock ? 'opacity-80' : ''}`}>
      
      {isCompared && (
        <div className="absolute top-3 left-10 z-30 bg-yellow-500 text-black px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-tighter animate-in fade-in slide-in-from-left-2 duration-300 shadow-lg">
          مختار للمقارنة
        </div>
      )}

      <div className="relative aspect-square overflow-hidden bg-gray-900 flex items-center justify-center cursor-pointer" onClick={() => onView(selectedProduct)}>
        <img
          src={selectedProduct.imageUrl}
          alt={selectedProduct.name}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${isOutOfStock ? 'grayscale' : ''} ${isCompared ? 'brightness-110' : ''}`}
        />
        
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-2">
              <span className="bg-red-600 text-white px-2 py-1 rounded-lg font-black text-[10px] text-center uppercase">نفد من المخزون</span>
          </div>
        )}

        {hasSale && !isOutOfStock && (
           <div className="absolute top-2 right-2 bg-red-600 text-white text-[8px] md:text-[10px] font-black px-2 py-1 rounded-lg shadow-xl z-10 animate-pulse uppercase">
              خصم حلم
           </div>
        )}

        {!isOutOfStock && onToggleCompare && (
          <button 
            onClick={(e) => { e.stopPropagation(); onToggleCompare(); }}
            className={`absolute top-2 left-2 z-20 p-2 rounded-full border transition-all duration-300 active:scale-75 ${
              isCompared 
                ? 'bg-yellow-500 border-yellow-400 text-black shadow-lg scale-110 animate-pulse' 
                : 'bg-black/40 border-white/10 text-white/50 hover:bg-black/60 hover:text-white'
            }`}
          >
            {isCompared ? <CheckIcon className="w-3.5 h-3.5" /> : <ArrowsRightLeftIcon className="w-3.5 h-3.5" />}
          </button>
        )}

        {isAdmin && isDevMode && (
          <div className="absolute bottom-2 right-2 flex gap-1.5 z-20">
             <button onClick={(e) => { e.stopPropagation(); onEdit(selectedProduct); }} className="p-2 bg-blue-600 text-white rounded-lg shadow-lg hover:scale-110 transition-transform"><PencilIcon className="w-4 h-4" /></button>
          </div>
        )}
      </div>

      <div className={`p-3 md:p-5 flex flex-col flex-grow transition-colors duration-300 ${isCompared ? 'bg-yellow-500/5' : ''}`}>
        <div className="flex-grow mb-3 cursor-pointer" onClick={() => onView(selectedProduct)}>
          <h3 className="text-[13px] md:text-lg font-black text-white leading-tight mb-1 line-clamp-1 group-hover:text-yellow-400 transition-colors">
            {selectedProduct.name} {selectedProduct.flavor ? `- ${selectedProduct.flavor}` : ''}
          </h3>
          <p className="text-gray-500 text-[10px] md:text-xs line-clamp-1 opacity-70 font-medium">{selectedProduct.description}</p>
        </div>

        {/* واجهة اختيار المتغيرات */}
        {hasVariants && (
            <div className="mb-4 space-y-3">
                {availableFlavors.length > 1 && (
                    <div className="flex flex-wrap gap-1">
                        {availableFlavors.map(f => (
                            <button 
                                key={f} 
                                onClick={(e) => { e.stopPropagation(); handleVariantChange(f); }}
                                className={`px-2 py-1 rounded-md text-[9px] font-bold border transition-all ${selectedProduct.flavor === f ? 'bg-yellow-500 border-yellow-400 text-black' : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20'}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                )}
                {availableSizes.length > 1 && (
                    <div className="flex flex-wrap gap-1">
                        {availableSizes.map(s => (
                            <button 
                                key={s} 
                                onClick={(e) => { e.stopPropagation(); handleVariantChange(undefined, s); }}
                                className={`px-2 py-1 rounded-md text-[9px] font-bold border transition-all ${selectedProduct.size === s ? 'bg-white text-black border-white' : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20'}`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        )}
        
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline gap-1 md:gap-2">
            <span className={`text-sm md:text-xl font-black transition-colors ${isCompared ? 'text-yellow-400' : 'text-yellow-500'}`}>
              {selectedProduct.salePrice || selectedProduct.price} <span className="text-[9px] font-bold">ريال</span>
            </span>
            {hasSale && (
              <span className="text-[9px] md:text-xs text-gray-500 line-through font-bold">{selectedProduct.price}</span>
            )}
          </div>
          
          {cartQuantity === 0 ? (
            <button
              onClick={() => onAddToCart(selectedProduct.id)}
              disabled={isOutOfStock}
              className={`w-full flex items-center justify-center gap-2 font-black py-2.5 rounded-xl transition-all ${
                isOutOfStock 
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed' 
                : 'bg-yellow-500 hover:bg-yellow-400 text-gray-950 shadow-lg shadow-yellow-500/10 active:scale-95'
              }`}
            >
              <ShoppingCartIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span className="text-[11px] md:text-sm">{isOutOfStock ? 'نفد' : 'شراء'}</span>
            </button>
          ) : (
            <div className={`flex items-center justify-between rounded-xl p-1 border transition-colors ${
              isCompared ? 'bg-black/60 border-yellow-500/30' : 'bg-gray-900 border-white/5'
            }`}>
              <button 
                onClick={() => onUpdateQuantity(selectedProduct.id, Math.min(selectedProduct.stock, cartQuantity + 1))}
                disabled={cartQuantity >= selectedProduct.stock}
                className="p-1.5 rounded-lg text-white hover:bg-yellow-500 hover:text-black transition-all"
              >
                <PlusIcon className="w-3 h-3 md:w-4 md:h-4" />
              </button>
              <span className="text-xs md:text-sm font-black text-white">{cartQuantity}</span>
              <button 
                onClick={() => onUpdateQuantity(selectedProduct.id, cartQuantity - 1)}
                className="p-1.5 rounded-lg text-white hover:bg-red-500 transition-all"
              >
                <MinusIcon className="w-3 h-3 md:w-4 md:h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;