import { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Loader2, Minimize2, TerminalSquare } from 'lucide-react';
import { cn } from '../lib/utils';
import ReactMarkdown from 'react-markdown';
import { ScrambleText } from './ScrambleText';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface AIAssistantProps {
  onClose?: () => void;
}

export function AIAssistant({ onClose }: AIAssistantProps) {
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string; id: string }[]>([
    { role: 'model', text: 'Executive Concierge Protocol online. Awaiting your instructions, sir.', id: 'init' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const chatRef = useRef<any>(null);

  useEffect(() => {
    if (!chatRef.current) {
      chatRef.current = ai.chats.create({
        model: 'gemini-3.1-flash-preview',
        config: {
          systemInstruction: 'You are the Executive AI Concierge for KINGSHADP, a private wealth and extreme luxury lifestyle management firm. You act as a highly competent, unflinchingly professional Chief of Staff. No flowery language, no mystical or mysterious LARP. Be precise, deferential, highly capable, and brutally efficient. Respond to the principle directly. Keep responses relatively brief and highly structured.',
          temperature: 0.4,
        }
      });
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || !chatRef.current || isLoading) return;
    
    const userText = input.trim();
    setInput('');
    const userMsgId = Date.now().toString();
    setMessages(prev => [...prev, { role: 'user', text: userText, id: userMsgId }]);
    setIsLoading(true);

    try {
      const responseStream = await chatRef.current.sendMessageStream({ message: userText });
      
      let fullResponse = '';
      const modelMsgId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, { role: 'model', text: '', id: modelMsgId }]);
      
      for await (const chunk of responseStream) {
        if (chunk.text) {
          fullResponse += chunk.text;
          setMessages(prev => {
            const newMsgs = [...prev];
            newMsgs[newMsgs.length - 1].text = fullResponse;
            return newMsgs;
          });
        }
      }
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: 'Connection interrupted. Re-establishing link...', id: 'error' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative overflow-hidden group text-black">
      {/* Dynamic Background Noise */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-multiply"
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />

      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-black/10 bg-white/60 backdrop-blur-md relative z-20">
         <div className="flex items-center gap-4">
           <TerminalSquare className="w-5 h-5 text-black" />
           <div>
             <div className="font-mono text-[9px] uppercase tracking-[4px] font-bold text-black">
               <ScrambleText text="Executive Module" duration={800} />
             </div>
             <div className="font-mono text-[7px] uppercase tracking-[2px] opacity-40 mt-1">
               System AI: Online
             </div>
           </div>
         </div>
         {onClose && (
            <motion.button 
              onClick={onClose}
              aria-label="Close AI Assistant"
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:text-black transition-colors text-black/40 cursor-pointer hover:bg-black/5 border border-transparent hover:border-black/10 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 focus:ring-offset-white rounded-sm"
            >
              <Minimize2 className="w-4 h-4" />
            </motion.button>
         )}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-10 custom-scrollbar relative z-10 scroll-smooth">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              className={cn(
                "flex flex-col max-w-[90%] relative",
                msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
              )}
            >
              <div className={cn(
                "flex items-center gap-3 mb-3",
                msg.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}>
                 <div className={cn(
                   "w-1.5 h-1.5",
                   msg.role === 'user' ? "bg-black/40" : "bg-black shadow-[0_0_8px_rgba(0,0,0,0.5)]"
                 )} />
                 <span className={cn(
                  "text-[9px] font-mono tracking-[3px] uppercase opacity-60 font-bold",
                  msg.role === 'user' ? "text-right" : "text-left text-black"
                 )}>
                  {msg.role === 'user' ? 'Principal' : 'L-1 Concierge'}
                 </span>
              </div>
              
              <div className={cn(
                "font-sans font-medium leading-[1.8] text-[14px] tracking-wide p-4 relative",
                msg.role === 'user' 
                  ? "text-black bg-black/5 border border-black/10" 
                  : "text-white bg-black border border-black shadow-md"
              )}>
                {/* Decorative corners */}
                {msg.role === 'model' && (
                  <>
                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/50" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/50" />
                  </>
                )}

                <div className={cn(
                  "markdown-body prose prose-sm max-w-none prose-p:leading-relaxed",
                  msg.role === 'model' ? "prose-invert prose-white" : "prose-black"
                )}>
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </div>

                {/* Blinking cursor effect for actively generating text */}
                {msg.role === 'model' && isLoading && msg === messages[messages.length - 1] && (
                  <span className="inline-block w-2.5 h-4 bg-white ml-1 align-middle animate-pulse" />
                )}
              </div>
            </motion.div>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col max-w-[85%] mr-auto"
            >
               <div className="flex items-center gap-3 mb-3">
                 <div className="w-1.5 h-1.5 bg-black shadow-[0_0_8px_rgba(0,0,0,0.5)] animate-ping" />
                 <span className="text-[9px] font-mono tracking-[3px] uppercase opacity-60 font-bold text-left text-black">
                  L-1 Concierge
                 </span>
              </div>
              <div className="py-2 flex items-center gap-4 text-black/60 font-mono text-[10px] tracking-[2px] uppercase">
                <Loader2 className="w-4 h-4 animate-spin text-black" />
                Processing Directive...
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="p-6 border-t border-black/10 bg-white/60 relative z-20 backdrop-blur-xl">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex items-center gap-4 relative"
        >
          <div className="flex-1 relative group/input">
            <div className="absolute inset-0 bg-black/0 group-focus-within/input:bg-black/5 transition-colors border border-black/10 group-focus-within/input:border-black pointer-events-none" />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-black/50 font-mono text-[14px]">
              &gt;
            </div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="State your directive..."
              aria-label="Ask the AI Assistant"
              className="w-full bg-transparent border-none pl-10 pr-4 py-4 text-[14px] text-black focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 focus:ring-offset-white placeholder:text-black/30 font-sans font-light disabled:opacity-50"
              disabled={isLoading}
            />
          </div>
          <motion.button 
            type="submit"
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 shrink-0 flex items-center justify-center bg-transparent border border-black text-black hover:text-white hover:bg-black hover:shadow-lg transition-all duration-300 disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-black disabled:hover:shadow-none disabled:cursor-not-allowed cursor-pointer focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 focus:ring-offset-white"
          >
            <Send className="w-5 h-5 -ml-1 mt-0.5" />
          </motion.button>
        </form>
      </div>
    </div>
  );
}
