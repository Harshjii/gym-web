import { useState } from 'react';
import { X } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import gallery4 from '@/assets/gallery-4.jpg';

const Gallery = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [activeImage, setActiveImage] = useState<{ src: string; alt: string } | null>(null);

  const images = [
    { src: gallery1, alt: 'Weight room with premium equipment', span: 'col-span-2 row-span-2' },
    { src: gallery2, alt: 'CrossFit training area', span: 'col-span-1 row-span-1' },
    { src: gallery3, alt: 'Yoga and wellness studio', span: 'col-span-1 row-span-1' },
    { src: gallery4, alt: 'Cardio zone with modern machines', span: 'col-span-2 row-span-1' },
  ];

  return (
    <section id="gallery" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <div className={`text-center mb-12 sm:mb-16 px-4 transition-all duration-700 ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-8'}`}>
          <p className="text-primary font-semibold tracking-widest mb-3 sm:mb-4 text-sm sm:text-base">OUR FACILITY</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl mb-4 sm:mb-6 leading-tight">
            THE GYM FLOOR
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Take a look at our state-of-the-art facility, equipped with the latest
            fitness technology and designed for peak performance.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 auto-rows-[150px] sm:auto-rows-[200px] md:auto-rows-[250px] px-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group card-hover transition-all duration-700 ${
                image.span
              } ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
              onClick={() => setActiveImage(image)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center p-6">
                <span className="text-primary-foreground font-display text-xl font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  View Full Size
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Lightbox */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setActiveImage(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-secondary/80 hover:bg-secondary flex items-center justify-center transition-colors duration-300 z-10"
            onClick={(e) => {
              e.stopPropagation();
              setActiveImage(null);
            }}
            aria-label="Close gallery"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
