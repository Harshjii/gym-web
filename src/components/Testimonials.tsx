import { Star, Quote } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const Testimonials = () => {
  const { ref, isVisible } = useScrollAnimation();
  const testimonials = [
    {
      name: 'David Chen',
      role: 'Lost 50 lbs in 6 months',
      content: 'IronForge completely changed my life. The trainers are incredible and the community keeps you motivated every single day.',
      rating: 5,
    },
    {
      name: 'Sarah Johnson',
      role: 'Competitive CrossFitter',
      content: 'Best gym I\'ve ever trained at. The facilities are world-class and the coaching has taken my performance to the next level.',
      rating: 5,
    },
    {
      name: 'Michael Torres',
      role: 'Member for 3 years',
      content: 'The investment in my health here has been worth every penny. Clean facility, great equipment, and supportive staff.',
      rating: 5,
    },
  ];

  return (
    <section className="section-padding bg-secondary/30" ref={ref}>
      <div className="container mx-auto">
        <div className={`text-center mb-12 sm:mb-16 px-4 transition-all duration-700 ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-8'}`}>
          <p className="text-primary font-semibold tracking-widest mb-3 sm:mb-4 text-sm sm:text-base">TESTIMONIALS</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl mb-4 sm:mb-6 leading-tight">
            SUCCESS STORIES
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Don't just take our word for it. Here's what our members have to say about their transformation journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-4">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`gradient-card p-8 rounded-2xl border border-border/50 relative card-hover group transition-all duration-700 ${
                isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20 group-hover:text-primary/40 transition-colors duration-300" />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                ))}
              </div>

              <p className="text-foreground/90 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-display text-lg text-primary">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-primary">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
