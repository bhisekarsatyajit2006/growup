import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { ClientReview } from '@/src/content/agencyData';
import { ApiRequestError, backendApi } from '@/src/lib/api';
import PeekRating from '@/src/components/ui/PeekRating';
import FoldSend from '@/src/components/ui/FoldSend';

interface ReviewMarqueeSectionProps {
  reviews: ClientReview[];
  onAddReview: (review: Omit<ClientReview, 'id' | 'createdAt'> & Partial<Pick<ClientReview, 'id' | 'createdAt'>>) => void;
}

export const ReviewMarqueeSection: React.FC<ReviewMarqueeSectionProps> = ({ reviews, onAddReview }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [rating, setRating] = useState(5);
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const duplicated = reviews.length > 1 ? [...reviews, ...reviews] : reviews;

  const handleSubmitReview = async () => {
    setErrorMsg('');
    setSubmittedNotice(false);

    const trimmedName = name.trim();
    const trimmedCompany = company.trim();
    const trimmedNote = note.trim();

    if (trimmedName.length < 2 || trimmedCompany.length < 2 || trimmedNote.length < 5 || rating < 1) {
      setErrorMsg('Please enter your name (2+ chars), company name, star rating, and a short review (5+ chars).');
      throw new Error('Missing review fields');
    }

    try {
      const { testimonial } = await backendApi.submitPublicTestimonial({
        clientName: trimmedName,
        businessName: trimmedCompany,
        rating,
        quote: trimmedNote,
      });

      onAddReview({
        id: testimonial._id,
        name: testimonial.clientName,
        company: testimonial.businessName,
        rating: testimonial.rating,
        review: testimonial.quote,
        createdAt: (testimonial.createdAt || new Date().toISOString()).slice(0, 10),
      });
    } catch (err) {
      if (err instanceof ApiRequestError) {
        setErrorMsg(err.message);
        throw err;
      }
      setErrorMsg('Unable to save review to the server right now. Please try again.');
      throw err;
    }

    setName('');
    setCompany('');
    setNote('');
    setRating(5);
    setSubmittedNotice(true);
  };

  return (
    <section id="reviews" className="scroll-mt-16 py-20 sm:py-24 bg-[#F4F7FC] border-y border-slate-200/80 overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-medium tracking-wide text-[#146EF5] uppercase">
              06. Client Testimonials
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050E1F]">
              Trusted by growing brands.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Real feedback from founders and marketing teams partnering with Grow-Up Digital across web, reels, and performance campaigns.
          </p>
        </div>
      </div>

      {/* Automatic Side-Scrolling Marquee */}
      <div className="relative w-full overflow-hidden py-4" aria-label="Client Testimonials Marquee">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#F4F7FC] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#F4F7FC] to-transparent z-10" />

        {duplicated.length === 0 ? (
          <p className="px-4 text-center text-sm text-slate-500">No published reviews yet.</p>
        ) : (
          <div className="animate-marquee flex gap-5 px-4">
            {duplicated.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className="w-[300px] sm:w-[360px] shrink-0 rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm hover:border-[#146EF5]/40 transition-colors"
            >
              <div className="flex items-center gap-1 mb-3" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <Star
                    key={starIdx}
                    className={`w-4 h-4 ${
                      starIdx < item.rating ? 'fill-[#146EF5] text-[#146EF5]' : 'text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-sm text-[#09152B] leading-relaxed line-clamp-4">“{item.review}”</p>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-display font-bold text-[#050E1F]">{item.name}</p>
                  <p className="text-slate-500">{item.company}</p>
                </div>
                <span className="font-mono text-[11px] text-slate-400 tabular-nums">{item.createdAt}</span>
              </div>
            </article>
            ))}
          </div>
        )}
      </div>

      {/* Add Your Review Section */}
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 mt-14">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono text-xs font-medium tracking-wide text-[#146EF5] uppercase">
                07. Share Your Experience
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#050E1F]">
                Add Your Review
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Worked with Grow-Up Digital Marketing Agency? Leave your rating and note below—your review publishes directly into the live client showcase above.
              </p>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="lg:col-span-7 space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="review-name" className="block text-xs font-semibold text-[#050E1F] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Mehta"
                    className="w-full h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-[#050E1F] placeholder:text-slate-400 focus:border-[#146EF5] focus:bg-white focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="review-company" className="block text-xs font-semibold text-[#050E1F] mb-1.5">
                    Company Name
                  </label>
                  <input
                    id="review-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Horizon Retail"
                    className="w-full h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-[#050E1F] placeholder:text-slate-400 focus:border-[#146EF5] focus:bg-white focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#050E1F] mb-1">Select Star Rating</span>
                <div className="flex flex-wrap items-center gap-4">
                  <PeekRating
                    value={rating}
                    onChange={setRating}
                    size={30}
                    activeColor="#146EF5"
                    idleColor="#CBD5E1"
                    tipColor="#050E1F"
                    labels={['Poor', 'Fair', 'Good', 'Great', 'Outstanding']}
                  />
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {rating} / 5 Stars
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="review-note" className="block text-xs font-semibold text-[#050E1F] mb-1.5">
                  Your Review Note
                </label>
                <textarea
                  id="review-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share how our team impacted your brand growth, leads, or digital presence..."
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-[#050E1F] placeholder:text-slate-400 focus:border-[#146EF5] focus:bg-white focus:outline-none transition-colors resize-none"
                  required
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-red-600" role="alert">
                  {errorMsg}
                </p>
              )}

              {submittedNotice && (
                <p className="text-xs font-medium text-emerald-700" role="status">
                  Thank you! Your review is now live in the testimonial marquee above.
                </p>
              )}

              <div className="pt-1">
                <FoldSend
                  onSend={handleSubmitReview}
                  label="Submit Review"
                  pendingLabel="Publishing"
                  successLabel="Published"
                  retryLabel="Complete fields"
                  background="#050E1F"
                  color="#ffffff"
                  width={196}
                  height={48}
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
