import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const faqs = [
  { q: "Do you offer an initial consultation?", a: "Yes, I offer a free initial consultation to understand your legal needs and determine the best course of action for your case." },
  { q: "How are legal fees calculated?", a: "Fees vary based on the complexity and type of case. I offer transparent pricing with hourly rates, flat fees, or contingency arrangements." },
  { q: "Will my information remain confidential?", a: "Absolutely. All communications and case details are protected by attorney-client privilege and handled with the utmost discretion." },
  { q: "How long will my case take?", a: "Timelines depend on case complexity. During our consultation, I will provide a realistic timeline based on the specifics of your situation." },
  { q: "Does Lawsuit handle cases outside your city?", a: "Yes, I handle cases across multiple jurisdictions and can provide remote consultations for clients outside the immediate area." },
  { q: "How Can I Get Started?", a: "Simply fill out the contact form or call our office to schedule your free consultation. We'll review your case and outline the next steps." },
];

const FAQSection = () => {
  const ref = useScrollAnimation<HTMLDivElement>();
  return (
  <section id="faq" className="py-24 dark-gradient">
    <div ref={ref} className="container mx-auto px-4 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-14 items-start">
        {/* Left */}
        <div>
          <p className="text-xs tracking-widest uppercase text-gold font-body mb-3">✦ FAQ</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
            Frequently
            <br />
            <span className="italic text-gold">Asked Questions</span>
          </h2>
          <p className="text-muted-foreground text-sm font-body mb-8">
            Get clear answers to common questions about our legal services. Don't see your question? Contact us directly.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-3.5 rounded-full bg-gold text-primary-foreground font-semibold hover:bg-gold-light transition-all duration-300 gold-glow-hover"
          >
            Start Your Case
          </a>
        </div>

        {/* Right */}
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border border-border/40 rounded-xl px-6 data-[state=open]:border-gold/40 transition-colors"
            >
              <AccordionTrigger className="font-heading text-base hover:text-gold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm font-body">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);
};

export default FAQSection;
