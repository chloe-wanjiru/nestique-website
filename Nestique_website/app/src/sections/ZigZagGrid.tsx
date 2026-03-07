import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Heart } from 'lucide-react';
import { zigZagGridConfig, saveFeatureConfig, type ZigZagGridItem } from '../config';

gsap.registerPlugin(ScrollTrigger);

const GridItem = ({
  item,
  index,
  onSave,
  isSaved,
}: {
  item: ZigZagGridItem;
  index: number;
  onSave: (item: ZigZagGridItem) => void;
  isSaved: (id: string) => boolean;
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const itemEl = itemRef.current;
    const imageContainer = imageContainerRef.current;
    const image = imageRef.current;
    const text = textRef.current;

    if (!itemEl || !imageContainer || !image || !text) return;

    // Initial state for text
    gsap.set(text.children, { opacity: 0, y: 30 });

    const triggers: ScrollTrigger[] = [];

    // Text reveal animation
    const textTrigger = ScrollTrigger.create({
      trigger: text,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(text.children, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        });
      },
    });
    triggers.push(textTrigger);

    // Internal parallax on image
    const imageTrigger = ScrollTrigger.create({
      trigger: imageContainer,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const yPercent = (self.progress - 0.5) * 20;
        gsap.set(image, { yPercent });
      },
    });
    triggers.push(imageTrigger);

    return () => {
      triggers.forEach(trigger => trigger.kill());
    };
  }, []);

  // Hover animation
  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    gsap.to(image, {
      scale: isHovered ? 1.05 : 1.1,
      duration: 0.5,
      ease: 'power2.out',
    });
  }, [isHovered]);

  return (
    <div
      ref={itemRef}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
        index > 0 ? 'mt-24 md:mt-32' : ''
      }`}
    >
      {/* Image Column */}
      <div
        ref={imageContainerRef}
        className={`relative overflow-hidden rounded-3xl group cursor-pointer ${
          item.reverse ? 'lg:order-2' : 'lg:order-1'
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            ref={imageRef}
            src={item.image}
            alt={item.imageAlt}
            className="w-full h-[120%] object-cover transition-transform duration-500"
            style={{
              willChange: 'transform',
              transform: 'scale(1.1)',
            }}
          />
          
          {/* Hover Overlay */}
          <div 
            className={`absolute inset-0 bg-kaleo-charcoal/40 transition-opacity duration-300 flex items-center justify-center ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="flex gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSave(item);
                }}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-kaleo-cream hover:bg-kaleo-cream/90 transition-colors duration-200 shadow-lg"
              >
                <Heart 
                  className={`w-4 h-4 ${
                    isSaved(item.id) 
                      ? 'text-kaleo-terracotta fill-kaleo-terracotta' 
                      : 'text-kaleo-charcoal'
                  }`} 
                />
                <span className="font-body text-sm text-kaleo-charcoal">
                  {isSaved(item.id) ? 'Saved' : 'Save'}
                </span>
              </button>
              
              <button className="flex items-center gap-2 px-5 py-3 rounded-full bg-kaleo-terracotta hover:bg-kaleo-terracotta/90 transition-colors duration-200 shadow-lg">
                <span className="font-body text-sm text-kaleo-cream">
                  Explore
                </span>
                <ArrowRight className="w-4 h-4 text-kaleo-cream" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Text Column */}
      <div
        ref={textRef}
        className={`${item.reverse ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'}`}
      >
        <span className="font-body text-xs uppercase tracking-[0.2em] text-kaleo-terracotta">
          {item.subtitle}
        </span>
        <h3 className="font-display text-headline text-kaleo-earth mt-3">
          {item.title}
        </h3>
        <p className="font-body text-sm md:text-base text-kaleo-earth/70 leading-relaxed mt-6">
          {item.description}
        </p>

        {/* Explore Link */}
        <button className="inline-flex items-center gap-2 mt-6 group">
          <span className="font-body text-sm text-kaleo-terracotta group-hover:text-kaleo-earth transition-colors duration-200">
            Explore Ideas
          </span>
          <ArrowRight className="w-4 h-4 text-kaleo-terracotta group-hover:text-kaleo-earth group-hover:translate-x-1 transition-all duration-200" />
        </button>

        {/* Decorative line */}
        <div className="w-16 h-px bg-kaleo-terracotta/30 mt-8" />
      </div>
    </div>
  );
};

const ZigZagGrid = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [savedItems, setSavedItems] = useState<string[]>([]);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    gsap.set(header.children, { opacity: 0, y: 30 });

    const trigger = ScrollTrigger.create({
      trigger: header,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(header.children, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const handleSave = (item: ZigZagGridItem) => {
    const isAlreadySaved = savedItems.includes(item.id);
    
    if (isAlreadySaved) {
      setSavedItems(prev => prev.filter(id => id !== item.id));
      showNotificationMessage(`Removed from ${saveFeatureConfig.collectionTitle}`);
    } else {
      setSavedItems(prev => [...prev, item.id]);
      showNotificationMessage(`Saved to ${saveFeatureConfig.collectionTitle}`);
    }
  };

  const showNotificationMessage = (message: string) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  const isSaved = (id: string) => savedItems.includes(id);

  if (!zigZagGridConfig.sectionTitle && zigZagGridConfig.items.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 lg:py-40 bg-kaleo-sand"
    >
      {/* Notification */}
      {showNotification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full bg-kaleo-charcoal text-kaleo-cream font-body text-sm shadow-xl">
          {notificationMessage}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20 md:mb-28">
          <span className="font-body text-xs uppercase tracking-[0.2em] text-kaleo-terracotta">
            {zigZagGridConfig.sectionLabel}
          </span>
          <h2 className="font-display text-headline text-kaleo-earth mt-4">
            {zigZagGridConfig.sectionTitle}
          </h2>
        </div>

        {/* Grid Items */}
        {zigZagGridConfig.items.map((item, index) => (
          <GridItem 
            key={item.id} 
            item={item} 
            index={index} 
            onSave={handleSave}
            isSaved={isSaved}
          />
        ))}
      </div>
    </section>
  );
};

export default ZigZagGrid;
