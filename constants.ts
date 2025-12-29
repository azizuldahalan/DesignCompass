import { ThemeConfig } from './types';

export const STYLES: ThemeConfig[] = [
  // --- Layout & Structure ---
  {
    id: 'linear',
    category: 'Layout & Structure',
    name: 'Dark SaaS / Linear',
    description: 'A sophisticated, dark-themed aesthetic popularized by Linear and Vercel. Focuses on subtle borders, glowing gradients, and high contrast.',
    suitableFor: ['Developer Tools', 'SaaS Platforms', 'Data-heavy Apps'],
    pros: ['Reduces eye strain', 'Looks premium/tech-focused', 'High perceived value'],
    cons: ['Can feel cold', 'Accessibility challenges with low contrast', 'Overused in tech'],
    aiPrompt: `Design a modern dark-mode SaaS interface.
Style Name: Linear / Modern Dark
Colors: Background #0B0E14, Panels #151921, Borders #2E333D, Accents #5E6AD2 (Blurple).
Typography: Inter or Sans-serif, tracking-tight.
Key Characteristics:
- 1px subtle borders with low opacity.
- subtle radial gradients or "glows" behind elements.
- dense information density.
- high contrast text (white vs gray).
- small border radius (6px-8px).`,
    styles: {
      font: 'font-[Inter]',
      bgMain: 'bg-[#0B0C0E]',
      bgPanel: 'bg-[#14161B]',
      bgCard: 'bg-[#181A20]',
      textMain: 'text-gray-100',
      textMuted: 'text-gray-400',
      textAccent: 'text-indigo-400',
      border: 'border border-white/10',
      accentBg: 'bg-indigo-600',
      accentText: 'text-white',
      rounded: 'rounded-md',
      shadow: 'shadow-lg shadow-black/40',
      buttonPrimary: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0px_0px_15px_rgba(79,70,229,0.4)] transition-all',
      buttonSecondary: 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10',
      input: 'bg-[#0F1115] border border-white/10 text-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-gray-600',
      badge: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20',
      navLink: 'text-gray-400 hover:text-white transition-colors',
    },
    variants: [
      {
        id: 'default',
        name: 'Dark Mode',
        styles: {}
      },
      {
        id: 'light',
        name: 'Light Mode',
        aiPrompt: `Design a modern light-mode SaaS interface.
Style Name: Linear Light
Colors: Background Gray-50, Panels White, Accents Indigo.
Typography: Inter.
Key Characteristics:
- Clean 1px borders (gray-200).
- Soft shadows.
- Professional, airy layout.
- High contrast text (Gray-900).`,
        styles: {
          bgMain: 'bg-gray-50',
          bgPanel: 'bg-white',
          bgCard: 'bg-white',
          textMain: 'text-gray-900',
          textMuted: 'text-gray-500',
          textAccent: 'text-indigo-600',
          border: 'border border-gray-200',
          accentBg: 'bg-indigo-600',
          accentText: 'text-white',
          shadow: 'shadow-md shadow-gray-200/50',
          buttonPrimary: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200',
          buttonSecondary: 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200',
          input: 'bg-white border border-gray-200 text-gray-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-gray-400',
          badge: 'bg-indigo-50 text-indigo-600 border border-indigo-100',
          navLink: 'text-gray-600 hover:text-gray-900 transition-colors',
        }
      }
    ]
  },
  {
    id: 'bento',
    category: 'Layout & Structure',
    name: 'Bento Grid',
    description: 'Modular, grid-based layout inspired by Apple promotional materials. Focuses on content organization and rounded corners.',
    suitableFor: ['Product Features', 'Portfolios', 'Dashboards'],
    pros: ['Responsive friendly', 'Organized content', 'Clean aesthetic'],
    cons: ['Can feel repetitive', 'Needs high-quality assets', 'Rigid structure'],
    aiPrompt: `Design a Bento Grid web interface.
Style Name: Bento UI / Apple Style
Colors: Off-white background #F5F5F7, Cards #FFFFFF.
Typography: SF Pro Display or Inter.
Key Characteristics:
- Grid-based layout (CSS Grid).
- Large border radius (24px-32px).
- Content overflow hidden in cards.`,
    styles: {
      font: 'font-[Outfit]',
      bgMain: 'bg-[#F2F2F7]',
      bgPanel: 'bg-[#FFFFFF]',
      bgCard: 'bg-[#FFFFFF]',
      textMain: 'text-[#1D1D1F]',
      textMuted: 'text-[#86868B]',
      textAccent: 'text-[#0071E3]',
      border: 'border-0',
      accentBg: 'bg-[#0071E3]',
      accentText: 'text-white',
      rounded: 'rounded-[2rem]',
      shadow: 'shadow-sm',
      buttonPrimary: 'bg-[#0071E3] text-white hover:bg-[#0077ED] rounded-full px-6 transition-colors shadow-sm',
      buttonSecondary: 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] rounded-full px-6 transition-colors',
      input: 'bg-[#F5F5F7] border-0 text-[#1D1D1F] placeholder-gray-400 focus:ring-2 focus:ring-[#0071E3] rounded-xl px-4',
      badge: 'bg-gray-100 text-gray-800 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide',
      navLink: 'text-[#1D1D1F] hover:text-[#0071E3] font-medium transition-colors',
    },
    variants: [
        {
            id: 'default',
            name: 'Light Mode',
            styles: {}
        },
        {
            id: 'dark',
            name: 'Dark Mode',
            aiPrompt: `Design a Dark Mode Bento Grid interface.
Style Name: Bento Dark
Colors: Background Black, Cards Dark Gray (#1C1C1E).
Typography: SF Pro or Inter.
Key Characteristics:
- Deep contrasts.
- Subtle separation between cards.
- Blue accents (#2997FF).`,
            styles: {
                bgMain: 'bg-black',
                bgPanel: 'bg-[#1C1C1E]',
                bgCard: 'bg-[#1C1C1E]',
                textMain: 'text-[#F5F5F7]',
                textMuted: 'text-[#86868B]',
                input: 'bg-[#2C2C2E] border-0 text-white placeholder-gray-500',
                buttonSecondary: 'bg-[#2C2C2E] text-white hover:bg-[#3A3A3C]',
                badge: 'bg-[#2C2C2E] text-gray-300',
                navLink: 'text-[#F5F5F7] hover:text-[#2997FF]',
            }
        },
        {
            id: 'corporate',
            name: 'Corporate Pro',
            aiPrompt: `Design a Corporate Bento Grid interface.
Style Name: Bento Corporate
Colors: Slate-50 Background, White Cards, Navy Blue Accents.
Typography: Inter.
Key Characteristics:
- Trustworthy color palette.
- High organization.
- Clean and professional look.`,
            styles: {
                bgMain: 'bg-slate-50',
                bgPanel: 'bg-white',
                textAccent: 'text-blue-800',
                accentBg: 'bg-blue-800',
                buttonPrimary: 'bg-blue-800 text-white hover:bg-blue-900',
                badge: 'bg-blue-50 text-blue-800',
                navLink: 'text-slate-700 hover:text-blue-800',
            }
        }
    ]
  },
  {
    id: 'visible-grid',
    category: 'Layout & Structure',
    name: 'Structural / Visible Grid',
    description: 'Emphasizes layout organization with clearly defined, visible grid lines. Distinct from technical blueprints, this is editorial and rhythmic.',
    suitableFor: ['News Sites', 'Fashion Retail', 'Architecture Portfolios'],
    pros: ['Clear hierarchy', 'Organized information', 'Modern editorial feel'],
    cons: ['Can feel rigid', 'Requires disciplined content', 'Visual clutter if overdone'],
    aiPrompt: `Design a web interface with Visible Grids.
Style Name: Structural Grid / Editorial
Colors: White background, Light Gray (#E5E5E5) grid lines, Black text.
Typography: Helvetica or Inter.
Key Characteristics:
- Visible solid borders separating all content areas.
- Asymmetrical grid layouts.
- No border radius (0px).
- Clean, structured look.`,
    styles: {
      font: 'font-[Inter]',
      bgMain: 'bg-white',
      bgPanel: 'bg-white',
      bgCard: 'bg-white border-r border-b border-gray-200',
      textMain: 'text-black',
      textMuted: 'text-gray-500',
      textAccent: 'text-black',
      border: 'border border-gray-200',
      accentBg: 'bg-black',
      accentText: 'text-white',
      rounded: 'rounded-none',
      shadow: 'shadow-none',
      buttonPrimary: 'bg-black text-white hover:bg-gray-800 border-0 rounded-none px-6 py-3',
      buttonSecondary: 'bg-white text-black border border-black hover:bg-gray-50 rounded-none px-6 py-3',
      input: 'bg-gray-50 border border-gray-200 text-black px-4 py-2 rounded-none focus:border-black focus:outline-none',
      badge: 'bg-gray-100 text-black border border-gray-200 text-xs uppercase tracking-wider px-2 py-1',
      navLink: 'text-black font-medium hover:underline decoration-1 underline-offset-4',
    },
    variants: [
        { id: 'default', name: 'Original', styles: {} },
        {
            id: 'blueprint',
            name: 'Blueprint',
            aiPrompt: `Design a Blueprint Style Visible Grid interface.
Style Name: Blueprint Grid
Colors: Royal Blue (#0047AB) background, White lines.
Typography: Monospace or Technical Sans.
Key Characteristics:
- White grid lines on blue.
- Engineering aesthetic.
- High contrast.`,
            styles: {
                bgMain: 'bg-[#0047AB]',
                bgPanel: 'bg-[#0047AB]',
                bgCard: 'bg-[#0047AB] border-r border-b border-white/30',
                textMain: 'text-white',
                textMuted: 'text-blue-200',
                textAccent: 'text-white',
                border: 'border border-white/30',
                accentBg: 'bg-white',
                accentText: 'text-[#0047AB]',
                buttonPrimary: 'bg-white text-[#0047AB] hover:bg-blue-50',
                buttonSecondary: 'bg-transparent text-white border border-white hover:bg-white/10',
                input: 'bg-white/10 border border-white/30 text-white placeholder-blue-300 focus:border-white',
                badge: 'bg-blue-800 text-white border border-blue-400',
                navLink: 'text-white hover:text-blue-200',
            }
        },
        {
            id: 'dark-editorial',
            name: 'Dark Editorial',
            aiPrompt: `Design a Dark Editorial Grid interface.
Style Name: Dark Structural
Colors: Matte Black background, Dark Gray lines (#333).
Typography: Editorial Serif or Sans.
Key Characteristics:
- Subtle dark grid lines.
- White text.
- Sophisticated fashion/art vibe.`,
            styles: {
                bgMain: 'bg-[#121212]',
                bgPanel: 'bg-[#121212]',
                bgCard: 'bg-[#121212] border-r border-b border-[#333]',
                textMain: 'text-[#e0e0e0]',
                textMuted: 'text-[#888]',
                textAccent: 'text-white',
                border: 'border border-[#333]',
                accentBg: 'bg-white',
                accentText: 'text-black',
                buttonPrimary: 'bg-white text-black hover:bg-gray-200',
                buttonSecondary: 'bg-transparent text-white border border-white hover:bg-white/10',
                input: 'bg-[#1E1E1E] border border-[#333] text-white',
                badge: 'bg-[#1E1E1E] text-white border border-[#333]',
                navLink: 'text-white hover:underline',
            }
        }
    ]
  },
  {
    id: 'parallax',
    category: 'Layout & Structure',
    name: 'Parallax Depth',
    description: 'Creates a sense of depth by moving background elements at a different speed than foreground elements as the user scrolls.',
    suitableFor: ['Storytelling', 'Landing Pages', 'Game Promotion'],
    pros: ['Immersive', 'Engaging', 'Directs user focus'],
    cons: ['Performance cost', 'Mobile tricky', 'Can cause motion sickness'],
    aiPrompt: `Design a Parallax / Depth-based web interface.
Style Name: Parallax Depth
Colors: Deep Blue (#0F172A) to lighter teals. Layered gradients.
Typography: Sans-serif (clean).
Key Characteristics:
- Floating cards with high shadow depth (shadow-2xl).
- Layered background elements (z-index play).
- Elements that look like they are floating above each other.`,
    styles: {
      font: 'font-[Inter]',
      bgMain: 'bg-slate-900',
      bgPanel: 'bg-slate-800/80 backdrop-blur-sm',
      bgCard: 'bg-slate-800 border border-slate-700 hover:-translate-y-2 transition-transform duration-500',
      textMain: 'text-white',
      textMuted: 'text-slate-400',
      textAccent: 'text-teal-400',
      border: 'border border-slate-700',
      accentBg: 'bg-teal-500',
      accentText: 'text-slate-900',
      rounded: 'rounded-xl',
      shadow: 'shadow-2xl shadow-black/50',
      buttonPrimary: 'bg-teal-500 text-slate-900 font-bold hover:bg-teal-400 shadow-[0_10px_20px_-5px_rgba(20,184,166,0.4)] transition-all transform hover:scale-105',
      buttonSecondary: 'bg-transparent border border-teal-500 text-teal-400 hover:bg-teal-500/10',
      input: 'bg-slate-800 border border-slate-600 text-white rounded-lg px-4 py-2 focus:border-teal-500',
      badge: 'bg-slate-900 text-teal-400 border border-teal-500/50 shadow-lg',
      navLink: 'text-slate-300 hover:text-white hover:translate-x-1 transition-all',
    },
  },
  {
    id: 'fluid',
    category: 'Layout & Structure',
    name: 'Fluid / Responsive',
    description: 'Flexible structures that adapt proportionally. Uses percentages and fluid typography rather than fixed breakpoints.',
    suitableFor: ['News Portals', 'E-commerce', 'Content-heavy sites'],
    pros: ['Perfect on any device', 'Future proof', 'Natural feel'],
    cons: ['Complex coding', 'Hard to control exact pixel look', 'QA heavy'],
    aiPrompt: `Design a Fluid / Responsive web interface.
Style Name: Fluid Modern
Colors: Neutral Gray scale with a primary accent (Blue or Green).
Typography: System UI or Inter (Fluid sizing).
Key Characteristics:
- Elements occupy % width (e.g. w-full, w-1/2).
- Clean, standard spacing (p-4, p-6).
- Minimalistic container queries style.`,
    styles: {
      font: 'font-[Inter]',
      bgMain: 'bg-gray-50',
      bgPanel: 'bg-white',
      bgCard: 'bg-white flex-1 min-w-[300px]', // Stimulates fluid flexing
      textMain: 'text-gray-900',
      textMuted: 'text-gray-500',
      textAccent: 'text-emerald-600',
      border: 'border border-gray-200',
      accentBg: 'bg-emerald-600',
      accentText: 'text-white',
      rounded: 'rounded-lg',
      shadow: 'shadow-md',
      buttonPrimary: 'bg-emerald-600 text-white w-full md:w-auto hover:bg-emerald-700 transition-colors',
      buttonSecondary: 'bg-white text-gray-700 border border-gray-300 w-full md:w-auto hover:bg-gray-50',
      input: 'bg-white border border-gray-300 text-gray-900 w-full focus:ring-2 focus:ring-emerald-500 outline-none rounded-lg',
      badge: 'bg-emerald-100 text-emerald-800 rounded-full px-2',
      navLink: 'text-gray-600 hover:text-emerald-600 font-medium',
    },
  },
  {
    id: 'blueprint',
    category: 'Layout & Structure',
    name: 'Blueprint / Technical',
    description: 'Inspired by technical drawings and CAD interfaces. Features dashed lines, measurement markers, and a raw engineering aesthetic.',
    suitableFor: ['DevTools', 'Architecture', 'Documentation'],
    pros: ['Highly functional look', 'Trustworthy/Precise', 'Distinctive'],
    cons: ['Can look unfinished', 'Visual noise from lines', 'Niche appeal'],
    aiPrompt: `Design a Technical / Blueprint web interface.
Style Name: Technical Wireframe
Colors: Blueprint Blue (#E0E7FF) or Graph Paper White.
Typography: Space Mono, JetBrains Mono, or Courier.
Key Characteristics:
- Visible dashed guide lines.
- Measurement markers and crosshairs.
- Monospaced typography.
- 1px technical borders.`,
    styles: {
      font: 'font-[\'Space_Mono\']',
      bgMain: 'bg-slate-50',
      bgPanel: 'bg-white',
      bgCard: 'bg-white',
      textMain: 'text-slate-700',
      textMuted: 'text-slate-400',
      textAccent: 'text-blue-600',
      border: 'border border-dashed border-slate-300',
      accentBg: 'bg-blue-600',
      accentText: 'text-white',
      rounded: 'rounded-none',
      shadow: 'shadow-none',
      buttonPrimary: 'bg-blue-600 text-white border border-blue-600 hover:bg-blue-700 font-mono text-xs uppercase tracking-wider',
      buttonSecondary: 'bg-transparent text-slate-600 border border-slate-300 hover:border-slate-500 font-mono text-xs uppercase tracking-wider',
      input: 'bg-slate-50 border-b border-slate-300 font-mono text-sm focus:border-blue-500 focus:outline-none',
      badge: 'bg-slate-100 text-slate-600 border border-slate-200 text-[10px] font-mono',
      navLink: 'text-slate-600 hover:text-blue-600 font-mono text-xs uppercase',
    },
  },
  {
    id: 'ultra-minimal',
    category: 'Layout & Structure',
    name: 'Ultra Minimal / Mini-Site',
    description: 'Radical reductionism. Embraces massive whitespace, centered layouts, and limited elements. Popular for 2025 "Mini-sites".',
    suitableFor: ['Personal Brands', 'Exclusive Products', 'Landing Pages'],
    pros: ['Fast load times', 'Focus on essential content', 'Elegant'],
    cons: ['Not scalable for complex apps', 'Risk of looking empty', 'Hard to convey much info'],
    aiPrompt: `Design an Ultra-Minimalist web interface.
Style Name: Radical Minimalism
Colors: Pure White (#FFFFFF) and Pure Black (#000000).
Typography: Inter or Helvetica (Light weights).
Key Characteristics:
- Massive negative space (whitespace).
- Centered content.
- Few elements (less is more).
- Subtle interactions.`,
    styles: {
      font: 'font-[Inter]',
      bgMain: 'bg-white',
      bgPanel: 'bg-white',
      bgCard: 'bg-white',
      textMain: 'text-black',
      textMuted: 'text-gray-400',
      textAccent: 'text-gray-900',
      border: 'border-0',
      accentBg: 'bg-black',
      accentText: 'text-white',
      rounded: 'rounded-none',
      shadow: 'shadow-none',
      buttonPrimary: 'bg-black text-white rounded-full px-8 py-3 hover:bg-gray-800 transition-all font-light',
      buttonSecondary: 'bg-white text-black border border-gray-200 rounded-full px-8 py-3 hover:border-black transition-all font-light',
      input: 'bg-transparent border-b border-gray-200 text-black text-center placeholder-gray-300 focus:border-black focus:outline-none text-xl py-2',
      badge: 'bg-gray-50 text-gray-500 rounded-full px-3 py-1 text-xs',
      navLink: 'text-gray-500 hover:text-black transition-colors font-light',
    },
  },
  {
    id: 'swiss',
    category: 'Layout & Structure',
    name: 'Swiss International',
    description: 'Minimalist, grid-obsessed design style focused on typography and whitespace. Use of heavy sans-serif fonts and stark lines.',
    suitableFor: ['Fashion', 'Architecture', 'Editorials'],
    pros: ['Timeless', 'Content-first', 'Sophisticated'],
    cons: ['Can look boring', 'Unforgiving layout', 'Requires excellent typography'],
    aiPrompt: `Design a Swiss International Style web interface.
Style Name: Swiss / International
Colors: White background, Black text, Red accents (#FF0000).
Typography: Helvetica, Inter, or Arial (Bold/Black weights).
Key Characteristics:
- Strict grid alignment.
- Visible grid lines (1px black).
- Huge typography.
- No shadows (flat).`,
    styles: {
      font: 'font-[\'Inter\'] tracking-tight',
      bgMain: 'bg-[#F0F0F0]',
      bgPanel: 'bg-white',
      bgCard: 'bg-white',
      textMain: 'text-black',
      textMuted: 'text-gray-500',
      textAccent: 'text-[#D32F2F]',
      border: 'border border-black',
      accentBg: 'bg-[#D32F2F]',
      accentText: 'text-white',
      rounded: 'rounded-none',
      shadow: 'shadow-none',
      buttonPrimary: 'bg-black text-white hover:bg-[#D32F2F] transition-colors font-bold text-sm tracking-widest uppercase py-3',
      buttonSecondary: 'bg-transparent border border-black text-black hover:bg-black hover:text-white transition-colors font-bold text-sm tracking-widest uppercase py-3',
      input: 'bg-white border-b-2 border-black text-black placeholder-gray-400 focus:outline-none focus:border-[#D32F2F] px-0 rounded-none',
      badge: 'bg-[#D32F2F] text-white text-[10px] uppercase tracking-widest px-2 py-1',
      navLink: 'text-black font-bold uppercase text-xs tracking-widest hover:text-[#D32F2F] hover:underline decoration-2 underline-offset-4',
    },
    variants: [
        { id: 'default', name: 'Original', styles: {} },
        {
            id: 'bauhaus',
            name: 'Bauhaus',
            aiPrompt: `Design a Bauhaus inspired Swiss interface.
Style Name: Bauhaus / Geometric
Colors: Primary colors (Red, Blue, Yellow) on Light Grey.
Typography: Geometric Sans.
Key Characteristics:
- Geometric shapes.
- Primary color palette.
- Asymmetrical balance.`,
            styles: {
                bgMain: 'bg-[#F0F0F0]',
                bgPanel: 'bg-white',
                textMain: 'text-black',
                textAccent: 'text-[#EAB308]',
                accentBg: 'bg-[#2563EB]',
                buttonPrimary: 'bg-[#2563EB] text-white hover:bg-[#EAB308]',
                border: 'border border-black',
                input: 'focus:border-[#2563EB]',
                badge: 'bg-[#EAB308] text-black',
                navLink: 'text-black hover:text-[#2563EB]'
            }
        },
        {
            id: 'inverted',
            name: 'Monochrome',
            aiPrompt: `Design a Monochrome Inverted Swiss interface.
Style Name: Dark Swiss
Colors: Black background, White text, White borders.
Typography: Bold Helvetica.
Key Characteristics:
- Stark black and white contrast.
- Inverted classic Swiss style.
- Minimalist.`,
            styles: {
                bgMain: 'bg-black',
                bgPanel: 'bg-black',
                bgCard: 'bg-black border border-white',
                textMain: 'text-white',
                textMuted: 'text-gray-400',
                textAccent: 'text-white',
                border: 'border border-white',
                accentBg: 'bg-white',
                accentText: 'text-black',
                buttonPrimary: 'bg-white text-black hover:bg-gray-200',
                buttonSecondary: 'bg-black text-white border border-white hover:bg-white hover:text-black',
                input: 'bg-black border-b-2 border-white text-white focus:border-gray-400',
                badge: 'bg-white text-black',
                navLink: 'text-white hover:underline'
            }
        }
    ]
  },

  // --- Color & Visual Style ---
  {
    id: 'retro-nostalgia',
    category: 'Color & Visual Style',
    name: 'Retro Nostalgia',
    description: 'Warm, 70s-80s inspired aesthetic. distinct from pixel art. Uses serif fonts, cream backgrounds, and warm earthy tones.',
    suitableFor: ['Lifestyle Brands', 'Blogs', 'Artisanal Products'],
    pros: ['Comforting/Warm', 'High personality', 'Stands out from tech blue'],
    cons: ['Can feel dated', 'Not suitable for high-tech', 'Color matching is hard'],
    aiPrompt: `Design a Retro Nostalgia web interface (70s/80s magazine style).
Style Name: Retro Warmth
Colors: Cream (#FFFBF0), Burnt Orange (#C2410C), Olive, Brown.
Typography: Fraunces, Cooper Black, or Serif.
Key Characteristics:
- Warm color palette.
- Serif headlines.
- Soft borders or paper textures.
- Friendly, organic feel.`,
    styles: {
      font: 'font-[\'Fraunces\']',
      bgMain: 'bg-[#FDF6E3]',
      bgPanel: 'bg-[#FFFBF0]',
      bgCard: 'bg-[#FFFBF0] border border-[#E6DCC8]',
      textMain: 'text-[#433422]',
      textMuted: 'text-[#8C7B66]',
      textAccent: 'text-[#C2410C]',
      border: 'border-2 border-[#E6DCC8]',
      accentBg: 'bg-[#C2410C]',
      accentText: 'text-[#FFFBF0]',
      rounded: 'rounded-lg',
      shadow: 'shadow-[4px_4px_0px_0px_#D4C5A9]',
      buttonPrimary: 'bg-[#C2410C] text-[#FFFBF0] hover:bg-[#9A3412] rounded-full px-6 py-2 transition-all font-serif',
      buttonSecondary: 'bg-transparent border-2 border-[#C2410C] text-[#C2410C] hover:bg-[#C2410C]/10 rounded-full',
      input: 'bg-white border-2 border-[#E6DCC8] text-[#433422] rounded-lg px-4 focus:border-[#C2410C] focus:outline-none font-serif',
      badge: 'bg-[#E6DCC8] text-[#433422] px-3 py-1 rounded-full text-xs font-bold',
      navLink: 'text-[#433422] hover:text-[#C2410C] font-serif italic text-lg',
    },
    variants: [
        { id: 'default', name: 'Autumn', styles: {} },
        {
            id: 'berry',
            name: 'Berry',
            aiPrompt: `Design a Berry Themed Retro interface.
Style Name: Retro Berry
Colors: Light Pink background, Deep Magenta/Berry accents.
Typography: Serif.
Key Characteristics:
- Feminine, warm aesthetic.
- Soft pink borders.
- Romantic feel.`,
            styles: {
                bgMain: 'bg-[#FDF2F8]',
                bgPanel: 'bg-[#FFF0F5]',
                bgCard: 'bg-[#FFF0F5] border border-[#FBCFE8]',
                textMain: 'text-[#831843]',
                textMuted: 'text-[#BE185D]',
                textAccent: 'text-[#DB2777]',
                border: 'border-2 border-[#FBCFE8]',
                accentBg: 'bg-[#DB2777]',
                buttonPrimary: 'bg-[#DB2777] text-white hover:bg-[#BE185D]',
                input: 'bg-white border-2 border-[#FBCFE8] text-[#831843]',
                badge: 'bg-[#FBCFE8] text-[#831843]',
                navLink: 'text-[#831843] hover:text-[#DB2777]',
            }
        }
    ]
  },
  {
    id: 'soft-diffusion',
    category: 'Color & Visual Style',
    name: 'Soft Diffusion / Blur',
    description: 'Uses Gaussian blur and soft color layers to create a dreamy, ethereal atmosphere. distinct from glassmorphism by focusing on background atmosphere.',
    suitableFor: ['Wellness', 'Beauty', 'Modern SaaS'],
    pros: ['Very calming', 'Modern and clean', 'Focuses attention gently'],
    cons: ['Performance (blur calculation)', 'Low contrast risks', 'Can look washed out'],
    aiPrompt: `Design a Soft Diffusion web interface.
Style Name: Blurred / Ethereal
Colors: White background with large, colorful blurred orbs (Blue, Purple, Peach).
Typography: Inter or Sans-serif.
Key Characteristics:
- Massive background blurs (filter: blur(100px)).
- Clean white foreground elements.
- Soft, spread-out shadows.`,
    styles: {
      font: 'font-[Inter]',
      bgMain: 'bg-white bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-pink-100 to-white',
      bgPanel: 'bg-white/60 backdrop-blur-lg',
      bgCard: 'bg-white/80 backdrop-blur-md shadow-sm',
      textMain: 'text-slate-800',
      textMuted: 'text-slate-500',
      textAccent: 'text-indigo-500',
      border: 'border-none',
      accentBg: 'bg-indigo-500',
      accentText: 'text-white',
      rounded: 'rounded-2xl',
      shadow: 'shadow-[0_20px_50px_rgba(8,_112,_184,_0.07)]',
      buttonPrimary: 'bg-indigo-500 text-white hover:bg-indigo-600 rounded-full px-8 shadow-lg shadow-indigo-500/20 transition-all',
      buttonSecondary: 'bg-white text-slate-700 hover:bg-slate-50 rounded-full px-8 shadow-sm border border-slate-100',
      input: 'bg-white/50 border border-slate-100 text-slate-800 rounded-xl px-4 focus:bg-white focus:shadow-md transition-all outline-none',
      badge: 'bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-medium',
      navLink: 'text-slate-600 hover:text-indigo-600 font-medium transition-colors',
    },
  },
  {
    id: 'vibrant-gradients',
    category: 'Color & Visual Style',
    name: 'Vibrant Mesh Gradients',
    description: 'High-energy, multi-color mesh gradients often used by modern tech brands (like Stripe). Bright, clean, and optimistic.',
    suitableFor: ['Fintech', 'SaaS', 'Marketing Sites'],
    pros: ['Very trendy', 'High energy', 'Flexible branding'],
    cons: ['Can be distracting', 'Hard to overlay text', 'File size (if images)'],
    aiPrompt: `Design a Vibrant Mesh Gradient web interface.
Style Name: Mesh Gradient
Colors: High-key saturated blend (Cyan, Magenta, Yellow, White).
Typography: Inter or Geometric Sans.
Key Characteristics:
- White cards with high border-radius.
- Colorful, moving mesh background.
- Clean typography to balance the noise.`,
    styles: {
      font: 'font-[Plus_Jakarta_Sans]',
      bgMain: 'bg-white bg-[radial-gradient(circle_at_top_left,_rgba(255,100,255,0.4),_transparent_40%),_radial-gradient(circle_at_top_right,_rgba(50,200,255,0.4),_transparent_40%),_radial-gradient(circle_at_bottom_left,_rgba(255,255,100,0.4),_transparent_40%),_radial-gradient(circle_at_bottom_right,_rgba(100,255,200,0.4),_transparent_40%)]',
      bgPanel: 'bg-white/80 backdrop-blur-md',
      bgCard: 'bg-white/90 backdrop-blur-sm shadow-xl ring-1 ring-black/5',
      textMain: 'text-slate-900',
      textMuted: 'text-slate-500',
      textAccent: 'text-indigo-600',
      border: 'border-0',
      accentBg: 'bg-indigo-600',
      accentText: 'text-white',
      rounded: 'rounded-2xl',
      shadow: 'shadow-[0_8px_30px_rgb(0,0,0,0.08)]',
      buttonPrimary: 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 transition-all rounded-xl',
      buttonSecondary: 'bg-white text-slate-700 font-bold shadow-md hover:shadow-lg transition-all rounded-xl border border-gray-100',
      input: 'bg-white/80 border border-gray-200 focus:border-indigo-500 shadow-inner rounded-xl px-4 backdrop-blur-sm',
      badge: 'bg-indigo-100 text-indigo-700 font-bold px-2.5 py-1 rounded-lg',
      navLink: 'text-slate-600 font-semibold hover:text-indigo-600 transition-colors',
    },
    variants: [
        { id: 'default', name: 'Original', styles: {} },
        {
             id: 'sunset',
             name: 'Sunset',
             aiPrompt: `Design a Sunset Mesh Gradient interface.
Style Name: Sunset Mesh
Colors: Warm gradient (Pink, Orange, Yellow) on white.
Typography: Geometric Sans.
Key Characteristics:
- Warm, inviting atmosphere.
- Rose/Pink accents.
- Soft gradients.`,
             styles: {
                 bgMain: 'bg-[#fff5f5] bg-[radial-gradient(at_top_left,_#f9a8d4,_transparent_50%),_radial-gradient(at_bottom_right,_#fbbf24,_transparent_50%)]',
                 accentBg: 'bg-rose-500',
                 textAccent: 'text-rose-600',
                 buttonPrimary: 'bg-rose-500 text-white shadow-lg shadow-rose-500/30',
                 badge: 'bg-rose-100 text-rose-700',
                 navLink: 'text-slate-600 hover:text-rose-600'
             }
        },
        {
             id: 'ocean',
             name: 'Ocean',
             aiPrompt: `Design an Ocean Mesh Gradient interface.
Style Name: Ocean Mesh
Colors: Cool gradient (Cyan, Teal, Light Blue) on white.
Typography: Geometric Sans.
Key Characteristics:
- Fresh, clean atmosphere.
- Cyan/Teal accents.
- Breezy feel.`,
             styles: {
                 bgMain: 'bg-[#f0f9ff] bg-[radial-gradient(at_top_left,_#7dd3fc,_transparent_50%),_radial-gradient(at_bottom_right,_#34d399,_transparent_50%)]',
                 accentBg: 'bg-cyan-600',
                 textAccent: 'text-cyan-600',
                 buttonPrimary: 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30',
                 badge: 'bg-cyan-100 text-cyan-700',
                 navLink: 'text-slate-600 hover:text-cyan-600'
             }
        }
    ]
  },
  {
    id: 'neobrutalism',
    category: 'Color & Visual Style',
    name: 'Neo-Brutalism',
    description: 'A bold, quirky style featuring high contrast, thick outlines, and clashing colors. Popularized by Gumroad and Figma.',
    suitableFor: ['Creative Portfolios', 'E-commerce (Trendy)', 'Marketing Campaigns'],
    pros: ['Highly memorable', 'Stand out from generic designs', 'Fun and playful'],
    cons: ['Can look unprofessional if done wrong', 'Harder to balance', 'Distracting for data apps'],
    aiPrompt: `Design a Neo-Brutalism web interface.
Style Name: Neo-Brutalism / Gumroad Style
Colors: Background #FFFDF5 (Cream) or vibrant pastel (Pink #FF90E8, Yellow #FFC900).
Typography: Space Grotesk, Archivo Black, or bold monospaced.
Key Characteristics:
- Thick black borders (2px-3px solid black).
- Hard shadows (no blur, offset 4px).
- Vibrant, clashing colors.`,
    styles: {
      font: 'font-[Space_Grotesk]',
      bgMain: 'bg-[#FFDEE9] bg-gradient-to-br from-[#FFDEE9] to-[#B5FFFC]',
      bgPanel: 'bg-[#FFFDF5]',
      bgCard: 'bg-white',
      textMain: 'text-black',
      textMuted: 'text-gray-600',
      textAccent: 'text-black',
      border: 'border-2 border-black',
      accentBg: 'bg-[#FF90E8]',
      accentText: 'text-black',
      rounded: 'rounded-none',
      shadow: 'shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]',
      buttonPrimary: 'bg-[#FFC900] text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none transition-all font-bold',
      buttonSecondary: 'bg-white text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all font-bold',
      input: 'bg-white border-2 border-black text-black placeholder-gray-500 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]',
      badge: 'bg-[#A6FAFF] text-black border-2 border-black font-bold',
      navLink: 'text-black font-bold hover:underline decoration-2 decoration-black underline-offset-4',
    },
    variants: [
        { id: 'default', name: 'Original', styles: {} },
        {
            id: 'blue',
            name: 'Cyan Pop',
            aiPrompt: `Design a Cyan Pop Neo-Brutalism interface.
Style Name: Cyan Brutalism
Colors: Cyan Background, Yellow/Black accents.
Typography: Bold Sans.
Key Characteristics:
- High energy cyan background.
- Thick black borders.
- Yellow highlights.`,
            styles: {
                bgMain: 'bg-cyan-200',
                bgPanel: 'bg-cyan-50',
                accentBg: 'bg-cyan-400',
                buttonPrimary: 'bg-cyan-400 text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]',
                badge: 'bg-yellow-300 text-black border-2 border-black',
            }
        },
        {
            id: 'pink',
            name: 'Hot Pink',
            aiPrompt: `Design a Hot Pink Neo-Brutalism interface.
Style Name: Pink Brutalism
Colors: Pink Background, Lime Green accents.
Typography: Bold Sans.
Key Characteristics:
- Aggressive Pink background.
- Lime green highlights.
- Playful and loud.`,
            styles: {
                bgMain: 'bg-pink-200',
                bgPanel: 'bg-pink-50',
                accentBg: 'bg-pink-500',
                buttonPrimary: 'bg-pink-500 text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]',
                badge: 'bg-lime-300 text-black border-2 border-black',
            }
        }
    ]
  },
  {
    id: 'aurora',
    category: 'Color & Visual Style',
    name: 'Aurora / Gradients',
    description: 'Features soft, flowing, multi-colored gradients reminiscent of the Aurora Borealis. Ethereal, modern, and high-tech.',
    suitableFor: ['AI Startups', 'Creative Tools', 'Landing Pages'],
    pros: ['Very trendy in 2024/25', 'Feels "magical"', 'High visual impact'],
    cons: ['Can look messy if colors clash', 'Background heavy', 'Text legibility risks'],
    aiPrompt: `Design an Aurora Gradient web interface.
Style Name: Aurora / Holographic
Colors: Dark background with floating blobs of Cyan, Magenta, and Violet.
Typography: Inter or Sans-serif.
Key Characteristics:
- Blurred gradient orbs (filter: blur(80px)).
- Dark theme.
- Glass-like panels on top.`,
    styles: {
      font: 'font-[Outfit]',
      bgMain: 'bg-[#0f0c29] bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]',
      bgPanel: 'bg-white/5 backdrop-blur-xl',
      bgCard: 'bg-white/5 backdrop-blur-lg border border-white/10',
      textMain: 'text-white',
      textMuted: 'text-gray-400',
      textAccent: 'text-pink-400',
      border: 'border border-white/10',
      accentBg: 'bg-gradient-to-r from-pink-500 to-violet-600',
      accentText: 'text-white',
      rounded: 'rounded-2xl',
      shadow: 'shadow-2xl shadow-purple-900/20',
      buttonPrimary: 'bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all border-0',
      buttonSecondary: 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-md',
      input: 'bg-white/5 border border-white/10 text-white focus:border-pink-500 focus:outline-none',
      badge: 'bg-pink-500/20 text-pink-300 border border-pink-500/30',
      navLink: 'text-gray-300 hover:text-white transition-colors',
    },
    variants: [
        { id: 'default', name: 'Original', styles: {} },
        {
            id: 'solar',
            name: 'Solar Flare',
            aiPrompt: `Design a Solar Flare Aurora interface.
Style Name: Solar Aurora
Colors: Dark Background, Orange/Red/Gold gradients.
Typography: Modern Sans.
Key Characteristics:
- Intense warm gradients on dark background.
- Fiery atmosphere.
- Orange/Red accents.`,
            styles: {
                bgMain: 'bg-black bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-900 via-red-900 to-black',
                accentBg: 'bg-gradient-to-r from-orange-500 to-red-600',
                textAccent: 'text-orange-400',
                buttonPrimary: 'bg-gradient-to-r from-orange-500 to-red-600 shadow-orange-500/30',
                badge: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
                input: 'focus:border-orange-500'
            }
        },
        {
            id: 'toxic',
            name: 'Toxic',
            aiPrompt: `Design a Toxic Green Aurora interface.
Style Name: Toxic Aurora
Colors: Deep Green/Black background, Neon Green/Teal gradients.
Typography: Tech Sans.
Key Characteristics:
- Cyber/Bio-hazard aesthetic.
- Green glows.
- Futuristic and edgy.`,
            styles: {
                bgMain: 'bg-[#051a10] bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-green-900 via-teal-900 to-black',
                accentBg: 'bg-gradient-to-r from-green-400 to-emerald-600',
                textAccent: 'text-green-400',
                buttonPrimary: 'bg-gradient-to-r from-green-500 to-emerald-600 shadow-green-500/30',
                badge: 'bg-green-500/20 text-green-300 border-green-500/30',
                input: 'focus:border-green-500'
            }
        }
    ]
  },
  {
    id: 'dopamine',
    category: 'Color & Visual Style',
    name: 'Dopamine / Pop',
    description: 'Maximalist, hyper-saturated colors designed to trigger joy. Uses clashing patterns, rounded shapes, and "kidcore" elements.',
    suitableFor: ['Gen Z Brands', 'Lifestyle Apps', 'Events'],
    pros: ['Energetic', 'Optimistic', 'Viral potential'],
    cons: ['Fatiguing to look at', 'Not serious', 'Hard to read'],
    aiPrompt: `Design a Dopamine Decor web interface.
Style Name: Dopamine Pop
Colors: High saturation Yellow, Pink, Blue, Green.
Typography: Rounded Bold (Fredoka, Outfit).
Key Characteristics:
- Color blocking.
- Rounded corners (pill shapes).
- Playful motifs.`,
    styles: {
      font: 'font-[Outfit]',
      bgMain: 'bg-yellow-300',
      bgPanel: 'bg-white',
      bgCard: 'bg-white',
      textMain: 'text-black',
      textMuted: 'text-gray-500',
      textAccent: 'text-purple-600',
      border: 'border-4 border-black',
      accentBg: 'bg-pink-500',
      accentText: 'text-white',
      rounded: 'rounded-[2rem]',
      shadow: 'shadow-[6px_6px_0px_0px_#000000]',
      buttonPrimary: 'bg-purple-600 text-white border-4 border-black shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 transition-transform',
      buttonSecondary: 'bg-green-400 text-black border-4 border-black shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 transition-transform',
      input: 'bg-white border-4 border-black text-black text-lg focus:outline-none focus:shadow-[4px_4px_0px_0px_#000000]',
      badge: 'bg-orange-400 text-black border-2 border-black font-bold',
      navLink: 'text-black font-black uppercase tracking-wide hover:text-purple-600 bg-white px-2 py-1 border-2 border-transparent hover:border-black rounded-lg',
    },
    variants: [
        { id: 'default', name: 'Original', styles: {} },
        {
            id: 'acid',
            name: 'Acid Trip',
            aiPrompt: `Design an Acid Trip Dopamine interface.
Style Name: Acid Pop
Colors: Lime Green, Electric Purple, Cyan.
Typography: Bold Rounded.
Key Characteristics:
- Eye-searing Lime background.
- Purple/Cyan clash.
- Maximalist energy.`,
            styles: {
                bgMain: 'bg-lime-400',
                accentBg: 'bg-purple-600',
                buttonPrimary: 'bg-purple-600 text-white border-4 border-black',
                buttonSecondary: 'bg-cyan-400 text-black border-4 border-black',
                badge: 'bg-pink-500 text-white'
            }
        },
        {
            id: 'bubblegum',
            name: 'Bubblegum',
            aiPrompt: `Design a Bubblegum Pop interface.
Style Name: Bubblegum
Colors: Sweet Pink, Cyan, Yellow.
Typography: Rounded Sans.
Key Characteristics:
- Candy pink background.
- Cyan/Yellow accents.
- Sweet and playful.`,
            styles: {
                bgMain: 'bg-pink-300',
                accentBg: 'bg-cyan-400',
                buttonPrimary: 'bg-cyan-500 text-white border-4 border-black',
                buttonSecondary: 'bg-yellow-300 text-black border-4 border-black',
                badge: 'bg-purple-400 text-white'
            }
        }
    ]
  },
  {
    id: 'glassmorphism',
    category: 'Color & Visual Style',
    name: 'Glassmorphism',
    description: 'A style based on transparency and background blurs (frosted glass) to create a sense of depth. Uses vivid background meshes.',
    suitableFor: ['OS Interfaces', 'Consumer Apps', 'Landing Pages'],
    pros: ['Modern and sleek', 'Creates depth', 'Visually stunning'],
    cons: ['Performance heavy (blurs)', 'Accessibility/Contrast issues', 'Complex to implement'],
    aiPrompt: `Design a Glassmorphism web interface.
Style Name: Glassmorphism / Frosted Glass
Colors: Deep vivid mesh gradients (Purple, Blue, Pink) as background.
Typography: Plus Jakarta Sans or Modern Sans.
Key Characteristics:
- Translucent white layers (bg-white/10).
- Backdrop blur (blur-md to blur-xl).
- 1px solid white/20 borders for edge definition.`,
    styles: {
      font: 'font-[Plus_Jakarta_Sans]',
      bgMain: 'bg-gradient-to-br from-purple-700 via-blue-600 to-teal-500',
      bgPanel: 'bg-white/10 backdrop-blur-xl',
      bgCard: 'bg-white/10 backdrop-blur-md',
      textMain: 'text-white',
      textMuted: 'text-white/70',
      textAccent: 'text-cyan-300',
      border: 'border border-white/20',
      accentBg: 'bg-cyan-500',
      accentText: 'text-white',
      rounded: 'rounded-2xl',
      shadow: 'shadow-2xl shadow-black/20',
      buttonPrimary: 'bg-white/20 backdrop-blur-lg border border-white/40 text-white hover:bg-white/30 transition-all shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]',
      buttonSecondary: 'bg-transparent border border-white/30 text-white hover:bg-white/10',
      input: 'bg-black/20 backdrop-blur-sm border border-white/20 text-white placeholder-white/50 focus:bg-black/30 focus:border-white/50 focus:outline-none',
      badge: 'bg-white/20 backdrop-blur-md text-white border border-white/30',
      navLink: 'text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-all',
    },
    variants: [
        { id: 'default', name: 'Deep Sea', styles: {} },
        {
            id: 'sunrise',
            name: 'Sunrise',
            aiPrompt: `Design a Sunrise Glassmorphism interface.
Style Name: Sunrise Glass
Colors: Orange, Pink, Purple gradients.
Typography: Modern Sans.
Key Characteristics:
- Warm morning gradients.
- Frosted glass effect.
- Yellow accents.`,
            styles: {
                bgMain: 'bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600',
                accentBg: 'bg-yellow-400',
                textAccent: 'text-yellow-200',
            }
        },
        {
            id: 'emerald',
            name: 'Emerald',
            aiPrompt: `Design an Emerald Glassmorphism interface.
Style Name: Emerald Glass
Colors: Green, Teal, Cyan gradients.
Typography: Modern Sans.
Key Characteristics:
- Lush green/teal gradients.
- Frosted glass effect.
- Mint accents.`,
            styles: {
                bgMain: 'bg-gradient-to-br from-emerald-800 via-teal-600 to-cyan-600',
                accentBg: 'bg-emerald-400',
                textAccent: 'text-emerald-200',
            }
        }
    ]
  },
  {
    id: 'claymorphism',
    category: 'Color & Visual Style',
    name: 'Claymorphism',
    description: 'A friendly, soft 3D style using fluffy shapes, light pastel colors, and inner shadows. Feels tactile and approachable.',
    suitableFor: ['EdTech', 'Health & Wellness', 'Mobile Apps'],
    pros: ['Very friendly/approachable', 'Unique tactile feel', 'Great for simple interfaces'],
    cons: ['Hard to use for complex data', 'Can look childish', 'Requires careful shadow tuning'],
    aiPrompt: `Design a Claymorphism web interface.
Style Name: Claymorphism / Fluffy 3D
Colors: Light pastel background (Blue #E0F2FE, Pink #FCE7F3).
Typography: DM Sans or Rounded Sans.
Key Characteristics:
- High border radius (rounded-3xl).
- Multiple shadows: one outer drop shadow, one inner white inset shadow.
- Floating elements.`,
    styles: {
      font: 'font-[DM_Sans]',
      bgMain: 'bg-[#F0F7FF]',
      bgPanel: 'bg-white',
      bgCard: 'bg-white backdrop-blur-sm',
      textMain: 'text-slate-700',
      textMuted: 'text-slate-400',
      textAccent: 'text-blue-500',
      border: 'border-0',
      accentBg: 'bg-blue-400',
      accentText: 'text-white',
      rounded: 'rounded-3xl',
      shadow: 'shadow-[20px_20px_60px_#d1d9e6,-20px_-20px_60px_#ffffff] md:shadow-[0_20px_30px_-10px_rgba(0,0,0,0.1),inset_0_-4px_6px_rgba(0,0,0,0.05),inset_0_4px_6px_rgba(255,255,255,0.8)]',
      buttonPrimary: 'bg-blue-400 text-white shadow-[8px_8px_16px_#bfd4ea,-8px_-8px_16px_#ffffff] hover:scale-105 transition-transform active:scale-95',
      buttonSecondary: 'bg-[#F0F7FF] text-slate-600 shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff] hover:bg-blue-50',
      input: 'bg-[#F0F7FF] border-none shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff] text-slate-600 px-6 py-3',
      badge: 'bg-blue-100 text-blue-600 px-3 py-1 shadow-sm',
      navLink: 'text-slate-500 hover:text-blue-500 font-bold transition-colors',
    },
    variants: [
        { id: 'default', name: 'Sky Blue', styles: {} },
        {
            id: 'lavender',
            name: 'Lavender Dream',
            aiPrompt: `Design a Lavender Claymorphism interface.
Style Name: Lavender Clay
Colors: Pastel Purple background, White cards.
Typography: Rounded Sans.
Key Characteristics:
- Soft purple tactile buttons.
- Fluffy 3D look.
- Gentle and calming.`,
            styles: {
                bgMain: 'bg-purple-50',
                accentBg: 'bg-purple-400',
                textAccent: 'text-purple-500',
                buttonPrimary: 'bg-purple-400 text-white shadow-[8px_8px_16px_#e9d5ff,-8px_-8px_16px_#ffffff]',
                input: 'bg-purple-50 shadow-[inset_4px_4px_8px_#e9d5ff,inset_-4px_-4px_8px_#ffffff]',
                badge: 'bg-purple-100 text-purple-600',
                navLink: 'hover:text-purple-500'
            }
        },
        {
            id: 'mint',
            name: 'Mint Fresh',
            aiPrompt: `Design a Mint Claymorphism interface.
Style Name: Mint Clay
Colors: Pastel Green background, White cards.
Typography: Rounded Sans.
Key Characteristics:
- Soft green tactile buttons.
- Fluffy 3D look.
- Fresh and clean.`,
            styles: {
                bgMain: 'bg-emerald-50',
                accentBg: 'bg-emerald-400',
                textAccent: 'text-emerald-500',
                buttonPrimary: 'bg-emerald-400 text-white shadow-[8px_8px_16px_#d1fae5,-8px_-8px_16px_#ffffff]',
                input: 'bg-emerald-50 shadow-[inset_4px_4px_8px_#d1fae5,inset_-4px_-4px_8px_#ffffff]',
                badge: 'bg-emerald-100 text-emerald-600',
                navLink: 'hover:text-emerald-500'
            }
        }
    ]
  },
  {
    id: 'retro',
    category: 'Color & Visual Style',
    name: 'Retro Pixel / Cyber',
    description: 'Nostalgic 8-bit/16-bit aesthetic mixed with cyberpunk neon. Uses monospace fonts, raw borders, and terminal greens.',
    suitableFor: ['Web3/Crypto', 'Gaming', 'Developer Portfolios'],
    pros: ['Extremely distinctive', 'Nostalgic factor', 'High contrast'],
    cons: ['Hard to read long text', 'Very niche appeal', 'Limited color palette'],
    aiPrompt: `Design a Retro Pixel / Cyberpunk interface.
Style Name: Retro Terminal / Y2K
Colors: Black background, Neon Green (#39FF14) or Hot Pink text.
Typography: VT323, Press Start 2P, or Monospace.
Key Characteristics:
- Visible pixelation or scanlines.
- 1px or 2px solid raw borders.
- Terminal-like aesthetics.`,
    styles: {
      font: 'font-[\'VT323\'] tracking-wider',
      bgMain: 'bg-black',
      bgPanel: 'bg-gray-900',
      bgCard: 'bg-black',
      textMain: 'text-[#39FF14]',
      textMuted: 'text-[#39FF14]/60',
      textAccent: 'text-[#FF00FF]',
      border: 'border-2 border-[#39FF14]',
      accentBg: 'bg-[#39FF14]',
      accentText: 'text-black',
      rounded: 'rounded-none',
      shadow: 'shadow-[4px_4px_0px_0px_#39FF14]',
      buttonPrimary: 'bg-[#39FF14] text-black border-2 border-[#39FF14] hover:bg-black hover:text-[#39FF14] uppercase text-xl',
      buttonSecondary: 'bg-black text-[#39FF14] border-2 border-[#39FF14] hover:bg-[#39FF14] hover:text-black uppercase text-xl',
      input: 'bg-black border-2 border-[#39FF14] text-[#39FF14] placeholder-[#39FF14]/50 focus:outline-none focus:shadow-[0_0_10px_#39FF14]',
      badge: 'bg-[#FF00FF] text-black border border-[#FF00FF]',
      navLink: 'text-[#39FF14] hover:bg-[#39FF14] hover:text-black px-2 uppercase',
    },
    variants: [
        { id: 'default', name: 'Terminal Green', styles: {} },
        {
            id: 'amber',
            name: 'Amber Terminal',
            aiPrompt: `Design an Amber Retro Terminal interface.
Style Name: Amber Monochrome
Colors: Black background, Amber (#F59E0B) text/borders.
Typography: Monospace/Pixel.
Key Characteristics:
- Old school monitor look.
- Amber glow.
- Strict monochrome.`,
            styles: {
                textMain: 'text-amber-500',
                textMuted: 'text-amber-500/60',
                textAccent: 'text-yellow-400',
                border: 'border-2 border-amber-500',
                accentBg: 'bg-amber-500',
                shadow: 'shadow-[4px_4px_0px_0px_#F59E0B]',
                buttonPrimary: 'bg-amber-500 text-black border-2 border-amber-500 hover:text-amber-500',
                buttonSecondary: 'text-amber-500 border-amber-500 hover:bg-amber-500',
                input: 'border-amber-500 text-amber-500 placeholder-amber-500/50 focus:shadow-[0_0_10px_#F59E0B]',
                badge: 'bg-yellow-400 text-black border-yellow-400',
                navLink: 'text-amber-500 hover:bg-amber-500'
            }
        },
        {
            id: 'vaporwave',
            name: 'Vaporwave',
            aiPrompt: `Design a Vaporwave Retro interface.
Style Name: Vaporwave
Colors: Deep Purple background, Cyan and Pink highlights.
Typography: Pixel/Mono.
Key Characteristics:
- 80s/90s nostalgia.
- Neon Cyan and Pink.
- Deep purple dark mode.`,
            styles: {
                bgMain: 'bg-[#1a0b2e]',
                bgPanel: 'bg-[#2d1b4e]',
                textMain: 'text-cyan-400',
                textMuted: 'text-purple-300',
                textAccent: 'text-pink-500',
                border: 'border-2 border-pink-500',
                accentBg: 'bg-cyan-400',
                shadow: 'shadow-[4px_4px_0px_0px_#06b6d4]',
                buttonPrimary: 'bg-pink-500 text-white border-pink-500 hover:bg-cyan-400 hover:text-black hover:border-cyan-400',
                buttonSecondary: 'text-cyan-400 border-cyan-400 hover:bg-cyan-400',
                input: 'bg-[#1a0b2e] border-pink-500 text-cyan-400 placeholder-purple-400',
                badge: 'bg-cyan-400 text-black border-cyan-400',
                navLink: 'text-cyan-400 hover:text-pink-500'
            }
        }
    ]
  },

  // --- Typography ---
  {
    id: 'kinetic',
    category: 'Typography',
    name: 'Kinetic / Typographic',
    description: 'Type is the image. Features massive, screen-filling text, often moving or interacting on scroll. Minimal imagery.',
    suitableFor: ['Agencies', 'Portfolios', 'Fashion'],
    pros: ['Bold statement', 'Clear messaging', 'Artistic'],
    cons: ['Requires great copy', 'Layout challenges', 'Can feel overwhelming'],
    aiPrompt: `Design a Kinetic Typography web interface.
Style Name: Big Type / Editorial
Colors: High contrast (Black/White or Red/Cream).
Typography: Syne, Impact, or Custom Display.
Key Characteristics:
- Font size > 100px.
- Text overlapping.
- Marquee effects.
- Minimal decoration.`,
    styles: {
      font: 'font-[\'Syne\']',
      bgMain: 'bg-[#EBE9E4]',
      bgPanel: 'bg-[#EBE9E4]',
      bgCard: 'bg-[#EBE9E4] border border-black',
      textMain: 'text-black',
      textMuted: 'text-gray-500',
      textAccent: 'text-[#FF3333]',
      border: 'border-black',
      accentBg: 'bg-[#FF3333]',
      accentText: 'text-white',
      rounded: 'rounded-none',
      shadow: 'shadow-none',
      buttonPrimary: 'bg-black text-white text-xl px-8 py-4 rounded-full hover:scale-105 transition-transform',
      buttonSecondary: 'bg-transparent text-black border border-black text-xl px-8 py-4 rounded-full hover:bg-black hover:text-white transition-colors',
      input: 'bg-transparent border-b-2 border-black text-2xl py-2 text-black placeholder-gray-400 focus:outline-none focus:border-[#FF3333]',
      badge: 'bg-black text-white px-4 py-1 rounded-full text-sm',
      navLink: 'text-black text-lg font-bold hover:text-[#FF3333] transition-colors',
    },
  },
  {
    id: 'dynamic-type',
    category: 'Typography',
    name: 'Dynamic / Moving Type',
    description: 'Text that animates or responds to user actions for expressive communication. Hover-states, scroll-triggered variable fonts.',
    suitableFor: ['Creative Agencies', 'Fashion', 'Portfolios'],
    pros: ['High impact', 'Interactive', 'Memorable'],
    cons: ['Readability risks', 'Distracting', 'Performance'],
    aiPrompt: `Design a Dynamic Typography web interface.
Style Name: Moving Type
Colors: Neon Yellow (#CCFF00) on Black.
Typography: Bebas Neue or Compressed Sans.
Key Characteristics:
- Text changes weight/slant on hover.
- Extremely large headings.
- Marquee scrolling text.
- High contrast.`,
    styles: {
      font: 'font-[\'Bebas_Neue\'] tracking-wider',
      bgMain: 'bg-black',
      bgPanel: 'bg-neutral-900',
      bgCard: 'bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 transition-colors',
      textMain: 'text-[#CCFF00]',
      textMuted: 'text-neutral-500',
      textAccent: 'text-white',
      border: 'border border-neutral-700',
      accentBg: 'bg-[#CCFF00]',
      accentText: 'text-black',
      rounded: 'rounded-none',
      shadow: 'shadow-none',
      buttonPrimary: 'bg-[#CCFF00] text-black text-2xl px-8 py-4 hover:bg-white transition-colors',
      buttonSecondary: 'bg-transparent text-[#CCFF00] border-2 border-[#CCFF00] text-2xl px-8 py-4 hover:bg-[#CCFF00] hover:text-black',
      input: 'bg-neutral-900 border-b-2 border-[#CCFF00] text-[#CCFF00] text-xl focus:bg-neutral-800 outline-none p-4',
      badge: 'bg-white text-black px-2 py-0 text-lg',
      navLink: 'text-white text-xl hover:text-[#CCFF00] hover:scale-110 transition-transform inline-block',
    },
  },

  // --- Illustration & Visual Content ---
  {
    id: 'ai-surreal',
    category: 'Illustration & Visual Content',
    name: 'AI Surrealism',
    description: 'Dreamlike, uncanny, and highly visual. Uses aesthetics common in generative AI art: iridescent colors, fluid shapes, and high detail.',
    suitableFor: ['Creative Tech', 'Art Galleries', 'Experimental Projects'],
    pros: ['Cutting edge look', 'Unique atmosphere', 'Engaging visuals'],
    cons: ['Can feel "fake"', 'Distracting patterns', 'Unpredictable branding'],
    aiPrompt: `Design an AI Surrealism web interface.
Style Name: GenAI / Dreamscape
Colors: Dark Violet, Teal, and Iridescent chrome.
Typography: Elegant Serif mixed with Tech Mono.
Key Characteristics:
- Strange, organic shapes.
- High detail noise textures.
- Glowing accents.
- Dreamlike atmosphere.`,
    styles: {
      font: 'font-[\'Fraunces\']',
      bgMain: 'bg-slate-900',
      bgPanel: 'bg-slate-800/50 backdrop-blur-md',
      bgCard: 'bg-slate-800/80 border border-teal-500/30',
      textMain: 'text-teal-50',
      textMuted: 'text-slate-400',
      textAccent: 'text-teal-400',
      border: 'border border-teal-500/20',
      accentBg: 'bg-teal-600',
      accentText: 'text-white',
      rounded: 'rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm', // Odd shapes
      shadow: 'shadow-[0_0_30px_rgba(45,212,191,0.2)]',
      buttonPrimary: 'bg-gradient-to-r from-teal-600 to-purple-600 text-white rounded-lg px-8 py-3 border border-white/20 hover:scale-105 transition-transform',
      buttonSecondary: 'bg-transparent border border-purple-500/50 text-purple-200 rounded-lg px-8 py-3',
      input: 'bg-black/30 border border-teal-500/30 text-teal-100 rounded-lg px-4 focus:border-purple-500',
      badge: 'bg-purple-900/50 text-purple-300 border border-purple-500/50',
      navLink: 'text-slate-300 hover:text-teal-400 font-light tracking-wide',
    },
  },
  {
    id: 'cinematic',
    category: 'Illustration & Visual Content',
    name: 'Cinematic / Immersive',
    description: 'Uses full-screen high-fidelity visuals or video backgrounds to create a movie-like experience. UI is often overlaid and minimal.',
    suitableFor: ['Entertainment', 'Luxury Brands', 'Storytelling'],
    pros: ['Emotional impact', 'High engagement', 'Premium feel'],
    cons: ['Slow load times (assets)', 'Distracting', 'Accessibility difficult'],
    aiPrompt: `Design a Cinematic / Immersive web interface.
Style Name: Cinematic / Movie UI
Colors: Dark, moody, vignetted.
Typography: Elegant Serif or Clean Sans.
Key Characteristics:
- Fullscreen background image/video.
- Floating UI elements.
- Gradient fades (bottom-up).
- Minimal chrome.`,
    styles: {
      font: 'font-[Inter]',
      bgMain: 'bg-stone-900', // Placeholder for image
      bgPanel: 'bg-black/40 backdrop-blur-md',
      bgCard: 'bg-black/60 backdrop-blur-md border border-white/10',
      textMain: 'text-white',
      textMuted: 'text-gray-300',
      textAccent: 'text-amber-400',
      border: 'border border-white/10',
      accentBg: 'bg-white',
      accentText: 'text-black',
      rounded: 'rounded-lg',
      shadow: 'shadow-2xl',
      buttonPrimary: 'bg-white text-black px-8 py-3 font-medium hover:bg-gray-200 transition-colors',
      buttonSecondary: 'bg-white/10 text-white border border-white/30 backdrop-blur-sm px-8 py-3 hover:bg-white/20',
      input: 'bg-black/50 border border-white/20 text-white px-4 py-3 focus:border-white focus:outline-none',
      badge: 'bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 text-xs uppercase tracking-widest',
      navLink: 'text-gray-300 hover:text-white uppercase tracking-widest text-xs font-semibold',
    },
  },
  {
    id: 'custom-illustration',
    category: 'Illustration & Visual Content',
    name: 'Hand-Drawn / Custom',
    description: 'Bespoke artistic visuals and organic shapes. Adds a human touch to digital interfaces.',
    suitableFor: ['Lifestyle', 'Non-profits', 'Education'],
    pros: ['Unique brand identity', 'Friendly/Approachable', 'Emotional connection'],
    cons: ['Expensive assets', 'Hard to scale', 'Specific vibe'],
    aiPrompt: `Design a Hand-Drawn / Organic web interface.
Style Name: Organic Illustration
Colors: Pastel tones, Cream, Soft Green.
Typography: Handwritten (Patrick Hand, Caveat) mixed with Sans.
Key Characteristics:
- Wobbly borders (border-radius manipulation).
- Paper textures.
- Friendly, informal layout.`,
    styles: {
      font: 'font-[\'Patrick_Hand\']',
      bgMain: 'bg-[#FFFBF0]',
      bgPanel: 'bg-white',
      bgCard: 'bg-white border-2 border-gray-800 rounded-[2rem_1rem_2rem_1rem] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]',
      textMain: 'text-gray-800',
      textMuted: 'text-gray-500',
      textAccent: 'text-orange-500',
      border: 'border-2 border-gray-800',
      accentBg: 'bg-orange-400',
      accentText: 'text-white',
      rounded: 'rounded-[255px_15px_225px_15px/15px_225px_15px_255px]', // Organic sketchy look
      shadow: 'shadow-md',
      buttonPrimary: 'bg-orange-400 text-white border-2 border-gray-800 hover:-translate-y-1 transition-transform px-6 py-2 text-xl',
      buttonSecondary: 'bg-white text-gray-800 border-2 border-gray-800 hover:-translate-y-1 transition-transform px-6 py-2 text-xl',
      input: 'bg-white border-2 border-gray-800 px-4 py-2 text-xl focus:shadow-[4px_4px_0_0_#000]',
      badge: 'bg-yellow-200 text-gray-800 border-2 border-gray-800 px-3 py-1',
      navLink: 'text-gray-600 hover:text-orange-500 text-xl font-bold decoration-wavy hover:underline',
    },
  },
  {
    id: 'smart-video',
    category: 'Illustration & Visual Content',
    name: 'Smart Video UX',
    description: 'Integrated video loops (b-roll) inside UI cards or hover states, rather than just full-screen backgrounds.',
    suitableFor: ['Product Demos', 'Travel', 'Fashion Retail'],
    pros: ['Shows product in action', 'Modern feel', 'High engagement'],
    cons: ['Data usage', 'Load time', 'Distraction'],
    aiPrompt: `Design a Video-First web interface.
Style Name: Smart Video
Colors: Dark Grey (#1A1A1A) to let video pop.
Typography: Clean Sans-serif.
Key Characteristics:
- Rounded video containers.
- Video playing on hover.
- Muted UI to emphasize motion content.`,
    styles: {
      font: 'font-[Inter]',
      bgMain: 'bg-neutral-900',
      bgPanel: 'bg-neutral-800',
      bgCard: 'bg-neutral-800 border border-neutral-700 hover:border-neutral-500 transition-colors overflow-hidden',
      textMain: 'text-white',
      textMuted: 'text-neutral-400',
      textAccent: 'text-red-500',
      border: 'border border-neutral-700',
      accentBg: 'bg-white',
      accentText: 'text-black',
      rounded: 'rounded-2xl',
      shadow: 'shadow-xl',
      buttonPrimary: 'bg-white text-black font-medium hover:bg-neutral-200 transition-colors',
      buttonSecondary: 'bg-neutral-800 text-white border border-neutral-600 hover:bg-neutral-700',
      input: 'bg-neutral-800 border border-neutral-600 text-white focus:border-white outline-none',
      badge: 'bg-red-500/20 text-red-400 border border-red-500/20',
      navLink: 'text-neutral-400 hover:text-white font-medium',
    },
  },

  // --- Animation & Motion ---
  {
    id: 'expressive-motion',
    category: 'Animation & Motion',
    name: 'Expressive Motion',
    description: 'Design defined by movement. Features bouncy interactions, layout transitions, and elements that react playfully to the cursor.',
    suitableFor: ['Portfolios', 'Creative Agencies', 'Interactive Stories'],
    pros: ['Delightful to use', 'Feels "alive"', 'High perceived quality'],
    cons: ['Distracting if overused', 'Performance cost', 'Can cause motion sickness'],
    aiPrompt: `Design an Expressive Motion web interface.
Style Name: Kinetic / Interactive
Colors: Vibrant Blue (#3B82F6) and White.
Typography: Circular or Geometric Sans.
Key Characteristics:
- Elements scale/bounce on hover.
- Large border radius (rounded-3xl).
- Fluid transitions.
- Cursor-reactive elements.`,
    styles: {
      font: 'font-[Outfit]',
      bgMain: 'bg-blue-50',
      bgPanel: 'bg-white',
      bgCard: 'bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:rotate-1',
      textMain: 'text-slate-900',
      textMuted: 'text-slate-500',
      textAccent: 'text-blue-600',
      border: 'border-0',
      accentBg: 'bg-blue-600',
      accentText: 'text-white',
      rounded: 'rounded-3xl',
      shadow: 'shadow-lg shadow-blue-500/10',
      buttonPrimary: 'bg-blue-600 text-white rounded-full px-8 py-3 transition-transform hover:scale-110 active:scale-95 shadow-lg shadow-blue-600/30',
      buttonSecondary: 'bg-white text-blue-600 border-2 border-blue-100 rounded-full px-8 py-3 hover:border-blue-300 hover:bg-blue-50 transition-all',
      input: 'bg-white border-2 border-blue-100 rounded-2xl px-4 py-3 focus:border-blue-500 focus:scale-[1.02] transition-all outline-none',
      badge: 'bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold animate-pulse',
      navLink: 'text-slate-600 hover:text-blue-600 font-bold transition-all hover:scale-105 inline-block',
    },
  },
  {
    id: 'motion-hero',
    category: 'Animation & Motion',
    name: 'Motion Home Page',
    description: 'Intro animations and continuous motion on the landing page to hook users immediately. High energy entrance.',
    suitableFor: ['SaaS Launch', 'Events', 'Campaigns'],
    pros: ['"Wow" factor', 'Explains concept quickly', 'Fun'],
    cons: ['Load time', 'Accessibility', 'Skip button needed'],
    aiPrompt: `Design a Motion-Heavy Landing Page.
Style Name: Motion Hero
Colors: Electric Purple and Vibrant Orange gradients.
Typography: Bold Sans-serif (Outfit).
Key Characteristics:
- Elements appear ready to move.
- High saturation.
- Floating 3D elements.`,
    styles: {
      font: 'font-[Outfit]',
      bgMain: 'bg-slate-900 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900 via-slate-900 to-black',
      bgPanel: 'bg-white/10 backdrop-blur-md',
      bgCard: 'bg-white/5 border border-purple-500/30 hover:bg-white/10 transition-colors',
      textMain: 'text-white',
      textMuted: 'text-purple-200',
      textAccent: 'text-orange-400',
      border: 'border border-purple-500/30',
      accentBg: 'bg-gradient-to-r from-purple-600 to-orange-500',
      accentText: 'text-white',
      rounded: 'rounded-2xl',
      shadow: 'shadow-[0_0_20px_rgba(168,85,247,0.4)]',
      buttonPrimary: 'bg-gradient-to-r from-purple-600 to-orange-500 text-white font-bold hover:shadow-[0_0_30px_rgba(249,115,22,0.6)] transition-all animate-pulse',
      buttonSecondary: 'bg-transparent border-2 border-white/20 text-white hover:bg-white/10 font-bold',
      input: 'bg-white/10 border border-purple-500/30 text-white focus:border-orange-500 outline-none',
      badge: 'bg-orange-500 text-white font-bold shadow-lg',
      navLink: 'text-white/80 hover:text-orange-400 font-bold tracking-wide',
    },
  },
  {
    id: 'page-transitions',
    category: 'Animation & Motion',
    name: 'Seamless Transitions',
    description: 'Smooth morphing animations between views. Elements glide to new positions rather than hard reloading.',
    suitableFor: ['Single Page Apps', 'Portfolios', 'Mobile-first Web'],
    pros: ['App-like feel', 'Keeps context', 'Premium polish'],
    cons: ['Complexity', 'Browser performance', 'Navigation confusion'],
    aiPrompt: `Design a Seamless Transition web interface.
Style Name: Fluid State
Colors: Soft Greys and Pastel Blue.
Typography: Inter.
Key Characteristics:
- Shared element transitions layout.
- Floating cards that look ready to expand.
- Soft shadows to lift elements for movement.`,
    styles: {
      font: 'font-[Inter]',
      bgMain: 'bg-slate-100',
      bgPanel: 'bg-white shadow-lg',
      bgCard: 'bg-white shadow-md hover:shadow-xl transition-shadow duration-500',
      textMain: 'text-slate-800',
      textMuted: 'text-slate-500',
      textAccent: 'text-sky-500',
      border: 'border border-slate-200',
      accentBg: 'bg-sky-500',
      accentText: 'text-white',
      rounded: 'rounded-xl',
      shadow: 'shadow-lg shadow-slate-200/50',
      buttonPrimary: 'bg-sky-500 text-white hover:bg-sky-600 transition-colors shadow-md hover:shadow-lg',
      buttonSecondary: 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50',
      input: 'bg-slate-50 border border-slate-200 focus:bg-white focus:shadow-md transition-all outline-none',
      badge: 'bg-sky-100 text-sky-700 px-3 py-1',
      navLink: 'text-slate-600 hover:text-sky-600 transition-colors relative after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-sky-500 hover:after:w-full after:transition-all',
    },
  },
  {
    id: 'scrollytelling',
    category: 'Animation & Motion',
    name: 'Scrollytelling',
    description: 'Narrative unfolds as the user scrolls. Sticky elements, progress bars, and triggered reveals.',
    suitableFor: ['Journalism', 'Product Stories', 'Annual Reports'],
    pros: ['Highly engaging', 'Controls pacing', 'Visual storytelling'],
    cons: ['Scroll-jacking issues', 'Mobile height issues', 'Content locked behind scroll'],
    aiPrompt: `Design a Scrollytelling web interface.
Style Name: Narrative Scroll
Colors: High contrast (Black/White or Dark Mode).
Typography: Serif headers, Sans body.
Key Characteristics:
- Sticky sidebars.
- Progress indicators.
- Large breathing room between sections.`,
    styles: {
      font: 'font-[DM_Sans]',
      bgMain: 'bg-[#111]',
      bgPanel: 'bg-[#222]',
      bgCard: 'bg-[#222] border-l-4 border-yellow-500 pl-6',
      textMain: 'text-gray-100',
      textMuted: 'text-gray-400',
      textAccent: 'text-yellow-500',
      border: 'border border-gray-800',
      accentBg: 'bg-yellow-500',
      accentText: 'text-black',
      rounded: 'rounded-none',
      shadow: 'shadow-none',
      buttonPrimary: 'bg-yellow-500 text-black font-bold uppercase tracking-widest hover:bg-white transition-colors',
      buttonSecondary: 'bg-transparent text-white border border-white hover:bg-white hover:text-black uppercase tracking-widest',
      input: 'bg-[#333] border-b border-gray-500 text-white focus:border-yellow-500 outline-none',
      badge: 'bg-gray-800 text-gray-300 border border-gray-700',
      navLink: 'text-gray-400 hover:text-yellow-500 border-l-2 border-transparent hover:border-yellow-500 pl-2 transition-all',
    },
  },
  {
    id: 'cursor-interactions',
    category: 'Animation & Motion',
    name: 'Micro-Interactions / Cursor',
    description: 'Interfaces where the cursor triggers local changes, magnetic buttons, or trails. High feedback loops.',
    suitableFor: ['Portfolios', 'Design Agencies', 'Experimental Sites'],
    pros: ['Highly immersive', 'Playful', 'Direct feedback'],
    cons: ['Accessibility issues (no hover on mobile)', 'Performance', 'Can be annoying'],
    aiPrompt: `Design a Micro-Interaction / Cursor focused web interface.
Style Name: Cursor & Feedback
Colors: Dark mode (#1a1a1a) with bright accents (#39FF14).
Typography: Monospace or Geometric.
Key Characteristics:
- Hover effects on everything.
- Magnetic buttons.
- Active feedback.`,
    styles: {
      font: 'font-[Space_Mono]',
      bgMain: 'bg-[#1a1a1a] cursor-crosshair',
      bgPanel: 'bg-[#2a2a2a]',
      bgCard: 'bg-[#222] border border-gray-800 hover:border-[#39FF14] hover:shadow-[0_0_15px_rgba(57,255,20,0.3)] transition-all duration-100',
      textMain: 'text-gray-100',
      textMuted: 'text-gray-500',
      textAccent: 'text-[#39FF14]',
      border: 'border border-gray-700',
      accentBg: 'bg-[#39FF14]',
      accentText: 'text-black',
      rounded: 'rounded-lg',
      shadow: 'shadow-md',
      buttonPrimary: 'bg-[#39FF14] text-black font-bold hover:bg-white hover:scale-110 transition-transform active:scale-90',
      buttonSecondary: 'bg-transparent border border-[#39FF14] text-[#39FF14] hover:bg-[#39FF14] hover:text-black transition-colors',
      input: 'bg-[#1a1a1a] border-b-2 border-gray-700 focus:border-[#39FF14] text-white outline-none px-4 py-2 transition-all focus:pl-6',
      badge: 'bg-gray-800 text-[#39FF14] border border-[#39FF14]',
      navLink: 'text-gray-400 hover:text-[#39FF14] hover:underline decoration-wavy decoration-[#39FF14] underline-offset-4',
    },
  },

  // --- User Experience & Interaction ---
  {
    id: 'human-centric',
    category: 'User Experience & Interaction',
    name: 'Human-Centric / Accessible',
    description: 'Prioritizes usability, readability, and accessibility above all. Features high contrast, large touch targets, and clear visual hierarchy.',
    suitableFor: ['GovTech', 'Healthcare', 'Banking', 'Public Services'],
    pros: ['Inclusive for all users', 'Extremely clear', 'Builds trust'],
    cons: ['Can look "generic" or "safe"', 'Less artistic freedom', 'Strict color rules'],
    aiPrompt: `Design a Human-Centric Accessible web interface.
Style Name: Inclusive Design
Colors: High Contrast Navy (#0F172A) and White.
Typography: Instrument Sans or Atkinson Hyperlegible.
Key Characteristics:
- AAA Color Contrast.
- Large buttons (min 44px height).
- Clear focus states (thick outline).
- Simple, predictable layout.`,
    styles: {
      font: 'font-[\'Instrument_Sans\']',
      bgMain: 'bg-[#F8FAFC]',
      bgPanel: 'bg-white',
      bgCard: 'bg-white border border-slate-200',
      textMain: 'text-[#0F172A]',
      textMuted: 'text-[#475569]',
      textAccent: 'text-[#2563EB]',
      border: 'border border-[#CBD5E1]',
      accentBg: 'bg-[#2563EB]',
      accentText: 'text-white',
      rounded: 'rounded-lg',
      shadow: 'shadow-sm',
      buttonPrimary: 'bg-[#2563EB] text-white rounded-lg px-6 py-3 font-semibold hover:bg-[#1D4ED8] focus:ring-4 focus:ring-blue-300 focus:outline-none min-h-[48px]',
      buttonSecondary: 'bg-white text-[#0F172A] border-2 border-[#CBD5E1] rounded-lg px-6 py-3 font-semibold hover:bg-slate-50 focus:ring-4 focus:ring-slate-200 min-h-[48px]',
      input: 'bg-white border-2 border-[#CBD5E1] text-[#0F172A] rounded-lg px-4 py-3 text-lg focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none',
      badge: 'bg-[#EFF6FF] text-[#1E40AF] border border-[#BFDBFE] px-3 py-1 rounded-md font-medium text-sm',
      navLink: 'text-[#334155] hover:text-[#2563EB] hover:underline decoration-2 underline-offset-4 font-medium text-lg px-2',
    },
  },
];