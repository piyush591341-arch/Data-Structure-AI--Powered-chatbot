
import React from 'react';

interface SidebarProps {
  onNewChat: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onNewChat }) => {
  return (
    <div className="hidden md:flex flex-col w-72 bg-slate-900 border-r border-slate-800 h-screen p-4">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <i className="fas fa-terminal text-white text-lg"></i>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">DSA Maestro</h1>
      </div>

      <button 
        onClick={onNewChat}
        className="flex items-center gap-3 w-full bg-slate-800 hover:bg-slate-750 text-slate-200 p-3 rounded-xl transition-all border border-slate-700 hover:border-indigo-500/50 mb-6 group"
      >
        <i className="fas fa-plus text-slate-400 group-hover:text-indigo-400"></i>
        <span className="font-medium">New Session</span>
      </button>

      <div className="flex-1 overflow-y-auto space-y-2">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">Popular Topics</p>
        {['Sorting Algorithms', 'Graph Traversal', 'Dynamic Programming', 'B-Trees', 'Big O Notation'].map((topic) => (
          <div 
            key={topic}
            className="p-3 text-sm text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-lg cursor-pointer transition-colors flex items-center gap-3"
          >
            <i className="fas fa-hashtag text-slate-600"></i>
            {topic}
          </div>
        ))}
      </div>

      <div className="mt-auto pt-4 border-t border-slate-800">
        <div className="flex items-center gap-3 p-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500"></div>
          <div>
            <p className="text-sm font-medium text-white">Guest Student</p>
            <p className="text-xs text-slate-500 italic">Complexity: O(log N)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
