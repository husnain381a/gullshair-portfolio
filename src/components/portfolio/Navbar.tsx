import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // --- 1. Handle Scroll & Active Section Detection ---
  useEffect(() => {
    const handleScroll = () => {
      // Background Toggle
      setIsScrolled(window.scrollY > 20);

      // Active Section Logic
      // We add an offset (100px) so the highlight changes slightly before the section hits the very top
      const scrollPosition = window.scrollY + 100;

      for (const link of navLinks) {
        const sectionId = link.href.substring(1);
        const section = document.getElementById(sectionId);
        
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          // Check if scroll position is within this section's bounds
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(sectionId);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- 2. Lock Body Scroll when Mobile Menu is Open ---
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-gray-200/20 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
          
          {/* Logo */}
          <a
            href="#home"
            className="text-2xl font-display font-bold relative z-50 transition-colors duration-300"
          >
            <span className={`${isScrolled || isMobileMenuOpen ? 'text-slate-900 dark:text-white' : 'text-white'}`}>
              Gull
            </span>
            <span className="text-accent">Shair</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors duration-300 group ${
                    isScrolled 
                      ? (isActive ? 'text-accent' : 'text-slate-600 dark:text-slate-300 hover:text-accent') 
                      : (isActive ? 'text-accent' : 'text-white/90 hover:text-accent')
                  }`}
                >
                  {link.name}
                  
                  {/* The Underline Logic: w-full if active, w-0 -> w-full on hover */}
                  <span 
                    className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 
                    ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} 
                  />
                </a>
              );
            })}
            
            <a 
              href="#contact" 
              className={`btn-primary text-sm py-2.5 px-6 shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all duration-300 ${
                !isScrolled && 'bg-accent text-white hover:bg-accent/90 border-transparent'
              }`}
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Toggle (Only visible when menu is closed) */}
          {!isMobileMenuOpen && (
            <button
              className={`md:hidden p-2 relative z-50 transition-colors ${
                isScrolled ? 'text-slate-900 dark:text-white' : 'text-white'
              }`}
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={28} />
            </button>
          )}
        </div>
      </nav>

      {/* --- Mobile Navigation Overlay --- */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        {/* Dark Backdrop */}
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Slide-out Drawer */}
        <div
          className={`absolute top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white dark:bg-slate-900 shadow-2xl transition-transform duration-300 ease-out flex flex-col ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Header inside drawer (Logo + Close Button) */}
          <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
             <span className="text-xl font-bold text-slate-900 dark:text-white">
              Menu
             </span>
             <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-slate-500 hover:text-accent transition-colors"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>

          {/* Mobile Links with Chevron Animation */}
          <div className="flex flex-col p-6 gap-2 overflow-y-auto">
            {navLinks.map((link, index) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-lg font-medium py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between group transition-all duration-300
                  ${isActive ? 'text-accent pl-2' : 'text-slate-600 dark:text-slate-300 hover:text-accent'}`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                  <ChevronRight 
                    size={20} 
                    className={`transition-all duration-300 ${
                      isActive 
                        ? 'opacity-100 translate-x-0 text-accent' 
                        : 'opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100'
                    }`} 
                  />
                </a>
              );
            })}
            
            <div className="mt-8">
              <a
                href="#contact"
                className="btn-primary w-full flex justify-center py-4 text-lg shadow-xl shadow-accent/20"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Hire Me Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;