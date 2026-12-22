import type { Logo3DConfig, Logo3DSpinSpeed, Logo3DTheme } from '../types/content';

export const DEFAULT_LOGO_3D: Logo3DConfig = {
  frontText: 'HY',
  backText: 'AI',
  rightText: '',
  leftText: '',
  prismFrontText: 'QS',
  prismBackText: 'HY',
  prismLabel: 'AI STUDIO · INDUSTRIAL ARCHITECTURE',
  logoImage: '',
  theme: 'cobalt',
  spinSpeed: 'normal',
  showOrbitalRings: true,
};

export interface Logo3DThemePalette {
  label: string;
  primary: string;
  secondary: string;
  faceBorderStrong: string;
  faceBorderSoft: string;
  coreBg: string;
  coreGlow: string;
  ringOuter: string;
  ringInner: string;
  dotColor: string;
  dotGlow: string;
  textAccent: string;
  progressGradient: string;
}

export const LOGO_3D_THEMES: Record<Logo3DTheme, Logo3DThemePalette> = {
  cobalt: {
    label: 'Cobalt Electric',
    primary: '#2563EB',
    secondary: '#38BDF8',
    faceBorderStrong: 'rgba(96, 165, 250, 0.85)',
    faceBorderSoft: 'rgba(37, 99, 235, 0.6)',
    coreBg: 'rgba(37, 99, 235, 0.35)',
    coreGlow: '0 0 30px rgba(56, 189, 248, 0.6)',
    ringOuter: 'rgba(56, 189, 248, 0.42)',
    ringInner: 'rgba(37, 99, 235, 0.5)',
    dotColor: '#38BDF8',
    dotGlow: '0 0 10px #38BDF8',
    textAccent: '#60A5FA',
    progressGradient: 'linear-gradient(90deg, #2563EB, #38BDF8, #93C5FD)',
  },
  cyan: {
    label: 'Cyan AI Studio',
    primary: '#0284C7',
    secondary: '#22D3EE',
    faceBorderStrong: 'rgba(34, 211, 238, 0.85)',
    faceBorderSoft: 'rgba(2, 132, 199, 0.6)',
    coreBg: 'rgba(6, 182, 212, 0.3)',
    coreGlow: '0 0 30px rgba(34, 211, 238, 0.55)',
    ringOuter: 'rgba(34, 211, 238, 0.45)',
    ringInner: 'rgba(14, 165, 233, 0.5)',
    dotColor: '#22D3EE',
    dotGlow: '0 0 10px #22D3EE',
    textAccent: '#67E8F9',
    progressGradient: 'linear-gradient(90deg, #0284C7, #22D3EE, #A5F3FC)',
  },
  navy: {
    label: 'Executive Steel',
    primary: '#475569',
    secondary: '#94A3B8',
    faceBorderStrong: 'rgba(203, 213, 225, 0.8)',
    faceBorderSoft: 'rgba(100, 116, 139, 0.6)',
    coreBg: 'rgba(71, 85, 105, 0.45)',
    coreGlow: '0 0 26px rgba(148, 163, 184, 0.45)',
    ringOuter: 'rgba(148, 163, 184, 0.42)',
    ringInner: 'rgba(71, 85, 105, 0.55)',
    dotColor: '#E2E8F0',
    dotGlow: '0 0 10px #CBD5E1',
    textAccent: '#CBD5E1',
    progressGradient: 'linear-gradient(90deg, #475569, #94A3B8, #E2E8F0)',
  },
  teal: {
    label: 'Industrial Teal',
    primary: '#0D9488',
    secondary: '#2DD4BF',
    faceBorderStrong: 'rgba(45, 212, 191, 0.82)',
    faceBorderSoft: 'rgba(13, 148, 136, 0.6)',
    coreBg: 'rgba(13, 148, 136, 0.32)',
    coreGlow: '0 0 28px rgba(45, 212, 191, 0.5)',
    ringOuter: 'rgba(45, 212, 191, 0.42)',
    ringInner: 'rgba(13, 148, 136, 0.5)',
    dotColor: '#2DD4BF',
    dotGlow: '0 0 10px #2DD4BF',
    textAccent: '#5EEAD4',
    progressGradient: 'linear-gradient(90deg, #0D9488, #2DD4BF, #99F6E4)',
  },
};

export function getLogo3DSpinClass(speed: Logo3DSpinSpeed | undefined): string {
  switch (speed) {
    case 'slow':
      return 'cube-3d-animate-slow';
    case 'fast':
      return 'cube-3d-animate-fast';
    default:
      return 'cube-3d-animate';
  }
}

export function resolveLogo3D(config: Partial<Logo3DConfig> | undefined): Logo3DConfig {
  return {
    ...DEFAULT_LOGO_3D,
    ...(config || {}),
    theme:
      config?.theme && config.theme in LOGO_3D_THEMES
        ? config.theme
        : DEFAULT_LOGO_3D.theme,
  };
}
