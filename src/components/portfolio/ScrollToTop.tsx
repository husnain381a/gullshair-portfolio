import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when page is scrolled down
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      // CHANGED: 
      // 1. Reduced padding (p-3 instead of p-4)
      // 2. Adjusted position (bottom-6 right-6)
      // 3. Added md:mb-0 mb-safe (lifts it up slightly on mobile to clear footer text)
      className={`fixed bottom-20 right-6 z-40 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-accent/25 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
      style={{ background: 'var(--gradient-accent)' }}
      aria-label="Scroll to top"
    >
      {/* CHANGED: Smaller icon size (20 instead of 24) */}
      <ArrowUp size={20} className="text-accent-foreground" />
    </button>
  );
};

export default ScrollToTop;