import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "@/data/services";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ServicesSection = () => {
  const headerRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="services" className="py-24 bg-dark-card relative overflow-hidden">
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 watermark-text text-[18vw] font-black whitespace-nowrap">
        SERVICES
      </span>

      <div className="container relative mx-auto px-4 lg:px-8">
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <p className="text-xs tracking-widest uppercase text-gold font-body mb-3">✦ What I Offer</p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold">
              Services Tailored
              <br />
              <span className="italic text-gold">To Your Needs</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center px-6 py-2.5 rounded-full bg-gold text-primary-foreground font-semibold text-sm hover:bg-gold-light transition-all duration-300"
          >
            Start Your Case
          </a>
        </div>

        <div className="space-y-4">
          {services.map((s) => (
            <Link
              key={s.num}
              to={`/services/${s.slug}`}
              className="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border/50 py-6 hover:border-gold/50 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-6">
                <span className="text-gold font-heading font-bold text-lg">{s.num}</span>
                <h3 className="font-heading text-xl md:text-2xl font-semibold group-hover:text-gold transition-colors">{s.title}</h3>
                <span className="hidden md:inline-flex px-3 py-1 rounded-full border border-gold/40 text-xs text-gold">{s.tag}</span>
              </div>
              <div className="flex items-center gap-4">
                <p className="hidden lg:block text-muted-foreground text-sm max-w-xs">{s.desc}</p>
                <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center group-hover:bg-gold group-hover:border-gold transition-all duration-300">
                  <ArrowRight size={16} className="text-gold group-hover:text-primary-foreground transition-colors group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
