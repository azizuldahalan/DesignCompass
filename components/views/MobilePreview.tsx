import React from 'react';
import { DesignElementProps } from '../../types';
import { Card, ButtonPrimary, Badge } from '../ui-elements';
import { Bell, Search, Home, Heart, User, MapPin, Grid, MessageCircle, Send } from 'lucide-react';
import clsx from 'clsx';

export const MobilePreview: React.FC<DesignElementProps> = ({ theme }) => {
  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className={clsx("relative w-[360px] h-[700px] bg-black rounded-[3rem] shadow-2xl border-8 border-gray-800 overflow-hidden shrink-0", theme.styles.font)}>
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-xl z-20"></div>
        
        {/* Screen Content */}
        <div className={clsx("w-full h-full flex flex-col pt-8", theme.styles.bgMain, theme.styles.textMain)}>
          
          {/* Header */}
          <div className="px-5 pb-4 flex items-center justify-between">
            <div>
              <div className={clsx("text-xs font-bold uppercase", theme.styles.textMuted)}>Good Morning</div>
              <div className="text-xl font-bold">Alex Doe</div>
            </div>
            <div className={clsx("w-10 h-10 flex items-center justify-center", theme.styles.bgCard, theme.styles.rounded, theme.styles.shadow)}>
              <Bell size={20} className={theme.styles.textAccent} />
            </div>
          </div>

          {/* Stories / Highlights */}
          <div className="pl-5 pb-6 overflow-x-auto flex gap-4 no-scrollbar">
             {[1,2,3,4,5].map(i => (
                <div key={i} className="flex flex-col items-center gap-2 shrink-0">
                   <div className={clsx("w-16 h-16 p-1 rounded-full", theme.styles.accentBg)}>
                      <img src={`https://picsum.photos/64/64?random=${i+10}`} className="w-full h-full rounded-full object-cover border-2 border-white" alt="story"/>
                   </div>
                   <span className="text-xs font-medium">User {i}</span>
                </div>
             ))}
          </div>

          {/* Main Feed */}
          <div className="flex-1 overflow-y-auto px-5 pb-20 custom-scrollbar space-y-6">
             {/* Feed Card 1 */}
             <Card theme={theme} className="!p-0 overflow-hidden">
                <div className="p-4 flex items-center justify-between">
                   <div className="flex items-center gap-2">
                      <img src="https://picsum.photos/32/32?random=1" className={clsx("w-8 h-8 rounded-full", theme.styles.border)} />
                      <div className="text-sm font-bold">Sarah Connor</div>
                   </div>
                   <Badge theme={theme}>New</Badge>
                </div>
                <div className="h-48 bg-gray-200 relative">
                   <img src="https://picsum.photos/400/300?random=101" className="w-full h-full object-cover" />
                   {theme.id === 'glassmorphism' && (
                      <div className="absolute bottom-4 left-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-xl text-white text-xs">
                         📍 Tokyo, Japan
                      </div>
                   )}
                </div>
                <div className="p-4">
                   <div className="flex items-center gap-4 mb-3">
                      <Heart size={20} className={theme.styles.textAccent} />
                      <MessageCircle size={20} />
                      <Send size={20} />
                   </div>
                   <p className={clsx("text-sm", theme.styles.textMuted)}>
                      <span className={clsx("font-bold mr-2", theme.styles.textMain)}>sarah.c</span>
                      Just exploring the city! The aesthetics here are amazing. #travel #design
                   </p>
                </div>
             </Card>

             {/* Feed Card 2 */}
             <Card theme={theme} className="flex items-center gap-4">
                <div className={clsx("w-12 h-12 flex items-center justify-center shrink-0", theme.styles.accentBg, theme.styles.accentText, theme.styles.rounded)}>
                   <MapPin size={24} />
                </div>
                <div>
                   <h4 className="font-bold text-sm">Nearby Event</h4>
                   <p className={clsx("text-xs", theme.styles.textMuted)}>Design Meetup 2025 • 2km away</p>
                </div>
                <ButtonPrimary theme={theme} className="ml-auto !px-3 !py-1 text-xs">Join</ButtonPrimary>
             </Card>

             {/* Feed Card 3 */}
             <Card theme={theme}>
                <h3 className="font-bold mb-2">Daily Goals</h3>
                <div className="space-y-3">
                   {['Review Designs', 'Team Meeting', 'Coffee Break'].map((goal, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <div className={clsx("w-5 h-5 border-2 rounded flex items-center justify-center", theme.styles.border, i===0 ? theme.styles.accentBg : 'bg-transparent')}>
                            {i===0 && <div className="w-2 h-2 bg-white rounded-full" />}
                         </div>
                         <span className={clsx("text-sm", i===0 && "line-through opacity-50")}>{goal}</span>
                      </div>
                   ))}
                </div>
             </Card>
          </div>

          {/* Bottom Nav */}
          <div className={clsx("absolute bottom-0 left-0 right-0 h-16 flex items-center justify-around px-4 z-10", theme.styles.bgPanel, theme.styles.border, theme.id === 'glassmorphism' ? 'backdrop-blur-xl border-t-white/20' : 'border-t')}>
             <Home size={24} className={theme.styles.textAccent} />
             <Grid size={24} className={theme.styles.textMuted} />
             <div className={clsx("w-12 h-12 -mt-8 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform", theme.styles.accentBg, theme.styles.accentText)}>
                <div className="text-2xl font-light">+</div>
             </div>
             <Heart size={24} className={theme.styles.textMuted} />
             <User size={24} className={theme.styles.textMuted} />
          </div>
          
          {/* Home Indicator */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-500/50 rounded-full z-20"></div>

        </div>
      </div>
    </div>
  );
};