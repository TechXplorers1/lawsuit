import scalesImg from "@/assets/justice-scales.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const steps = [
  { num: "01", title: "Discovery & Strategic Analysis", desc: "Engage with our dedicated team and present your case details for thorough initial review and strategic planning." },
  { num: "02", title: "Execution & Diligent Advocacy", desc: "We act on your behalf with commitment, delivering rigorous representation at every stage of the legal process." },
  { num: "03", title: "Resolution & Finality", desc: "Guiding you to a successful resolution, whether through a favorable settlement or courtroom victory." },
];

const ProcessSection = () => {
  const ref = useScrollAnimation<HTMLDivElement>();
  return (
  <section id="process" className="py-24 dark-gradient">
    <div ref={ref} className="container mx-auto px-4 lg:px-8">
      <p className="text-xs tracking-widest uppercase text-gold font-body mb-3">✦ Process</p>
      <h2 className="font-heading text-3xl md:text-5xl font-bold mb-14">
        Three Key
        <br />
        <span className="italic text-gold">Process</span>
      </h2>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="rounded-2xl overflow-hidden border border-gold/20">
          <img
            src={scalesImg}
            alt="Scales of justice"
            loading="lazy"
            className="w-full h-80 lg:h-[28rem] object-cover"
            width={800}
            height={1024}
          />
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {steps.map((s, i) => (
            <div
              key={i}
              className={`flex gap-6 group rounded-2xl p-6 transition-all duration-300 ${
                i === 1
                  ? "bg-gold-dark/80 border border-gold/30 shadow-lg gold-glow scale-[1.02]"
                  : "hover:bg-secondary/30"
              }`}
            >
              <div className="flex flex-col items-center">
                <span className={`font-heading text-2xl font-bold ${i === 1 ? "text-foreground" : "text-gold"}`}>{s.num}</span>
                {i < steps.length - 1 && <div className={`w-px flex-1 mt-2 ${i === 1 ? "bg-foreground/20" : "bg-border"}`} />}
              </div>
              <div>
                <h3 className={`font-heading text-xl font-semibold mb-2 ${i === 1 ? "text-foreground" : "group-hover:text-gold transition-colors"}`}>
                  {s.title}
                </h3>
                <p className={`text-sm font-body ${i === 1 ? "text-foreground/80" : "text-muted-foreground"}`}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
};

export default ProcessSection;
