import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { services } from "@/data/services";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingDialog from "@/components/BookingDialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useEffect } from "react";

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  const overviewRef = useScrollAnimation<HTMLDivElement>();
  const handlesRef = useScrollAnimation<HTMLDivElement>();
  const processRef = useScrollAnimation<HTMLDivElement>();
  const casesRef = useScrollAnimation<HTMLDivElement>();
  const faqRef = useScrollAnimation<HTMLDivElement>();
  const ctaRef = useScrollAnimation<HTMLDivElement>();

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold mb-4">Service Not Found</h1>
          <Link to="/" className="text-gold hover:underline">← Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 dark-gradient overflow-hidden">
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 watermark-text text-[14vw] font-black whitespace-nowrap">
          {service.tag.toUpperCase()}
        </span>
        <div className="container relative mx-auto px-4 lg:px-8">
          <Link to="/#services" className="inline-flex items-center gap-2 text-gold text-sm mb-6 hover:underline">
            <ArrowLeft size={14} /> Back to Services
          </Link>
          <span className="inline-block px-3 py-1 rounded-full border border-gold/40 text-xs text-gold mb-4">{service.tag}</span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4">{service.title}</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mb-8">{service.heroSubtitle}</p>
          <BookingDialog
            defaultService={service.title}
            trigger={
              <button className="inline-flex items-center px-8 py-3.5 rounded-full bg-gold text-primary-foreground font-semibold hover:bg-gold-light transition-all duration-300 gold-glow-hover">
                Start Your Case
              </button>
            }
          />
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-light-section">
        <div ref={overviewRef} className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs tracking-widest uppercase text-gold-dark font-body mb-3">✦ Overview</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-light-section mb-6">What We Offer</h2>
              <p className="text-muted-foreground text-base leading-relaxed" style={{color: "hsl(30 15% 35%)"}}>{service.overview}</p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-border/20 h-72 lg:h-80 bg-card">
              <div className="w-full h-full dark-gradient flex items-center justify-center">
                <span className="font-heading text-6xl text-gold/20 font-bold">{service.num}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Handle */}
      <section className="py-20 dark-gradient">
        <div ref={handlesRef} className="container mx-auto px-4 lg:px-8">
          <p className="text-xs tracking-widest uppercase text-gold font-body mb-3">✦ What We Handle</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10">Areas of Expertise</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.handles.map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/30 hover:border-gold/40 transition-colors">
                <CheckCircle size={18} className="text-gold shrink-0" />
                <span className="text-sm font-body">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-dark-card">
        <div ref={processRef} className="container mx-auto px-4 lg:px-8">
          <p className="text-xs tracking-widest uppercase text-gold font-body mb-3">✦ Our Process</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10">How We Work</h2>
          <div className="space-y-4">
            {service.process.map((p, i) => (
              <div key={i} className="flex gap-6 items-start p-6 rounded-xl border border-border/30 hover:border-gold/40 transition-all group">
                <span className="font-heading text-2xl font-bold text-gold/60 group-hover:text-gold transition-colors">0{i + 1}</span>
                <div>
                  <h3 className="font-heading text-lg font-semibold mb-1">{p.step}</h3>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Results */}
      <section className="py-20 dark-gradient">
        <div ref={casesRef} className="container mx-auto px-4 lg:px-8">
          <p className="text-xs tracking-widest uppercase text-gold font-body mb-3">✦ Case Results</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10">Proven Outcomes</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {service.caseResults.map((c, i) => (
              <div key={i} className="p-8 rounded-2xl bg-card border border-border/30 hover:gold-glow transition-all duration-300">
                <h3 className="font-heading text-xl font-semibold mb-3">{c.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-dark-card">
        <div ref={faqRef} className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <p className="text-xs tracking-widest uppercase text-gold font-body mb-3 text-center">✦ FAQs</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10 text-center">Common Questions</h2>
          <Accordion type="single" collapsible>
            {service.faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border/30">
                <AccordionTrigger className="font-heading text-left hover:text-gold transition-colors">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-body">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section id="contact-cta" className="py-24 dark-gradient">
        <div ref={ctaRef} className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">Need expert legal help?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">Get expert legal guidance tailored to your situation.</p>
          <BookingDialog
            defaultService={service.title}
            trigger={
              <button className="inline-flex items-center px-10 py-4 rounded-full bg-gold text-primary-foreground font-semibold text-lg hover:bg-gold-light transition-all duration-300 gold-glow-hover">
                Start Your Case <ArrowRight size={18} className="ml-2" />
              </button>
            }
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceDetail;
