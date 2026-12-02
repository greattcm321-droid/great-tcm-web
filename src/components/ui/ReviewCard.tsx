import React from 'react';
import { Star } from 'lucide-react';
import { PatientReview } from '../../types';

interface ReviewCardProps {
  review: PatientReview;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <article className="py-6 sm:py-8 border-t border-rice-border flex flex-col justify-between">
      <div>
        <div
          className="flex items-center gap-1 text-amberwarm mb-4"
          aria-label={`${review.rating} / 5`}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < review.rating
                  ? 'fill-amberwarm text-amberwarm'
                  : 'text-rice-border'
              }`}
            />
          ))}
        </div>

        <p className="text-sm sm:text-[15px] text-ink leading-[1.85] whitespace-pre-line">
          「{review.content}」
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-rice-border/60 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <p className="font-medium text-ink">{review.publicAlias}</p>
          <p className="text-ink-caption mt-0.5">{review.doctorName}</p>
        </div>
        <span className="text-amberwarm tracking-wide">{review.specialtyName}</span>
      </div>
    </article>
  );
};
