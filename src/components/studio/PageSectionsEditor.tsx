import { Plus, Trash2 } from 'lucide-react';
import type { SiteConfig, SiteSectionsContent } from '../../types/content';

interface PageSectionsEditorProps {
  siteConfig: SiteConfig;
  onChange: (next: SiteConfig) => void;
}

export function PageSectionsEditor({
  siteConfig,
  onChange,
}: PageSectionsEditorProps) {
  const sections = siteConfig.sections!;

  const updateSections = (patch: Partial<SiteSectionsContent>) => {
    onChange({
      ...siteConfig,
      sections: {
        ...sections,
        ...patch,
      },
    });
  };

  return (
    <div className="space-y-8">
      <div className="space-y-5 border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-[#0B1930]">Public AI Studio</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {([
            ['navLabel', 'Navigation label'], ['productName', 'Product brand name'],
            ['missionHeadline', 'Mission headline'], ['missionIntro', 'Mission introduction'],
            ['collaborationIntro', 'Invitation to collaborate'], ['collaborationCta', 'Collaboration button'],
            ['assessmentHeading', 'Assessment heading'], ['assessmentDescription', 'Assessment description'],
            ['assessmentCta', 'Assessment button'], ['heading', 'AI Studio page heading'],
            ['description', 'Page description'], ['exploreLabel', 'Explore button'],
            ['previewHeading', 'Tools section heading'], ['statusLabel', 'Development status'],
            ['interestLabel', 'Interest button'], ['proposalLabel', 'Proposal button'],
          ] as const).map(([key, label]) => (
            <label key={key} className="block text-xs font-semibold text-[#0B1930]">
              {label}
              <input type="text" value={sections.aiStudio[key]} onChange={e => updateSections({ aiStudio: { ...sections.aiStudio, [key]: e.target.value } })} className="mt-1 block h-9 w-full rounded-sm border border-slate-300 px-2.5 text-xs" />
            </label>
          ))}
        </div>
        {sections.aiStudio.tools.map((tool, idx) => (
          <div key={tool.id} className="grid gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-[#0B1930]">Tool title
              <input value={tool.title} onChange={e => updateSections({ aiStudio: { ...sections.aiStudio, tools: sections.aiStudio.tools.map((item, i) => i === idx ? { ...item, title: e.target.value } : item) } })} className="mt-1 block h-9 w-full rounded-sm border border-slate-300 px-2.5" />
            </label>
            <label className="block text-xs font-semibold text-[#0B1930]">Tool description
              <textarea value={tool.description} onChange={e => updateSections({ aiStudio: { ...sections.aiStudio, tools: sections.aiStudio.tools.map((item, i) => i === idx ? { ...item, description: e.target.value } : item) } })} rows={3} className="mt-1 block w-full rounded-sm border border-slate-300 p-2.5" />
            </label>
          </div>
        ))}
      </div>
      {/* Homepage Freelance Sprints & Section Headings */}
      <div className="border border-slate-200 bg-white p-6 space-y-6">
        <div>
          <h2 className="font-display text-lg font-bold text-[#0B1930]">
            Homepage Section Headings &amp; Buttons
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Edit every heading, label, and call-to-action button shown on the main landing page.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Services Eyebrow
            </label>
            <input
              type="text"
              value={sections.home.servicesEyebrow}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, servicesEyebrow: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Services Heading
            </label>
            <input
              type="text"
              value={sections.home.servicesHeading}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, servicesHeading: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Services Link Label
            </label>
            <input
              type="text"
              value={sections.home.servicesLinkLabel}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, servicesLinkLabel: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Brands Slideshow Eyebrow
            </label>
            <input
              type="text"
              value={sections.home.brandsEyebrow}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, brandsEyebrow: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Brands Slideshow Heading
            </label>
            <input
              type="text"
              value={sections.home.brandsHeading}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, brandsHeading: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Projects Section Eyebrow
            </label>
            <input
              type="text"
              value={sections.home.projectsEyebrow}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, projectsEyebrow: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Projects Section Heading
            </label>
            <input
              type="text"
              value={sections.home.projectsHeading}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, projectsHeading: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              QS Minds Vision Eyebrow
            </label>
            <input
              type="text"
              value={sections.home.visionEyebrow}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, visionEyebrow: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              QS Minds Vision Heading
            </label>
            <input
              type="text"
              value={sections.home.visionHeading}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, visionHeading: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Vision Button 1 Label
            </label>
            <input
              type="text"
              value={sections.home.visionPrimaryLabel}
              onChange={(e) =>
                updateSections({
                  home: {
                    ...sections.home,
                    visionPrimaryLabel: e.target.value,
                  },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Vision Button 2 Label
            </label>
            <input
              type="text"
              value={sections.home.visionSecondaryLabel}
              onChange={(e) =>
                updateSections({
                  home: {
                    ...sections.home,
                    visionSecondaryLabel: e.target.value,
                  },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
        </div>

        {/* Bottom CTA Panel */}
        <div className="border-t border-slate-200 pt-5 space-y-4">
          <h3 className="font-display text-sm font-bold text-[#0B1930]">
            Homepage Bottom Connect Banner
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={sections.home.ctaEyebrow}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, ctaEyebrow: e.target.value },
                })
              }
              placeholder="CTA Eyebrow"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
            <input
              type="text"
              value={sections.home.ctaHeading}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, ctaHeading: e.target.value },
                })
              }
              placeholder="CTA Heading"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-semibold"
            />
            <input
              type="text"
              value={sections.home.ctaDescription}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, ctaDescription: e.target.value },
                })
              }
              placeholder="CTA Subtitle"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={sections.home.ctaChatLabel}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, ctaChatLabel: e.target.value },
                })
              }
              placeholder="Chat Button Label"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
            <input
              type="text"
              value={sections.home.ctaBriefLabel}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, ctaBriefLabel: e.target.value },
                })
              }
              placeholder="Brief Button Label"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
            <input
              type="text"
              value={sections.home.ctaLinkedinLabel}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, ctaLinkedinLabel: e.target.value },
                })
              }
              placeholder="LinkedIn Button Label"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
        </div>

        {/* Freelance Sprints Editor */}
        <div className="border-t border-slate-200 pt-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-bold text-[#0B1930]">
                Freelance Industrial Sprints Panel
              </h3>
              <p className="text-xs text-slate-500">
                Dark panel showcased alongside client services on the homepage.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSections({
                  home: {
                    ...sections.home,
                    freelanceTracks: [
                      ...sections.home.freelanceTracks,
                      {
                        code: `0${sections.home.freelanceTracks.length + 1}`,
                        title: 'New Industrial Marketing Sprint',
                        timeline: '2 Week Sprint',
                        scope: 'Focused industrial positioning & deliverables.',
                      },
                    ],
                  },
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Sprint</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <input
              type="text"
              value={sections.home.freelanceBadge}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, freelanceBadge: e.target.value },
                })
              }
              placeholder="Badge"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
            <input
              type="text"
              value={sections.home.freelanceHeading}
              onChange={(e) =>
                updateSections({
                  home: { ...sections.home, freelanceHeading: e.target.value },
                })
              }
              placeholder="Panel Heading"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-semibold"
            />
            <input
              type="text"
              value={sections.home.freelanceDiscussLabel}
              onChange={(e) =>
                updateSections({
                  home: {
                    ...sections.home,
                    freelanceDiscussLabel: e.target.value,
                  },
                })
              }
              placeholder="Primary Button"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
            <input
              type="text"
              value={sections.home.freelanceProposalLabel}
              onChange={(e) =>
                updateSections({
                  home: {
                    ...sections.home,
                    freelanceProposalLabel: e.target.value,
                  },
                })
              }
              placeholder="Secondary Button"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {sections.home.freelanceTracks.map((track, idx) => (
              <div
                key={idx}
                className="space-y-2 border border-slate-200 bg-[#F1F5F9] p-4"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={track.code}
                    onChange={(e) => {
                      const next = [...sections.home.freelanceTracks];
                      next[idx] = { ...track, code: e.target.value };
                      updateSections({
                        home: { ...sections.home, freelanceTracks: next },
                      });
                    }}
                    className="h-8 w-14 rounded-sm border border-slate-300 bg-white px-2 text-xs font-bold text-[#2563EB]"
                  />
                  <input
                    type="text"
                    value={track.timeline}
                    onChange={(e) => {
                      const next = [...sections.home.freelanceTracks];
                      next[idx] = { ...track, timeline: e.target.value };
                      updateSections({
                        home: { ...sections.home, freelanceTracks: next },
                      });
                    }}
                    className="h-8 flex-1 rounded-sm border border-slate-300 bg-white px-2 text-xs text-slate-600"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateSections({
                        home: {
                          ...sections.home,
                          freelanceTracks: sections.home.freelanceTracks.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      })
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  value={track.title}
                  onChange={(e) => {
                    const next = [...sections.home.freelanceTracks];
                    next[idx] = { ...track, title: e.target.value };
                    updateSections({
                      home: { ...sections.home, freelanceTracks: next },
                    });
                  }}
                  className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
                />
                <textarea
                  rows={2}
                  value={track.scope}
                  onChange={(e) => {
                    const next = [...sections.home.freelanceTracks];
                    next[idx] = { ...track, scope: e.target.value };
                    updateSections({
                      home: { ...sections.home, freelanceTracks: next },
                    });
                  }}
                  className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs text-[#334155]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Inner Pages Headers */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="border border-slate-200 bg-[#F1F5F9] p-6 space-y-3">
          <h3 className="font-display text-base font-bold text-[#0B1930]">
            About Page Copy
          </h3>
          <input
            type="text"
            value={sections.about.eyebrow}
            onChange={(e) =>
              updateSections({
                about: { ...sections.about, eyebrow: e.target.value },
              })
            }
            placeholder="Eyebrow"
            className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
          />
          <input
            type="text"
            value={sections.about.headline}
            onChange={(e) =>
              updateSections({
                about: { ...sections.about, headline: e.target.value },
              })
            }
            placeholder="Headline"
            className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-semibold"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={sections.about.valueHeading}
              onChange={(e) =>
                updateSections({
                  about: { ...sections.about, valueHeading: e.target.value },
                })
              }
              placeholder="Bio Section Heading"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
            <input
              type="text"
              value={sections.about.ctaLabel}
              onChange={(e) =>
                updateSections({
                  about: { ...sections.about, ctaLabel: e.target.value },
                })
              }
              placeholder="CTA Button Label"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={sections.about.timelineEyebrow}
              onChange={(e) =>
                updateSections({
                  about: { ...sections.about, timelineEyebrow: e.target.value },
                })
              }
              placeholder="Timeline Eyebrow"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
            <input
              type="text"
              value={sections.about.timelineHeading}
              onChange={(e) =>
                updateSections({
                  about: { ...sections.about, timelineHeading: e.target.value },
                })
              }
              placeholder="Timeline Heading"
              className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
        </div>

        <div className="border border-slate-200 bg-[#F1F5F9] p-6 space-y-3">
          <h3 className="font-display text-base font-bold text-[#0B1930]">
            Projects &amp; Credentials Headers
          </h3>
          <input
            type="text"
            value={sections.projectsPage.headline}
            onChange={(e) =>
              updateSections({
                projectsPage: {
                  ...sections.projectsPage,
                  headline: e.target.value,
                },
              })
            }
            placeholder="Projects Headline"
            className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-semibold"
          />
          <input
            type="text"
            value={sections.projectsPage.description}
            onChange={(e) =>
              updateSections({
                projectsPage: {
                  ...sections.projectsPage,
                  description: e.target.value,
                },
              })
            }
            placeholder="Projects Description"
            className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
          />
          <input
            type="text"
            value={sections.credentialsPage.headline}
            onChange={(e) =>
              updateSections({
                credentialsPage: {
                  ...sections.credentialsPage,
                  headline: e.target.value,
                },
              })
            }
            placeholder="Credentials Headline"
            className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-semibold"
          />
          <input
            type="text"
            value={sections.credentialsPage.description}
            onChange={(e) =>
              updateSections({
                credentialsPage: {
                  ...sections.credentialsPage,
                  description: e.target.value,
                },
              })
            }
            placeholder="Credentials Description"
            className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
          />
        </div>
      </div>

      {/* Services Page Copy & Steps + Contact Page Copy */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="border border-slate-200 bg-white p-6 space-y-3">
          <h3 className="font-display text-base font-bold text-[#0B1930]">
            Services Page &amp; Engagement Steps
          </h3>
          <input
            type="text"
            value={sections.servicesPage.headline}
            onChange={(e) =>
              updateSections({
                servicesPage: {
                  ...sections.servicesPage,
                  headline: e.target.value,
                },
              })
            }
            className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-semibold"
          />
          <textarea
            rows={2}
            value={sections.servicesPage.description}
            onChange={(e) =>
              updateSections({
                servicesPage: {
                  ...sections.servicesPage,
                  description: e.target.value,
                },
              })
            }
            className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs"
          />
          <div className="grid grid-cols-1 gap-2">
            {sections.servicesPage.processSteps.map((step, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2">
                <input
                  type="text"
                  value={step.step}
                  onChange={(e) => {
                    const next = [...sections.servicesPage.processSteps];
                    next[idx] = { ...step, step: e.target.value };
                    updateSections({
                      servicesPage: {
                        ...sections.servicesPage,
                        processSteps: next,
                      },
                    });
                  }}
                  className="col-span-2 h-8 rounded-sm border border-slate-300 px-2 text-xs font-bold text-[#2563EB]"
                />
                <input
                  type="text"
                  value={step.title}
                  onChange={(e) => {
                    const next = [...sections.servicesPage.processSteps];
                    next[idx] = { ...step, title: e.target.value };
                    updateSections({
                      servicesPage: {
                        ...sections.servicesPage,
                        processSteps: next,
                      },
                    });
                  }}
                  className="col-span-4 h-8 rounded-sm border border-slate-300 px-2 text-xs font-semibold"
                />
                <input
                  type="text"
                  value={step.description}
                  onChange={(e) => {
                    const next = [...sections.servicesPage.processSteps];
                    next[idx] = { ...step, description: e.target.value };
                    updateSections({
                      servicesPage: {
                        ...sections.servicesPage,
                        processSteps: next,
                      },
                    });
                  }}
                  className="col-span-6 h-8 rounded-sm border border-slate-300 px-2 text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="border border-slate-200 bg-white p-6 space-y-3">
          <h3 className="font-display text-base font-bold text-[#0B1930]">
            Contact Page Copy &amp; Engagement Scope List
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={sections.contactPage.eyebrow}
              onChange={(e) =>
                updateSections({
                  contactPage: {
                    ...sections.contactPage,
                    eyebrow: e.target.value,
                  },
                })
              }
              className="h-9 rounded-sm border border-slate-300 px-2.5 text-xs"
            />
            <input
              type="text"
              value={sections.contactPage.headline}
              onChange={(e) =>
                updateSections({
                  contactPage: {
                    ...sections.contactPage,
                    headline: e.target.value,
                  },
                })
              }
              className="h-9 rounded-sm border border-slate-300 px-2.5 text-xs font-semibold"
            />
          </div>
          <input
            type="text"
            value={sections.contactPage.formHeading}
            onChange={(e) =>
              updateSections({
                contactPage: {
                  ...sections.contactPage,
                  formHeading: e.target.value,
                },
              })
            }
            className="h-9 w-full rounded-sm border border-slate-300 px-2.5 text-xs"
          />
          <div>
            <label className="block text-[11px] font-semibold text-slate-600">
              Engagement Scope Bullets (one per line)
            </label>
            <textarea
              rows={4}
              value={sections.contactPage.engagementItems.join('\n')}
              onChange={(e) =>
                updateSections({
                  contactPage: {
                    ...sections.contactPage,
                    engagementItems: e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  },
                })
              }
              className="mt-1 w-full rounded-sm border border-slate-300 p-2 text-xs"
            />
          </div>
        </div>
      </div>

      {/* On-Page SEO Meta Titles & Descriptions */}
      <div className="border border-slate-200 bg-[#F1F5F9] p-6 space-y-4">
        <div>
          <h3 className="font-display text-base font-bold text-[#0B1930]">
            On-Page SEO Titles &amp; Search Descriptions
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Update browser titles, OpenGraph titles, and search engine descriptions for every page.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-[11px] font-semibold text-[#0B1930]">
              Home Page SEO Title
            </label>
            <input
              type="text"
              value={sections.seo.homeTitle}
              onChange={(e) =>
                updateSections({
                  seo: { ...sections.seo, homeTitle: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0B1930]">
              Home Page Keywords
            </label>
            <input
              type="text"
              value={sections.seo.homeKeywords}
              onChange={(e) =>
                updateSections({
                  seo: { ...sections.seo, homeKeywords: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[11px] font-semibold text-[#0B1930]">
              Home Page Meta Description
            </label>
            <input
              type="text"
              value={sections.seo.homeDescription}
              onChange={(e) =>
                updateSections({
                  seo: { ...sections.seo, homeDescription: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0B1930]">
              QS Minds Page SEO Title
            </label>
            <input
              type="text"
              value={sections.seo.qsMindsTitle}
              onChange={(e) =>
                updateSections({
                  seo: { ...sections.seo, qsMindsTitle: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0B1930]">
              QS Minds Meta Description
            </label>
            <input
              type="text"
              value={sections.seo.qsMindsDescription}
              onChange={(e) =>
                updateSections({
                  seo: { ...sections.seo, qsMindsDescription: e.target.value },
                })
              }
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

