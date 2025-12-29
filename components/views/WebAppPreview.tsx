import React from 'react';
import { DesignElementProps } from '../../types';
import { Card, ButtonPrimary, Badge, Input } from '../ui-elements';
import { Plus, MoreHorizontal, MessageSquare, Paperclip, Calendar } from 'lucide-react';
import clsx from 'clsx';

export const WebAppPreview: React.FC<DesignElementProps> = ({ theme }) => {
  const columns = [
    { title: 'To Do', color: 'bg-red-500' },
    { title: 'In Progress', color: 'bg-yellow-500' },
    { title: 'Done', color: 'bg-green-500' }
  ];

  return (
    <div className={clsx("w-full h-full flex flex-col p-6 overflow-hidden", theme.styles.font, theme.styles.textMain)}>
      {/* App Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">Project Phoenix</h1>
          <p className={theme.styles.textMuted}>Sprint 42 • Oct 12 - Oct 26</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2 mr-2">
             {[1,2,3].map(i => (
                <div key={i} className={clsx("w-8 h-8 rounded-full border-2 flex items-center justify-center bg-gray-300 text-xs font-bold text-gray-700", theme.styles.border)}>
                  U{i}
                </div>
             ))}
          </div>
          <ButtonPrimary theme={theme} className="text-sm">
             <Plus size={16} /> New Task
          </ButtonPrimary>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex h-full gap-6 min-w-[1000px]">
          {columns.map((col, colIndex) => (
            <div key={colIndex} className="flex-1 flex flex-col h-full">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                   <div className={clsx("w-2 h-2 rounded-full", col.color)} />
                   <span className="font-semibold text-sm uppercase tracking-wider">{col.title}</span>
                   <span className={clsx("text-xs px-2 py-0.5 rounded-full", theme.styles.bgCard, theme.styles.textMuted)}>3</span>
                </div>
                <MoreHorizontal size={16} className={theme.styles.textMuted} />
              </div>
              
              <div className={clsx("flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar", theme.id === 'bento' ? '' : 'rounded-xl')}>
                {[1, 2, 3].map((item, itemIndex) => (
                  <Card key={itemIndex} theme={theme} className="group cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <Badge theme={theme} className={itemIndex === 0 ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"}>
                        {itemIndex === 0 ? 'High Priority' : 'Design'}
                      </Badge>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal size={16} className={theme.styles.textMuted} />
                      </button>
                    </div>
                    <h4 className="font-bold mb-2">Implement new {theme.name} layout system</h4>
                    <p className={clsx("text-sm mb-4 line-clamp-2", theme.styles.textMuted)}>
                      We need to refactor the main grid component to support the new responsive requirements.
                    </p>
                    
                    {itemIndex === 1 && (
                       <div className={clsx("mb-4 h-24 rounded-lg overflow-hidden relative", theme.styles.border)}>
                          <img src={`https://picsum.photos/400/200?random=${colIndex}${itemIndex}`} alt="attachment" className="w-full h-full object-cover" />
                       </div>
                    )}

                    <div className={clsx("flex items-center justify-between pt-3 border-t text-xs", theme.id === 'linear' ? 'border-white/10' : 'border-gray-100')}>
                       <div className="flex items-center gap-3 text-gray-400">
                          <span className="flex items-center gap-1 hover:text-gray-500"><MessageSquare size={14} /> 4</span>
                          <span className="flex items-center gap-1 hover:text-gray-500"><Paperclip size={14} /> 2</span>
                       </div>
                       <div className="flex items-center gap-1 text-gray-400">
                          <Calendar size={14} />
                          <span>Due Oct 24</span>
                       </div>
                    </div>
                  </Card>
                ))}
                
                <button className={clsx("w-full py-2 border-2 border-dashed rounded-lg flex items-center justify-center gap-2 text-sm font-medium transition-colors opacity-50 hover:opacity-100", theme.styles.border, theme.styles.textMuted)}>
                   <Plus size={16} /> Add Task
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};