import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Star, CheckCircle } from "lucide-react";
import { caseStudies } from "@/data/cases";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useEffect } from "react";

const CaseDetail = () => {
  const { slug } = useParams();
  const caseStudy = caseStudies.find((c) => c.slug === slug);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  const overviewRef = useScrollAnimation<HTMLDivElement>();
  const challengeRef = useScrollAnimation<HTMLDivElement>();
  const strategyRef = useScrollAnimation<HTMLDivElement>();
  const resultRef = useScrollAnimation<HTMLDivElement>();
  const testimonialRef = useScrollAnimation<HTMLDivElement>();
  const relatedRef = useScrollAnimation<HTMLDivElement>();
  const ctaRef = useScrollAnimation<HTMLDivElement>();

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold mb-4">Case Not Found</h1>
          <Link to="/" className="text-gold hover:underline">← Back to Home</Link>
        </div>
      </div>
    );
  }

  const relatedCases = caseStudies.filter((c) => c.slug !== slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <img src={caseStudy.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/90" />
        <div className="container relative mx-auto px-4 lg:px-8">
          <Link to="/#cases" className="inline-flex items-center gap-2 text-gold text-sm mb-6 hover:underline">
            <ArrowLeft size={14} /> Back to Cases
          </Link>
          <div className="flex flex-wrap gap-2 mb-4">
            {caseStudy.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full border border-gold/40 text-xs text-gold">{tag}</span>
            ))}
          </div>
          <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold mb-4">{caseStudy.title}</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mb-8">{caseStudy.heroSubtitle}</p>
          <Link to="/#contact" className="inline-flex items-center px-8 py-3.5 rounded-full bg-gold text-primary-foreground font-semibold hover:bg-gold-light transition-all duration-300 gold-glow-hover">
            Start Your Case
          </Link>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-light-section">
        <div ref={overviewRef} className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <p className="text-xs tracking-widest uppercase text-gold-dark font-body mb-3">✦ Case Overview</p>
              <h2 className="font-heading text-3xl font-bold text-light-section mb-6">Summary</h2>
              <p className="text-base leading-relaxed" style={{color: "hsl(30 15% 35%)"}}>{caseStudy.overview}</p>
            </div>
            <div className="space-y-3">
              {caseStudy.details.map((d) => (
                <div key={d.label} className="p-4 rounded-xl border border-border/20" style={{backgroundColor: "hsl(40 20% 90%)"}}>
                  <p className="text-xs uppercase tracking-wider text-gold-dark font-body mb-1">{d.label}</p>
                  <p className="font-heading font-semibold text-light-section">{d.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="py-20 dark-gradient">
        <div ref={challengeRef} className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <p className="text-xs tracking-widest uppercase text-gold font-body mb-3">✦ The Challenge</p>
          <h2 className="font-heading text-3xl font-bold mb-6">What Our Client Faced</h2>
          <p className="text-muted-foreground leading-relaxed">{caseStudy.challenge}</p>
        </div>
      </section>

      {/* Strategy */}
      <section className="py-20 bg-dark-card">
        <div ref={strategyRef} className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <p className="text-xs tracking-widest uppercase text-gold font-body mb-3">✦ Legal Strategy</p>
          <h2 className="font-heading text-3xl font-bold mb-6">Our Approach</h2>
          <p className="text-muted-foreground leading-relaxed">{caseStudy.strategy}</p>
        </div>
      </section>

      {/* Result */}
      <section className="py-20 dark-gradient">
        <div ref={resultRef} className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <p className="text-xs tracking-widest uppercase text-gold font-body mb-3">✦ Result</p>
          <h2 className="font-heading text-3xl font-bold mb-6">The Outcome</h2>
          <p className="text-lg font-heading font-semibold text-gold mb-6">{caseStudy.result}</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {caseStudy.resultPoints.map((p, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/30">
                <CheckCircle size={16} className="text-gold shrink-0" />
                <span className="text-sm">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {caseStudy.testimonial && (
        <section className="py-20 bg-dark-card">
          <div ref={testimonialRef} className="container mx-auto px-4 lg:px-8 max-w-2xl text-center">
            <div className="flex justify-center mb-4">
              {[...Array(caseStudy.testimonial.rating)].map((_, i) => (
                <Star key={i} size={16} className="fill-gold text-gold" />
              ))}
            </div>
            <p className="font-heading text-xl italic mb-6">"{caseStudy.testimonial.text}"</p>
            <p className="text-gold font-semibold">{caseStudy.testimonial.name}</p>
          </div>
        </section>
      )}

      {/* Related Cases */}
      <section className="py-20 dark-gradient">
        <div ref={relatedRef} className="container mx-auto px-4 lg:px-8">
          <h2 className="font-heading text-3xl font-bold mb-10">Related Cases</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {relatedCases.map((c) => (
              <Link key={c.slug} to={`/cases/${c.slug}`} className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:gold-glow">
                <img src={c.img} alt={c.title} loading="lazy" className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-heading text-lg font-semibold">{c.title}</h3>
                  <p className="text-sm text-muted-foreground">{c.desc}</p>
                  <span className="inline-block text-gold text-sm font-semibold group-hover:underline mt-2">View Case →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-dark-card">
        <div ref={ctaRef} className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">Have a similar legal issue?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">Get expert legal guidance tailored to your situation.</p>
          <Link to="/#contact" className="inline-flex items-center px-10 py-4 rounded-full bg-gold text-primary-foreground font-semibold text-lg hover:bg-gold-light transition-all duration-300 gold-glow-hover">
            Start Your Case <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CaseDetail;
