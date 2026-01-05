import { ArrowDown, Sparkles, ShoppingCart, Package, Tag, Truck, CreditCard, Store } from 'lucide-react';
import heroProfile from '@/assets/hero-profile.png';

// Floating eCommerce icons for particle effect
const floatingIcons = [
  { Icon: ShoppingCart, top: '15%', left: '8%', delay: '0s', size: 28 },
  { Icon: Package, top: '25%', right: '12%', delay: '1s', size: 32 },
  { Icon: Tag, bottom: '35%', left: '5%', delay: '2s', size: 24 },
  { Icon: Truck, top: '60%', right: '8%', delay: '1.5s', size: 30 },
  { Icon: CreditCard, bottom: '20%', left: '15%', delay: '0.5s', size: 26 },
  { Icon: Store, top: '40%', left: '3%', delay: '2.5s', size: 28 },
  { Icon: ShoppingCart, bottom: '15%', right: '15%', delay: '3s', size: 24 },
  { Icon: Package, top: '10%', right: '25%', delay: '1.8s', size: 22 },
];

const Hero = () => {
  return (
    <section
      id="home"
      // CHANGED: used min-h-[100dvh] for mobile browsers, added pt-24/pb-12 to prevent cutting off
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-24 pb-12 lg:py-0"
      style={{ background: 'var(--gradient-hero)' }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Floating Glow Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl floating-animation" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl floating-animation" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Floating eCommerce Icons (Hidden on mobile to save space) */}
      {floatingIcons.map((item, index) => (
        <div
          key={index}
          className="absolute text-accent/20 floating-animation hidden xl:block pointer-events-none"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            bottom: item.bottom,
            animationDelay: item.delay,
          }}
        >
          <item.Icon size={item.size} />
        </div>
      ))}

      {/* Main Container */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10 h-full flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left Content (Text) */}
          <div className="text-center lg:text-left order-2 lg:order-1 flex flex-col items-center lg:items-start">
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full text-accent mb-6 lg:mb-8 backdrop-blur-sm border border-accent/10">
                <Sparkles size={16} />
                <span className="text-xs sm:text-sm font-medium">Available for Freelance Projects</span>
              </div>
            </div>

            <h1 className="animate-fade-up delay-100 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-primary-foreground mb-4 sm:mb-6 leading-tight">
              Hi, I'm <span className="text-gradient">GullShair</span>
            </h1>

            <p className="animate-fade-up delay-200 text-lg sm:text-xl md:text-2xl text-primary-foreground/80 mb-4 font-light">
              eCommerce Expert & Virtual Assistant
            </p>

            <p className="animate-fade-up delay-300 text-base sm:text-lg text-primary-foreground/60 max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10 leading-relaxed">
              Specializing in eBay, Etsy, Amazon & Shopify marketplace management, 
              dropshipping automation, and comprehensive virtual assistance services.
            </p>

            <div className="animate-fade-up delay-400 flex flex-col sm:flex-row items-center w-full sm:w-auto gap-4">
              <a href="#contact" className="btn-primary w-full sm:w-auto text-center">
                Hire Me
              </a>
              <a href="#about" className="btn-outline border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary w-full sm:w-auto text-center">
                Learn More
              </a>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center mb-8 lg:mb-0">
            <div className="animate-fade-up delay-200 relative">
              {/* Glow Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/30 to-transparent blur-2xl scale-110" />
              
              {/* Decorative Ring */}
              <div className="absolute -inset-2 sm:-inset-4 rounded-full border-2 border-accent/20 animate-pulse" />
              <div className="absolute -inset-4 sm:-inset-8 rounded-full border border-accent/10" />
              
              {/* Profile Image Container */}
              {/* CHANGED: Added max-w-[80vw] to ensure it never exceeds screen width on tiny phones */}
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 max-w-[70vw] max-h-[70vw] rounded-full overflow-hidden border-4 border-accent/30 shadow-2xl mx-auto">
                <img
                  src={heroProfile}
                  alt="GullShair - eCommerce Expert"
                  className="w-full h-full object-cover"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-2 sm:-bottom-4 left-1/2 -translate-x-1/2 px-4 sm:px-6 py-2 bg-card rounded-full shadow-xl whitespace-nowrap z-20 border border-primary/10">
                <span className="text-xs sm:text-sm font-semibold text-foreground">2+ Years Experience</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden lg:block">
           <a
            href="#about"
            className="animate-fade-up delay-500 inline-flex items-center justify-center p-3 rounded-full border border-primary-foreground/20 text-primary-foreground/60 hover:text-accent hover:border-accent transition-all duration-300 hover:scale-110"
          >
            <ArrowDown size={20} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;