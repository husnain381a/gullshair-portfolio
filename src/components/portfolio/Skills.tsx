import { useEffect, useRef, useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Package, 
  Store, 
  Truck, 
  BarChart3,
  ClipboardList,
  Headphones,
  UserCheck
} from 'lucide-react';

const skills = [
  { icon: ShoppingBag, name: 'eBay Store Management', desc: 'Complete store setup, listing optimization & account health management' },
  { icon: Search, name: 'Etsy SEO', desc: 'Keyword research, tag optimization & shop visibility enhancement' },
  { icon: Package, name: 'Amazon FBA & FBM', desc: 'Fulfillment by Amazon and Merchant fulfilled operations' },
  { icon: Store, name: 'Shopify Setup', desc: 'Theme customization, app integration & store configuration' },
  { icon: Truck, name: 'Dropshipping Automation', desc: 'Supplier management, order automation & inventory sync' },
  { icon: BarChart3, name: 'Product Research', desc: 'Market analysis, competitor research & winning product selection' },
  { icon: ClipboardList, name: 'Order Processing', desc: 'Efficient order management, tracking & fulfillment coordination' },
  { icon: Headphones, name: 'Customer Support', desc: 'Professional inquiry handling, returns & dispute resolution' },
  { icon: UserCheck, name: 'Virtual Assistance', desc: 'Administrative tasks, data entry & general VA services' },
];

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="section-padding bg-background">
      <div className="container-custom">
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="text-accent font-semibold tracking-wider uppercase text-sm">My Expertise</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-4 mb-6">
            Skills & <span className="text-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive eCommerce solutions tailored to help your business thrive across all major marketplaces.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className={`skill-card group ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="p-4 rounded-2xl bg-accent/10 text-accent w-fit mb-5 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500 group-hover:scale-110">
                <skill.icon size={32} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
                {skill.name}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {skill.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
