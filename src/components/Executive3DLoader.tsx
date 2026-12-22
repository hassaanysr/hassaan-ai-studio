import { useSiteContent } from '../context/SiteContentContext';
import { LOGO_3D_THEMES, resolveLogo3D } from '../lib/logo3dThemes';
import { Logo3DCube } from './Logo3DCube';

interface Executive3DLoaderProps {
  isExiting?: boolean;
  onDismiss?: () => void;
}

export function Executive3DLoader({
  isExiting = false,
  onDismiss,
}: Executive3DLoaderProps) {
  const {
    content: { siteConfig },
  } = useSiteContent();
  const logo3d = resolveLogo3D(siteConfig.logo3d);
  const palette = LOGO_3D_THEMES[logo3d.theme];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Welcome to AI Studio by Hassaan Yasir"
      onClick={onDismiss}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#040B18] px-6 text-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isExiting
          ? 'pointer-events-none scale-[1.03] opacity-0'
          : 'scale-100 opacity-100'
      }`}
    >
      {/* Volumetric Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${palette.coreBg} 0%, rgba(14,28,51,0.35) 36%, rgba(4,11,24,0) 70%)`,
        }}
      />

      {/* Tilted 3D Perspective Floor Plane */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44vh] overflow-hidden opacity-25 [perspective:520px]"
      >
        <div
          className="h-[140%] w-full origin-bottom [transform:rotateX(68deg)]"
          style={{
            backgroundImage: `linear-gradient(to right, ${palette.ringOuter} 1px, transparent 1px), linear-gradient(to bottom, ${palette.ringOuter} 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
            maskImage:
              'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 85%)',
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 85%)',
          }}
        />
      </div>

      {/* Subtle Framing Corner Registration Marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-5 h-5 w-5 border-l border-t sm:left-8 sm:top-8"
        style={{ borderColor: palette.ringOuter }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 h-5 w-5 border-r border-t sm:right-8 sm:top-8"
        style={{ borderColor: palette.ringOuter }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b border-l sm:bottom-8 sm:left-8"
        style={{ borderColor: palette.ringOuter }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b border-r sm:bottom-8 sm:right-8"
        style={{ borderColor: palette.ringOuter }}
      />

      {/* Editable 3D Gyroscope & Prism Core */}
      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        <Logo3DCube config={logo3d} variant="loader" size="md" />

        <h1 className="loader-text-rise mt-5 font-display text-xl font-bold leading-snug tracking-tight text-white [text-wrap:balance] sm:text-3xl">
          Welcome to AI Studio by Hassaan Yasir
        </h1>

        <p
          className="loader-text-rise mt-2.5 max-w-lg text-sm font-medium leading-relaxed text-slate-300 [text-wrap:balance] sm:text-base"
          style={{ animationDelay: '90ms' }}
        >
          Explore Industrial Marketing Services for Your Business.
        </p>

        {/* Precision Smooth Progress Line */}
        <div
          aria-hidden="true"
          className="mt-7 h-[2px] w-48 overflow-hidden bg-slate-800/90 sm:w-56"
        >
          <div
            className="loader-progress-fill h-full w-full"
            style={{ backgroundImage: palette.progressGradient }}
          />
        </div>
      </div>
    </div>
  );
}
