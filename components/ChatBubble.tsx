
import React from 'react';
import { Message } from '../types';

interface ChatBubbleProps {
  message: Message;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  // Simple formatting for markdown-like content
  const formatContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      // Handle code blocks
      if (line.startsWith('```')) return null; // Very simplified
      
      let formattedLine = line;
      // Bold
      formattedLine = formattedLine.replace(/\*\*(.*?)\*\*/g, '<strong class="text-indigo-300">$1</strong>');
      // Inline code
      formattedLine = formattedLine.replace(/`(.*?)`/g, '<code class="bg-slate-800 px-1.5 py-0.5 rounded text-pink-400 code-font text-xs">$1</code>');

      return (
        <p 
          key={i} 
          className={`mb-2 leading-relaxed ${line.trim() === '' ? 'h-2' : ''}`}
          dangerouslySetInnerHTML={{ __html: formattedLine }}
        />
      );
    });
  };

  return (
    <div className={`flex w-full ${isAssistant ? 'justify-start' : 'justify-end'} mb-6 animate-fadeIn`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] ${isAssistant ? 'flex-row' : 'flex-row-reverse'} gap-3`}>
        <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center shadow-md ${
          isAssistant ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300'
        }`}>
          <i className={`fas ${isAssistant ? 'fa-robot' : 'fa-user'} text-xs`}></i>
        </div>
        
        <div className={`p-4 rounded-2xl shadow-sm ${
          isAssistant 
            ? 'bg-slate-800 text-slate-100 border border-slate-700/50 rounded-tl-none' 
            : 'bg-indigo-600 text-white rounded-tr-none'
        }`}>
          <div className="text-sm md:text-base whitespace-pre-wrap">
            {formatContent(message.content)}
          </div>
          <div className={`text-[10px] mt-2 opacity-50 flex items-center ${isAssistant ? 'justify-start' : 'justify-end'}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBubble;
