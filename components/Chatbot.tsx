
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import { Product } from '../types';
import { PaperAirplaneIcon, XMarkIcon, SparklesIcon, BrainIcon, GlobeAltIcon, TrashIcon, LockClosedIcon } from './Icons';
import { CONTACT_WHATSAPP } from '../constants';

interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  sources?: { title: string; uri: string }[];
  isError?: boolean;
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
  "بكم سعر شاي البيرفا وذا شريد؟"
];

const Chatbot: React.FC<ChatbotProps> = ({ products, isOpen, onToggle }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSearchEnabled, setIsSearchEnabled] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const welcomeMessage = 'أهلاً بك في مركز "حلم الوزن والرشاقة". أنا "كابتن حلم" خبيرك الصحي الذكي. كيف يمكنني مساعدتك في رحلتك اليوم؟';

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

  const openKeySelector = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      await window.aistudio.openSelectKey();
    }
  };

  const handleSendMessage = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: textToSend };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      // إنشاء نسخة جديدة من المحرك لضمان استخدام أحدث مفتاح API تم اختياره
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const productContext = products.slice(0, 50).map(p => 
        `- ${p.name}: السعر ${p.salePrice || p.price} ريال.`
      ).join('\n');

      // تصفية التاريخ لضمان البدء برسالة مستخدم كما يتطلب Gemini API
      const history = updatedMessages
        .filter(m => m.content !== welcomeMessage)
        .map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        }));

      const contents = history.length > 0 ? history : [{ role: 'user', parts: [{ text: textToSend }] }];

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: contents as any,
        config: {
          systemInstruction: `أنت "كابتن حلم"، خبير اللياقة والمكملات لمركز "حلم الوزن والرشاقة" بتبوك.
          أهم قواعدك:
          1. أسعارنا ثابتة: شاي البيرفا (200 ريال)، ذا شريد (180 ريال)، عصائر ABE (15 ريال).
          2. للطلب المباشر وجههم دائماً للواتساب: ${CONTACT_WHATSAPP}.
          3. موقعنا: تبوك، حي المروج، شارع أبو بكر الصديق.
          4. كن محفزاً، رياضياً، واحترافياً. استخدم مصطلحات مثل "يا بطل"، "يا وحش"، "رحلة الرشاقة".
          
          المنتجات المتاحة حالياً:
          ${productContext}`,
          tools: isSearchEnabled ? [{ googleSearch: {} }] : undefined
        },
      });

      const aiResponse = response.text || 'المعذرة، واجهت مشكلة في الاتصال. جرب مرة أخرى يا بطل.';
      
      const sources: { title: string; uri: string }[] = [];
      const grounding = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (grounding) {
        grounding.forEach((chunk: any) => {
          if (chunk.web) sources.push({ title: chunk.web.title, uri: chunk.web.uri });
        });
      }

      setMessages(prev => [...prev, { 
        role: 'model', 
        content: aiResponse, 
        sources: sources.length > 0 ? sources : undefined 
      }]);

    } catch (error: any) {
      console.error("Chatbot Error:", error);
      const isEntityNotFound = error.message?.toLowerCase().includes("requested entity was not found") || error.message?.includes("404");
      
      if (isEntityNotFound) {
        setMessages(prev => [...prev, { 
          role: 'model', 
          content: 'يا بطل، يبدو أن نظام الذكاء الاصطناعي يحتاج لتفعيل مفتاح التشغيل على هذا المتصفح. اضغط على زر "تفعيل النظام" بالأسفل للمتابعة.',
          isError: true
        }]);
      } else {
        setMessages(prev => [...prev, { 
          role: 'model', 
          content: 'المعذرة يا وحش، حدث ضغط على النظام. تواصل معنا واتساب للخدمة السريعة أو حاول بعد قليل.'
        }]);
      }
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
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[155] animate-in fade-in" onClick={onToggle} />
          
          <div className="fixed inset-x-4 bottom-4 top-20 z-[160] flex flex-col bg-[#0f172a] sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[750px] sm:w-[500px] sm:rounded-[2.5rem] shadow-2xl border border-white/10 overflow-hidden animate-in slide-in-from-bottom-10">
            <header className="p-8 bg-slate-900/90 border-b border-white/5 shrink-0">
              <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-yellow-500 text-gray-950 p-2.5 rounded-2xl shadow-lg">
                      <BrainIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-black text-white text-lg leading-none">كابتن حلم</h3>
                      <p className="text-[10px] text-yellow-500 font-bold uppercase tracking-widest mt-2">نظام الذكاء الرياضي v3.0</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={clearChat} title="مسح المحادثة" className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-xl transition-all">
                      <TrashIcon className="w-5 h-5" />
                    </button>
                    <button onClick={onToggle} className="p-2 text-gray-400 hover:text-red-500 rounded-xl transition-all">
                      <XMarkIcon className="w-7 h-7" />
                    </button>
                  </div>
              </div>
              
              <button 
                onClick={() => setIsSearchEnabled(!isSearchEnabled)}
                className={`w-full flex items-center justify-center gap-3 py-3 rounded-2xl transition-all border font-black text-[10px] uppercase tracking-widest ${isSearchEnabled ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/30' : 'bg-white/5 text-gray-600 border-transparent hover:bg-white/10'}`}
              >
                <GlobeAltIcon className="w-4 h-4" /> وضع البحث المباشر {isSearchEnabled ? 'مفعل' : 'معطل'}
              </button>
            </header>
            
            <div className="flex-grow p-6 overflow-y-auto space-y-6 custom-scrollbar bg-gradient-to-b from-slate-900/50 to-gray-950">
              {messages.map((msg, i) => (
                <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-in fade-in duration-500`}>
                  <div className={`max-w-[90%] px-6 py-4 rounded-[1.8rem] text-sm leading-relaxed shadow-md ${
                    msg.role === 'user' 
                      ? 'bg-yellow-500 text-gray-950 font-black rounded-tr-none' 
                      : msg.isError ? 'bg-red-500/10 border border-red-500/20 text-red-400 rounded-tl-none' : 'bg-slate-800/80 text-gray-200 border border-white/5 rounded-tl-none backdrop-blur-sm'
                  }`}>
                    {msg.content}
                    {msg.isError && (
                      <button 
                        onClick={openKeySelector}
                        className="mt-4 w-full py-3 bg-red-600 text-white rounded-xl font-black text-[10px] uppercase flex items-center justify-center gap-2 shadow-lg active:scale-95"
                      >
                        <LockClosedIcon className="w-4 h-4"/> تفعيل النظام
                      </button>
                    )}
                  </div>
                  {msg.sources && (
                    <div className="mt-3 grid grid-cols-1 gap-2 w-full max-w-[85%]">
                      {msg.sources.map((src, idx) => (
                        <a key={idx} href={src.uri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-white/5 border border-white/5 rounded-xl text-[10px] text-blue-400 hover:bg-white/10 transition-all">
                          <GlobeAltIcon className="w-4 h-4 text-gray-500" />
                          <span className="truncate font-bold">{src.title}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {messages.length === 1 && !isLoading && (
                <div className="space-y-3 mt-4">
                  <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest text-center mb-4">أسئلة شائعة للكابتن</p>
                  {SUGGESTED_QUESTIONS.map((q, idx) => (
                    <button key={idx} onClick={() => handleSendMessage(q)} className="w-full p-4 text-right bg-white/5 border border-white/5 rounded-2xl text-[11px] text-gray-400 hover:text-yellow-500 hover:border-yellow-500/30 transition-all font-bold">
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-800/50 border border-white/5 px-6 py-4 rounded-full flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-bounce"></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="p-6 bg-slate-900 border-t border-white/5 shrink-0">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={input} 
                  onChange={e => setInput(e.target.value)} 
                  placeholder="اسأل كابتن حلم يا بطل..." 
                  className="w-full bg-black/40 border-2 border-white/5 rounded-2xl px-6 py-4 text-sm text-white focus:border-yellow-500 outline-none transition-all placeholder-gray-700 font-bold" 
                  disabled={isLoading} 
                />
                <button type="submit" disabled={isLoading || !input.trim()} className="absolute left-2 p-3 bg-yellow-500 text-gray-950 rounded-xl disabled:opacity-30 hover:bg-yellow-400 transition-all shadow-lg">
                  <PaperAirplaneIcon className="w-5 h-5 -rotate-45" />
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
