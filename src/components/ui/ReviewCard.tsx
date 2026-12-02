import React from 'react';
import { Quote, Star } from 'lucide-react';
import { PatientReview } from '../../types';

interface ReviewCardProps {
  review: PatientReview;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <article className="bg-white/90 border border-rice-border rounded-2xl p-6 shadow-paper flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-0.5 text-amber-500" aria-label={`${review.rating} / 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < review.rating ? 'fill-amber-400 text-amber-500' : 'text-rice-border'
                }`}
              />
            ))}
          </div>
          <Quote className="w-5 h-5 text-bronze/60" />
        </div>

        <p className="text-sm sm:text-[15px] text-ink leading-relaxed whitespace-pre-line">
          「{review.content}」
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-rice-border/80 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <p className="font-semibold text-pine">{review.publicAlias}</p>
          <p className="text-ink-caption mt-0.5">{review.doctorName}</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-bronze-tint text-pine font-medium border border-bronze/25">
          {review.specialtyName}
        </span>
      </div>
    </article>
  );
};
