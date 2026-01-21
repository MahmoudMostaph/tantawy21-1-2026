
import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { Product, BlogPost, Notification, SiteSettings, DiscountCode } from './types';
import { INITIAL_PRODUCTS, ADMIN_PASSWORD, CONTACT_WHATSAPP, INITIAL_BLOG_POSTS, INITIAL_DISCOUNTS } from './constants';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import BlogSection from './components/BlogSection';
import BlogDetailModal from './components/BlogDetailModal';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import PasswordModal from './components/PasswordModal';
import AdminPanel from './components/AdminPanel';
import ShoppingCart from './components/ShoppingCart';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import NotificationCenter from './components/NotificationCenter';
import Dashboard from './components/Dashboard';
import ProductDetailModal from './components/ProductDetailModal';
import { CheckCircleIcon, InformationCircleIcon, FireIcon } from './components/Icons';
import { GoogleGenAI } from '@google/genai';
import Chatbot from './components/Chatbot';

const DEFAULT_SETTINGS: SiteSettings = {
  heroTitle: "مرحباً بكم في حلم الوزن والرشاقة",
  heroSubtitle: "وجهتكم الأولى للرشاقة والمكملات الرياضية في تبوك.",
  heroBannerText: "نضمن لكم أفضل النتائج مع برامجنا المتخصصة ومنتجاتنا الأصلية.",
  lastUpdated: Date.now(),
  isAiAssistantEnabled: true
};

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<'store' | 'blog'>('store');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [discountCodes, setDiscountCodes] = useState<DiscountCode[]>(INITIAL_DISCOUNTS);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<Map<string, number>>(new Map());
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{ id: string, type: 'product' | 'post' | 'discount' } | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [viewingPost, setViewingPost] = useState<BlogPost | null>(null);
  const [isGeneratingContent, setIsGeneratingContent] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const addNotification = useCallback((message: string, type: 'success' | 'info' = 'info') => {
    const id = Date.now();
    const icon = type === 'success' ? <CheckCircleIcon className="w-6 h-6 text-green-400" /> : <InformationCircleIcon className="w-6 h-6 text-blue-400" />;
    setNotifications(prev => [...prev, { id, message, type, icon }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 4000);
  }, []);

  const hideLoader = useCallback(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.style.opacity = '0';
      setTimeout(() => loader.remove(), 500);
    }
  }, []);

  const fetchServerData = useCallback(async (isHardReset = false) => {
    if (isHardReset) {
        localStorage.clear();
        setProducts(INITIAL_PRODUCTS);
        setBlogPosts(INITIAL_BLOG_POSTS);
        setDiscountCodes(INITIAL_DISCOUNTS);
        setHasUnsavedChanges(false);
    } else {
        const wasEditing = localStorage.getItem('hasUnsavedChanges') === 'true';
        if (wasEditing) {
            setHasUnsavedChanges(true);
            const localProducts = localStorage.getItem('products');
            if (localProducts) setProducts(JSON.parse(localProducts));
            hideLoader();
            return; 
        }
    }

    setIsSyncing(true);
    try {
      const response = await fetch(`site-data.json?t=${Date.now()}`);
      if (response.ok) {
        const data = await response.json();
        // دمج البيانات الذكي: نستخدم INITIAL_PRODUCTS كقاعدة ونضيف عليها ما في السيرفر
        if (data.products && data.products.length > 0) {
            const merged = [...INITIAL_PRODUCTS];
            data.products.forEach((sp: Product) => {
                const idx = merged.findIndex(ip => ip.id === sp.id);
                if (idx > -1) merged[idx] = sp; else merged.push(sp);
            });
            setProducts(merged);
        }
        if (data.blogPosts) setBlogPosts(data.blogPosts);
        if (data.settings) setSettings(data.settings);
        if (data.discountCodes) setDiscountCodes(data.discountCodes);
        
        if (isHardReset) addNotification('تمت استعادة القائمة الكاملة بنجاح.', 'success');
      }
    } catch (e) {
      console.error("Fetch error:", e);
    } finally {
      setIsSyncing(false);
      hideLoader();
    }
  }, [addNotification, hideLoader]);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('reset')) {
        fetchServerData(true);
    } else {
        fetchServerData(false);
    }
  }, [fetchServerData]);

  const handleSaveProduct = (updatedProduct: Omit<Product, 'id'> & { id?: string }) => {
    setHasUnsavedChanges(true);
    setProducts(prev => {
      let next;
      if (updatedProduct.id) {
        next = prev.map(p => p.id === updatedProduct.id ? { ...updatedProduct, id: updatedProduct.id! } : p);
      } else {
        next = [{ ...updatedProduct, id: Date.now().toString() }, ...prev];
      }
      localStorage.setItem('products', JSON.stringify(next));
      localStorage.setItem('hasUnsavedChanges', 'true');
      return next;
    });
    addNotification('تم الحفظ في المسودة.', 'success');
    setIsAdminPanelOpen(false);
  };

  const handleExportData = () => {
    const payload = { 
      settings: { ...settings, lastUpdated: Date.now() }, 
      products, 
      blogPosts, 
      discountCodes 
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'site-data.json';
    link.click();
    URL.revokeObjectURL(url);
    
    setHasUnsavedChanges(false);
    localStorage.removeItem('hasUnsavedChanges');
    addNotification('تم التصدير. ارفع الملف الآن.', 'success');
  };

  const cartCount = useMemo(() => Array.from(cart.values()).reduce((a: number, b: number) => a + b, 0), [cart]);

  return (
    <div className="bg-gray-950 text-white min-h-screen font-sans selection:bg-yellow-500 selection:text-black" dir="rtl">
      <NotificationCenter notifications={notifications} />
      
      {isAdmin && hasUnsavedChanges && (
        <div className="bg-orange-600 text-white text-center py-2 text-[11px] font-black sticky top-0 z-[100] shadow-2xl flex items-center justify-center gap-3 border-b border-orange-400/30">
          <FireIcon className="w-4 h-4 animate-pulse text-yellow-300" />
          <span>وضع المسودة: هناك تعديلات لم تنشر بعد.</span>
          <button onClick={() => setIsDashboardOpen(true)} className="bg-white text-orange-700 px-4 py-0.5 rounded-full hover:bg-yellow-100 transition-all font-bold">إدارة النشر</button>
        </div>
      )}

      <Header 
        onAdminClick={() => setIsPasswordModalOpen(true)} 
        isAdmin={isAdmin} 
        onLogout={() => { setIsAdmin(false); addNotification('تم تسجيل الخروج.'); }} 
        cartItemCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)} 
        visitorCount={0} 
        onDashboardClick={() => setIsDashboardOpen(true)} 
        isDevMode={true} 
        isSyncing={isSyncing} 
        logoUrl={settings.logoUrl}
        hasUnsavedChanges={hasUnsavedChanges}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      <main>
        <Hero title={settings.heroTitle} subtitle={settings.heroSubtitle} bannerText={settings.heroBannerText} />
        
        {activeView === 'store' ? (
          <ProductGrid 
            products={products} isAdmin={isAdmin} 
            onEdit={p => { setEditingProduct(p); setIsAdminPanelOpen(true); }} 
            onDelete={id => setItemToDelete({ id, type: 'product' })} 
            onAddToCart={id => {
               const p = products.find(x => x.id === id);
               const currentQty = cart.get(id) || 0;
               if(p && (currentQty < p.stock)) {
                 const n = new Map(cart); n.set(id, currentQty + 1); setCart(n);
               }
            }} 
            onAddNew={() => { setEditingProduct(null); setIsAdminPanelOpen(true); }} 
            cart={cart} onUpdateQuantity={(id, q) => {
              const n = new Map(cart); if(q<=0) n.delete(id); else n.set(id, q); setCart(n);
            }} 
            isDevMode={true} onView={setViewingProduct} 
            comparisonList={[]} onToggleCompare={() => {}}
          />
        ) : (
          <BlogSection posts={blogPosts} isAdmin={isAdmin} onEdit={() => {}} onDelete={id => setItemToDelete({id, type: 'post'})} onAddNew={() => {}} onView={setViewingPost} />
        )}
      </main>

      <Footer />
      <WhatsAppButton phoneNumber={CONTACT_WHATSAPP} />
      
      {isPasswordModalOpen && <PasswordModal onClose={() => setIsPasswordModalOpen(false)} onSubmit={(p) => {
        if(p === ADMIN_PASSWORD) { setIsAdmin(true); setIsPasswordModalOpen(false); addNotification('مرحباً كابتن.', 'success'); }
        else setPasswordError('رمز المرور غير صحيح.');
      }} error={passwordError} />}

      {isAdminPanelOpen && (
        <AdminPanel 
          product={editingProduct} onClose={() => setIsAdminPanelOpen(false)} onSave={handleSaveProduct}
          onGenerateDescription={async (name) => {
            setIsGeneratingContent(true);
            try {
              const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
              const res = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: `اكتب وصفاً تسويقياً جذاباً ومختصراً لمنتج مكمل غذائي اسمه: ${name}` });
              return res.text || "";
            } finally { setIsGeneratingContent(false); }
          }}
          isGeneratingDescription={isGeneratingContent}
        />
      )}

      {isDashboardOpen && (
        <Dashboard 
          onClose={() => setIsDashboardOpen(false)} settings={settings}
          onSaveSettings={(s) => { setSettings({...s, lastUpdated: Date.now()}); setHasUnsavedChanges(true); addNotification('تم حفظ الإعدادات.', 'success'); }}
          hasUnsavedChanges={hasUnsavedChanges}
          onDiscardChanges={() => { 
              if(confirm('سيتم مسح المسودة وتحميل البيانات من الملف الأصلي. هل أنت متأكد؟')) {
                  localStorage.clear();
                  window.location.reload();
              }
          }}
          onExport={handleExportData}
          onImport={(e) => {
             const file = e.target.files?.[0]; if(!file) return;
             const reader = new FileReader();
             reader.onload = (ev) => {
               try {
                 const d = JSON.parse(ev.target?.result as string);
                 if(d.products) setProducts(d.products);
                 setHasUnsavedChanges(true); 
                 addNotification('تم استيراد البيانات.', 'success');
               } catch (err) { addNotification('الملف غير صالح.', 'info'); }
             };
             reader.readAsText(file);
          }}
          stats={{ productCount: products.length, blogCount: blogPosts.length, products, blogPosts }}
          discountCodes={discountCodes}
          onUpdateDiscounts={(c) => { setDiscountCodes(c); setHasUnsavedChanges(true); }}
          onDeleteDiscount={(id) => setItemToDelete({id, type: 'discount'})}
          onEditProduct={(p) => { setEditingProduct(p); setIsAdminPanelOpen(true); }}
          onDeleteProduct={(id) => setItemToDelete({id, type: 'product'})}
        />
      )}

      {itemToDelete && (
        <DeleteConfirmModal onClose={() => setItemToDelete(null)} onConfirm={() => {
           if(itemToDelete.type === 'product') setProducts(products.filter(p => p.id !== itemToDelete.id));
           if(itemToDelete.type === 'post') setBlogPosts(blogPosts.filter(p => p.id !== itemToDelete.id));
           if(itemToDelete.type === 'discount') setDiscountCodes(discountCodes.filter(c => c.id !== itemToDelete.id));
           setHasUnsavedChanges(true);
           addNotification('تم الحذف بنجاح.', 'success');
        }} />
      )}

      {viewingProduct && <ProductDetailModal product={viewingProduct} allProducts={products} onClose={() => setViewingProduct(null)} cart={cart} onUpdateQuantity={(id, q) => {
          const n = new Map(cart); if(q<=0) n.delete(id); else n.set(id, q); setCart(n);
      }} onViewProduct={setViewingProduct} recommendations={products.slice(0,3)} isLoadingRecs={false} />}
      
      {viewingPost && <BlogDetailModal post={viewingPost} onClose={() => setViewingPost(null)} />}
      
      <ShoppingCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cart={cart} products={products} onUpdateQuantity={(id, q) => {
          const n = new Map(cart); if(q<=0) n.delete(id); else n.set(id, q); setCart(n);
      }} onClearCart={() => setCart(new Map())} discountCodes={discountCodes} />
      
      {settings.isAiAssistantEnabled && (
        <Chatbot products={products} isOpen={isChatbotOpen} onToggle={() => setIsChatbotOpen(!isChatbotOpen)} />
      )}
    </div>
  );
};

export default App;
