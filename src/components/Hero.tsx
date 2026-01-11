import { useEffect, useRef } from 'react';
import heroImage from '@/assets/hero-gym.jpg';
import Counter from './Counter';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const Hero = () => {
  const { ref, isVisible } = useScrollAnimation(0.3);
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden mobile-bg-premium" ref={ref}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Athlete training"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-background/60" />
        {/* Premium overlay effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        <div className="absolute inset-0 backdrop-blur-[0.5px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 sm:px-6">
        <div className="max-w-4xl">
          <div className="text-center sm:text-left">
            <p className="text-primary font-bold tracking-[0.2em] mb-4 sm:mb-6 text-sm sm:text-base animate-fade-up opacity-0 stagger-1 uppercase">
              PREMIUM FITNESS CENTER
            </p>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.1] sm:leading-none mb-6 sm:mb-8 animate-fade-up opacity-0 stagger-2 font-bold">
              TRANSFORM YOUR BODY.
              <span className="block text-gradient-primary mt-2">TRANSFORM YOUR LIFE.</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 sm:mb-10 animate-fade-up opacity-0 stagger-3 leading-relaxed font-medium">
              Join the elite. Train with world-class coaches in a state-of-the-art facility
              designed to push your limits and unlock your true potential.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 animate-fade-up opacity-0 stagger-4 justify-center sm:justify-start">
              <a href="#pricing" className="mobile-gradient-primary text-center py-5 px-10 text-base sm:text-lg font-bold rounded-2xl text-primary-foreground hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 border-primary/20">
                Join Now
              </a>
              <a href="#contact" className="mobile-gradient-secondary text-center py-5 px-10 text-base sm:text-lg font-bold rounded-2xl border-2 border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                Book Free Trial
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 sm:gap-8 mt-16 sm:mt-20 pt-8 sm:pt-10 border-t-2 border-gradient-to-r from-transparent via-border to-transparent animate-fade-up opacity-0 stagger-5">
            <div className="text-center group">
              <p className="font-display text-4xl sm:text-5xl md:text-6xl text-primary font-bold mb-2 group-hover:scale-110 transition-transform duration-300">15+</p>
              <p className="text-muted-foreground text-sm sm:text-base font-medium uppercase tracking-wide">Years Experience</p>
            </div>
            <div className="text-center group">
              <p className="font-display text-4xl sm:text-5xl md:text-6xl text-primary font-bold mb-2 group-hover:scale-110 transition-transform duration-300">50+</p>
              <p className="text-muted-foreground text-sm sm:text-base font-medium uppercase tracking-wide">Expert Trainers</p>
            </div>
            <div className="text-center group">
              <p className="font-display text-4xl sm:text-5xl md:text-6xl text-primary font-bold mb-2 group-hover:scale-110 transition-transform duration-300">10K+</p>
              <p className="text-muted-foreground text-sm sm:text-base font-medium uppercase tracking-wide">Happy Members</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
