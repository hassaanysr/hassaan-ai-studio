import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { ProfileData, TimelineIconKey } from '../../types/content';
import { DropZoneField } from '../DropZoneField';

interface ProfileTimelineEditorProps {
  profile: ProfileData;
  onChange: (next: ProfileData) => void;
}

export function ProfileTimelineEditor({
  profile,
  onChange,
}: ProfileTimelineEditorProps) {
  const moveTimeline = (from: number, to: number) => {
    if (to < 0 || to >= profile.timeline.length) return;
    const next = [...profile.timeline];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange({ ...profile, timeline: next });
  };

  return (
    <div className="space-y-8">
      <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-bold text-[#0B1930]">Lifestyle &amp; personal social profiles</h2>
        <label className="block text-sm font-semibold">Beyond work
          <textarea className="mt-2 w-full rounded-lg border border-slate-300 p-3 text-sm" rows={3} value={profile.lifestyle || ''} onChange={e => onChange({ ...profile, lifestyle: e.target.value })} />
        </label>
        {(profile.socialProfiles || []).map((item, index) => <div key={index} className="grid gap-2 sm:grid-cols-[1fr_2fr_auto]">
          <input aria-label="Social platform" placeholder="Platform name" className="min-w-0 rounded-lg border border-slate-300 p-2 text-sm" value={item.label} onChange={e => onChange({ ...profile, socialProfiles: (profile.socialProfiles || []).map((entry, i) => i === index ? { ...entry, label: e.target.value } : entry) })} />
          <input aria-label="Social profile URL" placeholder="https://..." className="min-w-0 rounded-lg border border-slate-300 p-2 text-sm" value={item.url} onChange={e => onChange({ ...profile, socialProfiles: (profile.socialProfiles || []).map((entry, i) => i === index ? { ...entry, url: e.target.value } : entry) })} />
          <button type="button" aria-label="Remove social profile" className="min-h-11 rounded-lg border border-slate-200 px-3 text-red-600" onClick={() => onChange({ ...profile, socialProfiles: (profile.socialProfiles || []).filter((_, i) => i !== index) })}><Trash2 className="h-4 w-4"/></button>
        </div>)}
        <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-semibold text-[#2563EB]" onClick={() => onChange({ ...profile, socialProfiles: [...(profile.socialProfiles || []), { label: '', url: '' }] })}><Plus className="h-4 w-4"/>Add social profile</button>
      </section>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Media Slots */}
        <div className="space-y-6 lg:col-span-5">
          <div className="border border-slate-200 bg-white p-6">
            <DropZoneField
              label="Executive Portrait Photo"
              helperText="Drag & drop JPG, PNG, or WebP. Saves to server uploads when signed in."
              accept="image"
              value={profile.portraitImage}
              onChange={(val) => onChange({ ...profile, portraitImage: val })}
            />
            <div className="mt-4">
              <label className="block text-xs font-semibold text-[#0B1930]">
                Portrait Alt Text
              </label>
              <input
                type="text"
                value={profile.portraitAlt}
                onChange={(e) =>
                  onChange({ ...profile, portraitAlt: e.target.value })
                }
                className="mt-1 h-9 w-full rounded-sm border border-slate-300 px-3 text-xs text-[#0B1930]"
              />
            </div>
          </div>

          <div className="border border-slate-200 bg-white p-6">
            <DropZoneField
              label="Curriculum Vitae (CV PDF)"
              helperText="Drag & drop your CV PDF (up to 8 MB when signed in) to activate Download CV."
              accept="pdf"
              value={profile.cvUrl}
              onChange={(val) => onChange({ ...profile, cvUrl: val })}
            />
            <div className="mt-4">
              <label className="block text-xs font-semibold text-[#0B1930]">
                CV Button Label
              </label>
              <input
                type="text"
                value={profile.cvLabel}
                onChange={(e) =>
                  onChange({ ...profile, cvLabel: e.target.value })
                }
                className="mt-1 h-9 w-full rounded-sm border border-slate-300 px-3 text-xs text-[#0B1930]"
              />
            </div>
          </div>
        </div>

        {/* Core Identity & Hero */}
        <div className="space-y-4 border border-slate-200 bg-[#F1F5F9] p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-[#0B1930]">
            Personal Brand, Hero &amp; Availability
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Full Name
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => onChange({ ...profile, name: e.target.value })}
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Professional Title
              </label>
              <input
                type="text"
                value={profile.title}
                onChange={(e) => onChange({ ...profile, title: e.target.value })}
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Leadership Role
              </label>
              <input
                type="text"
                value={profile.leadershipRole}
                onChange={(e) =>
                  onChange({ ...profile, leadershipRole: e.target.value })
                }
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Location
              </label>
              <input
                type="text"
                value={profile.location}
                onChange={(e) =>
                  onChange({ ...profile, location: e.target.value })
                }
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Education Summary Line
            </label>
            <input
              type="text"
              value={profile.education}
              onChange={(e) =>
                onChange({ ...profile, education: e.target.value })
              }
              className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Primary Hero Headline
            </label>
            <input
              type="text"
              value={profile.primaryTagline}
              onChange={(e) =>
                onChange({ ...profile, primaryTagline: e.target.value })
              }
              className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Secondary Tagline
            </label>
            <input
              type="text"
              value={profile.secondaryTagline}
              onChange={(e) =>
                onChange({ ...profile, secondaryTagline: e.target.value })
              }
              className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Hero Description
            </label>
            <textarea
              rows={3}
              value={profile.heroDescription}
              onChange={(e) =>
                onChange({ ...profile, heroDescription: e.target.value })
              }
              className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-3 text-sm text-[#0B1930]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Hero Availability Label
              </label>
              <input
                type="text"
                value={profile.heroAvailabilityLabel || ''}
                onChange={(e) =>
                  onChange({
                    ...profile,
                    heroAvailabilityLabel: e.target.value,
                  })
                }
                placeholder="Open for Freelance Industrial Projects"
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Slideshow Auto-Advance (ms)
              </label>
              <input
                type="number"
                min={2500}
                max={12000}
                step={500}
                value={profile.heroSlideshowIntervalMs || 4500}
                onChange={(e) =>
                  onChange({
                    ...profile,
                    heroSlideshowIntervalMs:
                      Number(e.target.value) || 4500,
                  })
                }
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Primary Hero Button Label
              </label>
              <input
                type="text"
                value={profile.heroPrimaryCtaLabel || ''}
                onChange={(e) =>
                  onChange({
                    ...profile,
                    heroPrimaryCtaLabel: e.target.value,
                  })
                }
                placeholder="Start an Industrial Project"
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Hero Chat Button Label
              </label>
              <input
                type="text"
                value={profile.heroChatCtaLabel || ''}
                onChange={(e) =>
                  onChange({
                    ...profile,
                    heroChatCtaLabel: e.target.value,
                  })
                }
                placeholder="Chat & Discuss"
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Hero Specialties Bar (one item per line)
            </label>
            <textarea
              rows={3}
              value={(profile.heroSpecialties || []).join('\n')}
              onChange={(e) =>
                onChange({
                  ...profile,
                  heroSpecialties: e.target.value
                    .split('\n')
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-3 text-xs text-[#0B1930]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Availability Statement
            </label>
            <textarea
              rows={2}
              value={profile.availability}
              onChange={(e) =>
                onChange({ ...profile, availability: e.target.value })
              }
              className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-3 text-sm text-[#0B1930]"
            />
          </div>
        </div>
      </div>

      {/* Hero Animated Portfolio Slideshow */}
      <div className="border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-[#0B1930]">
              Hero Animated Portfolio Slideshow ({(profile.heroSlides || []).length})
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Auto-changing showcase slides rendered in the right hero frame beside your minimal circular headshot.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...profile,
                heroSlides: [
                  ...(profile.heroSlides || []),
                  {
                    id: `slide-${Date.now()}`,
                    title: 'New Showcase Slide',
                    subtitle: 'Concise caption describing this industrial campaign.',
                    category: 'Industrial Marketing',
                    image: '',
                    link: '/projects',
                  },
                ],
              })
            }
            className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Slide</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {(profile.heroSlides || []).map((slide, idx) => (
            <div
              key={slide.id}
              className="space-y-3 border border-slate-200 bg-[#F1F5F9] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xs font-bold text-[#2563EB]">
                  Slide #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...profile,
                      heroSlides: (profile.heroSlides || []).filter(
                        (_, i) => i !== idx
                      ),
                    })
                  }
                  aria-label="Remove slide"
                  className="flex h-8 w-8 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <input
                type="text"
                value={slide.title}
                onChange={(e) => {
                  const next = [...(profile.heroSlides || [])];
                  next[idx] = { ...slide, title: e.target.value };
                  onChange({ ...profile, heroSlides: next });
                }}
                placeholder="Slide Headline"
                className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={slide.category}
                  onChange={(e) => {
                    const next = [...(profile.heroSlides || [])];
                    next[idx] = { ...slide, category: e.target.value };
                    onChange({ ...profile, heroSlides: next });
                  }}
                  placeholder="Category Label"
                  className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#2563EB]"
                />
                <input
                  type="text"
                  value={slide.link}
                  onChange={(e) => {
                    const next = [...(profile.heroSlides || [])];
                    next[idx] = { ...slide, link: e.target.value };
                    onChange({ ...profile, heroSlides: next });
                  }}
                  placeholder="/projects"
                  className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#334155]"
                />
              </div>
              <textarea
                rows={2}
                value={slide.subtitle}
                onChange={(e) => {
                  const next = [...(profile.heroSlides || [])];
                  next[idx] = { ...slide, subtitle: e.target.value };
                  onChange({ ...profile, heroSlides: next });
                }}
                placeholder="Short subtitle"
                className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs text-[#334155]"
              />
              <DropZoneField
                label="Slide Showcase Image"
                helperText="Drop 16:9 or 4:3 visual for this slide."
                accept="image"
                value={slide.image}
                onChange={(val) => {
                  const next = [...(profile.heroSlides || [])];
                  next[idx] = { ...slide, image: val };
                  onChange({ ...profile, heroSlides: next });
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Achievements Strip */}
      <div className="border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-[#0B1930]">
            Homepage Achievement Counters
          </h3>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...profile,
                achievements: [
                  ...profile.achievements,
                  {
                    value: 'New Stat',
                    label: 'Metric Label',
                    detail: 'Supporting detail.',
                  },
                ],
              })
            }
            className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Stat</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {profile.achievements.map((ach, idx) => (
            <div
              key={idx}
              className="space-y-2 border border-slate-200 bg-[#F1F5F9] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={ach.value}
                  onChange={(e) => {
                    const next = [...profile.achievements];
                    next[idx] = { ...ach, value: e.target.value };
                    onChange({ ...profile, achievements: next });
                  }}
                  placeholder="Value (e.g., 18 Months)"
                  className="h-9 flex-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
                />
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...profile,
                      achievements: profile.achievements.filter(
                        (_, i) => i !== idx
                      ),
                    })
                  }
                  aria-label="Remove stat"
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <input
                type="text"
                value={ach.label}
                onChange={(e) => {
                  const next = [...profile.achievements];
                  next[idx] = { ...ach, label: e.target.value };
                  onChange({ ...profile, achievements: next });
                }}
                placeholder="Label"
                className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-semibold text-[#2563EB]"
              />
              <textarea
                rows={2}
                value={ach.detail}
                onChange={(e) => {
                  const next = [...profile.achievements];
                  next[idx] = { ...ach, detail: e.target.value };
                  onChange({ ...profile, achievements: next });
                }}
                placeholder="Description"
                className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs text-[#334155]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* About Page Summary Paragraphs */}
      <div className="border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-[#0B1930]">
            About Me — Biography Paragraphs
          </h3>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...profile,
                aboutSummary: [
                  ...profile.aboutSummary,
                  'New biography paragraph.',
                ],
              })
            }
            className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Paragraph</span>
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {profile.aboutSummary.map((para, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <textarea
                rows={3}
                value={para}
                onChange={(e) => {
                  const next = [...profile.aboutSummary];
                  next[idx] = e.target.value;
                  onChange({ ...profile, aboutSummary: next });
                }}
                className="w-full rounded-sm border border-slate-300 p-3 text-sm text-[#334155]"
              />
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...profile,
                    aboutSummary: profile.aboutSummary.filter(
                      (_, i) => i !== idx
                    ),
                  })
                }
                aria-label="Remove paragraph"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-slate-200 text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Career Timeline */}
      <div className="border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-[#0B1930]">
            About Me — Corporate Timeline
          </h3>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...profile,
                timeline: [
                  ...profile.timeline,
                  {
                    period: 'Year / Phase',
                    role: 'Role or Milestone',
                    organisation: 'Organisation Name',
                    description: 'Describe scope and impact.',
                    icon: 'auto',
                    logoImage: '',
                    highlights: ['Key responsibility or achievement'],
                  },
                ],
              })
            }
            className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Timeline Entry</span>
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {profile.timeline.map((entry, idx) => (
            <div
              key={idx}
              className="space-y-3 border border-slate-200 bg-[#F1F5F9] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-xs font-bold text-[#2563EB]">
                  Timeline Entry #{idx + 1}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveTimeline(idx, idx - 1)}
                    aria-label="Move up"
                    className="flex h-8 w-8 items-center justify-center rounded-sm border border-slate-200 bg-white text-slate-600 disabled:opacity-40"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === profile.timeline.length - 1}
                    onClick={() => moveTimeline(idx, idx + 1)}
                    aria-label="Move down"
                    className="flex h-8 w-8 items-center justify-center rounded-sm border border-slate-200 bg-white text-slate-600 disabled:opacity-40"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...profile,
                        timeline: profile.timeline.filter((_, i) => i !== idx),
                      })
                    }
                    aria-label="Delete timeline entry"
                    className="flex h-8 w-8 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  value={entry.period}
                  onChange={(e) => {
                    const next = [...profile.timeline];
                    next[idx] = { ...entry, period: e.target.value };
                    onChange({ ...profile, timeline: next });
                  }}
                  placeholder="Period"
                  className="h-9 rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#0B1930]"
                />
                <input
                  type="text"
                  value={entry.role}
                  onChange={(e) => {
                    const next = [...profile.timeline];
                    next[idx] = { ...entry, role: e.target.value };
                    onChange({ ...profile, timeline: next });
                  }}
                  placeholder="Role"
                  className="h-9 rounded-sm border border-slate-300 bg-white px-3 text-xs font-bold text-[#0B1930]"
                />
                <input
                  type="text"
                  value={entry.organisation}
                  onChange={(e) => {
                    const next = [...profile.timeline];
                    next[idx] = { ...entry, organisation: e.target.value };
                    onChange({ ...profile, timeline: next });
                  }}
                  placeholder="Organisation"
                  className="h-9 rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#0B1930]"
                />
              </div>

              <textarea
                rows={2}
                value={entry.description}
                onChange={(e) => {
                  const next = [...profile.timeline];
                  next[idx] = { ...entry, description: e.target.value };
                  onChange({ ...profile, timeline: next });
                }}
                placeholder="Description"
                className="w-full rounded-sm border border-slate-300 bg-white p-2.5 text-xs text-[#334155]"
              />

              <div>
                <label className="block text-[11px] font-semibold text-slate-600">
                  Highlights (one per line)
                </label>
                <textarea
                  rows={3}
                  value={entry.highlights.join('\n')}
                  onChange={(e) => {
                    const next = [...profile.timeline];
                    next[idx] = {
                      ...entry,
                      highlights: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    };
                    onChange({ ...profile, timeline: next });
                  }}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-2.5 text-xs text-[#0B1930]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-slate-200 pt-3 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <label className="block text-[11px] font-semibold text-slate-600">
                    Timeline Icon Logo
                  </label>
                  <select
                    value={entry.icon || 'auto'}
                    onChange={(e) => {
                      const next = [...profile.timeline];
                      next[idx] = {
                        ...entry,
                        icon: e.target.value as TimelineIconKey,
                      };
                      onChange({ ...profile, timeline: next });
                    }}
                    className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-medium text-[#0B1930]"
                  >
                    <option value="auto">Auto-detect from title</option>
                    <option value="graduation">Academic / University</option>
                    <option value="award">Certification / Award</option>
                    <option value="factory">Industrial / Machinery</option>
                    <option value="shield">QHSE / Safety</option>
                    <option value="building">Company / Leadership</option>
                    <option value="briefcase">Consulting / Role</option>
                    <option value="cpu">AI / Technology</option>
                    <option value="globe">Global / Trade</option>
                  </select>
                </div>
                <div className="sm:col-span-7">
                  <DropZoneField
                    label="Custom Organisation / University Logo (Optional)"
                    helperText="Overrides the icon when uploaded (PNG, SVG, or WebP)."
                    accept="image"
                    value={entry.logoImage || ''}
                    onChange={(val) => {
                      const next = [...profile.timeline];
                      next[idx] = { ...entry, logoImage: val };
                      onChange({ ...profile, timeline: next });
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

