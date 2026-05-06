import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const ref = useScrollAnimation<HTMLDivElement>();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 dark-gradient">
      <div ref={ref} className="container mx-auto px-4 lg:px-8">
        <p className="text-xs tracking-widest uppercase text-gold font-body mb-3">✦ Contact</p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-14">
          Start Your<br /><span className="italic text-gold">Case Today</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-10">
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-5">
              <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} className="w-full px-5 py-3.5 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm font-body focus:border-gold focus:outline-none transition-colors" />
              <input name="email" type="email" placeholder="Email Address" value={form.email} onChange={handleChange} className="w-full px-5 py-3.5 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm font-body focus:border-gold focus:outline-none transition-colors" />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} className="w-full px-5 py-3.5 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm font-body focus:border-gold focus:outline-none transition-colors" />
              <select name="service" value={form.service} onChange={handleChange} className="w-full px-5 py-3.5 rounded-xl bg-secondary border border-border text-foreground text-sm font-body focus:border-gold focus:outline-none transition-colors">
                <option value="">Select Legal Service</option>
                <option>Corporate & Business Law</option>
                <option>Civil Litigation</option>
                <option>Criminal Defence</option>
                <option>Family & Divorce Law</option>
                <option>Property & Real Estate Law</option>
              </select>
            </div>
            <textarea name="message" placeholder="Your Message" rows={5} value={form.message} onChange={handleChange} className="w-full px-5 py-3.5 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm font-body focus:border-gold focus:outline-none transition-colors resize-none" />
            <button type="submit" className="w-full sm:w-auto px-10 py-3.5 rounded-full bg-gold text-primary-foreground font-semibold hover:bg-gold-light transition-all duration-300 gold-glow-hover hover:scale-105">Send Message</button>
          </form>

          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden border border-border/40 h-56">
              <iframe title="Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.1!2d80.2!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAwJzAwLjAiTiA4MMKwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000" className="w-full h-full border-0 grayscale opacity-70" loading="lazy" />
            </div>
            <div className="rounded-2xl bg-secondary border border-border/40 p-6 space-y-4">
              <h3 className="font-heading text-lg font-semibold">Contact Information</h3>
              <div className="space-y-3 text-sm font-body">
                <p className="flex items-center gap-3 text-muted-foreground"><MapPin size={16} className="text-gold" /> Chennai, Tamil Nadu, India</p>
                <p className="flex items-center gap-3 text-muted-foreground"><Phone size={16} className="text-gold" /> +91 98765 43210</p>
                <p className="flex items-center gap-3 text-muted-foreground"><Mail size={16} className="text-gold" /> contact@lawsuit.com</p>
                <p className="flex items-center gap-3 text-muted-foreground"><Clock size={16} className="text-gold" /> Mon–Sat: 9:00 AM – 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
