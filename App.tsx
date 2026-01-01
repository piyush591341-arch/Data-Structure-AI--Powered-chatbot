
import React, { useState, useRef, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatBubble from './components/ChatBubble';
import { geminiService } from './services/geminiService';
import { Message } from './types';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Welcome, Student. I am the **DSA Maestro**. I specialize in Data Structures and Algorithms. \n\nAsk me about **sorting**, **trees**, **graphs**, or **dynamic programming**. Don't waste my time with unrelated questions, or you'll regret it. How can I help your logic today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const botResponseText = await geminiService.sendMessage(messages, inputValue);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: botResponseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: "New session initiated. The buffer is clear. What DSA problem shall we tackle?",
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden">
      {/* Desktop Sidebar */}
      <Sidebar onNewChat={resetChat} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-900/50">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="md:hidden w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
              <i className="fas fa-terminal text-white"></i>
            </div>
            <div>
              <h2 className="font-bold text-white tracking-wide">DSA Instructor</h2>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Active System</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-slate-400 hover:text-white p-2">
              <i className="fas fa-search"></i>
            </button>
            <button className="text-slate-400 hover:text-white p-2">
              <i className="fas fa-cog"></i>
            </button>
          </div>
        </header>

        {/* Chat Log */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 md:p-8 space-y-2 scroll-smooth"
        >
          {messages.map((msg) => (
            <ChatBubble key={msg.id} message={msg} />
          ))}
          {isLoading && (
            <div className="flex justify-start mb-6 animate-pulse">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                  <i className="fas fa-microchip text-white text-xs"></i>
                </div>
                <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-700/50 flex gap-2">
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-6 bg-slate-900/80 border-t border-slate-800">
          <div className="max-w-4xl mx-auto relative">
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about Quicksort, LinkedLists, or Complexity..."
              className="w-full bg-slate-800 border border-slate-700 text-white pl-4 pr-16 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all shadow-lg placeholder:text-slate-500"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !inputValue.trim()}
              className={`absolute right-2 top-2 bottom-2 px-6 rounded-xl font-bold flex items-center justify-center transition-all ${
                isLoading || !inputValue.trim() 
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'
              }`}
            >
              <i className="fas fa-paper-plane mr-2 text-xs"></i>
              SEND
            </button>
          </div>
          <p className="text-center text-[10px] text-slate-500 mt-3 font-medium uppercase tracking-widest">
            AI can hallucinate complexity. Verify with a debugger.
          </p>
        </div>
      </main>
    </div>
  );
};

export default App;
