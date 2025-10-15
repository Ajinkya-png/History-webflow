import { useState } from 'react';

const testimonials = [
  {
    quote: "A breathtaking experience! Walking through the ancient halls felt like stepping back in time. The stories surrounding the castle made the visit truly unforgettable.",
    name: "Emma R.",
    location: "Our visitor from UK",
    avatar: "https://placehold.co/100x100/A38A70/FFFFFF?text=ER",
  },
  {
    quote: "The night tour was absolutely thrilling! The dimly lit corridors, the eerie atmosphere, and the rich history made it a one-of-a-kind adventure. Highly recommend!",
    name: "Olivia J.",
    location: "Our visitor from USA",
    avatar: "https://placehold.co/100x100/A38A70/FFFFFF?text=OJ",
  },
  {
    quote: "Stunning architecture, and fascinating history. Whether you're a history lover or just looking for a magical experience, this place is a must-visit!",
    name: "Harper A.",
    location: "Our visitor from France",
    avatar: "https://placehold.co/100x100/A38A70/FFFFFF?text=HA",
  },
];

const ArrowIcon = ({ rotation = 0 }: { rotation?: number }) => (
    <img 
        src="https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67bd775478f5d697f8acfd00_Vector%2023.svg" 
        alt="arrow"
        className="w-4 h-4"
        style={{ transform: `rotate(${rotation}deg)` }}
    />
);


export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  return (
    <section className="relative h-[80vh] min-h-[1000px] w-full overflow-hidden">
        {/* Background Video */}
        <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d%2F67be34d823a3f9f21c6904bc_7469515-hd_1920_1080_24fps-poster-00001.jpg"
            className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
            <source src="https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d%2F67be34d823a3f9f21c6904bc_7469515-hd_1920_1080_24fps-transcode.mp4" type="video/mp4" />
            <source src="https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d%2F67be34d823a3f9f21c6904bc_7469515-hd_1920_1080_24fps-transcode.webm" type="video/webm" />
            Your browser does not support the video tag.
        </video>

        {/* Testimonial Box Container */}
        <div className="relative z-10 h-full flex items-end justify-end p-8 sm:p-16 lg:p-24">
            <div className="flex max-w-2xl w-full shadow-lg">
                {/* Main Content */}
                <div className="bg-white w-full h-md p-8 lg:p-12 text-[#4B423A]">
                    <p className="text-xl font-lato mb-2 leading-relaxed">
                    "{testimonials[currentIndex].quote}"
                    </p>

                    <div className="flex items-center mt-6">
                        <img 
                            src={testimonials[currentIndex].avatar}
                            alt={testimonials[currentIndex].name}
                            className="w-12 h-12 rounded-full mr-4 object-cover" 
                        />
                        <div>
                            <p className="font-aboreto font-bold text-md uppercase">{testimonials[currentIndex].name}</p>
                            <p className="text-sm text-gray-600">{testimonials[currentIndex].location}</p>
                        </div>
                    </div>
                </div>

                {/* Navigation Arrows */}
                <div className="bg-[#f0e7af] flex flex-col justify-center items-center space-y-4 p-4">
                    <button onClick={handlePrev} className="p-3 hover:text-[#4B423A] transition-colors rounded-full">
                        <ArrowIcon rotation={180} />
                    </button>
                    <button onClick={handleNext} className="p-3 hover:text-[#4B423A] transition-colors rounded-full">
                        <ArrowIcon rotation={0} />
                    </button>
                </div>
            </div>
        </div>
    </section>
  );
};

