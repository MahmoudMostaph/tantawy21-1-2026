
import React, { useState, useEffect, useMemo } from 'react';
import { Product, SiteSettings, DiscountCode, BlogPost } from '../types';
import { 
  XMarkIcon, ChartBarIcon, ShoppingCartIcon, ArrowDownTrayIcon, 
  SparklesIcon, TrashIcon, TagIcon, FireIcon, PencilIcon,
  CheckIcon, MagnifyingGlassIcon, AdjustmentsHorizontalIcon,
  ArchiveBoxIcon, BrainIcon, PaperAirplaneIcon, ArrowPathIcon, 
  PhotoIcon, CodeBracketIcon, GlobeAltIcon, PlusIcon
} from './Icons';
import { GoogleGenAI } from '@google/genai';

interface DashboardProps {
  onClose: () => void;
  stats: {
    productCount: number;
    blogCount: number;
    products: Product[];
    blogPosts: BlogPost[];
  };
  onExport: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
  settings: SiteSettings;
  onSaveSettings: (settings: SiteSettings) => void;
  hasUnsavedChanges: boolean;
  onDiscardChanges: () => void;
  discountCodes: DiscountCode[];
  onUpdateDiscounts: (codes: DiscountCode[]) => void;
  onDeleteDiscount: (id: string) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  onClose, stats, onExport, onImport, settings, 
  onSaveSettings, hasUnsavedChanges, onDiscardChanges, 
  discountCodes, onUpdateDiscounts, onDeleteDiscount,
  onEditProduct, onDeleteProduct
}) => {
    const [activeTab, setActiveTab] = useState<'overview' | 'inventory' | 'assistant' | 'discounts' | 'settings' | 'publish'>('overview');
    const [tempSettings, setTempSettings] = useState<SiteSettings>(settings);
    const [newDiscount, setNewDiscount] = useState({ code: '', type: 'percentage' as 'percentage' | 'fixed', value: '' });
    const [invSearch, setInvSearch] = useState('');
    const [invCategory, setInvCategory] = useState<string>('all');
    const [showCodeGenerator, setShowCodeGenerator] = useState(false);
    
    const [aiChat, setAiChat] = useState<{role: 'user' | 'model', content: string}[]>([]);
    const [aiInput, setAiInput] = useState('');
    const [isAiLoading, setIsAiLoading] = useState(false);

    useEffect(() => {
        setTempSettings(settings);
    }, [settings]);

    const generateConstantsCode = () => {
        return `import { Product, BlogPost, DiscountCode } from './types';

export const CONTACT_WHATSAPP = '966580154064';
export const ADMIN_PASSWORD = '01146554181';

export const INITIAL_PRODUCTS: Product[] = ${JSON.stringify(stats.products, null, 4)};

export const INITIAL_BLOG_POSTS: BlogPost[] = ${JSON.stringify(stats.blogPosts, null, 4)};

export const INITIAL_DISCOUNTS: DiscountCode[] = ${JSON.stringify(discountCodes, null, 4)};`;
    };

    const handleAddDiscount = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newDiscount.code || !newDiscount.value) return;
        const code: DiscountCode = {
            id: `disc_${Date.now()}`,
            code: newDiscount.code,
            type: newDiscount.type,
            value: Number(newDiscount.value),
            isActive: true
        };
        onUpdateDiscounts([...discountCodes, code]);
        setNewDiscount({ code: '', type: 'percentage', value: '' });
    };

    const handleAdminAiQuery = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!aiInput.trim() || isAiLoading) return;
        const userMsg = { role: 'user' as const, content: aiInput };
        setAiChat(prev => [...prev, userMsg]);
        setAiInput('');
        setIsAiLoading(true);
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const inventoryContext = stats.products
              .slice(0, 30)
              .map(p => `- ${p.name}: مخزون ${p.stock}, سعر ${p.salePrice || p.price}`)
              .join('\n');
            const response = await ai.models.generateContent({
                model: 'gemini-3-pro-preview',
                contents: [
                    ...aiChat.slice(-4).map(m => ({ role: m.role, parts: [{ text: m.content }] })),
                    { role: 'user', parts: [{ text: aiInput }] }
                ] as any,
                config: {
                    systemInstruction: `أنت المساعد الإداري الذكي لمركز 'حلم الوزن'. حلل البيانات: \n${inventoryContext}\nتحدث باحترافية.`
                }
            });
            setAiChat(prev => [...prev, { role: 'model', content: response.text || 'لم أستطع التحليل.' }]);
        } catch {
            setAiChat(prev => [...prev, { role: 'model', content: 'خطأ في الاتصال بالذكاء الاصطناعي.' }]);
        } finally {
            setIsAiLoading(false);
        }
    };

    const filteredInventory = useMemo(() => {
        return stats.products.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(invSearch.toLowerCase());
            const matchesCat = invCategory === 'all' || p.category === invCategory;
            return matchesSearch && matchesCat;
        });
    }, [stats.products, invSearch, invCategory]);

    const tabs = [
      { id: 'overview', label: 'الرؤية العامة', icon: <ChartBarIcon className="w-5 h-5"/> },
      { id: 'inventory', label: 'المخزون', icon: <ArchiveBoxIcon className="w-5 h-5"/> },
      { id: 'assistant', label: 'مستشار AI', icon: <BrainIcon className="w-5 h-5"/> },
      { id: 'discounts', label: 'العروض', icon: <TagIcon className="w-5 h-5"/> },
      { id: 'settings', label: 'الإعدادات', icon: <AdjustmentsHorizontalIcon className="w-5 h-5"/> },
      { id: 'publish', label: 'النشر', icon: <FireIcon className="w-5 h-5"/> },
    ];

    return (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-3xl z-[200] flex items-center justify-center p-0 md:p-6 animate-in fade-in duration-500 overflow-hidden">
            <div className="bg-[#0f172a] border border-white/10 w-full max-w-[1400px] h-full md:h-[90vh] md:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row relative">
                
                {/* Modern Sidebar */}
                <aside className="w-full md:w-72 bg-slate-900/40 border-b md:border-b-0 md:border-l border-white/5 p-8 flex flex-col gap-10 overflow-y-auto no-scrollbar shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-yellow-500 rounded-2xl flex items-center justify-center text-slate-950 shadow-xl shadow-yellow-500/20">
                            <BrainIcon className="w-7 h-7 font-black"/>
                        </div>
                        <div>
                            <h2 className="text-lg font-black text-white tracking-tight">لوحة الإدارة</h2>
                            <p className="text-[9px] text-yellow-500 font-bold uppercase tracking-[0.2em]">Hulum Admin</p>
                        </div>
                    </div>

                    <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-hide">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as any)}
                                className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all whitespace-nowrap text-xs font-black ${activeTab === tab.id ? 'bg-yellow-500 text-slate-950 shadow-lg' : 'text-slate-500 hover:bg-white/5 hover:text-white'}`}
                            >
                                <span className="flex-shrink-0">{tab.icon}</span>
                                <span className="flex-grow text-right">{tab.label}</span>
                            </button>
                        ))}
                    </nav>

                    <div className="mt-auto hidden md:block pt-6 border-t border-white/5">
                        <button 
                            onClick={onDiscardChanges}
                            className="flex items-center justify-center gap-2 w-full py-3 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-xl text-[10px] font-black transition-all border border-red-500/10"
                        >
                            <ArrowPathIcon className="w-4 h-4" />
                            إعادة ضبط البيانات
                        </button>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-grow flex flex-col min-w-0 bg-slate-950/20 overflow-hidden">
                    <header className="px-8 py-6 flex justify-between items-center bg-slate-900/20 border-b border-white/5 shrink-0">
                        <div>
                            <h3 className="text-xl font-black text-white">{tabs.find(t => t.id === activeTab)?.label}</h3>
                        </div>
                        <div className="flex gap-3">
                            <button onClick={onClose} className="p-2.5 bg-white/5 hover:bg-red-500/20 hover:text-red-500 rounded-xl transition-all border border-white/5">
                                <XMarkIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </header>

                    <div className="flex-grow p-6 md:p-8 overflow-y-auto custom-scrollbar">
                        {/* OVERVIEW */}
                        {activeTab === 'overview' && (
                            <div className="space-y-8 animate-in fade-in duration-700">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20 p-8 rounded-[2.5rem] relative group">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">إجمالي المنتجات</p>
                                        <h4 className="text-5xl font-black text-white mt-3">{stats.productCount}</h4>
                                        <ArchiveBoxIcon className="absolute bottom-4 left-4 w-12 h-12 text-blue-500/10 group-hover:scale-110 transition-transform"/>
                                    </div>
                                    <div className="bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 p-8 rounded-[2.5rem] relative group">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">أكواد النشطة</p>
                                        <h4 className="text-5xl font-black text-white mt-3">{discountCodes.length}</h4>
                                        <TagIcon className="absolute bottom-4 left-4 w-12 h-12 text-emerald-500/10 group-hover:scale-110 transition-transform"/>
                                    </div>
                                    <div className="bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/20 p-8 rounded-[2.5rem] relative group">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">نقص المخزون</p>
                                        <h4 className="text-5xl font-black text-white mt-3">{stats.products.filter(p => p.stock < 5).length}</h4>
                                        <FireIcon className="absolute bottom-4 left-4 w-12 h-12 text-orange-500/10 group-hover:scale-110 transition-transform"/>
                                    </div>
                                </div>
                                <div className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8">
                                    <h4 className="text-lg font-black text-white mb-6 flex items-center gap-2">
                                        <ArchiveBoxIcon className="w-5 h-5 text-yellow-500"/> المنتجات التي شارفت على الانتهاء
                                    </h4>
                                    <div className="space-y-3">
                                        {stats.products.filter(p => p.stock < 10).slice(0, 5).map((p) => (
                                            <div key={p.id} className="flex items-center gap-4 p-4 bg-black/40 rounded-2xl border border-white/5">
                                                <img src={p.imageUrl} className="w-12 h-12 rounded-xl object-cover" alt="" />
                                                <div className="flex-grow"><p className="text-sm font-bold text-white">{p.name}</p></div>
                                                <div className={`px-3 py-1 rounded-full text-[10px] font-black ${p.stock <= 0 ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'}`}>
                                                    {p.stock <= 0 ? 'نفد' : `${p.stock} قطعة`}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* INVENTORY */}
                        {activeTab === 'inventory' && (
                            <div className="space-y-6 animate-in fade-in">
                                <div className="flex flex-col md:flex-row gap-4">
                                    <div className="relative flex-grow">
                                        <input type="text" placeholder="بحث في المنتجات..." value={invSearch} onChange={e => setInvSearch(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-sm text-white focus:border-yellow-500 outline-none transition-all" />
                                        <MagnifyingGlassIcon className="absolute right-4 top-4 w-5 h-5 text-slate-500" />
                                    </div>
                                    <select value={invCategory} onChange={e => setInvCategory(e.target.value)} className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white outline-none font-bold cursor-pointer">
                                        <option value="all">الكل</option>
                                        <option value="protein">بروتين</option>
                                        <option value="slimming">تنحيف</option>
                                        <option value="creatine">كرياتين</option>
                                    </select>
                                </div>
                                <div className="bg-white/5 border border-white/5 rounded-3xl overflow-hidden overflow-x-auto shadow-xl">
                                    <table className="w-full text-right border-collapse">
                                        <thead className="bg-slate-900/60 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5">
                                            <tr>
                                                <th className="px-6 py-5">المنتج</th>
                                                <th className="px-6 py-5 text-center">السعر</th>
                                                <th className="px-6 py-5 text-center">المخزون</th>
                                                <th className="px-6 py-5 text-left">إجراء</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {filteredInventory.map(p => (
                                                <tr key={p.id} className="hover:bg-white/5 transition-colors group">
                                                    <td className="px-6 py-4 flex items-center gap-4">
                                                        <img src={p.imageUrl} className="w-10 h-10 rounded-lg object-cover bg-black" alt="" />
                                                        <div className="text-sm font-bold text-white truncate max-w-[200px]">{p.name}</div>
                                                    </td>
                                                    <td className="px-6 py-4 text-center font-bold text-yellow-500 text-sm">{p.salePrice || p.price} ريال</td>
                                                    <td className={`px-6 py-4 text-center font-bold text-sm ${p.stock < 5 ? 'text-red-400' : 'text-emerald-400'}`}>{p.stock}</td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button onClick={() => onEditProduct(p)} className="p-2 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition-all"><PencilIcon className="w-4 h-4"/></button>
                                                            <button onClick={() => onDeleteProduct(p.id)} className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all"><TrashIcon className="w-4 h-4"/></button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* DISCOUNTS */}
                        {activeTab === 'discounts' && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in">
                                <div className="bg-white/5 border border-white/5 p-8 rounded-[2.5rem]">
                                    <h4 className="text-lg font-black text-white mb-6 flex items-center gap-2">
                                        <PlusIcon className="w-5 h-5 text-emerald-500"/> إضافة كوبون جديد
                                    </h4>
                                    <form onSubmit={handleAddDiscount} className="space-y-5">
                                        <div>
                                            <label className="text-[10px] font-black text-slate-500 uppercase block mb-2">الكود</label>
                                            <input type="text" placeholder="HULUM2025" value={newDiscount.code} onChange={e => setNewDiscount({...newDiscount, code: e.target.value.toUpperCase()})} className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-white font-black text-lg outline-none focus:border-emerald-500" required />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-[10px] font-black text-slate-500 block mb-2">النوع</label>
                                                <select value={newDiscount.type} onChange={e => setNewDiscount({...newDiscount, type: e.target.value as any})} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white outline-none font-bold">
                                                    <option value="percentage">نسبة %</option>
                                                    <option value="fixed">مبلغ ثابت</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="text-[10px] font-black text-slate-500 block mb-2">القيمة</label>
                                                <input type="number" value={newDiscount.value} onChange={e => setNewDiscount({...newDiscount, value: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-white font-bold outline-none focus:border-emerald-500" required />
                                            </div>
                                        </div>
                                        <button type="submit" className="w-full py-4 bg-emerald-500 text-slate-950 rounded-xl font-black text-sm hover:bg-emerald-400 transition-all shadow-lg">تفعيل الكود</button>
                                    </form>
                                </div>
                                <div className="bg-white/5 border border-white/5 p-8 rounded-[2.5rem] space-y-4">
                                    <h4 className="text-lg font-black text-white mb-4 flex items-center gap-2">
                                        <TagIcon className="w-5 h-5 text-emerald-500"/> الأكواد النشطة
                                    </h4>
                                    {discountCodes.map(code => (
                                        <div key={code.id} className="p-5 bg-black/40 border border-white/5 rounded-2xl flex justify-between items-center group">
                                            <div>
                                                <p className="text-xl font-black text-emerald-400 tracking-tight uppercase">{code.code}</p>
                                                <p className="text-[10px] text-slate-500 font-bold mt-1">
                                                  خصم {code.value}{code.type === 'percentage' ? '%' : ' ريال'}
                                                </p>
                                            </div>
                                            <button onClick={() => onDeleteDiscount(code.id)} className="p-2 text-slate-600 hover:text-red-500 rounded-lg hover:bg-red-500/10 transition-all"><TrashIcon className="w-5 h-5"/></button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* PUBLISH */}
                        {activeTab === 'publish' && (
                            <div className="h-full flex flex-col justify-center items-center py-10">
                                <div className={`w-full max-w-2xl p-12 rounded-[3rem] border-2 text-center transition-all ${hasUnsavedChanges ? 'bg-orange-500/5 border-orange-500/20' : 'bg-emerald-500/5 border-emerald-500/20'}`}>
                                    <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center shadow-2xl mb-8 ${hasUnsavedChanges ? 'bg-orange-500 text-white animate-pulse' : 'bg-emerald-500 text-white'}`}>
                                        {hasUnsavedChanges ? <FireIcon className="w-12 h-12" /> : <CheckIcon className="w-12 h-12" />}
                                    </div>
                                    <h3 className={`text-3xl font-black mb-4 ${hasUnsavedChanges ? 'text-orange-500' : 'text-emerald-500'}`}>
                                        {hasUnsavedChanges ? 'تعديلات معلقة' : 'النظام متزامن'}
                                    </h3>
                                    <p className="text-slate-400 text-sm font-bold mb-10 leading-relaxed">
                                        {hasUnsavedChanges 
                                            ? 'لديك تغييرات لم يتم حفظها في ملف المشروع الدائم. قم باستخراج الكود المحدث الآن لتثبيت التغييرات.' 
                                            : 'لا توجد بيانات معلقة حالياً. المتجر يعمل بآخر نسخة ثابتة.'}
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <button 
                                          onClick={() => setShowCodeGenerator(true)} 
                                          disabled={!hasUnsavedChanges}
                                          className={`px-10 py-4 rounded-2xl font-black text-base transition-all ${hasUnsavedChanges ? 'bg-orange-500 text-white shadow-xl hover:scale-105' : 'bg-white/5 text-slate-700 cursor-not-allowed'}`}
                                        >
                                          استخراج كود CONSTANTS
                                        </button>
                                        <button onClick={onExport} className="px-10 py-4 bg-white/5 border border-white/10 rounded-2xl font-black text-base text-white hover:bg-white/10 transition-all">تصدير ملف JSON</button>
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        {/* SETTINGS */}
                        {activeTab === 'settings' && (
                            <div className="bg-white/5 border border-white/5 p-10 rounded-[3rem] animate-in fade-in">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-6">
                                        <div>
                                            <label className="text-[10px] font-black text-slate-500 uppercase block mb-2">عنوان المتجر</label>
                                            <input type="text" value={tempSettings.heroTitle} onChange={e => setTempSettings({...tempSettings, heroTitle: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-white font-bold outline-none focus:border-yellow-500" />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black text-slate-500 uppercase block mb-2">الوصف الترحيبي</label>
                                            <textarea rows={3} value={tempSettings.heroSubtitle} onChange={e => setTempSettings({...tempSettings, heroSubtitle: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-white font-bold outline-none focus:border-yellow-500 resize-none" />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black text-slate-500 uppercase block mb-2">رابط الشعار</label>
                                            <input type="text" value={tempSettings.logoUrl || ''} onChange={e => setTempSettings({...tempSettings, logoUrl: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-sm text-white outline-none focus:border-yellow-500" />
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="bg-blue-600/5 border border-blue-500/10 p-6 rounded-2xl">
                                            <div className="flex justify-between items-center mb-4">
                                                <h5 className="text-sm font-black text-white flex items-center gap-2"><BrainIcon className="w-5 h-5"/> تفعيل المساعد الذكي</h5>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input type="checkbox" checked={tempSettings.isAiAssistantEnabled} onChange={e => setTempSettings({...tempSettings, isAiAssistantEnabled: e.target.checked})} className="sr-only peer" />
                                                    <div className="w-11 h-6 bg-slate-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                                </label>
                                            </div>
                                            <p className="text-[10px] text-slate-500 font-bold leading-relaxed">سيظهر للعملاء زر "كابتن حلم" لمساعدتهم في اختيار المكملات المناسبة بناءً على الذكاء الاصطناعي.</p>
                                        </div>
                                        <button onClick={() => onSaveSettings(tempSettings)} className="w-full py-5 bg-yellow-500 text-slate-950 rounded-[1.5rem] font-black text-lg shadow-xl shadow-yellow-500/20 hover:scale-[1.02] transition-all">حفظ الإعدادات</button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            {/* Code Generator Overlay */}
            {showCodeGenerator && (
                <div className="fixed inset-0 bg-black/98 z-[300] flex items-center justify-center p-6 backdrop-blur-3xl animate-in fade-in duration-300">
                    <div className="bg-[#0f172a] border border-white/10 w-full max-w-4xl h-[80vh] rounded-[2.5rem] p-10 flex flex-col shadow-2xl">
                        <div className="flex justify-between items-center mb-8">
                            <h4 className="text-2xl font-black text-white flex items-center gap-3"><CodeBracketIcon className="w-6 h-6 text-blue-500"/> محتوى ملف constants.ts المحدث</h4>
                            <button onClick={() => setShowCodeGenerator(false)} className="p-2 bg-white/5 hover:bg-red-500/20 hover:text-red-500 rounded-xl transition-all"><XMarkIcon className="w-6 h-6"/></button>
                        </div>
                        <div className="flex-grow bg-black/50 rounded-2xl p-6 border border-white/5 overflow-hidden flex flex-col mb-8">
                            <textarea readOnly value={generateConstantsCode()} className="w-full flex-grow bg-transparent text-[11px] font-mono text-emerald-400 focus:outline-none custom-scrollbar resize-none" dir="ltr" />
                        </div>
                        <div className="flex justify-end gap-4">
                            <button 
                                onClick={() => { navigator.clipboard.writeText(generateConstantsCode()); alert('تم نسخ الكود بنجاح!'); }}
                                className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-base hover:bg-blue-500 transition-all shadow-lg active:scale-95"
                            >
                                نسخ الكود المحدث
                            </button>
                            <button onClick={() => setShowCodeGenerator(false)} className="bg-white/5 text-slate-400 px-8 py-4 rounded-2xl font-black text-base hover:bg-white/10 transition-all">إغلاق</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
