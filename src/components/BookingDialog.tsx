import { useState, ReactNode } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";

interface BookingDialogProps {
  trigger: ReactNode;
  defaultService?: string;
}

const services = [
  "Corporate & Business Law",
  "Civil Litigation",
  "Criminal Defence",
  "Family & Divorce Law",
  "Property & Real Estate Law",
];

const BookingDialog = ({ trigger, defaultService = "" }: BookingDialogProps) => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: defaultService,
    date: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Consultation request received", {
      description: "We'll contact you within 24 hours to confirm your booking.",
    });
    setOpen(false);
    setForm({ name: "", email: "", phone: "", service: defaultService, date: "", message: "" });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-lg bg-card border-border/50 dark-gradient">
        <DialogHeader>
          <p className="text-xs tracking-widest uppercase text-gold font-body mb-1">✦ Book a Consultation</p>
          <DialogTitle className="font-heading text-2xl md:text-3xl font-bold text-foreground">
            Start Your <span className="italic text-gold">Case</span>
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-body">
            Share a few details and we'll reach out to schedule your private consultation.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <input
            required name="name" placeholder="Your Name" value={form.name} onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm font-body focus:border-gold focus:outline-none transition-colors"
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              required type="email" name="email" placeholder="Email Address" value={form.email} onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm font-body focus:border-gold focus:outline-none transition-colors"
            />
            <input
              required name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm font-body focus:border-gold focus:outline-none transition-colors"
            />
          </div>
          <select
            required name="service" value={form.service} onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground text-sm font-body focus:border-gold focus:outline-none transition-colors"
          >
            <option value="">Select Legal Service</option>
            {services.map((s) => <option key={s}>{s}</option>)}
          </select>
          <input
            type="date" name="date" value={form.date} onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground text-sm font-body focus:border-gold focus:outline-none transition-colors"
          />
          <textarea
            name="message" placeholder="Briefly describe your case (optional)" rows={3} value={form.message} onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm font-body focus:border-gold focus:outline-none transition-colors resize-none"
          />
          <button
            type="submit"
            className="w-full px-8 py-3.5 rounded-full bg-gold text-primary-foreground font-semibold hover:bg-gold-light transition-all duration-300 gold-glow-hover"
          >
            Confirm Booking
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingDialog;
