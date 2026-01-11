import { Target, Users, Award, Clock } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const About = () => {
  const { ref, isVisible } = useScrollAnimation();
  const features = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower individuals to achieve their peak physical potential through expert guidance and cutting-edge facilities.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Join a supportive community of like-minded individuals pushing each other to greatness every single day.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'World-class trainers, premium equipment, and personalized programs designed for maximum results.',
    },
    {
      icon: Clock,
      title: '24/7 Access',
      description: 'Train on your schedule with round-the-clock access to all facilities and amenities.',
    },
  ];

  return (
    <section id="about" className="section-padding bg-secondary/30" ref={ref}>
      <div className="container mx-auto">
        <div className={`text-center mb-12 sm:mb-16 px-4 transition-all duration-700 ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-8'}`}>
          <p className="text-primary font-semibold tracking-widest mb-3 sm:mb-4 text-sm sm:text-base">WHO WE ARE</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl mb-4 sm:mb-6 leading-tight">
            MORE THAN JUST A GYM
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Founded in 2010, IronForge has grown from a small fitness studio to the
            region's premier training destination, transforming thousands of lives along the way.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 px-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`relative gradient-card p-6 sm:p-8 rounded-3xl border-2 border-border/30 card-hover group transition-all duration-700 overflow-hidden ${
                isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-8'
              }`}
              style={{ animationDelay: `${index * 0.1}s`, transitionDelay: `${index * 0.1}s` }}
            >
              {/* Elegant background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

              {/* Premium icon container */}
              <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-2xl mobile-gradient-primary flex items-center justify-center mb-6 sm:mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg border-2 border-primary/20">
                <feature.icon className="w-8 h-8 sm:w-9 sm:h-9 text-primary-foreground" />
              </div>

              <div className="relative z-10">
                <h3 className="font-display text-xl sm:text-2xl mb-4 font-bold text-foreground group-hover:text-primary transition-colors duration-300">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-medium">{feature.description}</p>
              </div>

              {/* Subtle border accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
