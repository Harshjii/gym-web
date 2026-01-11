import { Instagram, Twitter } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import trainer1 from '@/assets/trainer-1.jpg';
import trainer2 from '@/assets/trainer-2.jpg';
import trainer3 from '@/assets/trainer-3.jpg';

const Trainers = () => {
  const { ref, isVisible } = useScrollAnimation();
  const trainers = [
    {
      name: 'Marcus Rivera',
      role: 'Head Strength Coach',
      image: trainer1,
      bio: '10+ years of experience in competitive powerlifting and strength training.',
      specialties: ['Powerlifting', 'Bodybuilding', 'Sports Performance'],
    },
    {
      name: 'Elena Vasquez',
      role: 'CrossFit & HIIT Specialist',
      image: trainer2,
      bio: 'Former competitive CrossFit athlete with a passion for high-intensity training.',
      specialties: ['CrossFit', 'HIIT', 'Functional Training'],
    },
    {
      name: 'James Mitchell',
      role: 'Performance Director',
      image: trainer3,
      bio: 'Certified strength and conditioning specialist with athletic training background.',
      specialties: ['Athletic Performance', 'Rehabilitation', 'Nutrition'],
    },
  ];

  return (
    <section id="trainers" className="section-padding bg-secondary/30" ref={ref}>
      <div className="container mx-auto">
        <div className={`text-center mb-12 sm:mb-16 px-4 transition-all duration-700 ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-8'}`}>
          <p className="text-primary font-semibold tracking-widest mb-3 sm:mb-4 text-sm sm:text-base">MEET THE TEAM</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl mb-4 sm:mb-6 leading-tight">
            ELITE TRAINERS
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Our certified professionals are dedicated to helping you achieve
            your fitness goals with personalized guidance and expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-4">
          {trainers.map((trainer, index) => (
            <div
              key={trainer.name}
              className={`group relative overflow-hidden rounded-2xl card-hover transition-all duration-700 ${
                isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-primary text-sm font-semibold tracking-wider mb-1">
                  {trainer.role}
                </p>
                <h3 className="font-display text-3xl mb-2">{trainer.name}</h3>
                <p className="text-muted-foreground text-sm mb-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  {trainer.bio}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0" style={{ transitionDelay: '0.1s' }}>
                  {trainer.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="text-xs px-3 py-1 rounded-full bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>

                {/* Social Links */}
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0" style={{ transitionDelay: '0.2s' }}>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary transition-all duration-300 hover:scale-110"
                    aria-label={`Follow ${trainer.name} on Instagram`}
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary transition-all duration-300 hover:scale-110"
                    aria-label={`Follow ${trainer.name} on Twitter`}
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
