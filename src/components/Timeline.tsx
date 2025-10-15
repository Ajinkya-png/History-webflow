import { Button } from "@/components/ui/button";

export const Timeline = () => {
  return (
    <section className="w-full bg-white pb-28">
      <div className="mx-auto">
        {/* Main Grid Container - Replicates the inspect CSS */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.75fr_1fr_1fr] lg:grid-rows-2 gap-0">
          
          {/* Cell 1 - Tree-lined path with text overlay */}
          <div 
            className="relative bg-cover bg-center max-h-[250px] flex flex-col justify-end"
            style={{ 
              backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67bd0e5b9334df675118fe4d_pexels-mikebirdy-126271.jpg')`,
            }}
          >
            <div className="p-12">
              <p className="text-white text-xl font-light leading-relaxed max-w-[500px]">
                Discover how knights, nobles, and servants lived within the castle's towering walls during its golden age. We welcome you to step back in time.
              </p>
            </div>
          </div>

          {/* Cell 2 - Neuschwanstein Castle (Spans 2 rows) */}
          <div 
            className="relative bg-cover bg-center max-h-[600px] lg:row-span-2"
            style={{ 
              backgroundImage: `url('https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67bd0a5abbc3264bcc71ae1a_pexels-ekam-juneja-61080223-17801013.jpg')`
            }}
          />

          {/* Cell 3 - Castle with archway */}
          <div 
            className="relative bg-contain bg-center max-h-[250px]"
            style={{ 
              backgroundImage: `url('https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67bd0cb2870a84ade9d6aef1_pexels-dfuhrman-1076234.jpg')`
            }}
          />

          {/* Cell 4 - Text Content Cell */}
          <div className="relative bg-[#f0e7af] flex flex-col justify-center p-12 max-h-[250px]">
            <h2 className="text-4xl font-normal text-[#4B423A] tracking-wider uppercase leading-snug font-aboreto mb-8">
              Your Journey Through<br/> Time Begins Here
            </h2>
            <Button className="bg-black text-white hover:bg-gray-800 rounded-full px-8 py-6 text-md font-semibold w-fit">
              OUR EVENTS
            </Button>
          </div>

           {/* Cell 5 - Historic building */}
          <div 
            className="relative bg-fit bg-center max-h-[250px]"
            style={{ 
              backgroundImage: `url('https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67bd0c98fddcc49c888cbeae_pexels-rudy-kirchner-278171-1831472.jpg')`,
            }}
          />
        </div>
      </div>
    </section>
  );
};

