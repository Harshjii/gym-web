import { Dumbbell, Heart, Zap, Sparkles, User, Timer } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const Programs = () => {
  const { ref, isVisible } = useScrollAnimation();
  const programs = [
    {
      icon: Dumbbell,
      title: 'Weight Training',
      description: 'Build strength and muscle with our comprehensive weight training programs and state-of-the-art equipment.',
      features: ['Free Weights', 'Machines', 'Cable Systems'],
    },
    {
      icon: Heart,
      title: 'Cardio Zone',
      description: 'Boost your endurance and burn calories with our extensive cardio equipment and HIIT classes.',
      features: ['Treadmills', 'Cycling', 'Rowing'],
    },
    {
      icon: Zap,
      title: 'CrossFit',
      description: 'High-intensity functional training that combines cardio, strength, and flexibility.',
      features: ['WODs', 'Olympic Lifts', 'Gymnastics'],
    },
    {
      icon: Sparkles,
      title: 'Yoga & Wellness',
      description: 'Find balance and flexibility with our yoga classes and recovery-focused wellness programs.',
      features: ['Hot Yoga', 'Meditation', 'Stretching'],
    },
    {
      icon: User,
      title: 'Personal Training',
      description: 'One-on-one coaching tailored to your goals with certified professional trainers.',
      features: ['Custom Plans', '1-on-1 Sessions', 'Nutrition'],
    },
    {
      icon: Timer,
      title: 'Group Classes',
      description: 'Energizing group sessions that make fitness fun and keep you motivated.',
      features: ['Spin Class', 'Boxing', 'Dance Fitness'],
    },
  ];

  return (
    <section id="programs" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <div className={`text-center mb-12 sm:mb-16 px-4 transition-all duration-700 ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-8'}`}>
          <p className="text-primary font-semibold tracking-widest mb-3 sm:mb-4 text-sm sm:text-base">WHAT WE OFFER</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl mb-4 sm:mb-6 leading-tight">
            PROGRAMS & SERVICES
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            From strength training to yoga, we offer a complete range of fitness
            programs designed to help you reach your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-4">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className={`group relative gradient-card p-6 sm:p-8 rounded-3xl border-2 border-border/30 overflow-hidden card-hover transition-all duration-700 shadow-lg hover:shadow-2xl ${
                isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Elegant gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-3xl"></div>

              <div className="relative z-10">
                {/* Premium icon with enhanced styling */}
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-3xl mobile-gradient-primary flex items-center justify-center mb-6 sm:mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl border-2 border-primary/20 mx-auto">
                  <program.icon className="w-9 h-9 sm:w-10 sm:h-10 text-primary-foreground" />
                </div>

                <h3 className="font-display text-xl sm:text-2xl mb-4 font-bold text-center group-hover:text-primary transition-colors duration-300">{program.title}</h3>
                <p className="text-muted-foreground mb-6 sm:mb-8 leading-relaxed text-center font-medium">{program.description}</p>

                <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
                  {program.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs sm:text-sm px-4 py-2 rounded-full mobile-gradient-secondary text-foreground font-medium border border-border/30 hover:border-primary/30 transition-all duration-300 hover:scale-105"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Subtle accent border */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary/0 via-primary/60 to-primary/0 rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
