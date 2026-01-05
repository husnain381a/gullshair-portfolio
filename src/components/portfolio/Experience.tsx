import { useEffect, useRef, useState } from 'react';
import { Briefcase, Award, Users, TrendingUp } from 'lucide-react';

const experiences = [
  {
    period: '2022 - Present',
    title: 'Senior eCommerce Specialist',
    company: 'Freelance',
    description: 'Managing multi-platform eCommerce operations for international clients. Specializing in marketplace optimization, dropshipping automation, and scaling strategies.',
    achievements: ['Managed 20+ active stores', 'Generated $500K+ in combined sales', 'Maintained 99% positive feedback'],
    icon: Award,
  },
  {
    period: '2020 - 2022',
    title: 'Amazon & eBay Account Manager',
    company: 'Various Clients',
    description: 'Provided comprehensive marketplace management services including product listing, inventory management, customer service, and performance optimization.',
    achievements: ['Scaled client revenue by 150%', 'Optimized 1000+ product listings', 'Resolved 500+ customer issues'],
    icon: Briefcase,
  },
  {
    period: '2019 - 2020',
    title: 'Virtual Assistant',
    company: 'Remote Agencies',
    description: 'Delivered professional VA services including data entry, research, customer support, and administrative tasks for eCommerce businesses.',
    achievements: ['Served 30+ clients', '5-star rating maintained', 'Specialized in eCommerce VA'],
    icon: Users,
  },
  {
    period: '2018 - 2019',
    title: 'Dropshipping Specialist',
    company: 'eCommerce Startups',
    description: 'Set up and managed dropshipping operations, supplier relationships, and automated fulfillment systems for emerging eCommerce brands.',
    achievements: ['Launched 10+ successful stores', 'Automated order processing', 'Built reliable supplier network'],
    icon: TrendingUp,
  },
];

const Experience = () => {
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
    <section id="experience" ref={sectionRef} className="section-padding bg-secondary/50">
      <div className="container-custom">
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="text-accent font-semibold tracking-wider uppercase text-sm">My Journey</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-4 mb-6">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            A track record of delivering exceptional results across various eCommerce roles and platforms.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.period}
                className={`relative flex flex-col md:flex-row items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-accent rounded-full transform -translate-x-1/2 mt-8 z-10 pulse-glow" />

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 rounded-xl bg-accent/10 text-accent">
                        <exp.icon size={24} />
                      </div>
                      <span className="text-accent font-semibold">{exp.period}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{exp.title}</h3>
                    <p className="text-accent font-medium mb-4">{exp.company}</p>
                    <p className="text-muted-foreground mb-6">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.achievements.map((achievement) => (
                        <span
                          key={achievement}
                          className="px-3 py-1 text-sm bg-accent/10 text-accent rounded-full"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
