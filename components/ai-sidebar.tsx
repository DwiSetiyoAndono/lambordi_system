import { X, Send, Sparkles, Bot, Maximize2, Minimize2, ChevronRight } from 'lucide-react';
import { useSidebar } from '@/contexts/sidebar-context';
import { useDarkMode } from '@/contexts/dark-mode-context';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

export function AISidebar() {
  const { isOpen, isFullscreen, closeSidebar, toggleFullscreen } = useSidebar();
  const { isDarkMode } = useDarkMode();
  const [message, setMessage] = useState('');
  const t = useTranslations('ai');

  const SUGGESTED_PROMPTS = [
    t('prompts.products'),
    t('prompts.integration'),
    t('prompts.pillars'),
    t('prompts.contact')
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay with deeper blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-md"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className={cn(
              "fixed top-0 right-0 bottom-0 z-[110] flex flex-col transition-all duration-500 overflow-hidden",
              isFullscreen ? "w-full" : "w-full max-w-[440px]",
              isDarkMode 
                ? "bg-[#050210]/95 border-l border-white/10" 
                : "bg-white/95 border-l border-slate-200"
            )}
            style={{ backdropFilter: 'blur(20px)' }}
          >
            {/* Minimal Header */}
            <div className={cn(
              "flex items-center justify-between px-6 py-5 border-b",
              isDarkMode ? "border-white/5" : "border-slate-100"
            )}>
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center",
                  isDarkMode ? "bg-indigo-500/20 text-indigo-400" : "bg-indigo-50 text-indigo-600"
                )}>
                  <Bot size={18} />
                </div>
                <div>
                  <h3 className={cn(
                    "font-semibold text-sm tracking-tight",
                    isDarkMode ? "text-white" : "text-slate-900"
                  )}>{t('title')}</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                    <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">{t('status')}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-1">
                <button 
                  onClick={toggleFullscreen}
                  className={cn(
                    "p-2 rounded-lg transition-all hover:scale-105 active:scale-95 hidden lg:block",
                    isDarkMode ? "hover:bg-white/5 text-white/50 hover:text-white" : "hover:bg-slate-100 text-slate-400 hover:text-slate-900"
                  )}
                >
                  {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                </button>
                <button 
                  onClick={closeSidebar}
                  className={cn(
                    "p-2 rounded-lg transition-all hover:scale-105 active:scale-95",
                    isDarkMode ? "hover:bg-white/5 text-white/50 hover:text-white" : "hover:bg-slate-100 text-slate-400 hover:text-slate-900"
                  )}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Chat Area - Clean & Spaced */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-10 scrollbar-hide">
              {/* AI Welcome Message - Minimalist Style */}
              <div className="flex flex-col gap-6">
                <div className="flex gap-4">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                    isDarkMode ? "bg-indigo-500/20 text-indigo-400" : "bg-indigo-50 text-indigo-600"
                  )}>
                    <Bot size={18} />
                  </div>
                  <div className="space-y-6 flex-1">
                    <p className={cn(
                      "text-[15px] leading-relaxed",
                      isDarkMode ? "text-slate-300" : "text-slate-700"
                    )}>
                      {t('welcome')}
                    </p>
                    
                    {/* Suggested Prompts - Elegant Cards */}
                    <div className="grid grid-cols-1 gap-2.5">
                      {SUGGESTED_PROMPTS.map((prompt, i) => (
                        <motion.button
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 + (i * 0.05) }}
                          onClick={() => setMessage(prompt)}
                          className={cn(
                            "flex items-center justify-between p-4 rounded-xl text-sm font-medium transition-all group text-left border",
                            isDarkMode 
                              ? "bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-indigo-500/30 text-slate-300" 
                              : "bg-slate-50 border-slate-100 hover:bg-white hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-500/5 text-slate-600"
                          )}
                        >
                          <span>{prompt}</span>
                          <ChevronRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-indigo-500" />
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Input Area - Floating Bar Style */}
            <div className="p-6 md:p-8 bg-transparent">
              <div className={cn(
                "relative p-1.5 rounded-2xl shadow-2xl transition-all duration-300 border",
                isDarkMode 
                  ? "bg-white/[0.03] border-white/10 focus-within:border-indigo-500/50" 
                  : "bg-white border-slate-200 focus-within:border-indigo-500/50"
              )}>
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!message.trim()) return;
                    setMessage('');
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t('placeholder')}
                    className={cn(
                      "flex-1 bg-transparent py-3 px-4 text-[15px] focus:outline-none placeholder:transition-opacity",
                      isDarkMode ? "text-white placeholder:text-white/20" : "text-slate-900 placeholder:text-slate-400"
                    )}
                  />
                  <button
                    type="submit"
                    disabled={!message.trim()}
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center transition-all active:scale-90",
                      message.trim() 
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700" 
                        : "bg-transparent text-slate-400 opacity-20"
                    )}
                  >
                    <Send size={18} />
                  </button>
                </form>
              </div>
              
              <div className="mt-4 flex items-center justify-center gap-2">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-foreground/20 uppercase tracking-[0.2em]">
                  <Sparkles size={10} className="text-indigo-500/50" />
                  <span>{t('footer')}</span>
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
