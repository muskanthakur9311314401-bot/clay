import { Link } from "react-router-dom";
import heroClay from "@/assets/hero-clay.jpg";
import categoryVases from "@/assets/category-vases.jpg";
import categoryWallart from "@/assets/category-wallart.jpg";
import categorySculpture from "@/assets/category-sculpture.jpg";
import clayTexture from "@/assets/clay-texture.jpg";
import ScrollReveal from "@/components/ScrollReveal";
import Layout from "@/components/Layout";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Vases",
    description: "Vessels that breathe life into any space",
    image: categoryVases,
    link: "/collection?category=vases",
  },
  {
    title: "Wall Art",
    description: "Sculptural reliefs for living walls",
    image: categoryWallart,
    link: "/collection?category=wall-art",
  },
  {
    title: "Sculptural Objects",
    description: "Abstract forms for contemplation",
    image: categorySculpture,
    link: "/collection?category=sculptural",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* SEO */}
      <title>Terra.Studio — Handmade Clay Decor for Modern Living</title>
      <meta
        name="description"
        content="Discover artisanal handmade clay vases, wall art, and sculptural objects. Each piece is sculpted by hand and fired in our studio."
      />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroClay}
            alt="Artisan hands shaping clay on a potter's wheel"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-foreground/40" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-3xl">
          <p
            className="font-handwritten text-xl md:text-2xl text-primary-foreground/80 mb-4 animate-fade-in"
            style={{ animationDelay: "200ms" }}
          >
            Handcrafted with intention
          </p>
          <h1
            className="font-serif text-4xl sm:text-5xl md:text-7xl font-semibold text-primary-foreground leading-tight mb-6 animate-fade-in"
            style={{ animationDelay: "400ms" }}
          >
            Sculpting the Earth
            <br />
            for Modern Living
          </h1>
          <div
            className="animate-fade-in"
            style={{ animationDelay: "700ms" }}
          >
            <Link
              to="/collection"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-primary/90 transition-all duration-300 rounded-sm group"
            >
              Explore the Collection
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in" style={{ animationDelay: "1200ms" }}>
          <div className="w-px h-12 bg-primary-foreground/40 mx-auto mb-2" />
          <p className="text-primary-foreground/50 text-xs tracking-widest uppercase">Scroll</p>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 md:py-32 px-6">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="font-handwritten text-xl text-primary mb-2">Our Collections</p>
              <h2 className="font-serif text-3xl md:text-5xl font-medium text-foreground">
                Three Expressions of Earth
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.title} delay={i * 150}>
                <Link to={cat.link} className="group block">
                  <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-5">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl font-medium text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                    {cat.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{cat.description}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <div className="relative">
                <div className="rounded-[2rem] overflow-hidden aspect-square">
                  <img
                    src={clayTexture}
                    alt="Close-up of raw clay texture showing fingerprints and organic grain patterns"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-primary/10 -z-10" />
                <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-accent/10 -z-10" />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="max-w-lg">
                <p className="font-handwritten text-xl text-primary mb-3">Our Philosophy</p>
                <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6 leading-snug">
                  48 Hours of Patience,
                  <br />
                  A Lifetime of Beauty
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Every piece begins as a raw lump of locally-sourced clay, shaped by hands that understand 
                    the material's language. Our slow-fire process takes 48 hours — first a bisque firing at 
                    900°C, then a final glaze firing at 1260°C.
                  </p>
                  <p>
                    This isn't efficiency. It's respect. The slow cooling reveals surfaces that carry the 
                    memory of flame — each crack, each gradient, each subtle shift in color telling a 
                    story no machine could write.
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-8">
                  <div>
                    <p className="font-serif text-3xl font-medium text-primary">48h</p>
                    <p className="text-xs tracking-widest uppercase text-muted-foreground mt-1">Slow Fire</p>
                  </div>
                  <div className="w-px h-12 bg-border" />
                  <div>
                    <p className="font-serif text-3xl font-medium text-primary">100%</p>
                    <p className="text-xs tracking-widest uppercase text-muted-foreground mt-1">Handmade</p>
                  </div>
                  <div className="w-px h-12 bg-border" />
                  <div>
                    <p className="font-serif text-3xl font-medium text-primary">0</p>
                    <p className="text-xs tracking-widest uppercase text-muted-foreground mt-1">Plastic Used</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6">
        <div className="container mx-auto text-center">
          <ScrollReveal>
            <p className="font-handwritten text-xl text-primary mb-3">Ready to discover?</p>
            <h2 className="font-serif text-3xl md:text-5xl font-medium text-foreground mb-8 max-w-2xl mx-auto">
              Each Piece Carries a Story.
              <br />
              Find Yours.
            </h2>
            <Link
              to="/collection"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-primary/90 transition-all duration-300 rounded-sm group"
            >
              View All Pieces
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
