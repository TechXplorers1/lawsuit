import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AboutSection = () => {
  const ref = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="about" className="py-24 bg-light-section">
      <div ref={ref} className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
        <p className="text-xs tracking-widest uppercase text-gold-dark font-body mb-4">✦ About Me</p>
        <p className="font-heading text-2xl sm:text-3xl md:text-4xl text-light-section leading-relaxed">
          I am a dedicated legal professional with{" "}
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gold text-primary-foreground text-sm font-bold align-middle">20</span>{" "}
          years of experience protecting client's rights and{" "}
          <span className="text-gold-dark font-semibold">interests</span>. With{" "}
          <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-gold text-primary-foreground text-sm font-bold align-middle">35K+</span>{" "}
          cases handled, I provide clear guidance and strategic, results-driven solutions.
        </p>
        <a href="#contact" className="mt-10 inline-flex items-center px-8 py-3.5 rounded-full bg-gold-dark text-foreground font-semibold hover:bg-gold transition-all duration-300">
          Start Your Case
        </a>
      </div>
    </section>
  );
};

export default AboutSection;
