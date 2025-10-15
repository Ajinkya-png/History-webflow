import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { logo } from "@/assets/index";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 py-4">
        <div className="relative flex h-14 items-center justify-between">
          {/* Left Desktop Navigation */}
          <nav className="hidden md:flex flex-1 justify-start items-center gap-1 ml-6">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-[15px] text-foreground data-[state=open]:text-white hover:text-white transition-colors duration-200 font-normal tracking-normal font-sans">
                    Demos
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-48 p-3 bg-primary rounded-md">
                      <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-bold tracking-normal text-[14px] font-sans">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                        Home 1
                      </NavigationMenuLink>
                      <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                        Home 2
                      </NavigationMenuLink>
                      <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                        Home 3
                      </NavigationMenuLink>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-[15px] text-foreground data-[state=open]:text-white hover:text-white transition-colors duration-200 font-normal tracking-normal font-sans">
                    About Us
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-48 p-3 bg-primary rounded-md">
                      <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                        About Us
                      </NavigationMenuLink>
                      <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                        History of Castle
                      </NavigationMenuLink>
                      <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                        Pricing
                      </NavigationMenuLink>
                      <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                        Gallery
                      </NavigationMenuLink>
                      <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                        FAQ
                      </NavigationMenuLink>
                      <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                        Testimonials
                      </NavigationMenuLink>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <div className="text-[15px] text-foreground hover:text-white transition-colors duration-200 cursor-pointer px-3 py-2 font-normal tracking-normal font-sans">
                    Events
                  </div>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          {/* Centered Logo (Desktop) */}
          <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <img src={logo} alt="History" className="h-8" />
          </div>

          {/* Right Desktop Navigation */}
          <nav className="hidden md:flex flex-1 justify-end items-center gap-1 mr-6">
            <div className="text-[15px] text-foreground hover:text-white transition-colors duration-200 cursor-pointer px-3 py-2 font-normal tracking-normal font-sans">
              Contact Us
            </div>
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-[15px] text-foreground data-[state=open]:text-white hover:text-white transition-colors duration-200 font-normal tracking-normal font-sans">
                    All Pages
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-72 p-3 bg-primary rounded-md grid grid-cols-2 gap-x-6 gap-y-0">
                      {/* Column 1 */}
                      <div className="space-y-0">
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-bold tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Home 1
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Home 2
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Home 3
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          About Us
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          History of Castle
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Events 1
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Events 2
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Events 3
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Event Details
                        </NavigationMenuLink>
                        <div className="border-t border-gray-300 my-2"></div>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Pricing
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Gallery
                        </NavigationMenuLink>
                      </div>
                      
                      {/* Column 2 */}
                      <div className="space-y-0">
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          FAQ
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Testimonials
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Contact Us
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Location & Directions
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Accessibility & Facilities
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Rooms
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Room Details
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Blog 1
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Blog 2
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Blog 3
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Blog Details
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Shop
                        </NavigationMenuLink>
                        <NavigationMenuLink className="nav-dropdown-item block px-2 py-[6px] rounded-md cursor-pointer text-[#000000] hover:translate-x-1 transition-all duration-200 group whitespace-nowrap font-normal tracking-normal text-[14px] font-sans">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#D4A76A] font-bold text-lg mr-1">—</span>
                          Shop Details
                        </NavigationMenuLink>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <div className="relative text-foreground p-2 hover:text-white transition-colors duration-200 cursor-pointer">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
            </div>
          </nav>

          {/* Mobile Header */}
          <div className="flex items-center justify-between w-full md:hidden">
            <a href="/" className="flex items-center">
              <img src={logo} alt="History" className="h-8" />
            </a>
            <button
              className="text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 bg-black">
            <div className="w-full justify-start text-foreground hover:text-white transition-colors duration-200 cursor-pointer px-3 py-2 font-normal tracking-normal font-sans">
              Demos <ChevronDown className="ml-auto w-4 h-4" />
            </div>
            <div className="w-full justify-start text-foreground hover:text-white transition-colors duration-200 cursor-pointer px-3 py-2 font-normal tracking-normal font-sans">
              About Us <ChevronDown className="ml-auto w-4 h-4" />
            </div>
            <div className="w-full justify-start text-foreground hover:text-white transition-colors duration-200 cursor-pointer px-3 py-2 font-normal tracking-normal font-sans">
              Events
            </div>
            <div className="w-full justify-start text-foreground hover:text-white transition-colors duration-200 cursor-pointer px-3 py-2 font-normal tracking-normal font-sans">
              Contact Us
            </div>
            <div className="w-full justify-start text-foreground hover:text-white transition-colors duration-200 cursor-pointer px-3 py-2 font-normal tracking-normal font-sans">
              All Pages <ChevronDown className="ml-auto w-4 h-4" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};