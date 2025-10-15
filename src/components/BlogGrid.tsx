const blogPosts = [
  {
    image: "https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf63/67be93d49625c783da4178de_rahul-chowdhury-6e3UfxOSw08-unsplash.jpg",
    date: "March 5, 2025",
    title: "Medieval Life at Blackthorn Castle",
    excerpt: "In 1745, Prince Alistair vanished without a trace. Murder, escape, or something more? The truth awaits within the castle walls.",
  },
  {
    image: "https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf63/67be93e214b3d0450e9e0495_jared-subia-Qxxwd3jYv0M-unsplash.jpg",
    date: "March 5, 2025",
    title: "The Lost Heir: The Biggest Royal Mystery",
    excerpt: "In 1745, Prince Alistair vanished without a trace. Murder, escape, or something more? The truth awaits within the castle walls.",
  },
  {
    image: "https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf63/67be93f185168bcaf5153d96_matthias-koch-q3mmiEXrDuo-unsplash.jpg",
    date: "March 5, 2025",
    title: "Secrets of the Castle's Hidden Passages",
    excerpt: "In 1745, Prince Alistair vanished without a trace. Murder, escape, or something more? The truth awaits within the castle walls.",
  },
];

const borderImages = {
  topLeft: 'https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67bf2471e685dfb267156113_Corner-top-left.svg',
  topRight: 'https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67bf2471e685dfb267156112_Corner-top-right.svg',
  bottomLeft: 'https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67bf2471e685dfb267156114_Corner-bottom-left.svg',
  bottomRight: 'https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67bf2471e685dfb267156115_Corner-bottpm-right.svg',
}

export function Blogs() {
  return (
    <section className="bg-primary py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* --- HEADER --- */}
        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-8 items-start mb-16">
          <h2 className="text-4xl font-normal text-[#4B423A] tracking-wider uppercase leading-snug font-aboreto">
            Discover The Stories <br /> Etched In Stone
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-xl pt-2">
            From immersive night tours to seasonal festivals. We offer unforgettable events throughout the year. Step into history and discover something extraordinary. Book a private tour & explore the castle like never before.
          </p>
        </div>

        {/* --- BLOG POSTS GRID --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <div key={index}>
                 {/* Image Container with Hover Effect - Only on image hover */}
                <div className="overflow-hidden relative cursor-pointer">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-[400px] object-cover transition-transform duration-500 ease-in-out hover:scale-105"
                  />
                  {/* Decorative Borders - Changed from invert-0 to invert */}
                  <img src={borderImages.topLeft} alt="" className="m-2 absolute top-0 left-0 w-8 h-8 invert" />
                  <img src={borderImages.topRight} alt="" className="m-2 absolute top-0 right-0 w-8 h-8 invert" />
                  <img src={borderImages.bottomLeft} alt="" className="m-2 absolute bottom-0 left-0 w-8 h-8 invert" />
                  <img src={borderImages.bottomRight} alt="" className="m-2 absolute bottom-0 right-0 w-8 h-8 invert" />
                </div>
              <p className="text-sm text-gray-500 mt-4 mb-2">{post.date}</p>
              
              {/* Title with Hover Effect - Only moves when hovering over the title itself */}
              <h3 className="text-xl font-normal tracking-wider text-gray-800 mb-3 font-aboreto uppercase transition-all duration-300 ease-in-out hover:translate-x-4 hover:text-black cursor-pointer">
                {post.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed mb-4">{post.excerpt}</p>
              <a href="#" className="text-sm font-semibold tracking-widest text-gray-800 hover:text-black hover:underline transition-colors duration-300">
                READ FULL POST
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}