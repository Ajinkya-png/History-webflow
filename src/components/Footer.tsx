import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const socialLinks = [
  { name: 'Facebook', href: 'https://www.facebook.com/', icon: <Facebook size={16} /> },
  { name: 'Instagram', href: 'https://www.instagram.com/', icon: <Instagram size={16} /> },
  { name: 'Twitter', href: 'https://twitter.com/', icon: <Twitter size={16} /> },
];

const navLinks1 = [
  { name: 'Home 1', href: '/home-1' },
  { name: 'Home 2', href: '/home-2' },
  { name: 'Home 3', href: '/home-3' },
];

const navLinks2 = [
  { name: 'About us', href: '/about-us' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Contact us', href: '/contact-us' },
];

export const Footer = () => {
  return (
    <footer className="bg-black text-white font-lato">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Top section: Restructured with Flexbox */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 mb-16">
          {/* Logo and Description */}
          <div className="flex gap-10">
            <img 
              src="https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67bdf26db903e3615b7725d7_Logo-history-w.svg" 
              alt="History Logo" 
              className="h-10 flex-shrink-0"
            />
            <p className="text-gray-400 text-base max-w-xs">
              Whether you’re drawn by history, mystery, or breathtaking views, we welcome you to step back in time.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-12">
            <div className="flex flex-col gap-2">
              {navLinks1.map(link => (
                <a key={link.name} href={link.href} className="block text-primary hover:text-gray-300 text-base transition-colors">
                  {link.name}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              {navLinks2.map(link => (
                <a key={link.name} href={link.href} className="block text-primary hover:text-gray-300 text-base transition-colors">
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          
          {/* Social Icons */}
          <div className="flex items-center space-x-4">
            {socialLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center border border-white/50 rounded-full text-gray-300 hover:bg-primary hover:text-black transition-colors"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        <hr className="border-t border-white/20 my-16" />

        {/* Middle section: Map and Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="w-full h-96">
            <img
              src="https://pub-15fcb55ecf4f42e689cf4e7e1a4737ad.r2.dev/map.png"
              alt="Location Map"
              className="w-full h-full object-fit rounded-lg"
            />
          </div>
          <div className="space-y-10">
            <a href="#" className="flex items-start group">
              <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full border border-white/30 mr-6">
                 <img src="https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67be8a93ddda19987279c376_right-bottom-small-w.svg" alt="arrow" className="w-3 h-3 transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/>
              </div>
              <div>
                <h4 className="text-2xl font-aboreto mb-3">LOCATION & DIRECTIONS</h4>
                <p className="text-gray-400 text-base leading-relaxed">Through eco-conscious practices and a focus on preserving biodiversity, we invite you to be a part of our conservation mission.</p>
              </div>
            </a>
            <a href="#" className="flex items-start group">
              <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full border border-white/30 mr-6">
                <img src="https://cdn.prod.website-files.com/67bafeaa5944e1c1e6decf3d/67be8a93ddda19987279c376_right-bottom-small-w.svg" alt="arrow" className="w-3 h-3 transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/>
              </div>
              <div>
                <h4 className="text-2xl font-aboreto mb-3">ACCESSIBILITY & FACILITIES</h4>
                <p className="text-gray-400 text-base leading-relaxed">Through eco-conscious practices and a focus on preserving biodiversity, we invite you to be a part of our conservation mission.</p>
              </div>
            </a>
          </div>
        </div>

        <hr className="border-t border-white/20 my-16" />

        {/* Bottom section: Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-base text-gray-400">
          <p>&copy; History. All Rights Reserved. <a href="#" className="underline hover:text-white">Licensing</a></p>
          <div className="flex flex-col sm:flex-row items-center gap-x-4 mt-4 md:mt-0">
            <p>
              <a href="#" className="underline hover:text-white">Webflow Templates</a> by <a href="#" className="underline hover:text-white">128.digital.</a>
            </p>
            <p>
              Powered by <a href="#" className="underline hover:text-white">Webflow</a>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

