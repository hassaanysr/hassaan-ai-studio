import { useEffect, useState } from 'react';
import type { Logo3DConfig } from '../types/content';
import {
  getLogo3DSpinClass,
  LOGO_3D_THEMES,
  resolveLogo3D,
} from '../lib/logo3dThemes';
import { resolveAssetUrl } from '../lib/mediaUtils';

interface Logo3DCubeProps {
  config?: Partial<Logo3DConfig>;
  variant?: 'loader' | 'prism';
  size?: 'sm' | 'md' | 'lg';
}

export function Logo3DCube({
  config,
  variant = 'loader',
  size = 'md',
}: Logo3DCubeProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const resolved = resolveLogo3D(config);
  const palette = LOGO_3D_THEMES[resolved.theme];
  const spinClass = getLogo3DSpinClass(resolved.spinSpeed);

  const logoSrc = resolveAssetUrl(resolved.logoImage);
  useEffect(() => {
    setImgFailed(false);
  }, [logoSrc]);
  const showLogoImage = Boolean(logoSrc) && !imgFailed;

  const frontText =
    variant === 'prism'
      ? resolved.prismFrontText || resolved.frontText || 'QS'
      : resolved.frontText || 'HY';
  const backText =
    variant === 'prism'
      ? resolved.prismBackText || resolved.backText || 'HY'
      : resolved.backText || 'AI';
  const rightText = resolved.rightText?.trim() || '';
  const leftText = resolved.leftText?.trim() || '';

  const cubeSize = size === 'sm' ? 56 : size === 'lg' ? 80 : 64;
  const half = cubeSize / 2;
  const wrapperClass =
    size === 'sm'
      ? 'h-32 w-32'
      : size === 'lg'
        ? 'h-44 w-44'
        : 'h-40 w-40 sm:h-44 sm:w-44';
  const outerRingClass =
    size === 'sm'
      ? 'h-28 w-28'
      : size === 'lg'
        ? 'h-40 w-40'
        : 'h-36 w-36 sm:h-40 sm:w-40';
  const innerRingClass =
    size === 'sm'
      ? 'h-22 w-22'
      : size === 'lg'
        ? 'h-32 w-32'
        : 'h-28 w-28 sm:h-32 sm:w-32';

  return (
    <div
      className={`relative flex ${wrapperClass} items-center justify-center [perspective:1100px]`}
    >
      {resolved.showOrbitalRings && (
        <>
          <div
            aria-hidden="true"
            className={`orbital-ring-3d pointer-events-none absolute ${outerRingClass} rounded-full border`}
            style={{
              borderColor: palette.ringOuter,
              boxShadow: `0 0 24px ${palette.ringOuter}`,
            }}
          >
            <span
              className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full"
              style={{
                backgroundColor: palette.dotColor,
                boxShadow: palette.dotGlow,
              }}
            />
          </div>

          <div
            aria-hidden="true"
            className={`orbital-ring-3d-reverse pointer-events-none absolute ${innerRingClass} rounded-full border`}
            style={{ borderColor: palette.ringInner }}
          >
            <span
              className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full"
              style={{ backgroundColor: palette.textAccent }}
            />
          </div>
        </>
      )}

      <div
        className={`${spinClass} relative`}
        style={{ width: cubeSize, height: cubeSize }}
      >
        {/* Volumetric inner core */}
        <div
          className="absolute inset-3"
          style={{
            backgroundColor: palette.coreBg,
            boxShadow: palette.coreGlow,
          }}
        />

        {/* Front Face */}
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden border bg-[#0B1930]/90 font-display text-sm font-bold tracking-wider text-white backdrop-blur-xs"
          style={{
            borderColor: palette.faceBorderStrong,
            transform: `translateZ(${half}px)`,
          }}
        >
          {showLogoImage ? (
            <img
              src={logoSrc}
              alt={frontText}
              onError={() => setImgFailed(true)}
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain p-2"
            />
          ) : (
            <span className="truncate px-1">{frontText}</span>
          )}
        </div>

        {/* Back Face */}
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden border bg-[#0B1930]/90 font-display text-xs font-bold tracking-wider"
          style={{
            borderColor: palette.faceBorderSoft,
            color: palette.textAccent,
            transform: `rotateY(180deg) translateZ(${half}px)`,
          }}
        >
          {showLogoImage ? (
            <img
              src={logoSrc}
              alt={backText}
              onError={() => setImgFailed(true)}
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain p-2"
            />
          ) : (
            <span className="truncate px-1">{backText}</span>
          )}
        </div>

        {/* Right Face */}
        <div
          className="absolute inset-0 flex items-center justify-center border bg-[#081224]/85 font-display text-xs font-bold tracking-wider text-slate-200"
          style={{
            borderColor: palette.faceBorderSoft,
            transform: `rotateY(90deg) translateZ(${half}px)`,
          }}
        >
          {rightText ? (
            <span className="truncate px-1">{rightText}</span>
          ) : (
            <span
              className="h-2.5 w-2.5 border"
              style={{
                borderColor: palette.faceBorderStrong,
                backgroundColor: palette.coreBg,
              }}
            />
          )}
        </div>

        {/* Left Face */}
        <div
          className="absolute inset-0 flex items-center justify-center border bg-[#081224]/85 font-display text-xs font-bold tracking-wider text-slate-200"
          style={{
            borderColor: palette.faceBorderSoft,
            transform: `rotateY(-90deg) translateZ(${half}px)`,
          }}
        >
          {leftText ? (
            <span className="truncate px-1">{leftText}</span>
          ) : (
            <span
              className="h-2.5 w-2.5 border"
              style={{ borderColor: palette.textAccent }}
            />
          )}
        </div>

        {/* Top Face */}
        <div
          className="absolute inset-0 border"
          style={{
            borderColor: palette.faceBorderStrong,
            backgroundColor: palette.coreBg,
            transform: `rotateX(90deg) translateZ(${half}px)`,
          }}
        />

        {/* Bottom Face */}
        <div
          className="absolute inset-0 border bg-[#040B18]/90"
          style={{
            borderColor: palette.faceBorderSoft,
            transform: `rotateX(-90deg) translateZ(${half}px)`,
          }}
        />
      </div>
    </div>
  );
}
