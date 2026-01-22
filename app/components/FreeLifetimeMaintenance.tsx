'use client';

import React from 'react';

// Icon URLs
const flatTireIcon = "/_next-web/icons/flat-tire.svg";
const tireRotationIcon = "/_next-web/icons/tire-rotation.svg";
const alignmentIcon = "/_next-web/icons/alignment.svg";
const freeAirIcon = "/_next-web/icons/free-air.svg";
const roadForceBalancingIcon = "/_next-web/icons/road-force-balancing.svg";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  note: string;
  rotateIcon?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, note, rotateIcon = false }) => {
  return (
    <div className="bg-surface rounded-[10px] px-5 py-2.5 w-[285px] flex flex-col gap-2.5 items-center shrink-0">
      <div className={`relative w-10 h-10 shrink-0 ${rotateIcon ? 'rotate-90' : ''}`}>
        <img src={icon} alt={title} className="w-full h-full object-contain" />
      </div>
      <h3 className="font-brand text-sm md:text-base font-bold text-emphasis text-center w-[248px]">
        {title}
      </h3>
      <p className="font-brand text-base md:text-lg font-normal leading-normal text-text text-center">
        {description}
      </p>
      <p className="font-brand text-sm md:text-base font-light italic leading-normal text-emphasis text-center">
        {note}
      </p>
    </div>
  );
};

const FreeLifetimeMaintenance: React.FC = () => {
  const styles = {
    button: {
      primary: "bg-primary text-white font-brand text-base md:text-lg font-bold px-5 py-2.5 rounded-[5px] transition-colors hover:bg-[#0f5ba3] cursor-pointer"
    }
  };

  return (
    <section className="bg-muted px-[clamp(1rem,10%,14.5rem)] md:px-[70px] py-10 w-full flex flex-col items-center">
      <div className="flex flex-col gap-6 md:gap-10 items-center w-full max-w-[976px]">
        {/* Title */}
        <h2 className="font-brand text-[32px] md:text-[38px] lg:text-[40px] font-bold leading-[38px] md:leading-[40px] lg:leading-[23px] tracking-[-0.5px] text-text text-center w-full">
          What's Included with Free Lifetime Maintenance?
        </h2>

        {/* Cards Container */}
        <div className="flex flex-col gap-10 items-center justify-center w-full">
          {/* Mobile: Single column, centered (flex) */}
          {/* Tablet: 2-column grid, last card left-aligned */}
          {/* Desktop: Flex layout with 3+2 rows */}
          <div className="flex flex-col items-center gap-[10px] md:gap-[30px] lg:gap-10 w-full md:grid md:grid-cols-[repeat(2,max-content)] md:justify-center md:items-stretch md:[&>*:nth-child(5)]:col-start-1 lg:flex lg:flex-row lg:flex-wrap lg:justify-center">
            <ServiceCard
              icon={flatTireIcon}
              title="FREE FLAT REPAIRS"
              description="We'll patch, repair, and rebalance your flat tire to help you safely get back on the road."
              note="Here to help when you need it most"
            />
            <ServiceCard
              icon={tireRotationIcon}
              title="FREE TIRE ROTATIONS"
              description="Helps your tire wear evenly so they last longer and perform better."
              note="Recommend rotating your tires every 6 months or 6,000 miles"
            />
            <ServiceCard
              icon={alignmentIcon}
              title="FREE ALIGNMENT CHECKS"
              description="A thorough inspection to catch alignment issues early and help prevent uneven tire wear and handling issues."
              note="Recommend checking your alignment every 6 months or 6,000 miles"
              rotateIcon={true}
            />
            <ServiceCard
              icon={freeAirIcon}
              title="FREE AIR 24/7"
              description="Helps maintain proper tire pressure for safety, fuel efficiency, and tire life."
              note="Every Belle Tire store has free, self-service air station available 24/7"
            />
            <ServiceCard
              icon={roadForceBalancingIcon}
              title="FREE ROAD FORCE BALANCING"
              description="Corrects vibrations or shaking you may feel while driving for a smoother & more comfortable ride."
              note="Recommend if you notice vibration, especially at highway speeds"
            />
          </div>

          {/* CTA Button */}
          <button className={styles.button.primary}>
            Shop Tires
          </button>
        </div>
      </div>
    </section>
  );
};

export default FreeLifetimeMaintenance;
