import { useSiteContent } from '../context/SiteContentContext';
import { LOGO_3D_THEMES, resolveLogo3D } from '../lib/logo3dThemes';
import { Logo3DCube } from './Logo3DCube';

interface IsometricPrismAccentProps {
  label?: string;
}

export function IsometricPrismAccent({ label }: IsometricPrismAccentProps) {
  const {
    content: { siteConfig },
  } = useSiteContent();
  const logo3d = resolveLogo3D(siteConfig.logo3d);
  const palette = LOGO_3D_THEMES[logo3d.theme];
  const resolvedLabel = label || logo3d.prismLabel || 'AI STUDIO · INDUSTRIAL ARCHITECTURE';

  return (
    <div
      aria-hidden="true"
      className="relative flex flex-col items-center justify-center border border-slate-800 bg-slate-950/75 p-8"
    >
      {/* Minimal Corner Registration Marks */}
      <span
        className="absolute left-3 top-3 h-3 w-3 border-l border-t"
        style={{ borderColor: palette.faceBorderStrong }}
      />
      <span
        className="absolute right-3 top-3 h-3 w-3 border-r border-t"
        style={{ borderColor: palette.faceBorderStrong }}
      />
      <span
        className="absolute bottom-3 left-3 h-3 w-3 border-b border-l"
        style={{ borderColor: palette.faceBorderStrong }}
      />
      <span
        className="absolute bottom-3 right-3 h-3 w-3 border-b border-r"
        style={{ borderColor: palette.faceBorderStrong }}
      />

      <Logo3DCube config={logo3d} variant="prism" size="lg" />

      <p className="mt-4 text-center font-display text-[11px] font-semibold tracking-[0.16em] text-slate-400">
        {resolvedLabel}
      </p>
    </div>
  );
}
