import { Plus, Trash2 } from 'lucide-react';
import type { PartnersData, ServiceItem } from '../../types/content';
import { DropZoneField } from '../DropZoneField';

interface ServicesAndPartnersEditorProps {
  services: ServiceItem[];
  partners: PartnersData;
  onServicesChange: (next: ServiceItem[]) => void;
  onPartnersChange: (next: PartnersData) => void;
}

export function ServicesAndPartnersEditor({
  services,
  partners,
  onServicesChange,
  onPartnersChange,
}: ServicesAndPartnersEditorProps) {
  return (
    <div className="space-y-10">
      {/* Services Editor */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#0B1930]">
            Services ({services.length})
          </h2>
          <button
            type="button"
            onClick={() =>
              onServicesChange([
                ...services,
                {
                  id: `service-${Date.now()}`,
                  number: `0${services.length + 1}`,
                  title: 'New Consulting Service',
                  shortDescription: 'Concise service summary.',
                  overview: 'Full service overview.',
                  capabilities: ['Primary capability'],
                },
              ])
            }
            className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Service</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className="space-y-3 border border-slate-200 bg-[#F1F5F9] p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={service.number}
                  onChange={(e) => {
                    const next = [...services];
                    next[idx] = { ...service, number: e.target.value };
                    onServicesChange(next);
                  }}
                  className="h-8 w-16 rounded-sm border border-slate-300 bg-white px-2 text-xs font-bold text-[#2563EB]"
                />
                <button
                  type="button"
                  onClick={() =>
                    onServicesChange(services.filter((_, i) => i !== idx))
                  }
                  aria-label="Remove service"
                  className="flex h-8 w-8 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <input
                type="text"
                value={service.title}
                onChange={(e) => {
                  const next = [...services];
                  next[idx] = { ...service, title: e.target.value };
                  onServicesChange(next);
                }}
                className="h-10 w-full rounded-sm border border-slate-300 bg-white px-3 font-display text-sm font-bold text-[#0B1930]"
              />
              <div>
                <label className="block text-[11px] font-semibold text-slate-600">
                  Short Description (Homepage)
                </label>
                <textarea
                  rows={2}
                  value={service.shortDescription}
                  onChange={(e) => {
                    const next = [...services];
                    next[idx] = {
                      ...service,
                      shortDescription: e.target.value,
                    };
                    onServicesChange(next);
                  }}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-2.5 text-xs text-[#334155]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600">
                  Full Overview (Services Page)
                </label>
                <textarea
                  rows={3}
                  value={service.overview}
                  onChange={(e) => {
                    const next = [...services];
                    next[idx] = { ...service, overview: e.target.value };
                    onServicesChange(next);
                  }}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-2.5 text-xs text-[#334155]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600">
                  Capabilities (one per line)
                </label>
                <textarea
                  rows={4}
                  value={service.capabilities.join('\n')}
                  onChange={(e) => {
                    const next = [...services];
                    next[idx] = {
                      ...service,
                      capabilities: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    };
                    onServicesChange(next);
                  }}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-2.5 text-xs text-[#0B1930]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QS Minds Editor */}
      <div className="space-y-6 border-t border-slate-200 pt-8">
        <h2 className="font-display text-lg font-bold text-[#0B1930]">
          QS Minds Page &amp; Business Partner Network
        </h2>

        <div className="space-y-4 border border-slate-200 bg-[#F1F5F9] p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                QS Minds Headline
              </label>
              <input
                type="text"
                value={partners.qsMinds.heading}
                onChange={(e) =>
                  onPartnersChange({
                    ...partners,
                    qsMinds: { ...partners.qsMinds, heading: e.target.value },
                  })
                }
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Established Date
              </label>
              <input
                type="text"
                value={partners.qsMinds.established}
                onChange={(e) =>
                  onPartnersChange({
                    ...partners,
                    qsMinds: {
                      ...partners.qsMinds,
                      established: e.target.value,
                    },
                  })
                }
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Founder Name
              </label>
              <input
                type="text"
                value={partners.qsMinds.founder}
                onChange={(e) =>
                  onPartnersChange({
                    ...partners,
                    qsMinds: {
                      ...partners.qsMinds,
                      founder: e.target.value,
                    },
                  })
                }
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Founder Title
              </label>
              <input
                type="text"
                value={partners.qsMinds.founderTitle}
                onChange={(e) =>
                  onPartnersChange({
                    ...partners,
                    qsMinds: {
                      ...partners.qsMinds,
                      founderTitle: e.target.value,
                    },
                  })
                }
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              QS Minds Summary
            </label>
            <textarea
              rows={2}
              value={partners.qsMinds.summary}
              onChange={(e) =>
                onPartnersChange({
                  ...partners,
                  qsMinds: { ...partners.qsMinds, summary: e.target.value },
                })
              }
              className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-3 text-sm text-[#334155]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Business Vision
            </label>
            <textarea
              rows={3}
              value={partners.qsMinds.vision}
              onChange={(e) =>
                onPartnersChange({
                  ...partners,
                  qsMinds: { ...partners.qsMinds, vision: e.target.value },
                })
              }
              className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-3 text-sm text-[#334155]"
            />
          </div>

          <DropZoneField
            label="Founder Circular Portrait Photo"
            helperText="Displayed in a circular frame inside the Founder Introduction card on the QS Minds page (falls back to your main portfolio headshot if left empty)."
            accept="image"
            value={partners.qsMinds.founderImage || ''}
            onChange={(val) =>
              onPartnersChange({
                ...partners,
                qsMinds: {
                  ...partners.qsMinds,
                  founderImage: val,
                },
              })
            }
          />

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Header Background Video URL (MP4)
            </label>
            <input
              type="text"
              value={partners.qsMinds.heroVideoUrl || ''}
              onChange={(e) =>
                onPartnersChange({
                  ...partners,
                  qsMinds: {
                    ...partners.qsMinds,
                    heroVideoUrl: e.target.value,
                  },
                })
              }
              placeholder="/assets/qs-minds-header-bg.mp4"
              className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              Defaults to the built-in 3D AI digital technology animation (/assets/qs-minds-header-bg.mp4). Paste any direct MP4 URL to replace it.
            </p>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h3 className="font-display text-sm font-bold text-[#0B1930]">
              QS Minds Footer Contact &amp; Social Media Details
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Automatically replaces personal portfolio links in the footer whenever visitors open the QS Minds page.
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-semibold text-[#0B1930]">
                  QS Minds Official Email
                </label>
                <input
                  type="email"
                  value={partners.qsMinds.contact?.email || ''}
                  onChange={(e) =>
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        contact: {
                          email: e.target.value,
                          linkedinUrl: partners.qsMinds.contact?.linkedinUrl || '',
                          linkedinLabel: partners.qsMinds.contact?.linkedinLabel || 'QS Minds LinkedIn',
                          whatsappNumber: partners.qsMinds.contact?.whatsappNumber || '',
                          whatsappDisplay: partners.qsMinds.contact?.whatsappDisplay || '',
                          instagramUrl: partners.qsMinds.contact?.instagramUrl || '',
                          facebookUrl: partners.qsMinds.contact?.facebookUrl || '',
                          websiteUrl: partners.qsMinds.contact?.websiteUrl || '',
                        },
                      },
                    })
                  }
                  placeholder="info@qsminds.com"
                  className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0B1930]">
                  QS Minds LinkedIn URL
                </label>
                <input
                  type="url"
                  value={partners.qsMinds.contact?.linkedinUrl || ''}
                  onChange={(e) =>
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        contact: {
                          email: partners.qsMinds.contact?.email || '',
                          linkedinUrl: e.target.value,
                          linkedinLabel: partners.qsMinds.contact?.linkedinLabel || 'QS Minds LinkedIn',
                          whatsappNumber: partners.qsMinds.contact?.whatsappNumber || '',
                          whatsappDisplay: partners.qsMinds.contact?.whatsappDisplay || '',
                          instagramUrl: partners.qsMinds.contact?.instagramUrl || '',
                          facebookUrl: partners.qsMinds.contact?.facebookUrl || '',
                          websiteUrl: partners.qsMinds.contact?.websiteUrl || '',
                        },
                      },
                    })
                  }
                  placeholder="https://www.linkedin.com/company/qs-minds"
                  className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0B1930]">
                  LinkedIn Link Label
                </label>
                <input
                  type="text"
                  value={partners.qsMinds.contact?.linkedinLabel || ''}
                  onChange={(e) =>
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        contact: {
                          email: partners.qsMinds.contact?.email || '',
                          linkedinUrl: partners.qsMinds.contact?.linkedinUrl || '',
                          linkedinLabel: e.target.value,
                          whatsappNumber: partners.qsMinds.contact?.whatsappNumber || '',
                          whatsappDisplay: partners.qsMinds.contact?.whatsappDisplay || '',
                          instagramUrl: partners.qsMinds.contact?.instagramUrl || '',
                          facebookUrl: partners.qsMinds.contact?.facebookUrl || '',
                          websiteUrl: partners.qsMinds.contact?.websiteUrl || '',
                        },
                      },
                    })
                  }
                  placeholder="QS Minds LinkedIn"
                  className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0B1930]">
                  QS Minds WhatsApp Number (International Digits)
                </label>
                <input
                  type="text"
                  value={partners.qsMinds.contact?.whatsappNumber || ''}
                  onChange={(e) =>
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        contact: {
                          email: partners.qsMinds.contact?.email || '',
                          linkedinUrl: partners.qsMinds.contact?.linkedinUrl || '',
                          linkedinLabel: partners.qsMinds.contact?.linkedinLabel || 'QS Minds LinkedIn',
                          whatsappNumber: e.target.value,
                          whatsappDisplay: partners.qsMinds.contact?.whatsappDisplay || '',
                          instagramUrl: partners.qsMinds.contact?.instagramUrl || '',
                          facebookUrl: partners.qsMinds.contact?.facebookUrl || '',
                          websiteUrl: partners.qsMinds.contact?.websiteUrl || '',
                        },
                      },
                    })
                  }
                  placeholder="+923000000000"
                  className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0B1930]">
                  WhatsApp Display Format
                </label>
                <input
                  type="text"
                  value={partners.qsMinds.contact?.whatsappDisplay || ''}
                  onChange={(e) =>
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        contact: {
                          email: partners.qsMinds.contact?.email || '',
                          linkedinUrl: partners.qsMinds.contact?.linkedinUrl || '',
                          linkedinLabel: partners.qsMinds.contact?.linkedinLabel || 'QS Minds LinkedIn',
                          whatsappNumber: partners.qsMinds.contact?.whatsappNumber || '',
                          whatsappDisplay: e.target.value,
                          instagramUrl: partners.qsMinds.contact?.instagramUrl || '',
                          facebookUrl: partners.qsMinds.contact?.facebookUrl || '',
                          websiteUrl: partners.qsMinds.contact?.websiteUrl || '',
                        },
                      },
                    })
                  }
                  placeholder="+92 300 0000000"
                  className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0B1930]">
                  QS Minds Instagram URL (Optional)
                </label>
                <input
                  type="url"
                  value={partners.qsMinds.contact?.instagramUrl || ''}
                  onChange={(e) =>
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        contact: {
                          email: partners.qsMinds.contact?.email || '',
                          linkedinUrl: partners.qsMinds.contact?.linkedinUrl || '',
                          linkedinLabel: partners.qsMinds.contact?.linkedinLabel || 'QS Minds LinkedIn',
                          whatsappNumber: partners.qsMinds.contact?.whatsappNumber || '',
                          whatsappDisplay: partners.qsMinds.contact?.whatsappDisplay || '',
                          instagramUrl: e.target.value,
                          facebookUrl: partners.qsMinds.contact?.facebookUrl || '',
                          websiteUrl: partners.qsMinds.contact?.websiteUrl || '',
                        },
                      },
                    })
                  }
                  placeholder="https://www.instagram.com/qsminds"
                  className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0B1930]">
                  QS Minds Facebook URL (Optional)
                </label>
                <input
                  type="url"
                  value={partners.qsMinds.contact?.facebookUrl || ''}
                  onChange={(e) =>
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        contact: {
                          email: partners.qsMinds.contact?.email || '',
                          linkedinUrl: partners.qsMinds.contact?.linkedinUrl || '',
                          linkedinLabel: partners.qsMinds.contact?.linkedinLabel || 'QS Minds LinkedIn',
                          whatsappNumber: partners.qsMinds.contact?.whatsappNumber || '',
                          whatsappDisplay: partners.qsMinds.contact?.whatsappDisplay || '',
                          instagramUrl: partners.qsMinds.contact?.instagramUrl || '',
                          facebookUrl: e.target.value,
                          websiteUrl: partners.qsMinds.contact?.websiteUrl || '',
                        },
                      },
                    })
                  }
                  placeholder="https://www.facebook.com/qsminds"
                  className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0B1930]">
                  QS Minds Official Website URL (Optional)
                </label>
                <input
                  type="url"
                  value={partners.qsMinds.contact?.websiteUrl || ''}
                  onChange={(e) =>
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        contact: {
                          email: partners.qsMinds.contact?.email || '',
                          linkedinUrl: partners.qsMinds.contact?.linkedinUrl || '',
                          linkedinLabel: partners.qsMinds.contact?.linkedinLabel || 'QS Minds LinkedIn',
                          whatsappNumber: partners.qsMinds.contact?.whatsappNumber || '',
                          whatsappDisplay: partners.qsMinds.contact?.whatsappDisplay || '',
                          instagramUrl: partners.qsMinds.contact?.instagramUrl || '',
                          facebookUrl: partners.qsMinds.contact?.facebookUrl || '',
                          websiteUrl: e.target.value,
                        },
                      },
                    })
                  }
                  placeholder="https://qsminds.com"
                  className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Visionary Minds Behind QS Minds */}
        <div className="border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-sm font-bold text-[#0B1930]">
                Visionary Minds Behind QS Minds (People Frames)
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Manage leadership portraits, roles, short introductions, and LinkedIn profile links shown on the QS Minds page.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onPartnersChange({
                  ...partners,
                  qsMinds: {
                    ...partners.qsMinds,
                    visionaryMinds: [
                      ...(partners.qsMinds.visionaryMinds || []),
                      {
                        id: `mind-${Date.now()}`,
                        name: 'Team Leader Name',
                        role: 'Executive Role',
                        domain: 'Domain Expertise',
                        introduction: 'Concise leadership introduction.',
                        portraitImage: '',
                        linkedinUrl: '',
                        initials: 'QM',
                      },
                    ],
                  },
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Person</span>
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {(partners.qsMinds.visionaryMinds || []).map((member, idx) => (
              <div
                key={member.id}
                className="space-y-3 border border-slate-200 bg-[#F1F5F9] p-4"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={member.name}
                    onChange={(e) => {
                      const next = [...(partners.qsMinds.visionaryMinds || [])];
                      next[idx] = { ...member, name: e.target.value };
                      onPartnersChange({
                        ...partners,
                        qsMinds: {
                          ...partners.qsMinds,
                          visionaryMinds: next,
                        },
                      });
                    }}
                    placeholder="Full Name"
                    className="h-9 flex-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
                  />
                  <input
                    type="text"
                    value={member.initials || ''}
                    onChange={(e) => {
                      const next = [...(partners.qsMinds.visionaryMinds || [])];
                      next[idx] = { ...member, initials: e.target.value };
                      onPartnersChange({
                        ...partners,
                        qsMinds: {
                          ...partners.qsMinds,
                          visionaryMinds: next,
                        },
                      });
                    }}
                    placeholder="HY"
                    className="h-9 w-16 rounded-sm border border-slate-300 bg-white px-2 text-center text-xs font-bold text-[#2563EB]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onPartnersChange({
                        ...partners,
                        qsMinds: {
                          ...partners.qsMinds,
                          visionaryMinds: (
                            partners.qsMinds.visionaryMinds || []
                          ).filter((_, i) => i !== idx),
                        },
                      })
                    }
                    aria-label="Remove visionary mind"
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={member.role}
                    onChange={(e) => {
                      const next = [...(partners.qsMinds.visionaryMinds || [])];
                      next[idx] = { ...member, role: e.target.value };
                      onPartnersChange({
                        ...partners,
                        qsMinds: {
                          ...partners.qsMinds,
                          visionaryMinds: next,
                        },
                      });
                    }}
                    placeholder="Role (e.g. CEO & Founder)"
                    className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-semibold text-[#2563EB]"
                  />
                  <input
                    type="text"
                    value={member.domain}
                    onChange={(e) => {
                      const next = [...(partners.qsMinds.visionaryMinds || [])];
                      next[idx] = { ...member, domain: e.target.value };
                      onPartnersChange({
                        ...partners,
                        qsMinds: {
                          ...partners.qsMinds,
                          visionaryMinds: next,
                        },
                      });
                    }}
                    placeholder="Domain Focus"
                    className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#334155]"
                  />
                </div>

                <input
                  type="url"
                  value={member.linkedinUrl}
                  onChange={(e) => {
                    const next = [...(partners.qsMinds.visionaryMinds || [])];
                    next[idx] = { ...member, linkedinUrl: e.target.value };
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        visionaryMinds: next,
                      },
                    });
                  }}
                  placeholder="LinkedIn Profile URL (https://www.linkedin.com/in/...)"
                  className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
                />

                <textarea
                  rows={2}
                  value={member.introduction}
                  onChange={(e) => {
                    const next = [...(partners.qsMinds.visionaryMinds || [])];
                    next[idx] = { ...member, introduction: e.target.value };
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        visionaryMinds: next,
                      },
                    });
                  }}
                  placeholder="Short executive introduction"
                  className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs text-[#334155]"
                />

                <DropZoneField
                  label="Portrait Photo"
                  helperText="Drag & drop a headshot PNG, JPG, or WebP."
                  accept="image"
                  value={member.portraitImage}
                  onChange={(val) => {
                    const next = [...(partners.qsMinds.visionaryMinds || [])];
                    next[idx] = { ...member, portraitImage: val };
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        visionaryMinds: next,
                      },
                    });
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Areas of Expertise */}
        <div className="border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#0B1930]">
              QS Minds Areas of Expertise
            </h3>
            <button
              type="button"
              onClick={() =>
                onPartnersChange({
                  ...partners,
                  qsMinds: {
                    ...partners.qsMinds,
                    areasOfExpertise: [
                      ...partners.qsMinds.areasOfExpertise,
                      {
                        title: 'New Expertise Domain',
                        description: 'Describe service scope.',
                      },
                    ],
                  },
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Area</span>
            </button>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {partners.qsMinds.areasOfExpertise.map((area, idx) => (
              <div
                key={idx}
                className="space-y-2 border border-slate-200 bg-[#F1F5F9] p-4"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={area.title}
                    onChange={(e) => {
                      const next = [...partners.qsMinds.areasOfExpertise];
                      next[idx] = { ...area, title: e.target.value };
                      onPartnersChange({
                        ...partners,
                        qsMinds: {
                          ...partners.qsMinds,
                          areasOfExpertise: next,
                        },
                      });
                    }}
                    className="h-9 flex-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onPartnersChange({
                        ...partners,
                        qsMinds: {
                          ...partners.qsMinds,
                          areasOfExpertise:
                            partners.qsMinds.areasOfExpertise.filter(
                              (_, i) => i !== idx
                            ),
                        },
                      })
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={area.description}
                  onChange={(e) => {
                    const next = [...partners.qsMinds.areasOfExpertise];
                    next[idx] = { ...area, description: e.target.value };
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        areasOfExpertise: next,
                      },
                    });
                  }}
                  className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs text-[#334155]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Consultation & Execution Model */}
        <div className="border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#0B1930]">
              Consultation &amp; Execution Model
            </h3>
            <button
              type="button"
              onClick={() =>
                onPartnersChange({
                  ...partners,
                  qsMinds: {
                    ...partners.qsMinds,
                    executionModel: [
                      ...partners.qsMinds.executionModel,
                      {
                        step: `0${partners.qsMinds.executionModel.length + 1}`,
                        title: 'New Execution Phase',
                        description: 'Describe phase deliverables and execution.',
                      },
                    ],
                  },
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Phase</span>
            </button>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {partners.qsMinds.executionModel.map((phase, idx) => (
              <div
                key={idx}
                className="space-y-2 border border-slate-200 bg-[#F1F5F9] p-4"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={phase.step}
                    onChange={(e) => {
                      const next = [...partners.qsMinds.executionModel];
                      next[idx] = { ...phase, step: e.target.value };
                      onPartnersChange({
                        ...partners,
                        qsMinds: {
                          ...partners.qsMinds,
                          executionModel: next,
                        },
                      });
                    }}
                    placeholder="01"
                    className="h-9 w-16 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#2563EB]"
                  />
                  <input
                    type="text"
                    value={phase.title}
                    onChange={(e) => {
                      const next = [...partners.qsMinds.executionModel];
                      next[idx] = { ...phase, title: e.target.value };
                      onPartnersChange({
                        ...partners,
                        qsMinds: {
                          ...partners.qsMinds,
                          executionModel: next,
                        },
                      });
                    }}
                    className="h-9 flex-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onPartnersChange({
                        ...partners,
                        qsMinds: {
                          ...partners.qsMinds,
                          executionModel: partners.qsMinds.executionModel.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      })
                    }
                    aria-label="Remove execution phase"
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={phase.description}
                  onChange={(e) => {
                    const next = [...partners.qsMinds.executionModel];
                    next[idx] = { ...phase, description: e.target.value };
                    onPartnersChange({
                      ...partners,
                      qsMinds: {
                        ...partners.qsMinds,
                        executionModel: next,
                      },
                    });
                  }}
                  className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs text-[#334155]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Header Logo Marquee ("Work trusted by teams at") */}
        <div className="border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-sm font-bold text-[#0B1930]">
                Header Strip: &ldquo;Work Trusted by Teams At&rdquo; (Logos-Only Marquee)
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Displayed directly below the Hero scrolling right-to-left with clean corporate logos only.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onPartnersChange({
                  ...partners,
                  trustedLogos: [
                    ...(partners.trustedLogos || []),
                    {
                      id: `trust-${Date.now()}`,
                      name: 'New Partner Team',
                      logo: '',
                    },
                  ],
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Team Logo</span>
            </button>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-semibold text-[#0B1930]">
              Strip Label Heading
            </label>
            <input
              type="text"
              value={partners.trustedByHeading || 'Work trusted by teams at'}
              onChange={(e) =>
                onPartnersChange({
                  ...partners,
                  trustedByHeading: e.target.value,
                })
              }
              className="mt-1 h-9 w-full max-w-md rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#0B1930]"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {(partners.trustedLogos || []).map((item, idx) => (
              <div
                key={item.id}
                className="space-y-3 border border-slate-200 bg-[#F1F5F9] p-4"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => {
                      const next = [...(partners.trustedLogos || [])];
                      next[idx] = { ...item, name: e.target.value };
                      onPartnersChange({
                        ...partners,
                        trustedLogos: next,
                      });
                    }}
                    placeholder="Organisation name"
                    className="h-9 flex-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onPartnersChange({
                        ...partners,
                        trustedLogos: (partners.trustedLogos || []).filter(
                          (_, i) => i !== idx
                        ),
                      })
                    }
                    aria-label="Remove team logo"
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <label className="block text-xs font-semibold text-[#0B1930]">Website URL
                  <input type="url" value={item.website || ''} placeholder="https://..." onChange={e => { const next = [...(partners.trustedLogos || [])]; next[idx] = { ...item, website: e.target.value }; onPartnersChange({ ...partners, trustedLogos: next }); }} className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs" />
                </label>
                <label className="block text-xs font-semibold text-[#0B1930]">Short introduction
                  <textarea rows={2} value={item.introduction || ''} onChange={e => { const next = [...(partners.trustedLogos || [])]; next[idx] = { ...item, introduction: e.target.value }; onPartnersChange({ ...partners, trustedLogos: next }); }} className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-2 text-xs" />
                </label>
                <DropZoneField
                  label="Logo File"
                  helperText="Transparent PNG/WebP/SVG works best."
                  accept="image"
                  value={item.logo}
                  onChange={(val) => {
                    const next = [...(partners.trustedLogos || [])];
                    next[idx] = { ...item, logo: val };
                    onPartnersChange({
                      ...partners,
                      trustedLogos: next,
                    });
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Corporate Brand Logos Marketed (Slideshow) */}
        <div className="border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-sm font-bold text-[#0B1930]">
                Corporate Brands Marketed (Slideshow Logos)
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Add the corporate organisations you have marketed and drop their logos for the homepage &amp; QS Minds slideshow.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onPartnersChange({
                  ...partners,
                  marketedBrands: [
                    ...(partners.marketedBrands || []),
                    {
                      id: `brand-${Date.now()}`,
                      name: 'New Corporate Brand',
                      sector: 'Industrial Sector',
                      scope: 'B2B marketing, branding, or digital campaign delivery.',
                      logo: '',
                      website: '',
                    },
                  ],
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Corporate Brand</span>
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {(partners.marketedBrands || []).map((brand, idx) => (
              <div
                key={brand.id}
                className="space-y-3 border border-slate-200 bg-[#F1F5F9] p-4"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={brand.name}
                    onChange={(e) => {
                      const next = [...(partners.marketedBrands || [])];
                      next[idx] = { ...brand, name: e.target.value };
                      onPartnersChange({
                        ...partners,
                        marketedBrands: next,
                      });
                    }}
                    placeholder="Corporate brand name"
                    className="h-9 flex-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onPartnersChange({
                        ...partners,
                        marketedBrands: (partners.marketedBrands || []).filter(
                          (_, i) => i !== idx
                        ),
                      })
                    }
                    aria-label="Remove marketed brand"
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={brand.sector}
                    onChange={(e) => {
                      const next = [...(partners.marketedBrands || [])];
                      next[idx] = { ...brand, sector: e.target.value };
                      onPartnersChange({
                        ...partners,
                        marketedBrands: next,
                      });
                    }}
                    placeholder="Industry / Sector"
                    className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#2563EB]"
                  />
                  <input
                    type="url"
                    value={brand.website || ''}
                    onChange={(e) => {
                      const next = [...(partners.marketedBrands || [])];
                      next[idx] = { ...brand, website: e.target.value };
                      onPartnersChange({
                        ...partners,
                        marketedBrands: next,
                      });
                    }}
                    placeholder="Optional brand website (https://...)"
                    className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#334155]"
                  />
                </div>
                <textarea
                  rows={2}
                  value={brand.scope}
                  onChange={(e) => {
                    const next = [...(partners.marketedBrands || [])];
                    next[idx] = { ...brand, scope: e.target.value };
                    onPartnersChange({
                      ...partners,
                      marketedBrands: next,
                    });
                  }}
                  placeholder="Marketing scope delivered"
                  className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs text-[#334155]"
                />
                <DropZoneField
                  label="Corporate Brand Logo"
                  helperText="Drag & drop transparent PNG, JPG, or WebP corporate logo."
                  accept="image"
                  value={brand.logo}
                  onChange={(val) => {
                    const next = [...(partners.marketedBrands || [])];
                    next[idx] = { ...brand, logo: val };
                    onPartnersChange({
                      ...partners,
                      marketedBrands: next,
                    });
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Business Partner Network */}
        <div className="border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#0B1930]">
              QS Minds Business Partner Network (Slideshow &amp; Cards)
            </h3>
            <button
              type="button"
              onClick={() =>
                onPartnersChange({
                  ...partners,
                  businessPartnerNetwork: [
                    ...partners.businessPartnerNetwork,
                    {
                      id: `partner-${Date.now()}`,
                      name: 'New Business Partner',
                      sector: 'Industry Sector',
                      relationship: 'Describe collaboration scope.',
                      logo: '',
                      website: '',
                    },
                  ],
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Partner</span>
            </button>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {partners.businessPartnerNetwork.map((partner, idx) => (
              <div
                key={partner.id}
                className="space-y-3 border border-slate-200 bg-[#F1F5F9] p-4"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={partner.name}
                    onChange={(e) => {
                      const next = [...partners.businessPartnerNetwork];
                      next[idx] = { ...partner, name: e.target.value };
                      onPartnersChange({
                        ...partners,
                        businessPartnerNetwork: next,
                      });
                    }}
                    className="h-9 flex-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onPartnersChange({
                        ...partners,
                        businessPartnerNetwork:
                          partners.businessPartnerNetwork.filter(
                            (_, i) => i !== idx
                          ),
                      })
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={partner.sector}
                    onChange={(e) => {
                      const next = [...partners.businessPartnerNetwork];
                      next[idx] = { ...partner, sector: e.target.value };
                      onPartnersChange({
                        ...partners,
                        businessPartnerNetwork: next,
                      });
                    }}
                    placeholder="Sector"
                    className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#2563EB]"
                  />
                  <input
                    type="url"
                    value={partner.website || ''}
                    onChange={(e) => {
                      const next = [...partners.businessPartnerNetwork];
                      next[idx] = { ...partner, website: e.target.value };
                      onPartnersChange({
                        ...partners,
                        businessPartnerNetwork: next,
                      });
                    }}
                    placeholder="Optional partner website (https://...)"
                    className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#334155]"
                  />
                </div>
                <textarea
                  rows={2}
                  value={partner.relationship}
                  onChange={(e) => {
                    const next = [...partners.businessPartnerNetwork];
                    next[idx] = { ...partner, relationship: e.target.value };
                    onPartnersChange({
                      ...partners,
                      businessPartnerNetwork: next,
                    });
                  }}
                  className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs text-[#334155]"
                />
                <DropZoneField
                  label="Partner Logo"
                  helperText="Drag & drop PNG, JPG, or WebP logo."
                  accept="image"
                  value={partner.logo}
                  onChange={(val) => {
                    const next = [...partners.businessPartnerNetwork];
                    next[idx] = { ...partner, logo: val };
                    onPartnersChange({
                      ...partners,
                      businessPartnerNetwork: next,
                    });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

