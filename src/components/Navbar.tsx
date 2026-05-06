import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Cases", href: "/#cases", id: "cases" },
  { label: "Process", href: "/#process", id: "process" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    if (!isHome) {
      // On detail pages, highlight based on path prefix
      if (location.pathname.startsWith("/services")) setActiveId("services");
      else if (location.pathname.startsWith("/cases")) setActiveId("cases");
      else setActiveId("");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    navLinks.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome, location.pathname]);

  const linkClass = (id: string) =>
    cn(
      "relative text-sm font-body py-1 transition-all duration-300 ease-out",
      "after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0 after:h-[1.5px] after:bg-gold after:transition-all after:duration-300 after:ease-out",
      activeId === id
        ? "text-gold after:w-full [text-shadow:0_0_12px_hsl(var(--gold)/0.5)]"
        : "text-foreground/70 hover:text-gold after:w-0 hover:after:w-full hover:[text-shadow:0_0_10px_hsl(var(--gold)/0.4)]",
    );

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-border/30">
      <div className="container mx-auto flex items-center justify-between py-4 px-4 lg:px-8">
        <Link to="/" className="font-heading text-2xl tracking-[0.3em] text-gold font-bold">Lawsuit</Link>

        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              {isHome ? (
                <a href={`#${l.id}`} className={linkClass(l.id)}>{l.label}</a>
              ) : (
                <Link to={l.href} className={linkClass(l.id)}>{l.label}</Link>
              )}
            </li>
          ))}
        </ul>

        {isHome ? (
          <a href="#contact" className="hidden lg:inline-flex items-center px-6 py-2.5 rounded-full bg-gold text-primary-foreground font-semibold text-sm hover:bg-gold-light transition-all duration-300 gold-glow-hover">Start Your Case</a>
        ) : (
          <Link to="/#contact" className="hidden lg:inline-flex items-center px-6 py-2.5 rounded-full bg-gold text-primary-foreground font-semibold text-sm hover:bg-gold-light transition-all duration-300 gold-glow-hover">Start Your Case</Link>
        )}

        <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden glass border-t border-border/20 animate-fade-in">
          <ul className="flex flex-col items-center gap-4 py-6">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link to={l.href} onClick={() => setOpen(false)} className={cn("text-base font-body transition-colors", activeId === l.id ? "text-gold" : "text-foreground/80 hover:text-gold")}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/#contact" onClick={() => setOpen(false)} className="inline-flex px-6 py-2.5 rounded-full bg-gold text-primary-foreground font-semibold text-sm">Start Your Case</Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
