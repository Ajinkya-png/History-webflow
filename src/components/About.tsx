import { Button } from "@/components/ui/button";

export const About = () => {
  const videoPosterUrl = "https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d%2F67bd740dd59ccab1f57834ed_5537875-hd_1920_1080_30fps-poster-00001.jpg";
  const videoMp4Url = "https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d%2F67bd740dd59ccab1f57834ed_5537875-hd_1920_1080_30fps-transcode.mp4";
  const videoWebmUrl = "https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d%2F67bd740dd59ccab1f57834ed_5537875-hd_1920_1080_30fps-transcode.webm";
  const historyImageUrl = "https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67bf0d049a4b415fb012378e_birmingham-museums-trust-sJr8LDyEf7k-unsplash.jpg";

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&display=swap"
        rel="stylesheet"
      />
      
      <section 
        className="bg-white bg-about bg-left-top bg-repeat py-24 sm:py-32"
        style={{ backgroundSize: '400px' }}
      >
        <div className="mx-auto max-w-7xl lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-10 gap-y-10 sm:gap-y-12 lg:max-w-none lg:grid-cols-2 items-center">
            <div className="lg:pr-8 lg:pt-4">
              <div className="lg:max-w-lg">
                <h1 className="text-5xl font-normal text-[#4B423A] tracking-wider uppercase leading-snug font-aboreto">
                  Uncover hidden<br />passageways, immerse yourself <br /> in the stories.
                </h1>
                <Button className="mt-8 bg-black text-white hover:bg-gray-800 rounded-full px-8 py-6 text-sm font-semibold">
                  ABOUT US
                </Button>
                <dl className="mt-20 max-w-xl space-y-10 pt-10 text-gray-600">
                  <div className="relative">
                    <dt style={{ 
                      fontFamily: "'Cormorant Garamond', serif", 
                      fontWeight: '600',
                      color: '#1f2937',
                      fontSize: '26px',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase'
                    }}>
                      Events & Experiences
                    </dt>
                    <dd style={{ 
                      fontFamily: "'Cormorant Garamond', serif", 
                      fontSize: '22px',
                      lineHeight: '1.6',
                      marginTop: '8px'
                    }}>
                      Whether you're drawn by history, mystery, or breathtaking views, we welcome you to step back in time.
                    </dd>
                  </div>
                  <div className="relative">
                    <dt style={{ 
                      fontFamily: "'Cormorant Garamond', serif", 
                      fontWeight: '600',
                      color: '#1f2937',
                      fontSize: '26px',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase'
                    }}>
                      Private Tours & Exclusive Access
                    </dt>
                    <dd style={{ 
                      fontFamily: "'Cormorant Garamond', serif", 
                      fontSize: '22px',
                      lineHeight: '1.6',
                      marginTop: '8px'
                    }}>
                      Whether you're drawn by history, mystery, or breathtaking views, we welcome you to step back in time.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="relative w-full h-full border-[2px] border-primary rounded-lg">
              <div className="relative w-full h-full p-3 border-[12px] border-white rounded-lg">
                <div className="w-full h-[500px] overflow-hidden rounded-md">
                  <video
                      className="absolute top-0 left-0 w-full h-full object-cover"
                      poster={videoPosterUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                  >
                      <source src={videoMp4Url} type="video/mp4" />
                      <source src={videoWebmUrl} type="video/webm" />
                      Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-1 lg:max-w-none lg:grid-cols-2 items-center mt-32">
            <div className="relative max-w-[520px] h-[625px] border-[2px] border-primary rounded-lg">
              <div className="relative max-w-[520px] h-[625px] p-2 border-[2px] border-white rounded-lg">
                <div className="max-w-[520px] h-[600px] overflow-hidden rounded-md">
                  <img
                    src={historyImageUrl}
                    alt="Historic castle painting"
                    className="w-full h-full object-fit"
                  />
                </div>
              </div>
            </div>
            
            <div className="lg:pl-8 lg:pt-4">
              <div className="lg:max-w-lg">
                <h2 className="text-4xl font-normal text-[#4B423A] tracking-wider uppercase leading-relaxed font-aboreto">
                  Centuries of Legend &<br/>
                </h2>
                <h2 className="text-4xl font-normal text-[#4B423A] tracking-wider uppercase leading-relaxed font-aboreto">Power</h2>
                <p style={{ 
                  fontFamily: "'Cormorant Garamond', serif", 
                  fontSize: '24px',
                  lineHeight: '1.7',
                  marginTop: '12px',
                  color: '#6b7280'
                }}>
                  Perched high atop the misty cliffs of Raven's Hollow, Blackthorn Castle has stood as a guardian of the land for over 800 years. Built in 1247, this medieval stronghold has witnessed centuries of royal feuds, legendary battles, and whispered secrets that still linger within its stone walls.
                </p>
                <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 pt-10 sm:grid-cols-2 text-lg leading-7 text-gray-600">
                  <div>
                    <dt className="font-bold text-gray-900 text-lg" style={{ 
                      fontFamily: "'Cormorant Garamond', serif", 
                      fontWeight: '700',
                      color: '#1f2937',
                      fontSize: '24px',
                      letterSpacing: '0.05em'
                    }}>1247 – THE CASTLE IS BORN</dt>
                    <div className="mt-2 h-px w-20 bg-primary" />
                    <dd style={{ 
                      fontFamily: "'Cormorant Garamond', serif", 
                      fontSize: '20px',
                      lineHeight: '1.6',
                      marginTop: '16px'
                    }}>
                      Construction of Blackthorn Castle begins under the command of Lord Edric Blackthorn, establishing a stronghold that will shape the region's history for centuries.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-gray-900 text-lg" style={{ 
                      fontFamily: "'Cormorant Garamond', serif", 
                      fontWeight: '700',
                      color: '#1f2937',
                      fontSize: '24px',
                      letterSpacing: '0.05em'
                    }}>1892 – THE GRAND RESTORATION</dt>
                    <div className="mt-2 h-px w-20 bg-primary" />
                    <dd style={{ 
                      fontFamily: "'Cormorant Garamond', serif", 
                      fontSize: '20px',
                      lineHeight: '1.6',
                      marginTop: '16px'
                    }}>
                      After decades of abandonment, Blackthorn Castle is restored, reviving its former grandeur and opening its gates to the world once again.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};