import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { footerConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const MagneticButton = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(button, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
      gsap.to(button, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    };

    button.addEventListener('mousemove', handleMouseMove);
    button.addEventListener('mouseleave', handleMouseLeave);
    button.addEventListener('mouseenter', () => setIsHovered(true));
    return () => {
      button.removeEventListener('mousemove', handleMouseMove);
      button.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <button
      ref={buttonRef}
      className={`${className} relative overflow-hidden flex items-center justify-center`}
      style={{ transform: 'translate3d(0,0,0)' }}
    >
      <span className={`relative z-10 flex items-center gap-2 transition-colors duration-300 ${isHovered ? 'text-white' : ''}`}>
        {children}
      </span>
      <span
        className={`absolute inset-0 bg-kaleo-terracotta rounded-full transition-transform duration-500 ease-out ${
          isHovered ? 'scale-[3]' : 'scale-0'
        }`}
      />
    </button>
  );
};

const Footer = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          yPercent: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (contentRef.current) {
        gsap.from(contentRef.current.children, {
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: contentRef.current, start: 'top 85%' },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={sectionRef} className="relative w-full bg-kaleo-charcoal text-kaleo-cream overflow-hidden">
      <div ref={imageRef} className="absolute inset-0 opacity-20 h-[120%]">
        <img src="/footer-cabin.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-kaleo-charcoal via-transparent to-kaleo-charcoal" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="flex flex-col items-start">
            <h2 className="font-display text-5xl md:text-7xl mb-6">{footerConfig.heading}</h2>
            <p className="font-body text-kaleo-cream/60 mb-8 max-w-sm">{footerConfig.description}</p>
            <MagneticButton className="px-8 py-4 border border-kaleo-cream/30 rounded-full uppercase text-xs tracking-widest group">
              Explore Collection
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          <div className="flex flex-col justify-center lg:items-end">
            <div className="space-y-6">
              {footerConfig.contact?.map((item, i) => (
                <a key={i} href={item.href} className="flex items-center gap-4 text-2xl font-display hover:text-kaleo-terracotta transition-colors">
                  {item.type === 'email' ? <Mail size={24} /> : <Phone size={24} />}
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-kaleo-cream/10">
          <h3 className="text-[12vw] font-display text-center opacity-5 select-none leading-none">
            {footerConfig.logoText}
          </h3>
        </div>
      </div>
    </footer>
  );
};

export default Footer;