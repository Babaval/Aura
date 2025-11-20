import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Send, Sparkles, Check, CheckCheck } from 'lucide-react';
import { Match, ChatMessage } from '../types';
import { generateIcebreaker } from '../services/geminiService';

interface ChatViewProps {
  match: Match;
  onBack: () => void;
  onSendMessage: (matchId: string, text: string) => void;
}

const ChatView: React.FC<ChatViewProps> = ({ match, onBack, onSendMessage }) => {
  const [inputValue, setInputValue] = useState('');
  const [isLoadingIcebreaker, setIsLoadingIcebreaker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [match.chatHistory, match.isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    onSendMessage(match.id, inputValue);
    setInputValue('');
  };

  const handleGenerateIcebreaker = async () => {
    setIsLoadingIcebreaker(true);
    const suggestion = await generateIcebreaker(match.user.name, match.user.interests);
    setInputValue(suggestion);
    setIsLoadingIcebreaker(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: '100%' }} 
      animate={{ opacity: 1, x: 0 }} 
      exit={{ opacity: 0, x: '100%' }}
      transition={{ type: "spring", bounce: 0, duration: 0.4 }}
      className="flex flex-col h-full bg-dark-900 absolute inset-0 z-50"
    >
      {/* Chat Header */}
      <div className="px-4 py-3 border-b border-white/10 bg-dark-800/90 backdrop-blur-md flex items-center gap-3 shadow-sm z-10">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors">
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        
        <div className="relative">
           <img src={match.user.images[0]} alt={match.user.name} className="w-10 h-10 rounded-full object-cover border border-white/20" />
           <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-dark-800 rounded-full"></div>
        </div>
        
        <div className="flex-1">
           <h3 className="font-bold text-white text-lg leading-tight">{match.user.name}</h3>
           <p className="text-xs text-green-400 font-medium">Online now</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-dark-900">
        {/* Date Separator */}
        <div className="flex justify-center my-4">
            <span className="text-xs text-gray-500 font-medium bg-dark-800 px-3 py-1 rounded-full">Today</span>
        </div>

        {match.chatHistory.map((msg) => (
            <motion.div 
                key={msg.id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
            >
                <div className={`max-w-[80%] sm:max-w-[70%] flex flex-col ${msg.senderId === 'me' ? 'items-end' : 'items-start'}`}>
                    <div 
                        className={`px-4 py-3 rounded-2xl shadow-sm text-sm sm:text-base leading-relaxed ${
                            msg.senderId === 'me' 
                            ? 'bg-brand-600 text-white rounded-tr-sm' 
                            : 'bg-dark-700 text-gray-100 rounded-tl-sm border border-white/5'
                        }`}
                    >
                        {msg.text}
                    </div>
                    <div className="flex items-center gap-1 mt-1 px-1">
                        <span className="text-[10px] text-gray-500">
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {msg.senderId === 'me' && (
                            <span>
                                {msg.status === 'read' ? (
                                    <CheckCheck className="w-3 h-3 text-brand-400" />
                                ) : (
                                    <Check className="w-3 h-3 text-gray-500" />
                                )}
                            </span>
                        )}
                    </div>
                </div>
            </motion.div>
        ))}

        {/* Typing Indicator */}
        <AnimatePresence>
            {match.isTyping && (
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex justify-start"
                >
                    <div className="bg-dark-700 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 border border-white/5">
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-gray-400 rounded-full" />
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-gray-400 rounded-full" />
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-gray-400 rounded-full" />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-dark-800 border-t border-white/10 safe-area-bottom">
         {/* AI Chip */}
         {match.chatHistory.length < 3 && !inputValue && (
            <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-3 flex overflow-x-auto no-scrollbar gap-2 pb-1"
            >
                <button 
                onClick={handleGenerateIcebreaker}
                disabled={isLoadingIcebreaker}
                className="bg-purple-600/20 border border-purple-500/30 text-purple-300 text-xs font-medium px-3 py-2 rounded-full flex items-center gap-2 hover:bg-purple-600/30 transition-all whitespace-nowrap"
                >
                    {isLoadingIcebreaker ? <span className="animate-spin">✨</span> : <Sparkles className="w-3 h-3" />}
                    AI Icebreaker
                </button>
            </motion.div>
         )}

         <div className="flex gap-2 items-end">
            <div className="flex-1 bg-dark-900 border border-white/10 rounded-3xl flex items-center px-4 py-1 focus-within:border-brand-500/50 transition-colors">
                <textarea 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Message..."
                    className="w-full bg-transparent text-white placeholder-gray-500 py-3 max-h-32 focus:outline-none resize-none text-sm sm:text-base"
                    rows={1}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                />
            </div>
            <button 
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className={`p-3 rounded-full shadow-lg transition-all ${
                inputValue.trim() 
                ? 'bg-brand-500 text-white hover:bg-brand-600 hover:scale-105' 
                : 'bg-dark-700 text-gray-500'
            }`}
            >
            <Send className="w-5 h-5" />
            </button>
         </div>
      </div>
    </motion.div>
  );
};

export default ChatView;