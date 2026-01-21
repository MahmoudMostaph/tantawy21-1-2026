
import React from 'react';
import { Product } from '../types';
import { XMarkIcon, ArrowsRightLeftIcon, CheckCircleIcon, SparklesIcon, PlusIcon } from './Icons';

interface ComparisonModalProps {
  products: Product[];
  onClose: () => void;
  onRemove: (product: Product) => void;
}

const ComparisonModal: React.FC<ComparisonModalProps> = ({ products, onClose, onRemove }) => {
  const categoriesMap = {
    'slimming': 'تنحيف ورشاقة',
    'protein': 'منتجات البروتين والكربوهيدرات',
    'creatine': 'منتجات الكرياتين',
    'energy': 'مشروبات الطاقة',
    'vitamins': 'الفيتامينات',
    'accessories': 'الاكسسوارات',
    'snacks': 'الاسناكات',
    'athlete': 'منتجات رياضيين'
  };

  const getProductHighlights = (product: Product) => {
    const name = product.name.toLowerCase();
    const cat = product.category;
    
    if (cat === 'protein') {
      return ["بروتين معزول عالي الجودة", "مصدر طاقة نقي وسريع", "بناء عضلات صافية", "صفر سكر / لاكتوز"];
    }
    if (name.includes('carnitine') || name.includes('كارنتين')) {
      return ["تحويل الدهون إلى طاقة", "تركيز عالٍ 3500 ملجم", "خالي من السكر والسعرات", "تعزيز قوة التحمل"];
    }
    if (cat === 'creatine') {
      return ["زيادة القوة الانفجارية", "تحسين الأداء البدني", "زيادة حجم العضلات", "نقاء مضمون 100%"];
    }
    if (cat === 'energy') {
      return ["طاقة فورية ومستدامة", "تحسين التركيز الذهني", "صفر سكر وسعرات", "نكهات عالمية منعشة"];
    }
    if (cat === 'vitamins') {
      return ["دعم المناعة والصحة", "معادن وفيتامينات نادرة", "امتصاص حيوي عالي", "جودة طبية معتمدة"];
    }
    if (cat === 'snacks') {
      return ["بروتين عالي للسناك", "بديل صحي للحلويات", "قليل السعرات الحرارية", "طعم لذيذ جداً"];
    }
    return ["جودة عالمية مضمونة", "نتائج ملموسة", "آمن للاستخدام", "قيمة غذائية عالية"];
  };

  return (
    <div className="fixed inset-0 bg-black/95 z-[120] flex items-center justify-center p-4 backdrop-blur-2xl animate-in fade-in duration-300" onClick={onClose}>
      <div 
        className="bg-gray-950 border border-white/10 w-full max-w-6xl max-h-[95vh] rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="p-8 border-b border-white/5 bg-slate-900/40 flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-5">
            <div className="bg-yellow-500 p-3 rounded-2xl text-black shadow-lg shadow-yellow-500/20">
              <ArrowsRightLeftIcon className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white">تحليل المقارنة الاحترافي</h2>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em] mt-2">Side-by-side technical specification</p>
            </div>
          </div>
          <button onClick={onClose} className="p-4 bg-white/5 hover:bg-red-500/20 hover:text-red-500 rounded-2xl transition-all border border-white/10">
            <XMarkIcon className="w-8 h-8" />
          </button>
        </header>

        <div className="flex-grow overflow-x-auto custom-scrollbar">
          <div className="min-w-[1000px] p-10">
            <div className="grid grid-cols-4 gap-8">
              <div className="col-span-1 flex flex-col justify-end pb-8 space-y-12">
                <div className="h-72 invisible">Image Spacer</div>
                <div className="text-xs font-black text-slate-500 uppercase tracking-widest border-b border-white/5 pb-4">التصنيف الرسمي</div>
                <div className="text-xs font-black text-slate-500 uppercase tracking-widest border-b border-white/5 pb-4">المزايا التقنية</div>
                <div className="text-xs font-black text-slate-500 uppercase tracking-widest border-b border-white/5 pb-4">القيمة الاستثمارية</div>
                <div className="text-xs font-black text-slate-500 uppercase tracking-widest border-b border-white/5 pb-4">حالة المستودع</div>
                <div className="text-xs font-black text-slate-500 uppercase tracking-widest border-b border-white/5 pb-4">الملخص الوظيفي</div>
              </div>

              {products.map(p => (
                <div key={p.id} className="col-span-1 flex flex-col space-y-12 relative group animate-in slide-in-from-bottom-5">
                  <button 
                    onClick={() => onRemove(p)}
                    className="absolute -top-4 -right-4 bg-red-600 text-white p-3 rounded-2xl shadow-2xl opacity-0 group-hover:opacity-100 transition-all z-20 hover:scale-110 active:scale-95"
                  >
                    <XMarkIcon className="w-5 h-5" />
                  </button>

                  <div className="h-72 bg-slate-900/50 rounded-[2.5rem] overflow-hidden border border-white/5 flex items-center justify-center p-6 shadow-inner relative">
                    <img src={p.imageUrl} className="max-h-full max-w-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:scale-110" alt={p.name} />
                    <div className="absolute top-4 right-4 bg-yellow-500/10 text-yellow-500 p-2 rounded-xl border border-yellow-500/20">
                        <SparklesIcon className="w-4 h-4" />
                    </div>
                  </div>
                  
                  <div className="font-black text-white text-xl border-b border-white/5 pb-4 line-clamp-1 group-hover:text-yellow-400 transition-colors" title={p.name}>{p.name}</div>
                  
                  <div className="text-sm font-bold text-gray-400 border-b border-white/5 pb-4">
                    {categoriesMap[p.category]}
                  </div>

                  <div className="border-b border-white/5 pb-4 space-y-3 min-h-[140px]">
                    {getProductHighlights(p).map((h, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-[11px] text-emerald-400 font-black">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-b border-white/5 pb-4">
                    <span className="text-3xl font-black text-yellow-500">{p.salePrice || p.price} <span className="text-xs">ريال</span></span>
                    {p.salePrice && (
                      <span className="text-sm text-gray-600 line-through mr-3 font-bold">{p.price} ريال</span>
                    )}
                  </div>

                  <div className="border-b border-white/5 pb-4 flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full shadow-[0_0_100px_rgba(0,0,0,0.5)] ${p.stock > 10 ? 'bg-green-500' : 'bg-orange-500'}`}></div>
                    <span className="text-sm font-black text-gray-300">{p.stock} قطعة متوفرة</span>
                  </div>

                  <div className="text-xs text-gray-500 leading-relaxed font-bold line-clamp-6 opacity-70">
                    {p.description}
                  </div>
                </div>
              ))}
              
              {[...Array(3 - products.length)].map((_, i) => (
                <div key={i} className="col-span-1 border-4 border-dashed border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center text-slate-700 p-10 group hover:border-white/10 transition-colors">
                   <div className="bg-white/5 p-8 rounded-full mb-6 group-hover:scale-110 transition-transform">
                      <PlusIcon className="w-12 h-12 opacity-10" />
                   </div>
                   <p className="font-black text-[10px] uppercase tracking-[0.3em]">بانتظار منتج آخر</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <footer className="p-8 border-t border-white/5 bg-slate-900/40 flex justify-center flex-shrink-0 gap-6">
          <button onClick={onClose} className="px-16 py-5 bg-white/5 hover:bg-white/10 rounded-2xl font-black text-white transition-all border border-white/10 active:scale-95">
            إغلاق نافذة التحليل
          </button>
        </footer>
      </div>
    </div>
  );
};

export default ComparisonModal;
