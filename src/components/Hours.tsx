import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Pricing } from './Pricing';

// A simple decorative corner component for the hours box
const Corner = ({ position }: { position: string }) => {
  let positionClasses = '';
  if (position === 'top-left') positionClasses = 'top-2 left-2';
  if (position === 'top-right') positionClasses = 'top-2 right-2 rotate-90';
  if (position === 'bottom-left') positionClasses = 'bottom-2 left-2 -rotate-90';
  if (position === 'bottom-right') positionClasses = 'bottom-2 right-2 rotate-180';
  
  return (
    <div className={`absolute ${positionClasses} w-6 h-6 text-primary`}>
      <svg fill="currentColor" viewBox="0 0 20 20"><path d="M10 0 L10 2 L4 2 L4 8 L2 8 L2 2 Q2 0 0 0 L10 0 Z"></path></svg>
    </div>
  );
};

export const Tickets = () => {

  const backgroundPatternUrl = 'https://uploads-ssl.webflow.com/67bafeaa5944e1c1e6decf3d/67bafebc65a22d4c063a8a30_Group%201.svg';

  return (
    <section 
      className="bg-white py-24 sm:py-32"
      style={{ 
        backgroundImage: `url(${backgroundPatternUrl})`,
        backgroundPosition: 'left top',
        backgroundRepeat: 'repeat',
        backgroundSize: '400px',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* --- PLAN YOUR VISIT SECTION --- */}
        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12 items-center mb-32">
          <div>
            <h2 className="text-4xl font-normal text-[#4B423A] tracking-wider uppercase leading-snug font-aboreto mb-6">
              Plan Your Visit
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl mb-8">
              Nestled in the heart of a forest, Fortress of Legends stands as a testament to centuries of history, legend, and architectural grandeur. Walk through its ancient halls, uncover its hidden passageways, and immerse yourself in the stories that have shaped this iconic landmark.
            </p>
            <Button className="bg-black text-white hover:bg-gray-800 rounded-full px-8 py-6 text-sm font-semibold w-fit tracking-wider">
              LEARN MORE
            </Button>
          </div>
          <div className="bg-black text-white p-10 rounded-md relative">
            <Corner position="top-left" />
            <Corner position="top-right" />
            <Corner position="bottom-left" />
            <Corner position="bottom-right" />
            <div className="text-center">
              <p className="text-primary text-lg mb-6">Experience the magic of Fortress of Legends at your own pace</p>
              <div className="mb-6">
                <p className="text-gray-400 text-sm tracking-widest">Jan - Feb - Mar - Oct - Nov - Dec</p>
                <p className="text-4xl font-lato font-bold tracking-wider mt-1">9:00 – 20:00</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm tracking-widest">April - May - June - July - Aug - Sept</p>
                <p className="text-4xl font-lato font-bold tracking-wider mt-1">8:00 – 22:00</p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-8 items-start mb-12">
            <h2 className="text-4xl font-normal text-[#4B423A] tracking-wider uppercase leading-snug font-aboreto">
              Ticket Prices & Admissions
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl pt-2">
              From immersive night tours to seasonal festivals. We offer unforgettable events throughout the year. Step into history and discover something extraordinary. Book a private tour & explore the castle like never before.
            </p>
          </div>
          <Pricing />
        </div>
      </div>
    </section>
  );
};

