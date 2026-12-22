import { RotateCcw } from 'lucide-react';
import type { Logo3DConfig, Logo3DSpinSpeed, Logo3DTheme } from '../../types/content';
import {
  DEFAULT_LOGO_3D,
  LOGO_3D_THEMES,
  resolveLogo3D,
} from '../../lib/logo3dThemes';
import { Logo3DCube } from '../Logo3DCube';
import { DropZoneField } from '../DropZoneField';

interface Logo3DEditorProps {
  logo3d?: Logo3DConfig;
  onChange: (next: Logo3DConfig) => void;
}

export function Logo3DEditor({ logo3d, onChange }: Logo3DEditorProps) {
  const current = resolveLogo3D(logo3d);

  const update = (patch: Partial<Logo3DConfig>) => {
    onChange({
      ...current,
      ...patch,
    });
  };

  return (
    <div className="border border-slate-200 bg-[#F1F5F9] p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#0B1930]">
            3D Logo Studio Editor
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Customize the rotating 3D brand logo shown on the loading screen and homepage showcase prism.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onChange(DEFAULT_LOGO_3D)}
          className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-2.5 text-[11px] font-semibold text-[#0B1930] hover:border-[#2563EB]"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset 3D Logo</span>
        </button>
      </div>

      {/* Live 3D Preview Stage */}
      <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-sm border border-slate-800 bg-[#040B18] p-6">
        <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-[#38BDF8]/50" />
        <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-[#38BDF8]/50" />
        <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#38BDF8]/50" />
        <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#38BDF8]/50" />

        <Logo3DCube config={current} variant="loader" size="sm" />
        <p className="mt-2 text-center font-display text-[11px] font-semibold tracking-[0.14em] text-slate-400">
          {current.prismLabel}
        </p>
      </div>

      {/* Face Monograms */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div>
          <label className="block text-xs font-semibold text-[#0B1930]">
            Loader Front
          </label>
          <input
            type="text"
            maxLength={6}
            value={current.frontText}
            onChange={(e) => update({ frontText: e.target.value })}
            placeholder="HY"
            className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0B1930]">
            Loader Back
          </label>
          <input
            type="text"
            maxLength={6}
            value={current.backText}
            onChange={(e) => update({ backText: e.target.value })}
            placeholder="AI"
            className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0B1930]">
            Right Face
          </label>
          <input
            type="text"
            maxLength={6}
            value={current.rightText || ''}
            onChange={(e) => update({ rightText: e.target.value })}
            placeholder="Optional"
            className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0B1930]">
            Left Face
          </label>
          <input
            type="text"
            maxLength={6}
            value={current.leftText || ''}
            onChange={(e) => update({ leftText: e.target.value })}
            placeholder="Optional"
            className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
          />
        </div>
      </div>

      {/* Homepage Prism Labels */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold text-[#0B1930]">
            Prism Front Text
          </label>
          <input
            type="text"
            maxLength={6}
            value={current.prismFrontText}
            onChange={(e) => update({ prismFrontText: e.target.value })}
            placeholder="QS"
            className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0B1930]">
            Prism Back Text
          </label>
          <input
            type="text"
            maxLength={6}
            value={current.prismBackText}
            onChange={(e) => update({ prismBackText: e.target.value })}
            placeholder="HY"
            className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0B1930]">
            Theme Palette
          </label>
          <select
            value={current.theme}
            onChange={(e) => update({ theme: e.target.value as Logo3DTheme })}
            className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-medium text-[#0B1930]"
          >
            {(Object.keys(LOGO_3D_THEMES) as Logo3DTheme[]).map((key) => (
              <option key={key} value={key}>
                {LOGO_3D_THEMES[key].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#0B1930]">
          3D Prism Caption Label
        </label>
        <input
          type="text"
          value={current.prismLabel}
          onChange={(e) => update({ prismLabel: e.target.value })}
          placeholder="AI STUDIO · INDUSTRIAL ARCHITECTURE"
          className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#0B1930]"
        />
      </div>

      {/* Motion & Orbital Controls */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-[#0B1930]">
            Rotation Speed
          </label>
          <select
            value={current.spinSpeed}
            onChange={(e) =>
              update({ spinSpeed: e.target.value as Logo3DSpinSpeed })
            }
            className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-medium text-[#0B1930]"
          >
            <option value="slow">Slow (Executive Calm)</option>
            <option value="normal">Normal (Balanced)</option>
            <option value="fast">Fast (Dynamic)</option>
          </select>
        </div>
        <div className="flex items-end">
          <label className="flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-sm border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0B1930]">
            <input
              type="checkbox"
              checked={current.showOrbitalRings}
              onChange={(e) => update({ showOrbitalRings: e.target.checked })}
              className="h-4 w-4 accent-[#2563EB]"
            />
            <span>Show 3D Orbital Rings</span>
          </label>
        </div>
      </div>

      {/* Optional Custom Logo Mark Upload */}
      <div className="rounded-sm border border-slate-200 bg-white p-4">
        <DropZoneField
          label="Custom 3D Face Logo Image (Optional)"
          helperText="Upload a transparent PNG, SVG, or WebP emblem to replace the text monogram on the front and back faces."
          accept="image"
          value={current.logoImage || ''}
          onChange={(val) => update({ logoImage: val })}
        />
      </div>
    </div>
  );
}
