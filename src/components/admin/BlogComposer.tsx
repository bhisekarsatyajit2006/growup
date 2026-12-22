import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Bold,
  CheckCircle2,
  Code,
  Eye,
  Italic,
  PenLine,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  BackendBlog,
  BlogCustomField,
  BlogSection,
  BlogSectionType,
} from '@/src/lib/api';
import { SmallImageUploader } from '@/src/components/admin/SmallImageUploader';
import { BlogArticleContent } from '@/src/components/blog/BlogArticleContent';

export interface BlogComposerPayload {
  title: string;
  slug?: string;
  category: string;
  authorName: string;
  readingTime: string;
  coverImage: string;
  tags: string[];
  excerpt: string;
  content: string;
  sections: BlogSection[];
  customFields: BlogCustomField[];
  isPublished: boolean;
  seoTitle: string;
  seoDescription: string;
}

interface BlogComposerProps {
  editingBlog: BackendBlog | null;
  saving: boolean;
  onCancelEdit: () => void;
  onSubmit: (payload: BlogComposerPayload) => Promise<void>;
  onValidationError: (msg: string) => void;
}

const SECTION_TYPE_LABELS: Record<BlogSectionType, string> = {
  heading_text: 'Heading + Paragraph',
  text: 'Paragraph Block',
  bullets: 'Key Takeaways / Bullets',
  callout: 'Highlight Callout Box',
  quote: 'Client / Expert Quote',
  image: 'Section Image (< 10 KB)',
};

const CUSTOM_FIELD_PRESETS: BlogCustomField[] = [
  { label: 'Target Industry', value: '' },
  { label: 'Campaign Duration', value: '' },
  { label: 'Key Metric', value: '' },
  { label: 'Primary Channel', value: '' },
];

const createEmptySection = (type: BlogSectionType = 'heading_text'): BlogSection => ({
  id: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  type,
  heading: '',
  body: '',
  items: type === 'bullets' ? [''] : [],
  image: '',
  caption: '',
});

function compileSectionsToContent(sections: BlogSection[]): string {
  return sections
    .map((sec) => {
      if (sec.type === 'heading_text') {
        return [sec.heading ? `## ${sec.heading}` : '', sec.body].filter(Boolean).join('\n\n');
      }
      if (sec.type === 'text') return sec.body;
      if (sec.type === 'bullets') {
        const bullets = sec.items.filter(Boolean).map((i) => `- ${i}`).join('\n');
        return [sec.heading ? `### ${sec.heading}` : '', bullets].filter(Boolean).join('\n');
      }
      if (sec.type === 'callout') {
        return [sec.heading ? `[${sec.heading}]` : '', sec.body].filter(Boolean).join('\n');
      }
      if (sec.type === 'quote') {
        return sec.body ? `> "${sec.body}" ${sec.heading ? `— ${sec.heading}` : ''}` : '';
      }
      if (sec.type === 'image') {
        return sec.caption ? `[Image: ${sec.caption}]` : '[Image]';
      }
      return '';
    })
    .filter(Boolean)
    .join('\n\n');
}

