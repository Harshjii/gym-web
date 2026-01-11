import { Check } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const Pricing = () => {
  const { ref, isVisible } = useScrollAnimation();
  const plans = [
    {
      name: 'Basic',
      price: 29,
      period: '/month',
      description: 'Perfect for beginners looking to start their fitness journey.',
      features: [
        'Access to gym floor',
        'Locker room access',
        'Free fitness assessment',
        'Mobile app access',
      ],
      highlighted: false,
    },
    {
      name: 'Pro',
      price: 59,
      period: '/month',
      description: 'Our most popular plan for serious fitness enthusiasts.',
      features: [
        'Everything in Basic',
        'All group classes',
        'Personal trainer session/month',
        'Nutrition consultation',
        'Guest passes (2/month)',
        'Sauna & steam room',
      ],
      highlighted: true,
    },
    {
      name: 'Elite',
      price: 99,
      period: '/month',
      description: 'The ultimate package for those who demand the best.',
      features: [
        'Everything in Pro',
        'Unlimited PT sessions',
        'VIP locker room',
        'Recovery zone access',
        'Priority class booking',
        'Exclusive member events',
        'Free merchandise',
      ],
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <div className={`text-center mb-12 sm:mb-16 px-4 transition-all duration-700 ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-8'}`}>
          <p className="text-primary font-semibold tracking-widest mb-3 sm:mb-4 text-sm sm:text-base">MEMBERSHIP PLANS</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl mb-4 sm:mb-6 leading-tight">
            CHOOSE YOUR PATH
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Flexible membership options designed to fit your lifestyle and goals.
            No long-term contracts, cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto px-4">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-all duration-700 hover:scale-105 ${
                plan.highlighted
                  ? 'gradient-card border-2 border-primary shadow-glow scale-105'
                  : 'gradient-card border border-border/50 hover:border-primary/50 hover:shadow-glow'
              } ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-primary text-xs font-semibold animate-bounce">
                  MOST POPULAR
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="font-display text-2xl mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-muted-foreground">$</span>
                  <span className="font-display text-5xl">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full gradient-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary-foreground" />
                    </div>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
                  plan.highlighted
                    ? 'btn-primary hover:shadow-glow'
                    : 'bg-secondary hover:bg-primary text-foreground hover:text-primary-foreground hover:shadow-glow'
                }`}
                aria-label={`Select ${plan.name} plan`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
