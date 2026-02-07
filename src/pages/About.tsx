import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import studioImg from "@/assets/studio.jpg";
import clayTexture from "@/assets/clay-texture.jpg";
import heroImg from "@/assets/hero-clay.jpg";
import { Leaf, Flame, Package } from "lucide-react";

export default function About() {
  return (
    <Layout>
      <div className="pt-24 pb-16 md:pt-32 md:pb-24">
        {/* Hero */}
        <section className="container mx-auto px-6 mb-20 md:mb-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <div>
                <p className="font-handwritten text-xl text-primary mb-2">The Artisan</p>
                <h1 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-6 leading-tight">
                  From Corporate Halls
                  <br />
                  to the Potter's Wheel
                </h1>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Terra.Studio was born from a decade-long calling that finally became too loud to ignore. 
                    After 15 years in architecture, our founder traded blueprints for clay, discovering that 
                    the most meaningful structures aren't buildings — they're the vessels we hold daily.
                  </p>
                  <p>
                    What began as weekend therapy at a local ceramics class became a deep study of 
                    <em> Material Intelligence</em> — learning to listen to what the clay wants to become, 
                    rather than forcing it into predetermined shapes.
                  </p>
                  <p>
                    Today, every piece is an expression of this dialogue between maker and material. 
                    No two are alike, because no two conversations are ever the same.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="relative">
                <div className="rounded-[2rem] overflow-hidden">
                  <img
                    src={heroImg}
                    alt="Artisan hands working with clay on a potter's wheel"
                    className="w-full h-auto object-cover aspect-[4/5]"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground px-6 py-4 rounded-xl shadow-organic">
                  <p className="font-handwritten text-2xl">Est. 2019</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Sustainability */}
        <section className="bg-card py-20 md:py-28">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <div className="text-center mb-16">
                <p className="font-handwritten text-xl text-primary mb-2">Our Commitment</p>
                <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground">
                  Rooted in Responsibility
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Leaf,
                  title: "Locally Sourced Clay",
                  desc: "All our clay is sourced from local quarries within 50 miles of the studio, reducing transport emissions and supporting regional suppliers.",
                },
                {
                  icon: Flame,
                  title: "Eco-Friendly Kiln",
                  desc: "Our electric kiln runs on 100% renewable energy. The slow-fire process is optimized to minimize energy waste while maximizing quality.",
                },
                {
                  icon: Package,
                  title: "Zero Plastic Packaging",
                  desc: "Every order ships in recycled cardboard, cushioned with biodegradable wool padding. No plastic, no foam, no compromise.",
                },
              ].map((item, i) => (
                <ScrollReveal key={item.title} delay={i * 120}>
                  <div className="text-center p-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-5">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-xl font-medium text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Studio Gallery */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-6">
            <ScrollReveal>
              <div className="text-center mb-12">
                <p className="font-handwritten text-xl text-primary mb-2">The Workshop</p>
                <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground">
                  Where Earth Meets Fire
                </h2>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                  <img
                    src={studioImg}
                    alt="Terra.Studio ceramic workshop interior"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                  <img
                    src={clayTexture}
                    alt="Close-up of raw clay texture with fingerprint impressions"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </Layout>
  );
}
