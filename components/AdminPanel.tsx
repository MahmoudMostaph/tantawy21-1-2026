
import React, { useState, useEffect } from 'react';
import { Product, ProductCategory } from '../types';
import { SparklesIcon, XMarkIcon, PhotoIcon } from './Icons';

interface AdminPanelProps {
  product: Product | null;
  onClose: () => void;
  onSave: (product: Omit<Product, 'id'> & { id?: string }) => void;
  onGenerateDescription: (productName: string) => Promise<string>;
  isGeneratingDescription: boolean;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ product, onClose, onSave, onGenerateDescription, isGeneratingDescription }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    imageUrl: '',
    price: '' as number | '',
    salePrice: '' as number | '',
    category: 'protein' as ProductCategory,
    stock: 0 as number | ''
  });

  const [imagePreview, setImagePreview] = useState('');
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        imageUrl: product.imageUrl,
        price: product.price,
        salePrice: product.salePrice || '',
        category: product.category,
        stock: product.stock
      });
      setImagePreview(product.imageUrl);
    }
  }, [product]);
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImagePreview(URL.createObjectURL(file));
      setIsProcessingImage(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
        setIsProcessingImage(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.price === '' || formData.name.trim() === '' || isProcessingImage) return;
    onSave({
      id: product?.id,
      ...formData,
      price: Number(formData.price),
      salePrice: formData.salePrice !== '' ? Number(formData.salePrice) : undefined,
      stock: Number(formData.stock) || 0,
    });
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-[250] flex items-center justify-center p-4 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-[#111827] w-full max-w-4xl max-h-[90vh] overflow-y-auto p-8 md:p-12 border border-white/10 rounded-[3rem] shadow-2xl relative">
        <header className="flex justify-between items-center mb-10 sticky top-0 bg-[#111827] z-10 pb-4 border-b border-white/5">
            <div>
                <h2 className="text-2xl md:text-4xl font-black text-white">{product ? 'تحديث المنتج' : 'إضافة منتج جديد'}</h2>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">تعديل مواصفات المستودع الرقمي</p>
            </div>
            <button onClick={onClose} className="p-3 bg-white/5 hover:bg-red-500/20 hover:text-red-500 rounded-2xl transition-all border border-white/5">
                <XMarkIcon className="w-6 h-6" />
            </button>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left Side: General Info */}
            <div className="space-y-8">
                <div>
                  <label className="text-[11px] font-black text-slate-500 mb-3 block uppercase tracking-widest">اسم المنتج الاحترافي</label>
                  <input
                    type="text" value={formData.name} onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full bg-black/40 border border-white/10 text-white rounded-2xl px-6 py-4 focus:border-yellow-500 outline-none font-bold text-lg"
                    placeholder="مثلاً: Whey Gold Standard 5lb"
                    required
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-3">
                     <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest">وصف المنتج التسويقي</label>
                     <button 
                      type="button" 
                      onClick={async () => handleChange('description', await onGenerateDescription(formData.name))}
                      disabled={isGeneratingDescription || !formData.name}
                      className="text-[10px] font-black bg-yellow-500/10 text-yellow-500 px-4 py-2 rounded-full border border-yellow-500/20 flex items-center gap-2 hover:bg-yellow-500 hover:text-black transition-all"
                     >
                       <SparklesIcon className="w-4 h-4"/>
                       {isGeneratingDescription ? 'جاري الصياغة...' : 'وصف بالذكاء الاصطناعي'}
                     </button>
                  </div>
                  <textarea
                    value={formData.description} onChange={(e) => handleChange('description', e.target.value)}
                    className="w-full bg-black/40 border border-white/10 text-white rounded-2xl px-6 py-5 focus:border-yellow-500 outline-none h-48 resize-none text-base leading-relaxed font-medium"
                    placeholder="اكتب تفاصيل المنتج هنا أو دع الذكاء الاصطناعي يقوم بذلك..."
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-[11px] font-black text-slate-500 mb-3 block uppercase tracking-widest">التصنيف الرسمي</label>
                      <select
                        value={formData.category} onChange={(e) => handleChange('category', e.target.value as ProductCategory)}
                        className="w-full bg-black/40 border border-white/10 text-white rounded-2xl px-6 py-4 outline-none font-black cursor-pointer hover:border-white/20 transition-all"
                      >
                        <option value="protein">البروتين</option>
                        <option value="slimming">التنحيف</option>
                        <option value="creatine">الكرياتين</option>
                        <option value="energy">الطاقة</option>
                        <option value="vitamins">الفيتامينات</option>
                        <option value="accessories">الاكسسوارات</option>
                        <option value="snacks">الاسناكات</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[11px] font-black text-slate-500 mb-3 block uppercase tracking-widest">المخزون المتوفر</label>
                      <input
                        type="number" value={formData.stock} onChange={(e) => handleChange('stock', e.target.value ? Number(e.target.value) : '')}
                        className="w-full bg-black/40 border border-white/10 text-white rounded-2xl px-6 py-4 outline-none font-black text-lg"
                        required min="0"
                      />
                    </div>
                </div>
            </div>

            {/* Right Side: Media & Pricing */}
            <div className="space-y-8">
                <div>
                  <label className="text-[11px] font-black text-slate-500 mb-3 block uppercase tracking-widest">صورة المنتج التعريفية</label>
                  <div className="relative aspect-square bg-black/40 border-2 border-white/5 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center cursor-pointer overflow-hidden group hover:border-yellow-500/50 transition-all">
                      {imagePreview ? (
                          <>
                            <img src={imagePreview} className="w-full h-full object-contain p-6" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                <span className="text-white font-black text-sm">تغيير الصورة</span>
                            </div>
                          </>
                      ) : (
                          <div className="text-center">
                            <div className="bg-white/5 p-8 rounded-full mb-4">
                                <PhotoIcon className="w-12 h-12 text-gray-700" />
                            </div>
                            <span className="text-[11px] font-black text-gray-500">انقر لرفع صورة عالية الدقة</span>
                          </div>
                      )}
                      <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-[11px] font-black text-slate-500 mb-3 block uppercase tracking-widest">السعر الأصلي</label>
                      <div className="relative">
                        <input
                            type="number" value={formData.price} onChange={(e) => handleChange('price', e.target.value ? Number(e.target.value) : '')}
                            className="w-full bg-black/40 border border-white/10 text-white rounded-2xl px-6 py-4 outline-none font-black text-2xl text-yellow-500"
                            required min="0"
                        />
                        <span className="absolute left-4 top-5 text-[10px] text-slate-500 font-bold">ريال</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-[11px] font-black text-slate-500 mb-3 block uppercase tracking-widest">سعر العرض (اختياري)</label>
                      <div className="relative">
                        <input
                            type="number" value={formData.salePrice} onChange={(e) => handleChange('salePrice', e.target.value ? Number(e.target.value) : '')}
                            className="w-full bg-black/40 border border-white/10 text-white rounded-2xl px-6 py-4 outline-none font-black text-2xl text-emerald-500"
                            min="0"
                        />
                        <span className="absolute left-4 top-5 text-[10px] text-slate-500 font-bold">ريال</span>
                      </div>
                    </div>
                </div>

                <div className="flex gap-4 pt-4">
                    <button type="button" onClick={onClose} className="flex-1 bg-white/5 py-5 rounded-[1.5rem] font-black text-slate-500 hover:bg-white/10 transition-all">إلغاء</button>
                    <button 
                        type="submit" 
                        disabled={isProcessingImage} 
                        className="flex-[2] bg-yellow-500 text-slate-950 py-5 rounded-[1.5rem] font-black text-xl shadow-2xl shadow-yellow-500/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                    >
                        {product ? 'تحديث البيانات' : 'حفظ المنتج الجديد'}
                    </button>
                </div>
            </div>
        </form>
      </div>
    </div>
  );
};

export default AdminPanel;
