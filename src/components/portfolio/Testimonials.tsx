import { useEffect, useRef, useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Michael Thompson',
    role: 'eCommerce Entrepreneur',
    content: 'GullShair transformed my struggling eBay store into a thriving business. His expertise in listing optimization and customer service is unmatched. Sales increased by 200% within three months!',
    rating: 5,
    image: 'MT',
  },
  {
    name: 'Sarah Williams',
    role: 'Etsy Shop Owner',
    content: 'The SEO work GullShair did for my Etsy shop was incredible. My products now rank on the first page for competitive keywords. Professional, responsive, and truly knowledgeable.',
    rating: 5,
    image: 'SW',
  },
  {
    name: 'David Chen',
    role: 'Amazon Seller',
    content: 'Managing Amazon FBA operations was overwhelming until I found GullShair. He streamlined everything - from inventory to customer service. A true professional who delivers results.',
    rating: 5,
    image: 'DC',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Shopify Store Owner',
    content: 'GullShair set up my entire Shopify store from scratch and integrated it with my dropshipping suppliers. The automation he implemented saves me hours every day. Highly recommended!',
    rating: 5,
    image: 'ER',
  },
  {
    name: 'James Mitchell',
    role: 'Multi-Platform Seller',
    content: 'Working with GullShair has been a game-changer for my business. His knowledge spans all major platforms, and his VA services are top-notch. Worth every penny!',
    rating: 5,
    image: 'JM',
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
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

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" ref={sectionRef} className="section-padding bg-background">
      <div className="container-custom">
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="text-accent font-semibold tracking-wider uppercase text-sm">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-4 mb-6">
            What Clients <span className="text-gradient">Say</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Trusted by entrepreneurs and businesses worldwide for exceptional eCommerce services.
          </p>
        </div>

        <div className={`relative max-w-4xl mx-auto ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}>
          {/* Main Testimonial Card */}
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
            <Quote className="absolute top-8 right-8 w-24 h-24 text-accent/10" />
            
            <div className="flex flex-col items-center text-center relative z-10">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-2xl font-bold text-accent-foreground mb-6">
                {testimonials[currentIndex].image}
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-accent text-accent" />
                ))}
              </div>

              {/* Content */}
              <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-8 max-w-2xl">
                "{testimonials[currentIndex].content}"
              </p>

              {/* Author */}
              <h4 className="text-xl font-bold text-foreground">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-accent font-medium">
                {testimonials[currentIndex].role}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-card shadow-lg hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-accent w-8'
                      : 'bg-muted hover:bg-accent/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-card shadow-lg hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