export const BlogComposer: React.FC<BlogComposerProps> = ({
  editingBlog,
  saving,
  onCancelEdit,
  onSubmit,
  onValidationError,
}) => {
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('Digital Marketing');
  const [authorName, setAuthorName] = useState('Grow-Up Editorial');
  const [readingTime, setReadingTime] = useState('4 min read');
  const [tagsText, setTagsText] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [sections, setSections] = useState<BlogSection[]>([createEmptySection('heading_text')]);
  const [customFields, setCustomFields] = useState<BlogCustomField[]>([]);
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  useEffect(() => {
    if (!editingBlog) {
      setTitle('');
      setSlug('');
      setCategory('Digital Marketing');
      setAuthorName('Grow-Up Editorial');
      setReadingTime('4 min read');
      setTagsText('');
      setCoverImage('');
      setExcerpt('');
      setSections([createEmptySection('heading_text')]);
      setCustomFields([]);
      setSeoTitle('');
      setSeoDescription('');
      setIsPublished(true);
      setViewMode('edit');
      return;
    }

    setTitle(editingBlog.title);
    setSlug(editingBlog.slug || '');
    setCategory(editingBlog.category || 'Digital Marketing');
    setAuthorName(editingBlog.authorName || editingBlog.author?.name || 'Grow-Up Editorial');
    setReadingTime(editingBlog.readingTime || '4 min read');
    setTagsText((editingBlog.tags || []).join(', '));
    setCoverImage(editingBlog.coverImage || '');
    setExcerpt(editingBlog.excerpt);
    setSections(
      editingBlog.sections && editingBlog.sections.length > 0
        ? editingBlog.sections.map((s, idx) => ({
            id: s.id || `sec-${idx}`,
            type: s.type || 'heading_text',
            heading: s.heading || '',
            body: s.body || '',
            items: s.items || [],
            image: s.image || '',
            caption: s.caption || '',
          }))
        : [
            {
              id: 'sec-legacy',
              type: 'text',
              heading: '',
              body: editingBlog.content || '',
              items: [],
              image: '',
              caption: '',
            },
          ]
    );
    setCustomFields(editingBlog.customFields || []);
    setSeoTitle(editingBlog.seoTitle || '');
    setSeoDescription(editingBlog.seoDescription || '');
    setIsPublished(Boolean(editingBlog.isPublished));
    setViewMode('edit');
  }, [editingBlog]);

  const updateSection = (id: string, patch: Partial<BlogSection>) => {
    setSections((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const nextIdx = index + direction;
    if (nextIdx < 0 || nextIdx >= sections.length) return;
    setSections((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(nextIdx, 0, item);
      return copy;
    });
  };

  const removeSection = (id: string) => {
    setSections((prev) => (prev.length > 1 ? prev.filter((s) => s.id !== id) : prev));
  };

  const wrapBodyToken = (id: string, currentBody: string, prefix: string, suffix: string) => {
    const addition = `${prefix}text${suffix}`;
    updateSection(id, { body: currentBody ? `${currentBody} ${addition}` : addition });
  };

  const addCustomField = (label = '', value = '') => {
    setCustomFields((prev) => [...prev, { label, value }]);
  };

  const updateCustomField = (index: number, patch: Partial<BlogCustomField>) => {
    setCustomFields((prev) => prev.map((f, idx) => (idx === index ? { ...f, ...patch } : f)));
  };

  const removeCustomField = (index: number) => {
    setCustomFields((prev) => prev.filter((_, idx) => idx !== index));
  };

  const parsedTags = tagsText
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const validCustomFields = customFields
    .map((f) => ({ label: f.label.trim(), value: f.value.trim() }))
    .filter((f) => f.label && f.value);

  const compiledContent = compileSectionsToContent(sections);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 2 || excerpt.trim().length < 5) {
      onValidationError('Blog title (2+ chars) and excerpt (5+ chars) are required.');
      return;
    }
    if (compiledContent.trim().length < 10) {
      onValidationError('Please write at least 10 characters across your blog sections.');
      return;
    }

    await onSubmit({
      title: title.trim(),
      slug: slug.trim() || undefined,
      category: category.trim() || 'Digital Marketing',
      authorName: authorName.trim(),
      readingTime: readingTime.trim(),
      coverImage: coverImage.trim(),
      tags: parsedTags,
      excerpt: excerpt.trim(),
      content: compiledContent,
      sections: sections.map((sec) => ({
        ...sec,
        items: sec.items.map((item) => item.trim()).filter(Boolean),
      })),
      customFields: validCustomFields,
      isPublished,
      seoTitle: seoTitle.trim(),
      seoDescription: seoDescription.trim(),
    });
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[#050E1F]">
            {editingBlog ? 'Edit Blog Post' : 'Blog Formatter & Composer'}
          </h2>
          <p className="text-xs text-slate-500">
            Structure articles with custom sections, custom fields, and &lt; 10 KB images.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl bg-[#F4F7FC] p-1 border border-slate-200">
            <button
              type="button"
              onClick={() => setViewMode('edit')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                viewMode === 'edit' ? 'bg-[#050E1F] text-white' : 'text-slate-600'
              }`}
            >
              <PenLine className="w-3.5 h-3.5" />
              <span>Editor</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                viewMode === 'preview' ? 'bg-[#050E1F] text-white' : 'text-slate-600'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Live Preview</span>
            </button>
          </div>

          {editingBlog && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="text-xs font-semibold text-slate-500 hover:text-[#050E1F] cursor-pointer px-2"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </div>

      {viewMode === 'preview' ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <BlogArticleContent
            blog={{
              title,
              excerpt,
              content: compiledContent,
              coverImage,
              category,
              tags: parsedTags,
              authorName,
              readingTime,
              sections,
              customFields: validCustomFields,
            }}
          />
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Core Header Metadata */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Blog Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. How High-Retention Reels Cut CAC by 35%"
                className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">URL Slug (Optional)</label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="auto-generated-from-title"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 font-mono text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Digital Marketing"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Author Name</label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Grow-Up Editorial"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Reading Time</label>
                <input
                  type="text"
                  value={readingTime}
                  onChange={(e) => setReadingTime(e.target.value)}
                  placeholder="4 min read"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="reels, meta-ads, seo"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                />
              </div>
            </div>

            <SmallImageUploader
              label="Cover Image (< 10 KB Upload or URL)"
              value={coverImage}
              onChange={setCoverImage}
            />

            <div>
              <label className="block text-xs font-semibold mb-1">Short Excerpt / Intro Summary</label>
              <textarea
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Brief summary shown on the blog listing card and article intro..."
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-sm resize-none"
                required
              />
            </div>
          </div>

          {/* Customizable Blog Fields */}
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wide text-[#050E1F]">
                  Custom Blog Fields
                </h3>
                <p className="text-[11px] text-slate-500">
                  Add custom key-value specs (e.g. Industry, Duration, ROI, Tools Used).
                </p>
              </div>
              <button
                type="button"
                onClick={() => addCustomField()}
                className="inline-flex items-center gap-1 rounded-lg bg-[#050E1F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#146EF5] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Custom Field</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CUSTOM_FIELD_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => addCustomField(preset.label, '')}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:border-[#146EF5] hover:text-[#146EF5] cursor-pointer"
                >
                  + {preset.label}
                </button>
              ))}
            </div>

            {customFields.length > 0 && (
              <div className="space-y-2">
                {customFields.map((field, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      value={field.label}
                      onChange={(e) => updateCustomField(idx, { label: e.target.value })}
                      placeholder="Field Label (e.g. ROI)"
                      className="sm:col-span-5 h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs"
                    />
                    <input
                      type="text"
                      value={field.value}
                      onChange={(e) => updateCustomField(idx, { value: e.target.value })}
                      placeholder="Value (e.g. 4.4x in 90 Days)"
                      className="sm:col-span-6 h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => removeCustomField(idx)}
                      aria-label="Remove custom field"
                      className="sm:col-span-1 inline-flex h-9 items-center justify-center rounded-xl border border-red-200 bg-white text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Customizable Structured Blog Sections */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wide text-[#050E1F]">
                  Formatted Blog Sections ({sections.length})
                </h3>
                <p className="text-[11px] text-slate-500">
                  Customize layout sections, reorder blocks, and format text with **bold**, *italic*, or `code`.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {sections.map((section, idx) => (
                <div
                  key={section.id}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#146EF5]">
                        #{idx + 1}
                      </span>
                      <select
                        value={section.type}
                        onChange={(e) => {
                          const nextType = e.target.value as BlogSectionType;
                          updateSection(section.id, {
                            type: nextType,
                            items:
                              nextType === 'bullets' && section.items.length === 0
                                ? ['']
                                : section.items,
                          });
                        }}
                        className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold"
                      >
                        {(Object.keys(SECTION_TYPE_LABELS) as BlogSectionType[]).map((t) => (
                          <option key={t} value={t}>
                            {SECTION_TYPE_LABELS[t]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveSection(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Move section up"
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSection(idx, 1)}
                        disabled={idx === sections.length - 1}
                        aria-label="Move section down"
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSection(section.id)}
                        disabled={sections.length <= 1}
                        aria-label="Delete section"
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-red-200 bg-white text-red-600 disabled:opacity-40 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {section.type !== 'text' && section.type !== 'image' && (
                    <input
                      type="text"
                      value={section.heading}
                      onChange={(e) => updateSection(section.id, { heading: e.target.value })}
                      placeholder={
                        section.type === 'quote'
                          ? 'Quote attribution (e.g. Founder, Crestline)'
                          : section.type === 'callout'
                            ? 'Callout label (e.g. Key Strategy Note)'
                            : 'Section Heading'
                      }
                      className="w-full h-9 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium"
                    />
                  )}

                  {(section.type === 'heading_text' ||
                    section.type === 'text' ||
                    section.type === 'callout' ||
                    section.type === 'quote') && (
                    <div className="space-y-1.5">
                      {(section.type === 'heading_text' || section.type === 'text') && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => wrapBodyToken(section.id, section.body, '**', '**')}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-[#050E1F] cursor-pointer"
                          >
                            <Bold className="w-3 h-3" />
                            <span>Bold</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => wrapBodyToken(section.id, section.body, '*', '*')}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-[#050E1F] cursor-pointer"
                          >
                            <Italic className="w-3 h-3" />
                            <span>Italic</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => wrapBodyToken(section.id, section.body, '`', '`')}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-[#050E1F] cursor-pointer"
                          >
                            <Code className="w-3 h-3" />
                            <span>Highlight</span>
                          </button>
                        </div>
                      )}

                      <textarea
                        rows={section.type === 'quote' ? 2 : 4}
                        value={section.body}
                        onChange={(e) => updateSection(section.id, { body: e.target.value })}
                        placeholder={
                          section.type === 'quote'
                            ? 'Enter quote text...'
                            : 'Write formatted section content...'
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
                      />
                    </div>
                  )}

                  {section.type === 'bullets' && (
                    <div className="space-y-2">
                      {section.items.map((item, itemIdx) => (
                        <div key={itemIdx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => {
                              const next = [...section.items];
                              next[itemIdx] = e.target.value;
                              updateSection(section.id, { items: next });
                            }}
                            placeholder={`Bullet item ${itemIdx + 1}`}
                            className="flex-1 h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = section.items.filter((_, i) => i !== itemIdx);
                              updateSection(section.id, { items: next.length ? next : [''] });
                            }}
                            aria-label="Remove bullet"
                            className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-red-200 bg-white text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => updateSection(section.id, { items: [...section.items, ''] })}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#146EF5] hover:underline cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Bullet Item</span>
                      </button>
                    </div>
                  )}

                  {section.type === 'image' && (
                    <div className="space-y-2">
                      <SmallImageUploader
                        label="Section Image (< 10 KB)"
                        value={section.image}
                        onChange={(img) => updateSection(section.id, { image: img })}
                        compact
                      />
                      <input
                        type="text"
                        value={section.caption}
                        onChange={(e) => updateSection(section.id, { caption: e.target.value })}
                        placeholder="Image caption (optional)"
                        className="w-full h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {(Object.keys(SECTION_TYPE_LABELS) as BlogSectionType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSections((prev) => [...prev, createEmptySection(type)])}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#050E1F] hover:border-[#146EF5] hover:text-[#146EF5] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{SECTION_TYPE_LABELS[type]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* SEO Fields */}
          <details className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
            <summary className="cursor-pointer text-xs font-bold uppercase tracking-wide text-[#050E1F]">
              Optional SEO Metadata
            </summary>
            <div className="mt-3 space-y-3">
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="SEO Meta Title (optional)"
                className="w-full h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs"
              />
              <textarea
                rows={2}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="SEO Meta Description (optional)"
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs resize-none"
              />
            </div>
          </details>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
            <span>Publish immediately on `/blog`</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="w-full h-11 rounded-xl bg-[#146EF5] hover:bg-[#2575FC] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {saving
                ? 'Saving...'
                : editingBlog
                  ? 'Update Blog Post'
                  : isPublished
                    ? 'Publish Blog Post'
                    : 'Save Draft'}
            </span>
          </button>
        </form>
      )}
    </div>
  );
};
