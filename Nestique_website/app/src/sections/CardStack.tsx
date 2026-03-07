import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart } from 'lucide-react';
import { cardStackConfig, saveFeatureConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

interface SavedItem {
  id: number;
  title: string;
  image: string;
}

const CardStack = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  const cards = cardStackConfig.cards;

  useEffect(() => {
    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    const cardElements = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    if (!section || !wrapper || cardElements.length === 0) return;

    // Set initial positions - cards start at screen center
    cardElements.forEach((card, index) => {
      gsap.set(card, {
        y: index === 0 ? 0 : window.innerHeight * 0.5,
        rotation: cards[index].rotation,
        opacity: index === 0 ? 1 : 0,
      });
    });

    // Create pinned scroll animation
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: `+=${cardElements.length * 100}%`,
      pin: wrapper,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const segmentSize = 1 / cardElements.length;

        cardElements.forEach((card, index) => {
          const cardStart = index * segmentSize;
          const cardProgress = gsap.utils.clamp(0, 1, (progress - cardStart) / segmentSize);

          if (index === 0) {
            // First card - fade out as user scrolls
            gsap.set(card, {
              opacity: 1 - cardProgress * 0.3,
              scale: 1 - cardProgress * 0.05,
            });
          } else {
            // Other cards - slide up from bottom
            const prevCardEnd = index * segmentSize;
            const prevProgress = gsap.utils.clamp(0, 1, (progress - prevCardEnd + segmentSize) / segmentSize);

            gsap.set(card, {
              y: (1 - prevProgress) * window.innerHeight * 0.8,
              opacity: prevProgress,
              zIndex: index,
            });
          }
        });
      },
    });

    triggerRef.current = trigger;

    return () => {
      if (triggerRef.current) {
        triggerRef.current.kill();
      }
    };
  }, []);

  const handleSave = (card: typeof cards[0]) => {
    const isAlreadySaved = savedItems.some(item => item.id === card.id);
    
    if (isAlreadySaved) {
      setSavedItems(prev => prev.filter(item => item.id !== card.id));
      showNotificationMessage(`Removed from ${saveFeatureConfig.collectionTitle}`);
    } else {
      setSavedItems(prev => [...prev, { id: card.id, title: card.title, image: card.image }]);
      showNotificationMessage(`Saved to ${saveFeatureConfig.collectionTitle}`);
    }
  };

  const showNotificationMessage = (message: string) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  const isSaved = (id: number) => savedItems.some(item => item.id === id);

  if (!cardStackConfig.sectionTitle && cards.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-kaleo-sand"
      style={{ minHeight: `${(cards.length + 1) * 100}vh` }}
    >
      {/* Section Header */}
      <div className="absolute top-0 left-0 right-0 py-12 md:py-16 text-center z-10">
        <h2 className="font-display text-headline text-kaleo-earth">
          {cardStackConfig.sectionTitle}
        </h2>
        <p className="font-body text-sm text-kaleo-terracotta uppercase tracking-[0.2em] mt-4">
          {cardStackConfig.sectionSubtitle}
        </p>
      </div>

      {/* Saved Collection Counter */}
      {savedItems.length > 0 && (
        <div className="absolute top-24 right-6 md:right-12 z-20">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-kaleo-cream shadow-lg">
            <Heart className="w-4 h-4 text-kaleo-terracotta fill-kaleo-terracotta" />
            <span className="font-body text-sm text-kaleo-charcoal">
              {savedItems.length} saved
            </span>
          </div>
        </div>
      )}

      {/* Notification */}
      {showNotification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full bg-kaleo-charcoal text-kaleo-cream font-body text-sm shadow-xl animate-fade-in">
          {notificationMessage}
        </div>
      )}

      {/* Pinned Card Wrapper */}
      <div
        ref={wrapperRef}
        className="relative w-full h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="relative w-full max-w-4xl mx-auto px-6 md:px-8 aspect-[4/3]">
          {cards.map((card, index) => (
            <div
              key={card.id}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="absolute inset-0"
              style={{
                willChange: 'transform, opacity',
                zIndex: index,
              }}
            >
              <div className="relative overflow-hidden rounded-3xl shadow-deep bg-kaleo-cream h-full">
                {/* Image */}
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-kaleo-charcoal/60 via-transparent to-transparent" />
                </div>

                {/* Save Button */}
                <button
                  onClick={() => handleSave(card)}
                  className="absolute top-4 left-4 flex items-center gap-2 px-4 py-2 rounded-full bg-kaleo-cream/90 backdrop-blur-sm hover:bg-kaleo-cream transition-all duration-300 shadow-lg group"
                >
                  <Heart 
                    className={`w-4 h-4 transition-colors duration-300 ${
                      isSaved(card.id) 
                        ? 'text-kaleo-terracotta fill-kaleo-terracotta' 
                        : 'text-kaleo-charcoal group-hover:text-kaleo-terracotta'
                    }`} 
                  />
                  <span className="font-body text-sm text-kaleo-charcoal">
                    {isSaved(card.id) ? saveFeatureConfig.savedButtonText : saveFeatureConfig.saveButtonText}
                  </span>
                </button>

                {/* Card Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <h3 className="font-display text-2xl md:text-3xl text-kaleo-cream mb-2">
                    {card.title}
                  </h3>
                  <p className="font-body text-sm text-kaleo-cream/70">
                    {card.description}
                  </p>
                </div>

                {/* Card Number */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-kaleo-cream/20 backdrop-blur-sm flex items-center justify-center">
                  <span className="font-body text-xs text-kaleo-cream">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom spacer */}
      <div className="h-24" />
    </section>
  );
};

export default CardStack;
