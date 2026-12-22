import React from 'react';
import { Calendar, Clock, Tag, User } from 'lucide-react';
import { BlogCustomField, BlogSection } from '@/src/lib/api';

export interface RenderableBlog {
  title: string;
  excerpt: string;
  content?: string;
  coverImage?: string;
  category?: string;
  tags?: string[];
  authorName?: string;
  readingTime?: string;
  author?: { name?: string; email?: string } | null;
  sections?: BlogSection[];
  customFields?: BlogCustomField[];
  publishedAt?: string | null;
  createdAt?: string;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#050E1F]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="rounded bg-[#F4F7FC] px-1.5 py-0.5 font-mono text-[0.9em] text-[#146EF5]">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderParagraphs(body: string) {
  return body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((paragraph, idx) => (
      <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
        {renderInlineFormatting(paragraph)}
      </p>
    ));
}

export const BlogArticleContent: React.FC<{ blog: RenderableBlog }> = ({ blog }) => {
  const displayAuthor = blog.authorName || blog.author?.name;
  const displayDate = (blog.publishedAt || blog.createdAt || new Date().toISOString()).slice(0, 10);
  const customFields = (blog.customFields || []).filter((f) => f.label && f.value);
  const sections = blog.sections || [];

  return (
    <article className="space-y-7">
      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
        {blog.category && (
          <span className="rounded-full bg-[#F4F7FC] border border-slate-200 px-3 py-1 font-semibold text-[#146EF5]">
            {blog.category}
          </span>
        )}
        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
          <Calendar className="w-3.5 h-3.5" />
          {displayDate}
        </span>
        {blog.readingTime && (
          <span className="inline-flex items-center gap-1.5 font-mono">
            <Clock className="w-3.5 h-3.5" />
            {blog.readingTime}
          </span>
        )}
        {displayAuthor && (
          <span className="inline-flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" />
            {displayAuthor}
          </span>
        )}
      </div>

      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#050E1F] leading-tight">
        {blog.title || 'Untitled Article'}
      </h2>

      {blog.coverImage && (
        <div className="overflow-hidden rounded-3xl border border-slate-200 aspect-[16/9] bg-[#050E1F]">
          <img
            src={blog.coverImage}
            alt={blog.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {customFields.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 rounded-2xl bg-[#F4F7FC] border border-slate-200 p-4">
          {customFields.map((field, idx) => (
            <div key={`${field.label}-${idx}`} className="rounded-xl bg-white border border-slate-200/80 px-3.5 py-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wide text-slate-400">{field.label}</p>
              <p className="mt-0.5 text-sm font-semibold text-[#050E1F]">{field.value}</p>
            </div>
          ))}
        </div>
      )}

      {blog.excerpt && (
        <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed border-l-4 border-[#146EF5] pl-4">
          {blog.excerpt}
        </p>
      )}

      {sections.length > 0 ? (
        <div className="space-y-6 pt-2">
          {sections.map((section, idx) => {
            const key = section.id || `sec-${idx}`;

            if (section.type === 'heading_text') {
              return (
                <section key={key} className="space-y-3">
                  {section.heading && (
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#050E1F]">
                      {section.heading}
                    </h3>
                  )}
                  {section.body && renderParagraphs(section.body)}
                </section>
              );
            }

            if (section.type === 'text') {
              return (
                <section key={key} className="space-y-3">
                  {section.body && renderParagraphs(section.body)}
                </section>
              );
            }

            if (section.type === 'bullets') {
              const items = (section.items || []).filter(Boolean);
              return (
                <section key={key} className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5 sm:p-6 space-y-3">
                  {section.heading && (
                    <h3 className="font-display text-lg font-bold text-[#050E1F]">{section.heading}</h3>
                  )}
                  <ul className="space-y-2.5">
                    {items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                        <span className="mt-2 w-2 h-2 rounded-full bg-[#146EF5] shrink-0" aria-hidden="true" />
                        <span>{renderInlineFormatting(item)}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            }

            if (section.type === 'callout') {
              return (
                <aside
                  key={key}
                  className="rounded-2xl bg-[#050E1F] text-white p-6 space-y-2 border border-white/10"
                >
                  {section.heading && (
                    <p className="font-mono text-xs uppercase tracking-wider text-[#3B89FF]">{section.heading}</p>
                  )}
                  {section.body && (
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed whitespace-pre-line">
                      {section.body}
                    </p>
                  )}
                </aside>
              );
            }

            if (section.type === 'quote') {
              return (
                <blockquote
                  key={key}
                  className="rounded-2xl bg-[#F4F7FC] border-l-4 border-[#146EF5] p-5 sm:p-6 space-y-2"
                >
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#050E1F] italic">
                    “{section.body}”
                  </p>
                  {section.heading && (
                    <footer className="text-xs font-mono text-slate-500">— {section.heading}</footer>
                  )}
                </blockquote>
              );
            }

            if (section.type === 'image') {
              return (
                <figure key={key} className="space-y-2">
                  {section.image && (
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#050E1F]">
                      <img
                        src={section.image}
                        alt={section.caption || section.heading || blog.title}
                        referrerPolicy="no-referrer"
                        className="w-full max-h-[420px] object-cover"
                      />
                    </div>
                  )}
                  {(section.caption || section.heading) && (
                    <figcaption className="text-xs text-slate-500 text-center">
                      {section.caption || section.heading}
                    </figcaption>
                  )}
                </figure>
              );
            }

            return null;
          })}
        </div>
      ) : (
        blog.content && <div className="space-y-4">{renderParagraphs(blog.content)}</div>
      )}

      {blog.tags && blog.tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-5 border-t border-slate-200">
          <Tag className="w-3.5 h-3.5 text-slate-400" />
          {blog.tags.map((tag) => (
            <span key={tag} className="rounded-lg bg-[#F4F7FC] px-2.5 py-1 text-xs font-mono text-slate-600">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
};
