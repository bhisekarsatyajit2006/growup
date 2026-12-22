import React, { useEffect, useState } from 'react';
import { BookOpen, ArrowRight, ArrowLeft } from 'lucide-react';
import { BackendBlog, backendApi } from '@/src/lib/api';
import { BlogArticleContent } from '@/src/components/blog/BlogArticleContent';
import { ROUTES } from '@/src/lib/routes';

interface BlogPageProps {
  onNavigate: (path: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onNavigate }) => {
  const [blogs, setBlogs] = useState<BackendBlog[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBlog, setSelectedBlog] = useState<BackendBlog | null>(null);

  useEffect(() => {
    let active = true;
    backendApi
      .getBlogs()
      .then(({ blogs: fetched }) => {
        if (active && Array.isArray(fetched)) {
          setBlogs(fetched);
        }
      })
      .catch(() => {
        // Keep empty state if backend is unreachable
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const nav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-20">
      <section className="bg-[#050E1F] text-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#3B89FF] uppercase tracking-wider">Blog & Insights</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-2xl">
            Articles & Growth Resources
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-xl">
            Playbooks on reels production, paid media scaling, and modern web engineering from Grow-Up Digital.
          </p>
        </div>
      </section>

      {loading ? (
        <section className="py-24 sm:py-32 bg-white">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-500">
            Loading articles...
          </div>
        </section>
      ) : selectedBlog ? (
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8 space-y-6">
            <button
              type="button"
              onClick={() => setSelectedBlog(null)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#146EF5] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all articles</span>
            </button>

            <BlogArticleContent blog={selectedBlog} />
          </div>
        </section>
      ) : blogs.length === 0 ? (
        <section className="py-24 sm:py-32 bg-white">
          <div className="mx-auto max-w-[680px] px-4 sm:px-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F4F7FC] border border-slate-200 text-[#146EF5]">
              <BookOpen className="w-7 h-7" aria-hidden="true" />
            </div>
            <h2 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-[#050E1F]">
              No blog posts published yet
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Our editorial team is preparing our first batch of case breakdowns and digital growth guides. Check back soon, or explore our services and request a free audit in the meantime.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={ROUTES.services}
                onClick={(e) => nav(e, ROUTES.services)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#050E1F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#146EF5] transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/audit"
                onClick={(e) => nav(e, '/audit')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-[#050E1F] hover:border-[#146EF5] hover:text-[#146EF5] transition-colors"
              >
                <span>Get Free Business Audit</span>
              </a>
            </div>
          </div>
        </section>
      ) : (
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <article
                key={blog._id}
                className="rounded-3xl border border-slate-200 overflow-hidden bg-white hover:border-[#146EF5] transition-colors flex flex-col"
              >
                {blog.coverImage && (
                  <div className="aspect-[16/10] bg-[#050E1F] overflow-hidden">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#146EF5]">{blog.category || 'Insights'}</span>
                      <span className="font-mono text-slate-400 tabular-nums">
                        {(blog.publishedAt || blog.createdAt).slice(0, 10)}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#050E1F]">{blog.title}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{blog.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedBlog(blog)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#146EF5] hover:underline cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
