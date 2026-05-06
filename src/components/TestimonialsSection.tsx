import { Star } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const testimonials = [
  { name: "Rahul K.", role: "Business Owner", text: "Lawsuit guided me through a complex corporate litigation with professionalism and TRUST. Every step was clear, and I felt confident in his advice.", rating: 5 },
  { name: "Priya S.", role: "Real Estate Developer", text: "An exceptional lawyer who resolved my property dispute quickly. His expertise in real estate law is unmatched. Highly recommended for any legal matter.", rating: 5 },
  { name: "Anand M.", role: "IT Professional", text: "Lawsuit was thorough, professional, and empathetic. He handled my divorce proceedings with sensitivity and professionalism. My ex-partner also respected his impartial approach.", rating: 5 },
  { name: "Deepa R.", role: "Startup Founder", text: "His guidance on business compliance and contracts saved our startup from potential legal pitfalls. Incredibly knowledgeable and responsive.", rating: 5 },
  { name: "Vikram J.", role: "Corporate Executive", text: "Lawsuit's strategic approach to our merger negotiations was exceptional. He anticipated every challenge and delivered outstanding results.", rating: 5 },
  { name: "Lakshmi P.", role: "Property Investor", text: "A trustworthy lawyer who made a complex property transaction seamless. His attention to detail is remarkable and gave me complete peace of mind.", rating: 5 },
];

const TestimonialCard = ({ t, highlight }: { t: typeof testimonials[0]; highlight?: boolean }) => (
  <div className={`flex-shrink-0 w-80 rounded-2xl p-8 transition-all duration-300 ${
    highlight ? "bg-gold-dark text-foreground shadow-2xl" : "bg-card border border-border"
  }`}>
    <div className="flex mb-4">
      {[...Array(t.rating)].map((_, j) => (
        <Star key={j} size={14} className={highlight ? "fill-foreground text-foreground" : "fill-gold text-gold"} />
      ))}
    </div>
    <p className={`text-sm font-body mb-6 leading-relaxed ${highlight ? "text-foreground/90" : "text-muted-foreground"}`}>
      "{t.text}"
    </p>
    <div>
      <p className="font-heading font-semibold">{t.name}</p>
      <p className={`text-xs ${highlight ? "text-foreground/70" : "text-muted-foreground"}`}>{t.role}</p>
    </div>
  </div>
);

const TestimonialsSection = () => {
  const headerRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="testimonials" className="py-24 bg-light-section overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 mb-14">
        <div ref={headerRef}>
          <p className="text-xs tracking-widest uppercase text-gold-dark font-body mb-3">✦ Client Feedback</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-light-section">
            See what my
            <br />
            <span className="italic text-gold-dark">clients say</span>
          </h2>
        </div>
      </div>

      {/* Marquee container */}
      <div className="relative group">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{background: "linear-gradient(to right, hsl(var(--light-section)), transparent)"}} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{background: "linear-gradient(to left, hsl(var(--light-section)), transparent)"}} />

        <div className="flex gap-6 marquee-scroll group-hover:[animation-play-state:paused]">
          {/* Double the items for seamless loop */}
          {[...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard key={i} t={t} highlight={i % testimonials.length === 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
