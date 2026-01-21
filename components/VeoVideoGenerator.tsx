
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { XMarkIcon, PhotoIcon, MovieIcon, SparklesIcon, ArrowDownTrayIcon } from './Icons';

interface VeoVideoGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
}

const LOADING_MESSAGES = [
  "جاري تحليل تفاصيل الصورة وتنسيق الحركة...",
  "يتم الآن بناء الإطارات السينمائية للفيديو...",
  "وضع لمسات الذكاء الاصطناعي الأخيرة لضمان الرشاقة...",
  "بضع ثوانٍ وسيكون الفيديو جاهزاً للعرض...",
  "نقوم الآن بربط المحتوى بذكاء Veo فائق السرعة..."
];

const VeoVideoGenerator: React.FC<VeoVideoGeneratorProps> = ({ isOpen, onClose }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState(LOADING_MESSAGES[0]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isGenerating) {
      let index = 0;
      interval = setInterval(() => {
        index = (index + 1) % LOADING_MESSAGES.length;
        setLoadingMessage(LOADING_MESSAGES[index]);
      }, 8000);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setGeneratedVideoUrl(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateVideo = async () => {
    if (!selectedImage) return;

    // Check for API key
    if (!(await (window as any).aistudio.hasSelectedApiKey())) {
      await (window as any).aistudio.openSelectKey();
      // Proceed assuming user selected a key
    }

    setIsGenerating(true);
    setGeneratedVideoUrl(null);
    setError(null);

    try {
      // Create new instance to use the latest API key from key selection dialog
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = selectedImage.split(',')[1];
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: 'Professional cinematic product showcase video with smooth camera movement and premium lighting, high quality fitness supplement commercial style',
        image: {
          imageBytes: base64Data,
          mimeType: 'image/png'
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '9:16'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await response.blob();
        setGeneratedVideoUrl(URL.createObjectURL(blob));
      } else {
        throw new Error("لم يتم استلام رابط الفيديو من النموذج.");
      }

    } catch (err: any) {
      console.error("Veo Error:", err);
      if (err.message?.includes("Requested entity was not found")) {
        setError("فشل الاتصال. يرجى إعادة اختيار مفتاح API صالح من المشاريع المدفوعة.");
        await (window as any).aistudio.openSelectKey();
      } else {
        setError("حدث خطأ أثناء توليد الفيديو. تأكد من جودة الصورة وصلاحية مفتاح API.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300">
      <div className="bg-[#0c111d] border border-white/10 w-full max-w-4xl h-full max-h-[85vh] rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-500">
        
        {/* Left Side: Preview Area */}
        <div className="w-full md:w-1/2 bg-black/40 border-b md:border-b-0 md:border-l border-white/5 flex flex-col items-center justify-center p-8 relative">
           {generatedVideoUrl ? (
             <video 
                src={generatedVideoUrl} 
                className="h-full w-full object-contain rounded-3xl shadow-2xl" 
                controls 
                autoPlay 
                loop 
             />
           ) : selectedImage ? (
             <img 
                src={selectedImage} 
                className={`h-full w-full object-contain rounded-3xl shadow-2xl transition-all ${isGenerating ? 'opacity-30 blur-sm scale-95' : 'opacity-100'}`} 
             />
           ) : (
             <div className="flex flex-col items-center text-gray-600 gap-4">
               <div className="bg-white/5 p-10 rounded-full border border-white/5">
                 <MovieIcon className="w-16 h-16 opacity-20" />
               </div>
               <p className="text-sm font-bold uppercase tracking-[0.3em]">بانتظار الصورة</p>
             </div>
           )}

           {isGenerating && (
             <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center z-10">
                <div className="w-20 h-20 border-4 border-yellow-500/20 border-t-yellow-500 rounded-full animate-spin mb-8 shadow-[0_0_30px_rgba(234,179,8,0.3)]"></div>
                <h4 className="text-xl font-black text-white mb-3 animate-pulse">جاري التحريك بذكاء Veo</h4>
                <p className="text-xs text-yellow-500/80 font-medium leading-relaxed max-w-xs">{loadingMessage}</p>
             </div>
           )}
        </div>

        {/* Right Side: Controls Area */}
        <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col gap-10">
           <header className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black text-white">تحريك المنتج</h2>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">مدعوم بتقنية VEO 3.1</p>
              </div>
              <button onClick={onClose} className="p-3 bg-white/5 hover:bg-red-500/10 hover:text-red-500 rounded-full transition-all group">
                  <XMarkIcon className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
              </button>
           </header>

           <div className="space-y-8 flex-grow">
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">1. اختر صورة المنتج</label>
                 <label className="block w-full group">
                    <div className="bg-white/5 border-2 border-white/5 border-dashed rounded-[2rem] p-8 flex flex-col items-center gap-4 cursor-pointer hover:border-yellow-500/50 hover:bg-yellow-500/5 transition-all">
                       <PhotoIcon className="w-10 h-10 text-gray-600 group-hover:text-yellow-500 transition-colors" />
                       <span className="text-xs font-bold text-gray-500 group-hover:text-white transition-colors">{selectedImage ? 'تم اختيار الصورة' : 'انقر للرفع من جهازك'}</span>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={isGenerating} />
                 </label>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 p-5 rounded-2xl flex items-start gap-4 animate-in slide-in-from-top-2">
                   <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5 animate-pulse"></div>
                   <p className="text-[11px] text-red-400 font-bold leading-relaxed">{error}</p>
                </div>
              )}

              <div className="bg-blue-600/5 border border-blue-500/10 p-6 rounded-[2rem]">
                 <p className="text-[9px] text-blue-400 font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                    <SparklesIcon className="w-3 h-3"/> نصيحة الخبراء
                 </p>
                 <p className="text-[11px] text-gray-400 leading-relaxed font-medium">استخدم صوراً ذات خلفية بسيطة وإضاءة واضحة للحصول على أفضل نتائج الحركة السينمائية.</p>
              </div>
           </div>

           <div className="flex flex-col gap-4">
              {!generatedVideoUrl ? (
                <button 
                  onClick={handleGenerateVideo}
                  disabled={!selectedImage || isGenerating}
                  className={`w-full py-6 rounded-[1.5rem] font-black text-lg transition-all active:scale-95 flex items-center justify-center gap-4 ${!selectedImage || isGenerating ? 'bg-white/5 text-gray-700 cursor-not-allowed' : 'bg-gradient-to-r from-yellow-500 to-amber-600 text-black hover:shadow-[0_10px_40px_rgba(245,158,11,0.3)] shadow-2xl shadow-yellow-500/10'}`}
                >
                  <SparklesIcon className="w-6 h-6"/> {isGenerating ? 'جاري المعالجة...' : 'ابدأ توليد الفيديو'}
                </button>
              ) : (
                <div className="flex gap-4">
                  <button 
                    onClick={() => { setSelectedImage(null); setGeneratedVideoUrl(null); }}
                    className="flex-1 py-6 bg-white/5 text-gray-400 font-black rounded-[1.5rem] hover:bg-white/10 transition-all text-sm"
                  >
                    تجربة صورة أخرى
                  </button>
                  <a 
                    href={generatedVideoUrl} 
                    download="hulum-product.mp4"
                    className="flex-[2] py-6 bg-green-500 text-black font-black rounded-[1.5rem] flex items-center justify-center gap-4 hover:bg-green-400 transition-all shadow-xl shadow-green-500/20"
                  >
                    <ArrowDownTrayIcon className="w-6 h-6"/> تحميل الفيديو
                  </a>
                </div>
              )}
              {/* Added link to billing documentation as per Gemini API guidelines */}
              <div className="text-[9px] text-center space-y-1">
                <p className="text-gray-600 font-bold uppercase tracking-widest">متاح للمشتركين فقط عبر مفتاح API خاص</p>
                <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">عرض تعليمات الفوترة والدفع</a>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default VeoVideoGenerator;
