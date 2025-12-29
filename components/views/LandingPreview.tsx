import React from 'react';
import { DesignElementProps } from '../../types';
import { ButtonPrimary, ButtonSecondary, Card, Badge } from '../ui-elements';
import { ArrowRight, CheckCircle, Star, Zap, Shield, Globe } from 'lucide-react';
import clsx from 'clsx';

export const LandingPreview: React.FC<DesignElementProps> = ({ theme }) => {
  return (
    <div className={clsx("w-full h-full overflow-y-auto custom-scrollbar p-8", theme.styles.font, theme.styles.textMain)}>
      {/* Navbar Mockup */}
      <nav className={clsx("flex items-center justify-between mb-16 p-4", theme.styles.bgCard, theme.styles.border, theme.styles.rounded, theme.styles.shadow)}>
        <div className="flex items-center gap-2">
          <div className={clsx("w-8 h-8 flex items-center justify-center", theme.styles.accentBg, theme.styles.rounded)}>
            <Zap size={20} className={theme.styles.accentText} />
          </div>
          <span className="font-bold text-xl">SaaSify</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a href="#" className={theme.styles.navLink}>Features</a>
          <a href="#" className={theme.styles.navLink}>Pricing</a>
          <a href="#" className={theme.styles.navLink}>About</a>
        </div>
        <ButtonPrimary theme={theme} className="text-sm">Get Started</ButtonPrimary>
      </nav>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
        <div>
          <Badge theme={theme} className="mb-4">v2.0 Released</Badge>
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Build faster with <span className={theme.styles.textAccent}>Intelligence</span>.
          </h1>
          <p className={clsx("text-lg mb-8 leading-relaxed", theme.styles.textMuted)}>
            The platform that empowers your team to ship products 10x faster using our proprietary AI-driven workflow engine.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <ButtonPrimary theme={theme}>
              Start Free Trial <ArrowRight size={18} />
            </ButtonPrimary>
            <ButtonSecondary theme={theme}>
              View Demo
            </ButtonSecondary>
          </div>
          
          <div className={clsx("mt-8 flex items-center gap-4 text-sm", theme.styles.textMuted)}>
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <img key={i} src={`https://picsum.photos/32/32?random=${i}`} alt="User" className={clsx("w-8 h-8 rounded-full border-2", theme.id === 'linear' ? 'border-black' : 'border-white')} />
              ))}
            </div>
            <div className="flex items-center gap-1">
              <Star size={16} className="text-yellow-500 fill-yellow-500" />
              <Star size={16} className="text-yellow-500 fill-yellow-500" />
              <Star size={16} className="text-yellow-500 fill-yellow-500" />
              <Star size={16} className="text-yellow-500 fill-yellow-500" />
              <Star size={16} className="text-yellow-500 fill-yellow-500" />
              <span className="font-semibold ml-1">5.0</span>
            </div>
          </div>
        </div>

        <Card theme={theme} className="min-h-[400px] flex items-center justify-center relative overflow-hidden group">
          <div className={clsx("absolute inset-0 opacity-10", theme.styles.accentBg)} />
          <div className="relative z-10 text-center">
            <div className="mb-6 inline-block p-4 rounded-full bg-white/10 backdrop-blur-sm">
               <Globe size={64} className={theme.styles.textAccent} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Global Scale</h3>
            <p className={theme.styles.textMuted}>Deployed to edge locations worldwide.</p>
            
            {/* Floating Elements */}
            <div className={clsx("absolute top-10 left-10 p-3 flex items-center gap-2 text-sm animate-bounce", theme.styles.bgPanel, theme.styles.border, theme.styles.rounded, theme.styles.shadow)}>
              <CheckCircle size={16} className="text-green-500" /> System Operational
            </div>
            <div className={clsx("absolute bottom-10 right-10 p-3 flex items-center gap-2 text-sm animate-pulse", theme.styles.bgPanel, theme.styles.border, theme.styles.rounded, theme.styles.shadow)}>
               <Zap size={16} className="text-yellow-500" /> 99.9% Uptime
            </div>
          </div>
        </Card>
      </div>

      {/* Features Grid */}
      <div className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why choose us?</h2>
          <p className={theme.styles.textMuted}>Everything you need to scale your business.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: "Lightning Fast", desc: "Optimized for speed and performance scores." },
            { icon: Shield, title: "Secure by Default", desc: "Enterprise-grade security baked into the core." },
            { icon: Globe, title: "Global CDN", desc: "Serve your content from 200+ edge locations." }
          ].map((feature, i) => (
            <Card key={i} theme={theme} className="hover:translate-y-[-4px] transition-transform duration-300">
              <div className={clsx("w-12 h-12 flex items-center justify-center mb-4 rounded-lg", theme.styles.accentBg, theme.styles.accentText)}>
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className={theme.styles.textMuted}>{feature.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};