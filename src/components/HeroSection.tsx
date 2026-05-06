import { Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import lawyerImg from "@/assets/nithish-lawyer.jpg";
import { useEffect, useRef } from "react";

const HeroSection = () => {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (leftRef.current) {
      leftRef.current.style.opacity = "0";
      leftRef.current.style.transform = "translateY(30px)";
      requestAnimationFrame(() => {
        if (leftRef.current) {
          leftRef.current.style.transition = "opacity 1s ease-out, transform 1s ease-out";
          leftRef.current.style.opacity = "1";
          leftRef.current.style.transform = "translateY(0)";
        }
      });
    }
    if (rightRef.current) {
      rightRef.current.style.opacity = "0";
      rightRef.current.style.transform = "translateX(40px)";
      requestAnimationFrame(() => {
        if (rightRef.current) {
          rightRef.current.style.transition = "opacity 1s ease-out 0.3s, transform 1s ease-out 0.3s";
          rightRef.current.style.opacity = "1";
          rightRef.current.style.transform = "translateX(0)";
        }
      });
    }
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
      <span className="absolute bottom-0 left-0 right-0 text-center watermark-text text-[12vw] md:text-[10vw] font-black leading-none select-none font-heading">Lawsuit</span>

      <div className="container relative mx-auto px-4 lg:px-8 pt-24 pb-16 flex flex-col lg:flex-row items-center gap-12">
        <div ref={leftRef} className="flex-1 space-y-6 text-center lg:text-left">
          <div className="flex items-center gap-2 justify-center lg:justify-start">
            <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-gold text-gold" />)}</div>
            <span className="text-sm text-muted-foreground">5.0 Rating</span>
          </div>
          <p className="text-sm tracking-widest uppercase text-gold font-body">Trusted Legal Expert</p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Your Trusted<br />Legal <span className="text-gold italic">Guidance</span>
          </h1>
          <p className="max-w-lg text-muted-foreground text-base lg:text-lg font-body mx-auto lg:mx-0">
            Providing expert legal solutions with precision, integrity, and proven success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-gold text-primary-foreground font-semibold hover:bg-gold-light transition-all duration-300 gold-glow-hover">Start Your Case</a>
            <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-gold text-gold font-semibold hover:bg-gold/10 transition-all duration-300">Contact Now</a>
          </div>
          <div className="flex items-center gap-4 justify-center lg:justify-start pt-4">
            <div className="flex -space-x-2">
              {[1,2,3,4].map((n) => (
                <div key={n} className="w-9 h-9 rounded-full border-2 border-background bg-gold/30 flex items-center justify-center text-xs font-bold text-gold">{String.fromCharCode(64+n)}</div>
              ))}
            </div>
            <div className="text-sm text-muted-foreground"><span className="text-gold font-bold">12K+</span> Satisfied Clients</div>
          </div>
        </div>

        <div ref={rightRef} className="flex-1 flex justify-center lg:justify-end">
          <div className="relative">
            <div className="absolute -top-2 -right-4 z-10 w-20 h-20 rounded-full bg-gold flex flex-col items-center justify-center shadow-lg">
              <span className="font-heading text-2xl font-bold text-primary-foreground leading-none">12K</span>
              <span className="text-[9px] text-primary-foreground/80 font-body">Clients</span>
            </div>
            <div className="w-72 h-96 sm:w-80 sm:h-[28rem] lg:w-96 lg:h-[30rem] rounded-2xl overflow-hidden border-2 border-gold/30 gold-glow">
              <img src={lawyerImg} alt="Lawsuit - Legal Professional" className="w-full h-full object-cover object-top" width={384} height={480} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
