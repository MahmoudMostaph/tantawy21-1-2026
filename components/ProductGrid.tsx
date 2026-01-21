import React, { useState, useMemo, useEffect } from 'react';
import { Product, ProductCategory } from '../types';
import ProductCard from './ProductCard';
import { MagnifyingGlassIcon, PlusIcon, AdjustmentsHorizontalIcon, ChevronDownIcon, SparklesIcon } from './Icons';

interface ProductGridProps {
  products: Product[];
  isAdmin: boolean;
  onEdit: (product: Product) => void;
  onDelete: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onAddNew: () => void;
  cart: Map<string, number>;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  isDevMode: boolean;
  onView: (product: Product) => void;
  comparisonList: Product[];
  onToggleCompare: (product: Product) => void;
}

type SortOption = 'newest' | 'price-low' | 'price-high' | 'name';

const ITEMS_PER_PAGE = 24;

const ProductGrid: React.FC<ProductGridProps> = ({ 
  products, isAdmin, onEdit, onDelete, onAddToCart, 
  onAddNew, cart, onUpdateQuantity, isDevMode, onView,
  comparisonList, onToggleCompare
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const categoryOptions: { value: ProductCategory | 'all'; label: string }[] = [
    { value: 'all', label: 'الكل' },
    { value: 'protein', label: 'البروتين' },
    { value: 'slimming', label: 'التنحيف' },
    { value: 'creatine', label: 'الكرياتين' },
    { value: 'energy', label: 'الطاقة' },
    { value: 'vitamins', label: 'الفيتامينات' },
    { value: 'accessories', label: 'الاكسسوارات' },
    { value: 'snacks', label: 'الاسناكات' },
  ];

  const filteredAndSortedProducts = useMemo(() => {
    let result = products.filter(product => {
      const term = searchTerm.toLowerCase().trim();
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = !term || 
                            product.name.toLowerCase().includes(term) || 
                            product.description.toLowerCase().includes(term) ||
                            (product.flavor && product.flavor.toLowerCase().includes(term));
      return matchesCategory && matchesSearch;
    });

    result.sort((a, b) => {
      const priceA = a.salePrice || a.price;
      const priceB = b.salePrice || b.price;
      switch (sortBy) {
        case 'price-low': return priceA - priceB;
        case 'price-high': return priceB - priceA;
        case 'name': return a.name.localeCompare(b.name, 'ar');
        case 'newest': default: return 0; 
      }
    });
    return result;
  }, [products, searchTerm, selectedCategory, sortBy]);

  // منطق تجميع المتغيرات: عرض منتج واحد لكل مجموعة
  const displayProducts = useMemo(() => {
    const seenGroups = new Set();
    const uniqueList: Product[] = [];
    
    filteredAndSortedProducts.forEach(p => {
      if (!p.variantGroupId) {
        uniqueList.push(p);
      } else if (!seenGroups.has(p.variantGroupId)) {
        seenGroups.add(p.variantGroupId);
        uniqueList.push(p);
      }
    });
    
    return uniqueList;
  }, [filteredAndSortedProducts]);

  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [searchTerm, selectedCategory, sortBy]);

  const displayedProducts = displayProducts.slice(0, visibleCount);
  const hasMore = visibleCount < displayProducts.length;

  return (
    <section id="products" className="py-8 md:py-24 bg-gray-950 min-h-screen">
      <div className="container mx-auto px-2 md:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-6 px-2">
            <div className="text-right w-full">
                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4">
                  <div className="bg-yellow-500 p-1.5 md:p-2 rounded-lg md:rounded-xl shadow-lg shadow-yellow-500/20">
                    <SparklesIcon className="w-4 h-4 md:w-5 md:h-5 text-black" />
                  </div>
                  <h2 className="text-2xl md:text-4xl font-black text-white tracking-tighter">المجموعة الكاملة</h2>
                </div>
                <div className="h-1 w-16 md:w-24 bg-yellow-500 rounded-full mb-3"></div>
                <p className="text-gray-500 text-xs md:text-base font-medium max-w-md">أفضل مكملات العالم بين يديك في تبوك.</p>
            </div>
            
            {isDevMode && isAdmin && (
                <button
                    onClick={onAddNew}
                    className="w-full md:w-auto flex justify-center items-center space-x-2 rtl:space-x-reverse bg-yellow-500 text-gray-950 font-black py-3.5 px-6 rounded-xl shadow-xl transition-all active:scale-95 group"
                >
                    <PlusIcon className="w-5 h-5" />
                    <span>إضافة منتج</span>
                </button>
            )}
        </div>

        <div className="mb-6 md:mb-8 flex flex-col gap-3 p-3 md:p-6 bg-slate-900/40 rounded-[1.5rem] md:rounded-[2.5rem] border border-white/5 backdrop-blur-xl">
            <div className="relative">
                <input
                    type="text"
                    placeholder="ابحث عن مكمل أو نكهة..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-black/40 border-2 border-white/5 text-white rounded-xl md:rounded-[1.5rem] py-3 md:py-4 pl-10 pr-12 focus:outline-none focus:border-yellow-500/50 transition-all font-bold placeholder-gray-600 text-sm"
                />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <MagnifyingGlassIcon className="w-5 h-5 text-gray-600" />
                </div>
            </div>

            <div className="flex gap-2">
                <div className="relative flex-grow">
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="w-full appearance-none bg-black/40 border-2 border-white/5 text-white rounded-xl py-3 px-4 pr-10 focus:outline-none focus:border-yellow-500/50 cursor-pointer font-bold text-xs"
                    >
                        <option value="newest">الأحدث</option>
                        <option value="price-low">الأقل سعراً</option>
                        <option value="price-high">الأعلى سعراً</option>
                        <option value="name">أبجدياً</option>
                    </select>
                    <AdjustmentsHorizontalIcon className="absolute left-3 top-3 w-4 h-4 text-gray-600 pointer-events-none" />
                </div>
            </div>
        </div>

        <div className="sticky top-[68px] z-30 mb-8 -mx-2 px-2 py-3 bg-gray-950/80 backdrop-blur-md overflow-x-auto no-scrollbar flex gap-2">
            {categoryOptions.map((cat) => (
                <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`whitespace-nowrap px-6 py-2.5 rounded-full font-black text-xs transition-all border-2 ${
                        selectedCategory === cat.value 
                        ? 'bg-yellow-500 border-yellow-400 text-black shadow-lg shadow-yellow-500/20' 
                        : 'bg-white/5 border-white/5 text-gray-500 hover:text-white'
                    }`}
                >
                    {cat.label}
                </button>
            ))}
        </div>

        {displayedProducts.length > 0 ? (
           <>
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-8">
                {displayedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    allProducts={products} // تمرير القائمة كاملة للبحث عن المتغيرات
                    isAdmin={isAdmin}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onAddToCart={onAddToCart}
                    quantity={cart.get(product.id) || 0}
                    onUpdateQuantity={onUpdateQuantity}
                    isDevMode={isDevMode}
                    onView={onView}
                    isCompared={!!comparisonList.find(p => p.id === product.id)}
                    onToggleCompare={() => onToggleCompare(product)}
                  />
                ))}
              </div>

              {hasMore && (
                <div className="mt-12 md:mt-20 flex flex-col items-center">
                    <button
                        onClick={() => setVisibleCount(prev => prev + ITEMS_PER_PAGE)}
                        className="w-full md:w-auto group flex flex-col items-center gap-4 transition-all active:scale-95 px-4"
                    >
                        <div className="w-full md:w-72 h-14 md:h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-yellow-500 group-hover:border-yellow-400 transition-all">
                             <span className="text-xs md:sm font-black text-gray-400 group-hover:text-gray-950 ml-3">عرض المزيد ({displayProducts.length - visibleCount})</span>
                             <ChevronDownIcon className="w-5 h-5 text-gray-400 group-hover:text-gray-950" />
                        </div>
                    </button>
                </div>
              )}
            </>
        ) : (
            <div className="text-center py-24 bg-slate-900/20 rounded-[2rem] border border-dashed border-white/10 mx-2">
                <MagnifyingGlassIcon className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                <h3 className="text-xl font-black text-white mb-2">لا توجد نتائج</h3>
                <button 
                  onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
                  className="mt-4 px-6 py-2 bg-white/5 text-white font-bold rounded-xl border border-white/10"
                >
                    مسح البحث
                </button>
            </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;