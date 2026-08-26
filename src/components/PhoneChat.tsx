import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Video, Info, ChevronLeft } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';

interface Bubble {
  id: number;
  sender: 'partner' | 'boyfriend';
  text: string;
}

export default function PhoneChat() {
  const [messages, setMessages] = useState<Bubble[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [started, setStarted] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const startedRef = useRef(false); // stable ref to avoid stale closure in observer

  const rawMessages = birthdayContent.chatExperience.messages;

  // Auto-scroll on new messages or typing indicator
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const triggerMessageChain = useCallback(async () => {
    for (let i = 0; i < rawMessages.length; i++) {
      const msg = rawMessages[i];

      await new Promise<void>((resolve) => setTimeout(resolve, msg.delay));

      if (msg.showTyping) {
        setIsTyping(true);
        await new Promise<void>((resolve) =>
          setTimeout(resolve, msg.typingDuration ?? 1500)
        );
        setIsTyping(false);
      }

      setMessages((prev) => [
        ...prev,
        { id: msg.id, sender: msg.sender, text: msg.text },
      ]);
    }
  }, [rawMessages]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !startedRef.current) {
          startedRef.current = true;
          setStarted(true);
          triggerMessageChain();
        }
      },
      { threshold: 0.6, rootMargin: '0px 0px -10% 0px' }
    );

    const el = document.getElementById('phone-chat-section');
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [triggerMessageChain]);

  // Suppress unused-variable lint for `started` state (kept for potential UI use)
  void started;

  return (
    <section
      id="phone-chat-section"
      className="relative w-full bg-black py-16 px-4 flex items-center justify-center border-t border-neutral-900 min-h-screen"
    >
      <div className="film-grain" />

      {/* Floating background glowing amber/burgundy lights */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-burgundy-950/20 blur-[120px] pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="w-full flex flex-col items-center relative z-10">
        {/* Premium iPhone Container */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-[min(300px,85vw)] h-[min(620px,75vh)] bg-zinc-950 border-[6px] border-zinc-800 rounded-[48px] phone-shadow flex flex-col overflow-hidden mx-auto"
        >
          {/* Bezel details (Inner screen border) */}
          <div className="absolute inset-0 border-[3px] border-black rounded-[42px] pointer-events-none z-40" />

          {/* iPhone Dynamic Island / Notch */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-50 flex items-center justify-end pr-4">
            <div className="w-2.5 h-2.5 rounded-full bg-neutral-900/60 border border-neutral-800" />
          </div>

          {/* PHONE SCREEN HEADER */}
          <div className="bg-neutral-900/90 text-white pt-10 pb-3 px-6 flex items-center justify-between border-b border-neutral-800/40 relative z-30 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <ChevronLeft size={20} className="text-gold-400 cursor-pointer" />
              <div className="w-9 h-9 rounded-full bg-burgundy-800 text-gold-200 border border-gold-600/30 flex items-center justify-center font-serif text-sm font-bold">
                M
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-serif font-bold tracking-wide">
                  {birthdayContent.chatExperience.contactName}
                </span>
                <span className="text-[9px] text-green-400 font-medium leading-none mt-0.5">
                  ● {birthdayContent.chatExperience.statusText}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-gold-400/90">
              <Video size={16} className="cursor-pointer hover:text-gold-300" />
              <Phone size={14} className="cursor-pointer hover:text-gold-300" />
              <Info size={16} className="cursor-pointer hover:text-gold-300" />
            </div>
          </div>

          {/* CHAT MESSAGES BODY */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 relative">
            {/* Phone Chat Wallpaper Background */}
            <div
              className="absolute inset-0 bg-cover bg-center pointer-events-none"
              style={{
                backgroundImage: "url('/images/beach_boy.jpg')",
                filter: 'brightness(0.45) contrast(1.1)',
              }}
            />
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] pointer-events-none" />

            {/* Content wrapper with relative z-index */}
            <div className="relative z-10 space-y-4">
              {/* Timestamp */}
              <div className="text-center my-2">
                <span className="bg-black/60 backdrop-blur-md text-neutral-300 text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full font-mono border border-white/10">
                  Today
                </span>
              </div>

              {/* Bubble Rendering */}
              <AnimatePresence>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className={`flex ${msg.sender === 'partner' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-[18px] px-4 py-2.5 text-xs leading-relaxed shadow-lg backdrop-blur-md ${
                        msg.sender === 'partner'
                          ? 'bg-neutral-900/85 text-cream-50 rounded-tl-sm border border-white/10'
                          : 'bg-gold-600/90 text-burgundy-950 font-medium rounded-tr-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing Bubble */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex justify-start"
                  >
                    <div className="bg-neutral-900/85 text-cream-50 rounded-[18px] rounded-tl-sm px-4 py-3 flex items-center gap-1 border border-white/10 backdrop-blur-md shadow-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-cream-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-cream-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-cream-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Dummy bottom ref for scrolling */}
              <div ref={chatEndRef} />
            </div>
          </div>

          {/* PHONE TEXT ENTRY BAR */}
          <div className="bg-neutral-900 border-t border-neutral-800/40 p-3 px-4 flex items-center justify-between gap-3 relative z-30 pb-6">
            <div className="flex-1 bg-zinc-950 border border-neutral-800 rounded-full px-4 py-1.5 text-[11px] text-neutral-500 font-sans tracking-wide">
              Message...
            </div>
            <div className="w-6 h-6 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center font-bold text-xs">
              ↑
            </div>
          </div>
        </motion.div>

        {/* Small subtext outside of phone */}
        <p className="font-handwritten text-xl text-neutral-500 mt-6 text-center animate-pulse-subtle">
          ~ Incoming messages from your favorite person ~
        </p>
      </div>
    </section>
  );
}
