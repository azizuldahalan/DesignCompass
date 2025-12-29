export type ViewType = 'landing' | 'dashboard' | 'webapp' | 'mobile';

export interface ThemeStyles {
  font: string;
  bgMain: string;
  bgPanel: string;
  bgCard: string;
  textMain: string;
  textMuted: string;
  textAccent: string;
  border: string;
  accentBg: string;
  accentText: string;
  rounded: string;
  shadow: string;
  buttonPrimary: string;
  buttonSecondary: string;
  input: string;
  badge: string;
  navLink: string;
}

export interface ThemeVariant {
  id: string;
  name: string;
  aiPrompt?: string;
  styles: Partial<ThemeStyles>;
}

export interface ThemeConfig {
  id: string;
  category: string;
  name: string;
  description: string;
  suitableFor: string[];
  pros: string[];
  cons: string[];
  aiPrompt: string;
  styles: ThemeStyles;
  variants?: ThemeVariant[];
}

export interface DesignElementProps {
  theme: ThemeConfig;
}