import { useState } from "react";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Mail, MapPin, Clock, Instagram } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const inquiryTypes = ["Custom Commission", "Wholesale", "General Inquiry"];

const faqs = [
  {
    q: "How long does shipping take?",
    a: "Domestic orders ship within 5–7 business days. International orders take 10–14 business days. Each piece is carefully wrapped by hand before shipping.",
  },
  {
    q: "Do you accept custom commissions?",
    a: "Absolutely! We love creating bespoke pieces. Use the contact form above and select 'Custom Commission' — include your vision, preferred size, and color palette. We'll respond with a proposal within 48 hours.",
  },
  {
    q: "What is your return policy?",
    a: "Due to the handmade nature of our work, we don't accept returns for change of mind. However, if a piece arrives damaged, we'll replace it at no cost. Please contact us within 48 hours of delivery with photos.",
  },
  {
    q: "How should I care for my piece?",
    a: "Dust with a soft, dry cloth. Avoid prolonged contact with water. For vases used with fresh flowers, use a glass insert to protect the clay from moisture over time.",
  },
  {
    q: "Can I visit the studio?",
    a: "We welcome studio visits by appointment. Use the contact form or email us directly to schedule a visit. We love sharing our process in person!",
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: inquiryTypes[2],
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({ name: "", email: "", inquiryType: inquiryTypes[2], message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <Layout>
      <div className="pt-24 pb-16 md:pt-32 md:pb-24">
        {/* Header */}
        <section className="container mx-auto px-6 mb-16">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <p className="font-handwritten text-xl text-primary mb-2">Get in Touch</p>
              <h1 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-4">
                Let's Shape Something Together
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                Whether you're looking for a custom commission, wholesale partnership, 
                or simply want to say hello — we'd love to hear from you.
              </p>
            </div>
          </ScrollReveal>
        </section>

        {/* Contact Form + Info */}
        <section className="container mx-auto px-6 mb-20 md:mb-28">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form */}
            <ScrollReveal className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      maxLength={100}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      maxLength={255}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry" className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
                    Inquiry Type
                  </label>
                  <select
                    id="inquiry"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  >
                    {inquiryTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    maxLength={1000}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
                    placeholder="Tell us about your project or inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-primary text-primary-foreground px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-primary/90 transition-all duration-300 rounded-sm disabled:opacity-50"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal delay={200} className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <h3 className="font-serif text-xl font-medium text-foreground mb-6">Trust & Connect</h3>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Response Time</p>
                        <p className="text-sm text-muted-foreground">Within 24 hours</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Email</p>
                        <p className="text-sm text-muted-foreground">hello@qbitlogclay.com</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Studio</p>
                        <p className="text-sm text-muted-foreground">42 Pottery Lane, Artisan Quarter<br />Portland, OR 97201</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Instagram className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Social</p>
                        <div className="flex gap-3 text-sm text-muted-foreground">
                          <a href="#" className="hover:text-primary transition-colors">Instagram</a>
                          <span>·</span>
                          <a href="#" className="hover:text-primary transition-colors">Pinterest</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-card py-20 md:py-28">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <div className="text-center mb-12">
                <p className="font-handwritten text-xl text-primary mb-2">Common Questions</p>
                <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground">
                  Frequently Asked
                </h2>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="max-w-2xl mx-auto">
                <Accordion type="single" collapsible className="space-y-3">
                  {faqs.map((faq, i) => (
                    <AccordionItem
                      key={i}
                      value={`faq-${i}`}
                      className="bg-background rounded-xl px-6 border border-border"
                    >
                      <AccordionTrigger className="text-left font-serif text-base font-medium text-foreground hover:text-primary transition-colors py-5 hover:no-underline">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </Layout>
  );
}
