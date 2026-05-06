import { Link } from "react-router-dom";
import { caseStudies } from "@/data/cases";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const CasesSection = () => {
  const headerRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="cases" className="py-24 dark-gradient">
      <div className="container mx-auto px-4 lg:px-8">
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <p className="text-xs tracking-widest uppercase text-gold font-body mb-3">✦ Case Results</p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold">
              Recent Cases with
              <br />
              <span className="italic text-gold">Proven Results</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm font-body">
            Explore our cases to see how I provide effective legal strategies and favorable results for my clients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {caseStudies.map((c) => (
            <Link
              key={c.slug}
              to={`/cases/${c.slug}`}
              className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:gold-glow"
            >
              <img
                src={c.img}
                alt={c.title}
                loading="lazy"
                className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                width={640}
                height={512}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                <h3 className="font-heading text-lg font-semibold">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.desc}</p>
                <span className="inline-block text-gold text-sm font-semibold group-hover:underline">View Case →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CasesSection;
