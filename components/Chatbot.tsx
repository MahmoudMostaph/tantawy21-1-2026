
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import { Product } from '../types';
import { ChatBubbleOvalLeftEllipsisIcon, PaperAirplaneIcon, XMarkIcon, SparklesIcon, BrainIcon, GlobeAltIcon, TrashIcon } from './Icons';
import { CONTACT_WHATSAPP } from '../constants';

interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  sources?: { title: string; uri: string }[];
}

interface ChatbotProps {
  products: Product[];
  isOpen: boolean;
  onToggle: () => void;
}

const SUGGESTED_QUESTIONS = [
  "أريد برنامجاً للتنشيف باستخدام منتجاتكم",
  "ما هو أفضل بروتين للمبتدئين؟",
  "كيف أصل لفرعكم في المروج؟",
  "هل لديكم عروض على منتجات Basix؟"
];

const Chatbot: React.FC<ChatbotProps> = ({ products, isOpen, onToggle }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isThinkingEnabled, setIsThinkingEnabled] = useState(true);
  const [isSearchEnabled, setIsSearchEnabled] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const welcomeMessage = 'أهلاً بك في "حلم الوزن والرشاقة". أنا مساعدك الصحي المدعوم بذكاء Gemini 3 Pro. كيف أخدمك اليوم؟';

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ role: 'model', content: welcomeMessage }]);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const clearChat = () => {
    if (confirm('هل تريد مسح الجلسة والبدء باستشارة جديدة؟')) {
      setMessages([{ role: 'model', content: welcomeMessage }]);
    }
  };

  const handleSendMessage = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const productList = products.map(p => `${p.name} (السعر: ${p.salePrice || p.price} ريال, الحالة: ${p.stock > 0 ? 'متوفر' : 'نفد'})`).join('\n');
      
      const contents = [
        ...messages.map(m => ({ role: m.role, parts: [{ text: m.content }] })),
        { role: 'user', parts: [{ text: textToSend }] }
      ];

      const modelName = isSearchEnabled ? 'gemini-3-flash-preview' : 'gemini-3-pro-preview';

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: modelName,
        contents: contents as any,
        config: {
          systemInstruction: `أنت "كابتن حلم"، خبير لياقة وتغذية ذكي لمركز 'حلم الوزن والرشاقة' بتبوك. 
          مهمتك: تقديم نصائح احترافية حول المكملات والتمارين باستخدام قائمتنا الحصرية:\n${productList}\n
          عنوان المركز: تبوك، حي المروج، شارع أبو بكر الصديق. للطلبات: ${CONTACT_WHATSAPP}. ردودك دافئة، مشجعة، ومهنية جداً.`,
          thinkingConfig: !isSearchEnabled && isThinkingEnabled ? { thinkingBudget: 32768 } : undefined,
          tools: isSearchEnabled ? [{ googleSearch: {} }] : undefined
        },
      });

      const text = response.text || 'عذراً، يبدو أن هناك ضغطاً على الخادم. حاول مجدداً.';
      
      const sources: { title: string; uri: string }[] = [];
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        chunks.forEach((chunk: any) => {
          if (chunk.web) sources.push({ title: chunk.web.title, uri: chunk.web.uri });
        });
      }

      setMessages(prev => [...prev, { role: 'model', content: text, sources: sources.length > 0 ? sources : undefined }]);
    } catch (error: any) {
      setMessages(prev => [...prev, { role: 'model', content: 'المعذرة، واجهت مشكلة تقنية بسيطة. هل يمكنك إعادة صياغة سؤالك؟' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {!isOpen && (
        <button 
          onClick={onToggle} 
          className="fixed bottom-24 right-6 z-50 bg-yellow-500 text-gray-950 px-6 py-4 rounded-full flex items-center gap-3 shadow-[0_10px_40px_rgba(234,179,8,0.4)] transition-all hover:scale-110 active:scale-95 group border-2 border-white/20"
        >
          <SparklesIcon className="w-6 h-6 animate-pulse" />
          <span className="font-black text-sm uppercase tracking-wider">كابتن حلم الذكي</span>
        </button>
      )}

      {isOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[155] animate-in fade-in" onClick={onToggle} />
          
          <div className="fixed inset-x-4 bottom-4 top-20 z-[160] flex flex-col bg-gray-950 sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[750px] sm:w-[500px] sm:rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.9)] border border-white/10 overflow-hidden animate-in slide-in-from-bottom-10">
            <header className="p-8 bg-slate-900/90 backdrop-blur-2xl border-b border-white/5 shrink-0">
              <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-5">
                    <div className="bg-yellow-500 text-gray-950 p-3 rounded-2xl shadow-xl shadow-yellow-500/20">
                      <BrainIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-black text-white text-lg leading-none">المستشار الصحي</h3>
                      <p className="text-[10px] text-yellow-500 font-bold uppercase tracking-widest mt-2">Gemini Pro Intelligent Session</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={clearChat} title="مسح المحادثة" className="p-3 text-gray-500 hover:text-white hover:bg-white/5 rounded-2xl transition-all">
                      <TrashIcon className="w-5 h-5" />
                    </button>
                    <button onClick={onToggle} className="p-3 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all">
                      <XMarkIcon className="w-7 h-7" />
                    </button>
                  </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => { setIsThinkingEnabled(!isThinkingEnabled); if(!isThinkingEnabled) setIsSearchEnabled(false); }}
                  className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-2xl transition-all border font-black text-[10px] uppercase tracking-widest ${isThinkingEnabled && !isSearchEnabled ? 'bg-blue-600/20 text-blue-400 border-blue-500/30 shadow-lg shadow-blue-500/10' : 'bg-white/5 text-gray-600 border-transparent hover:bg-white/10'}`}
                >
                  <SparklesIcon className="w-4 h-4" /> التحليل العميق
                </button>
                <button 
                  onClick={() => { setIsSearchEnabled(!isSearchEnabled); if(!isSearchEnabled) setIsThinkingEnabled(false); }}
                  className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-2xl transition-all border font-black text-[10px] uppercase tracking-widest ${isSearchEnabled ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/30 shadow-lg shadow-emerald-500/10' : 'bg-white/5 text-gray-600 border-transparent hover:bg-white/10'}`}
                >
                  <GlobeAltIcon className="w-4 h-4" /> بحث الويب
                </button>
              </div>
            </header>
            
            <div className="flex-grow p-8 overflow-y-auto space-y-8 custom-scrollbar bg-gradient-to-b from-slate-900/50 to-gray-950">
              {messages.map((msg, i) => (
                <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-in fade-in duration-500`}>
                  <div className={`max-w-[85%] px-6 py-4 rounded-[2rem] text-sm leading-relaxed shadow-lg ${
                    msg.role === 'user' 
                      ? 'bg-yellow-500 text-gray-950 font-black rounded-tr-none' 
                      : 'bg-white/5 text-gray-200 border border-white/10 rounded-tl-none backdrop-blur-md'
                  }`}>
                    {msg.content}
                  </div>
                  
                  {msg.sources && (
                    <div className="mt-4 grid grid-cols-1 gap-3 w-full max-w-[85%]">
                      {msg.sources.map((src, idx) => (
                        <a 
                          key={idx} href={src.uri} target="_blank" rel="noopener noreferrer" 
                          className="flex items-center gap-4 p-3 bg-white/5 border border-white/5 rounded-2xl text-[10px] text-blue-400 hover:bg-white/10 transition-all group"
                        >
                          <GlobeAltIcon className="w-4 h-4 text-gray-500" />
                          <span className="truncate font-bold tracking-tight">{src.title}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {messages.length === 1 && !isLoading && (
                <div className="space-y-3 mt-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
                  <p className="text-[10px] text-gray-600 font-black uppercase tracking-[0.2em] px-2 mb-2">أسئلة مقترحة لك:</p>
                  {SUGGESTED_QUESTIONS.map((q, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => handleSendMessage(q)}
                      className="w-full p-4 text-right bg-white/5 border border-white/5 rounded-[1.5rem] text-[11px] text-gray-400 hover:text-yellow-500 hover:border-yellow-500/40 hover:bg-yellow-500/5 transition-all font-bold shadow-sm"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 px-8 py-5 rounded-[2rem] rounded-tl-none flex items-center gap-6 shadow-2xl">
                    <div className="flex gap-2">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce"></span>
                    </div>
                    <span className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em]">Processing Logic...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} 
              className="p-8 bg-slate-900/90 backdrop-blur-3xl border-t border-white/5 shrink-0"
            >
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={input} 
                  onChange={e => setInput(e.target.value)} 
                  placeholder="كيف يمكنني تحسين رشاقتي اليوم؟" 
                  className="w-full bg-black/50 border-2 border-white/5 rounded-[2rem] px-8 py-5 text-base text-white focus:border-yellow-500 outline-none transition-all placeholder-gray-700 font-bold pr-16 shadow-inner" 
                  disabled={isLoading} 
                />
                <button 
                  type="submit" 
                  disabled={isLoading || !input.trim()} 
                  className="absolute left-3 p-4 bg-yellow-500 text-gray-950 rounded-2xl disabled:opacity-30 disabled:grayscale hover:bg-yellow-400 transition-all shadow-xl active:scale-90"
                >
                  <PaperAirplaneIcon className="w-6 h-6 -rotate-45" />
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </>
  );
};

export default Chatbot;
