'use client';

import React from 'react';

// Image URLs
const step1Image = "/_next-web/images/step1.png";
const step2Image = "/_next-web/images/step2.png";
const step3Image = "/_next-web/images/step3.png";

interface StepProps {
  number: string;
  image: string;
  title: string;
  description: string;
  className?: string;
}

const StepCard: React.FC<StepProps> = ({ number, image, title, description, className = '' }) => {
  return (
    <div className={`flex flex-col gap-2.5 items-center text-center ${className}`}>
      <div className="relative w-[250px] h-[164px]">
        <img src={image} alt={title} className="w-full h-full object-cover rounded-[10px]" />
        <div className="absolute top-0 left-0 z-10 bg-primary text-white font-brand text-lg font-bold w-10 h-10 rounded-[30px] flex items-center justify-center">
          {number}
        </div>
      </div>
      <h3 className="font-brand text-2xl font-bold leading-[28px] text-text text-center">
        {title}
      </h3>
      <p className="font-brand text-lg font-normal leading-[100%] text-text text-center">
        {description}
      </p>
    </div>
  );
};

const EasyMaintenanceProcess: React.FC = () => {
  const styles = {
    button: {
      primary: "bg-primary text-white font-brand text-lg font-bold px-5 py-2.5 rounded-[5px] transition-colors hover:bg-[#0f5ba3] cursor-pointer"
    }
  };

  return (
    <section className="bg-surface px-[clamp(1rem,10%,13.6875rem)] py-10 w-full flex flex-col gap-10 items-center justify-center">
      {/* Title Section */}
      <div className="flex flex-col gap-5 items-center justify-center w-full max-w-[1001px]">
        <h2 className="font-brand text-[40px] font-bold leading-[23px] tracking-[-0.5px] text-text text-center w-full">
          Using Free Lifetime Maintenance Is Easy
        </h2>
        <p className="font-brand text-2xl font-normal leading-normal text-text text-center w-full max-w-[860px]">
          Included with every tire purchase, here's how to take advantage:
        </p>
      </div>

      {/* Steps Container */}
      <div className="flex flex-wrap gap-[30px] items-start justify-center w-full">
        <StepCard
          number="1"
          image={step1Image}
          title="Buy Tires Online or In-store"
          description="Search for tires by using our tire finder"
          className="w-[256px]"
        />
        
        <StepCard
          number="2"
          image={step2Image}
          title="Schedule or Visit a Store"
          description="Schedule service online, call your local store, or stop by when it's convenient"
          className="w-[322px]"
        />
        
        <StepCard
          number="3"
          image={step3Image}
          title="Tire Maintenance"
          description="Included maintenance helps protect tire life and keep you driving safely"
          className="w-[304px]"
        />
      </div>

      {/* CTA Button */}
      <button className={styles.button.primary}>
        Check Out Stores Near You
      </button>
    </section>
  );
};

export default EasyMaintenanceProcess;
