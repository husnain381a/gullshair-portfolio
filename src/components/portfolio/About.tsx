import { useEffect, useRef, useState } from 'react';
import { Store, Search, Package, Headphones, TrendingUp } from 'lucide-react';

const highlights = [
  { icon: Store, title: 'Marketplace Management', desc: 'Expert in managing eBay, Etsy, Amazon & Shopify stores' },
  { icon: Search, title: 'Product Research', desc: 'In-depth market analysis and winning product identification' },
  { icon: TrendingUp, title: 'Store Optimization', desc: 'SEO, listing optimization & conversion rate improvement' },
  { icon: Package, title: 'Order Fulfillment', desc: 'Streamlined FBA, FBM & dropshipping operations' },
  { icon: Headphones, title: 'Customer Support', desc: 'Professional communication & issue resolution' },
];

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-secondary/50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className={`${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">About Me</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-4 mb-6">
              Turning Your eCommerce Vision Into <span className="text-gradient">Reality</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              With years of hands-on experience in the eCommerce industry, I help businesses 
              scale their online presence across major marketplaces. From setting up new stores 
              to optimizing existing ones, I provide end-to-end solutions that drive real results.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              My expertise spans across multiple platforms including eBay, Etsy, Amazon, and 
              Shopify. I specialize in dropshipping automation, product research, inventory 
              management, and delivering exceptional customer experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-6 py-3 bg-card rounded-xl shadow-sm">
                <span className="text-3xl font-bold text-accent">2+</span>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div className="px-6 py-3 bg-card rounded-xl shadow-sm">
                <span className="text-3xl font-bold text-accent">100+</span>
                <p className="text-sm text-muted-foreground">Projects Completed</p>
              </div>
              <div className="px-6 py-3 bg-card rounded-xl shadow-sm">
                <span className="text-3xl font-bold text-accent">50+</span>
                <p className="text-sm text-muted-foreground">Happy Clients</p>
              </div>
            </div>
          </div>

          {/* Right Content - Highlight Cards */}
          <div className={`space-y-4 ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="flex items-start gap-4 p-5 bg-card rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-x-2 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                  <item.icon size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
