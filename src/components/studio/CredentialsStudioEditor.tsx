import { Plus, Trash2 } from 'lucide-react';
import type { CredentialsData } from '../../types/content';
import { DropZoneField } from '../DropZoneField';

interface CredentialsStudioEditorProps {
  credentials: CredentialsData;
  onChange: (next: CredentialsData) => void;
}

export function CredentialsStudioEditor({
  credentials,
  onChange,
}: CredentialsStudioEditorProps) {
  return (
    <div className="space-y-8">
      {/* University Education */}
      <div className="border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[#0B1930]">
            University Education
          </h2>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...credentials,
                education: [
                  ...credentials.education,
                  {
                    id: `edu-${Date.now()}`,
                    degree: 'Degree Title',
                    institution: 'University Name',
                    location: 'City, Country',
                    status: 'Graduate',
                    summary: 'Academic summary.',
                    certificateFile: '',
                  },
                ],
              })
            }
            className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Education</span>
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {credentials.education.map((edu, idx) => (
            <div
              key={edu.id}
              className="space-y-3 border border-slate-200 bg-[#F1F5F9] p-5"
            >
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...credentials,
                      education: credentials.education.filter(
                        (_, i) => i !== idx
                      ),
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => {
                    const next = [...credentials.education];
                    next[idx] = { ...edu, degree: e.target.value };
                    onChange({ ...credentials, education: next });
                  }}
                  placeholder="Degree"
                  className="h-9 rounded-sm border border-slate-300 bg-white px-3 text-xs font-bold text-[#0B1930]"
                />
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) => {
                    const next = [...credentials.education];
                    next[idx] = { ...edu, institution: e.target.value };
                    onChange({ ...credentials, education: next });
                  }}
                  placeholder="Institution"
                  className="h-9 rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#0B1930]"
                />
                <input
                  type="text"
                  value={edu.location}
                  onChange={(e) => {
                    const next = [...credentials.education];
                    next[idx] = { ...edu, location: e.target.value };
                    onChange({ ...credentials, education: next });
                  }}
                  placeholder="Location"
                  className="h-9 rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#0B1930]"
                />
                <input
                  type="text"
                  value={edu.status}
                  onChange={(e) => {
                    const next = [...credentials.education];
                    next[idx] = { ...edu, status: e.target.value };
                    onChange({ ...credentials, education: next });
                  }}
                  placeholder="Status"
                  className="h-9 rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#2563EB]"
                />
              </div>
              <textarea
                rows={2}
                value={edu.summary}
                onChange={(e) => {
                  const next = [...credentials.education];
                  next[idx] = { ...edu, summary: e.target.value };
                  onChange({ ...credentials, education: next });
                }}
                className="w-full rounded-sm border border-slate-300 bg-white p-2.5 text-xs text-[#334155]"
              />
              <DropZoneField
                label="Academic Document / Transcript PDF"
                helperText="Optional PDF file."
                accept="pdf"
                value={edu.certificateFile}
                onChange={(val) => {
                  const next = [...credentials.education];
                  next[idx] = { ...edu, certificateFile: val };
                  onChange({ ...credentials, education: next });
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Professional Certifications */}
      <div className="border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[#0B1930]">
            Professional Certifications &amp; Certificate Gallery
          </h2>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...credentials,
                certifications: [
                  ...credentials.certifications,
                  {
                    id: `cert-${Date.now()}`,
                    provider: 'Provider Name',
                    title: 'Certificate Title',
                    status: 'Completed',
                    description: 'Describe certification scope.',
                    certificateImage: '',
                    certificatePdf: '',
                  },
                ],
              })
            }
            className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Certificate</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
          {credentials.certifications.map((cert, idx) => (
            <div
              key={cert.id}
              className="space-y-3 border border-slate-200 bg-[#F1F5F9] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={cert.provider}
                  onChange={(e) => {
                    const next = [...credentials.certifications];
                    next[idx] = { ...cert, provider: e.target.value };
                    onChange({ ...credentials, certifications: next });
                  }}
                  placeholder="Provider"
                  className="h-9 flex-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#2563EB]"
                />
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...credentials,
                      certifications: credentials.certifications.filter(
                        (_, i) => i !== idx
                      ),
                    })
                  }
                  aria-label="Remove certificate"
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <input
                type="text"
                value={cert.title}
                onChange={(e) => {
                  const next = [...credentials.certifications];
                  next[idx] = { ...cert, title: e.target.value };
                  onChange({ ...credentials, certifications: next });
                }}
                placeholder="Certificate Title"
                className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
              />
              <input
                type="text"
                value={cert.status}
                onChange={(e) => {
                  const next = [...credentials.certifications];
                  next[idx] = { ...cert, status: e.target.value };
                  onChange({ ...credentials, certifications: next });
                }}
                placeholder="Status"
                className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#334155]"
              />
              <textarea
                rows={2}
                value={cert.description}
                onChange={(e) => {
                  const next = [...credentials.certifications];
                  next[idx] = { ...cert, description: e.target.value };
                  onChange({ ...credentials, certifications: next });
                }}
                className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs text-[#334155]"
              />
              <DropZoneField
                label="Certificate Image"
                helperText="Drag & drop PNG or JPG."
                accept="image"
                value={cert.certificateImage}
                onChange={(val) => {
                  const next = [...credentials.certifications];
                  next[idx] = { ...cert, certificateImage: val };
                  onChange({ ...credentials, certifications: next });
                }}
              />
              <DropZoneField
                label="Certificate PDF"
                helperText="Optional PDF file."
                accept="pdf"
                value={cert.certificatePdf}
                onChange={(val) => {
                  const next = [...credentials.certifications];
                  next[idx] = { ...cert, certificatePdf: val };
                  onChange({ ...credentials, certifications: next });
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Industrial Experience, Exhibitions, Academic Achievements, Leadership */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Industrial Experience */}
        <div className="border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#0B1930]">
              Industrial Experience
            </h3>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...credentials,
                  industrialExperience: [
                    ...credentials.industrialExperience,
                    {
                      id: `exp-${Date.now()}`,
                      role: 'Role',
                      organisation: 'Organisation',
                      duration: 'Duration',
                      scope: 'Scope summary.',
                    },
                  ],
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-2.5 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {credentials.industrialExperience.map((exp, idx) => (
              <div
                key={exp.id}
                className="space-y-2 border border-slate-200 bg-[#F1F5F9] p-4"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => {
                      const next = [...credentials.industrialExperience];
                      next[idx] = { ...exp, role: e.target.value };
                      onChange({ ...credentials, industrialExperience: next });
                    }}
                    className="h-9 flex-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...credentials,
                        industrialExperience:
                          credentials.industrialExperience.filter(
                            (_, i) => i !== idx
                          ),
                      })
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={exp.organisation}
                    onChange={(e) => {
                      const next = [...credentials.industrialExperience];
                      next[idx] = { ...exp, organisation: e.target.value };
                      onChange({ ...credentials, industrialExperience: next });
                    }}
                    className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
                  />
                  <input
                    type="text"
                    value={exp.duration}
                    onChange={(e) => {
                      const next = [...credentials.industrialExperience];
                      next[idx] = { ...exp, duration: e.target.value };
                      onChange({ ...credentials, industrialExperience: next });
                    }}
                    className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  value={exp.scope}
                  onChange={(e) => {
                    const next = [...credentials.industrialExperience];
                    next[idx] = { ...exp, scope: e.target.value };
                    onChange({ ...credentials, industrialExperience: next });
                  }}
                  className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Exhibitions */}
        <div className="border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#0B1930]">
              Exhibition Participation
            </h3>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...credentials,
                  exhibitions: [
                    ...credentials.exhibitions,
                    {
                      id: `exh-${Date.now()}`,
                      name: 'Exhibition Name',
                      location: 'City, Country',
                      year: '2026',
                      role: 'Exhibition role.',
                    },
                  ],
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-2.5 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {credentials.exhibitions.map((exh, idx) => (
              <div
                key={exh.id}
                className="space-y-2 border border-slate-200 bg-[#F1F5F9] p-4"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={exh.name}
                    onChange={(e) => {
                      const next = [...credentials.exhibitions];
                      next[idx] = { ...exh, name: e.target.value };
                      onChange({ ...credentials, exhibitions: next });
                    }}
                    className="h-9 flex-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...credentials,
                        exhibitions: credentials.exhibitions.filter(
                          (_, i) => i !== idx
                        ),
                      })
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={exh.location}
                    onChange={(e) => {
                      const next = [...credentials.exhibitions];
                      next[idx] = { ...exh, location: e.target.value };
                      onChange({ ...credentials, exhibitions: next });
                    }}
                    className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
                  />
                  <input
                    type="text"
                    value={exh.year}
                    onChange={(e) => {
                      const next = [...credentials.exhibitions];
                      next[idx] = { ...exh, year: e.target.value };
                      onChange({ ...credentials, exhibitions: next });
                    }}
                    className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  value={exh.role}
                  onChange={(e) => {
                    const next = [...credentials.exhibitions];
                    next[idx] = { ...exh, role: e.target.value };
                    onChange({ ...credentials, exhibitions: next });
                  }}
                  className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Academic Achievements */}
        <div className="border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#0B1930]">
              Academic &amp; Competition Achievements
            </h3>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...credentials,
                  academicAchievements: [
                    ...credentials.academicAchievements,
                    {
                      id: `ach-${Date.now()}`,
                      title: 'Achievement Title',
                      organisation: 'Organisation',
                      year: '2026',
                      description: 'Describe achievement.',
                    },
                  ],
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-2.5 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {credentials.academicAchievements.map((ach, idx) => (
              <div
                key={ach.id}
                className="space-y-2 border border-slate-200 bg-[#F1F5F9] p-4"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={ach.title}
                    onChange={(e) => {
                      const next = [...credentials.academicAchievements];
                      next[idx] = { ...ach, title: e.target.value };
                      onChange({ ...credentials, academicAchievements: next });
                    }}
                    className="h-9 flex-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...credentials,
                        academicAchievements:
                          credentials.academicAchievements.filter(
                            (_, i) => i !== idx
                          ),
                      })
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={ach.organisation}
                    onChange={(e) => {
                      const next = [...credentials.academicAchievements];
                      next[idx] = { ...ach, organisation: e.target.value };
                      onChange({ ...credentials, academicAchievements: next });
                    }}
                    className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
                  />
                  <input
                    type="text"
                    value={ach.year}
                    onChange={(e) => {
                      const next = [...credentials.academicAchievements];
                      next[idx] = { ...ach, year: e.target.value };
                      onChange({ ...credentials, academicAchievements: next });
                    }}
                    className="h-9 rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  value={ach.description}
                  onChange={(e) => {
                    const next = [...credentials.academicAchievements];
                    next[idx] = { ...ach, description: e.target.value };
                    onChange({ ...credentials, academicAchievements: next });
                  }}
                  className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Entrepreneurship & Leadership */}
        <div className="border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#0B1930]">
              Entrepreneurship &amp; Leadership
            </h3>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...credentials,
                  entrepreneurship: [
                    ...credentials.entrepreneurship,
                    {
                      id: `lead-${Date.now()}`,
                      title: 'Leadership Title',
                      period: 'Period',
                      description: 'Describe venture or leadership role.',
                    },
                  ],
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-sm bg-[#2563EB] px-2.5 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {credentials.entrepreneurship.map((lead, idx) => (
              <div
                key={lead.id}
                className="space-y-2 border border-slate-200 bg-[#F1F5F9] p-4"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={lead.title}
                    onChange={(e) => {
                      const next = [...credentials.entrepreneurship];
                      next[idx] = { ...lead, title: e.target.value };
                      onChange({ ...credentials, entrepreneurship: next });
                    }}
                    className="h-9 flex-1 rounded-sm border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0B1930]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...credentials,
                        entrepreneurship: credentials.entrepreneurship.filter(
                          (_, i) => i !== idx
                        ),
                      })
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  value={lead.period}
                  onChange={(e) => {
                    const next = [...credentials.entrepreneurship];
                    next[idx] = { ...lead, period: e.target.value };
                    onChange({ ...credentials, entrepreneurship: next });
                  }}
                  className="h-9 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs"
                />
                <textarea
                  rows={2}
                  value={lead.description}
                  onChange={(e) => {
                    const next = [...credentials.entrepreneurship];
                    next[idx] = { ...lead, description: e.target.value };
                    onChange({ ...credentials, entrepreneurship: next });
                  }}
                  className="w-full rounded-sm border border-slate-300 bg-white p-2 text-xs"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
