import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import {
  interior1,
  interior2,
  interior3,
  interior4,
  interior5,
  interior6,
  borderTopLeft,
  borderTopRight,
  borderBottomLeft,
  borderBottomRight,
} from "@/assets/index";
import { motion } from "framer-motion";

const interiorImages = [interior1, interior2, interior3, interior4, interior5, interior6];

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-between pt-20 pb-0 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-hero">
        {/* Black overlay with 60% opacity */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Decorative Borders */}
      <div className="absolute inset-0 pointer-events-none">
        <img src={borderTopLeft} alt="" className="absolute top-0 left-0 w-12 h-auto md:w-20" />
        <img src={borderTopRight} alt="" className="absolute top-0 right-0 w-12 h-auto md:w-20" />
        <img src={borderBottomLeft} alt="" className="absolute bottom-0 left-0 w-12 h-auto md:w-20" />
        <img src={borderBottomRight} alt="" className="absolute bottom-0 right-0 w-12 h-auto md:w-20" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-4 text-center max-w-6xl mx-auto pb-20">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-normal text-primary mb-8 animate-fade-in tracking-wider uppercase leading-relaxed font-aboreto">
          A Fortress of Legends,<br />History & Mystery
        </h1>
        <p className="text-xl md:text-2xl text-foreground/90 max-w-3xl animate-fade-in animation-delay-200 font-darker">
          Discover how knights, nobles, and servants lived within the castle's towering walls during<br />its golden age. We welcome you to step back in time.
        </p>
      </div>

    {/* Bottom Carousel */}
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 75 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } },
      }}
      className="relative z-10 w-full max-w-5xl mx-auto px-16 pb-12"
    >
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {interiorImages.map((image, index) => (
            <CarouselItem key={index} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4">
              <div className="relative group cursor-pointer overflow-hidden rounded-md">
                <img
                  src={image}
                  alt={`Castle interior ${index + 1}`}
                  className="w-full h-36 object-cover transition-all duration-300"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {/* Buttons now have a white background and black icon on hover */}
        <CarouselPrevious className="hidden md:flex absolute top-1/2 -left-12 -translate-y-1/2 bg-background/50 text-white hover:bg-white hover:text-black transition-colors" />
        <CarouselNext className="hidden md:flex absolute top-1/2 -right-12 -translate-y-1/2 bg-background/50 text-white hover:bg-white hover:text-black transition-colors" />
      </Carousel>
    </motion.div>
    </section>
  );
};