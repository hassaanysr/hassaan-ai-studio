import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  GripVertical,
  Plus,
  Trash2,
} from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../../types/content';
import { DropZoneField } from '../DropZoneField';
import { GalleryDropZone } from '../GalleryDropZone';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Industrial Marketing',
  'Exhibitions',
  'Corporate Branding',
  'Product Catalogues',
  'Digital Campaigns',
  'Business Ventures',
  'Academic Projects',
];

const VISUAL_THEMES = [
  'machinery',
  'exhibition',
  'engineering',
  'catalogue',
  'education',
  'consulting',
  'branding',
  'product',
  'digital',
];

interface ProjectsStudioEditorProps {
  projects: ProjectItem[];
  onChange: (next: ProjectItem[]) => void;
  onRequestDelete: (slug: string) => void;
}

export function ProjectsStudioEditor({
  projects,
  onChange,
  onRequestDelete,
}: ProjectsStudioEditorProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    projects[0]?.slug || ''
  );
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const selectedProject =
    projects.find((p) => p.slug === selectedSlug) || projects[0];

  const updateField = <K extends keyof ProjectItem>(
    slug: string,
    field: K,
    value: ProjectItem[K]
  ) => {
    onChange(
      projects.map((p) => (p.slug === slug ? { ...p, [field]: value } : p))
    );
  };

  const reorder = (from: number, to: number) => {
    if (to < 0 || to >= projects.length || from === to) return;
    const next = [...projects];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next);
  };

  const addProject = () => {
    const newSlug = `project-${Date.now()}`;
    const newProj: ProjectItem = {
      slug: newSlug,
      title: 'New Corporate or Industrial Project',
      client: 'Client / Organisation',
      category: 'Industrial Marketing',
      year: '2026',
      featured: true,
      thumbnail: '',
      visualTheme: 'machinery',
      shortDescription: 'Concise project summary.',
      overview: 'Detailed project overview.',
      objectives: ['Key objective'],
      responsibilities: ['Strategic role and execution'],
      approach: 'Approach and execution methodology.',
      deliverables: ['Primary deliverable'],
      verifiedResults: ['Verified project milestone'],
      gallery: [],
      pdfCatalogueUrl: '',
      videoUrl: '',
    };
    onChange([newProj, ...projects]);
    setSelectedSlug(newSlug);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Reorderable Project List */}
      <div className="space-y-4 lg:col-span-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-base font-bold text-[#0B1930]">
              Projects ({projects.length})
            </h2>
            <p className="text-xs text-slate-500">
              Drag cards to reorder portfolio.
            </p>
          </div>
          <button
            type="button"
            onClick={addProject}
            className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-[#2563EB] px-3 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Project</span>
          </button>
        </div>

        <ul className="max-h-[760px] space-y-2 overflow-y-auto pr-1">
          {projects.map((proj, index) => {
            const isSelected = proj.slug === selectedProject?.slug;
            return (
              <li
                key={proj.slug}
                draggable
                onDragStart={() => setDraggedIndex(index)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedIndex !== null) {
                    reorder(draggedIndex, index);
                    setDraggedIndex(null);
                  }
                }}
                className={`flex items-center gap-2 border p-3 transition-colors ${
                  isSelected
                    ? 'border-[#2563EB] bg-[#F1F5F9]'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <span aria-hidden="true" className="cursor-grab text-slate-400">
                  <GripVertical className="h-4 w-4" />
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSlug(proj.slug)}
                  className="min-w-0 flex-1 text-left"
                >
                  <p className="truncate font-display text-xs font-bold text-[#0B1930]">
                    {proj.title}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {proj.category} · {proj.year}
                  </p>
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => reorder(index, index - 1)}
                    aria-label="Move up"
                    className="flex h-7 w-7 items-center justify-center rounded-sm border border-slate-200 text-slate-500 hover:bg-white disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={index === projects.length - 1}
                    onClick={() => reorder(index, index + 1)}
                    aria-label="Move down"
                    className="flex h-7 w-7 items-center justify-center rounded-sm border border-slate-200 text-slate-500 hover:bg-white disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Full Case Study Editor */}
      {selectedProject && (
        <div className="space-y-5 border border-slate-200 bg-[#F1F5F9] p-6 sm:p-8 lg:col-span-8">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <h2 className="font-display text-lg font-bold text-[#0B1930]">
              Edit Complete Case Study
            </h2>
            <button
              type="button"
              onClick={() => onRequestDelete(selectedProject.slug)}
              className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-red-200 bg-white px-3 text-xs font-semibold text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete</span>
            </button>
          </div>

          <DropZoneField
            label="Primary Thumbnail Image"
            helperText="Drag & drop a project photo or paste an image path."
            accept="image"
            value={selectedProject.thumbnail}
            onChange={(val) =>
              updateField(selectedProject.slug, 'thumbnail', val)
            }
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Project Title
              </label>
              <input
                type="text"
                value={selectedProject.title}
                onChange={(e) =>
                  updateField(selectedProject.slug, 'title', e.target.value)
                }
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Client / Organisation
              </label>
              <input
                type="text"
                value={selectedProject.client}
                onChange={(e) =>
                  updateField(selectedProject.slug, 'client', e.target.value)
                }
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Case Study URL Slug (/projects/...)
            </label>
            <input
              type="text"
              value={selectedProject.slug}
              onChange={(e) => {
                const sanitized = e.target.value
                  .toLowerCase()
                  .replace(/[^a-z0-9-]+/g, '-')
                  .replace(/^-+/g, '');
                if (!sanitized) return;
                const duplicate = projects.some(
                  (p) =>
                    p.slug === sanitized && p.slug !== selectedProject.slug
                );
                if (duplicate) return;
                onChange(
                  projects.map((p) =>
                    p.slug === selectedProject.slug
                      ? { ...p, slug: sanitized }
                      : p
                  )
                );
                setSelectedSlug(sanitized);
              }}
              className="mt-1 h-9 w-full rounded-sm border border-slate-300 bg-white px-3 font-mono text-xs text-[#0B1930]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Category
              </label>
              <select
                value={selectedProject.category}
                onChange={(e) =>
                  updateField(
                    selectedProject.slug,
                    'category',
                    e.target.value as ProjectCategory
                  )
                }
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
              >
                {PROJECT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Year
              </label>
              <input
                type="text"
                value={selectedProject.year}
                onChange={(e) =>
                  updateField(selectedProject.slug, 'year', e.target.value)
                }
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#0B1930]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Fallback Visual Theme
              </label>
              <select
                value={selectedProject.visualTheme}
                onChange={(e) =>
                  updateField(
                    selectedProject.slug,
                    'visualTheme',
                    e.target.value
                  )
                }
                className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-2.5 text-xs text-[#0B1930]"
              >
                {VISUAL_THEMES.map((theme) => (
                  <option key={theme} value={theme}>
                    {theme}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1930]">
                <input
                  type="checkbox"
                  checked={selectedProject.featured}
                  onChange={(e) =>
                    updateField(
                      selectedProject.slug,
                      'featured',
                      e.target.checked
                    )
                  }
                  className="h-4 w-4 accent-[#2563EB]"
                />
                <span>Featured</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Short Description (Card Summary)
            </label>
            <textarea
              rows={2}
              value={selectedProject.shortDescription}
              onChange={(e) =>
                updateField(
                  selectedProject.slug,
                  'shortDescription',
                  e.target.value
                )
              }
              className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-3 text-sm text-[#0B1930]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Project Overview
            </label>
            <textarea
              rows={3}
              value={selectedProject.overview}
              onChange={(e) =>
                updateField(selectedProject.slug, 'overview', e.target.value)
              }
              className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-3 text-sm text-[#0B1930]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1930]">
              Approach &amp; Execution
            </label>
            <textarea
              rows={3}
              value={selectedProject.approach}
              onChange={(e) =>
                updateField(selectedProject.slug, 'approach', e.target.value)
              }
              className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-3 text-sm text-[#0B1930]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Objectives (one per line)
              </label>
              <textarea
                rows={4}
                value={selectedProject.objectives.join('\n')}
                onChange={(e) =>
                  updateField(
                    selectedProject.slug,
                    'objectives',
                    e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
                className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-2.5 text-xs text-[#0B1930]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                My Role &amp; Responsibilities (one per line)
              </label>
              <textarea
                rows={4}
                value={selectedProject.responsibilities.join('\n')}
                onChange={(e) =>
                  updateField(
                    selectedProject.slug,
                    'responsibilities',
                    e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
                className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-2.5 text-xs text-[#0B1930]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Deliverables (one per line)
              </label>
              <textarea
                rows={4}
                value={selectedProject.deliverables.join('\n')}
                onChange={(e) =>
                  updateField(
                    selectedProject.slug,
                    'deliverables',
                    e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
                className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-2.5 text-xs text-[#0B1930]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Verified Results &amp; Scope (one per line)
              </label>
              <textarea
                rows={4}
                value={selectedProject.verifiedResults.join('\n')}
                onChange={(e) =>
                  updateField(
                    selectedProject.slug,
                    'verifiedResults',
                    e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
                className="mt-1 w-full rounded-sm border border-slate-300 bg-white p-2.5 text-xs text-[#0B1930]"
              />
            </div>
          </div>

          <GalleryDropZone
            images={selectedProject.gallery}
            onChange={(nextGallery) =>
              updateField(selectedProject.slug, 'gallery', nextGallery)
            }
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DropZoneField
              label="Optional PDF Catalogue"
              helperText="Drag & drop a PDF brochure or paste a URL."
              accept="pdf"
              value={selectedProject.pdfCatalogueUrl}
              onChange={(val) =>
                updateField(selectedProject.slug, 'pdfCatalogueUrl', val)
              }
            />

            <div>
              <label className="block text-xs font-semibold text-[#0B1930]">
                Optional Video URL (YouTube, Vimeo, or MP4)
              </label>
              <input
                type="url"
                value={selectedProject.videoUrl}
                onChange={(e) =>
                  updateField(selectedProject.slug, 'videoUrl', e.target.value)
                }
                placeholder="https://www.youtube.com/embed/..."
                className="mt-1.5 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#0B1930]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
