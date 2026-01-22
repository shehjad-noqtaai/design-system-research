'use client';

import React from 'react';

// Star icon URLs
const starFilledIcon = "/_next-web/icons/star-filled.svg";
const starEmptyIcon = "/_next-web/icons/star-empty.svg";

interface Review {
  initials: string;
  name: string;
  rating: number; // 1-5
  text: string;
}

interface ReviewCardProps {
  review: Review;
}

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex gap-0.5 items-center">
      {[...Array(5)].map((_, index) => (
        <img
          key={index}
          src={index < rating ? starFilledIcon : starEmptyIcon}
          alt={index < rating ? 'Filled star' : 'Empty star'}
          className="w-[18px] h-4 shrink-0"
        />
      ))}
    </div>
  );
};

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <div className="bg-surface border border-primary rounded-[10px] px-5 py-2.5 w-[606px] h-[148px] flex flex-col gap-5 justify-center shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0">
      <div className="flex gap-[17px] items-end">
        <div className="bg-emphasis text-white font-brand text-base font-semibold leading-6 w-12 h-12 rounded-full flex items-center justify-center shrink-0">
          {review.initials}
        </div>
        <div className="flex flex-col gap-[9px] items-start">
          <p className="font-brand text-base font-semibold leading-6 text-ink">{review.name}</p>
          <StarRating rating={review.rating} />
        </div>
      </div>
      <p className="font-brand text-base font-normal leading-normal text-text">&quot;{review.text}&quot;</p>
    </div>
  );
};

const CustomerReviews: React.FC = () => {
  const reviews: Review[] = [
    {
      initials: 'JK',
      name: 'Jason K.',
      rating: 5,
      text: 'Good service, they offer free air and free alignment checks now too.'
    },
    {
      initials: 'TM',
      name: 'Tyler M.',
      rating: 4,
      text: 'Management was great. Got new tires and alignment checked. Would recommend it to anybody.'
    },
    {
      initials: 'SW',
      name: 'Scott W.',
      rating: 5,
      text: 'Competitive pricing and great service.'
    },
    {
      initials: 'DW',
      name: 'Dave W.',
      rating: 5,
      text: 'I went in for tire balance, rotation and alignment check. Great service!'
    }
  ];

  return (
    <section className="bg-surface px-[clamp(1rem,5%,6.5rem)] py-10 w-full flex flex-col gap-10 items-center">
      {/* Title Section */}
      <div className="flex flex-col gap-2.5 items-center text-center">
        <h2 className="font-brand text-[40px] font-bold leading-[23px] tracking-[-0.5px] text-text text-center w-full">
          What Customers Are Saying
        </h2>
        <p className="font-brand text-2xl font-normal leading-[100%] text-text text-center w-full max-w-[860px]">
          Customer reviews from drivers who trust Belle Tire for tires and ongoing care
        </p>
      </div>

      {/* Reviews Grid - 2x2 */}
      <div className="flex flex-wrap gap-5 items-start justify-center w-full max-w-[1232px]">
        {/* Left Column */}
        <div className="flex flex-col gap-5 items-start">
          <ReviewCard review={reviews[0]} />
          <ReviewCard review={reviews[2]} />
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-5 items-start">
          <ReviewCard review={reviews[1]} />
          <ReviewCard review={reviews[3]} />
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
