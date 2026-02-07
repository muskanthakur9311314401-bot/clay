import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import { products, type Product } from "@/data/products";
import { ArrowRight } from "lucide-react";

const moodFilters = [
  { value: "all", label: "All Moods" },
  { value: "minimalist", label: "Minimalist" },
  { value: "raw", label: "Raw" },
  { value: "bold", label: "Bold" },
];

const categoryFilters = [
  { value: "all", label: "All" },
  { value: "vases", label: "Vases" },
  { value: "wall-art", label: "Wall Art" },
  { value: "sculptural", label: "Sculptural" },
];

export default function Products() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [selectedMood, setSelectedMood] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filtered = products.filter((p) => {
    const moodMatch = selectedMood === "all" || p.mood === selectedMood;
    const catMatch = selectedCategory === "all" || p.category === selectedCategory;
    return moodMatch && catMatch;
  });

  return (
    <Layout>
      <div className="pt-24 pb-16 md:pt-32 md:pb-24">
        {/* Header */}
        <div className="container mx-auto px-6 mb-12">
          <ScrollReveal>
            <p className="font-handwritten text-xl text-primary mb-2">The Collection</p>
            <h1 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-4">
              Every Piece, One of a Kind
            </h1>
            <p className="text-muted-foreground max-w-xl">
              Browse our handmade clay creations. Filter by mood to find pieces that resonate 
              with your space and spirit.
            </p>
          </ScrollReveal>
        </div>

        {/* Filters */}
        <div className="container mx-auto px-6 mb-12">
          <ScrollReveal delay={100}>
            <div className="flex flex-col sm:flex-row gap-6">
              <div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">Category</p>
                <div className="flex flex-wrap gap-2">
                  {categoryFilters.map((f) => (
                    <button
                      key={f.value}
                      onClick={() => setSelectedCategory(f.value)}
                      className={`px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                        selectedCategory === f.value
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-secondary"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">Filter by Mood</p>
                <div className="flex flex-wrap gap-2">
                  {moodFilters.map((f) => (
                    <button
                      key={f.value}
                      onClick={() => setSelectedMood(f.value)}
                      className={`px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                        selectedMood === f.value
                          ? "bg-accent text-accent-foreground"
                          : "bg-muted text-muted-foreground hover:bg-secondary"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Product Grid */}
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filtered.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 80}>
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="group block text-left w-full"
                >
                  <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-serif text-lg font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                        {product.name}
                      </h3>
                      <p className="text-xs text-muted-foreground tracking-wider uppercase mt-1">
                        {product.category.replace("-", " ")}
                      </p>
                    </div>
                    <p className="font-serif text-lg text-foreground">${product.price}</p>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No pieces match this filter combination.</p>
            </div>
          )}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-background rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-elevated animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              <div className="aspect-square md:aspect-auto">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <p className="font-handwritten text-lg text-primary mb-1">
                  {selectedProduct.mood} · {selectedProduct.category.replace("-", " ")}
                </p>
                <h2 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-2">
                  {selectedProduct.name}
                </h2>
                <p className="font-serif text-2xl text-primary mb-6">${selectedProduct.price}</p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {selectedProduct.description}
                </p>

                {/* Material Story */}
                <div className="border-t border-border pt-6 mb-6">
                  <h4 className="text-xs tracking-widest uppercase text-muted-foreground mb-3">Material Story</h4>
                  <p className="text-sm text-foreground">{selectedProduct.material}</p>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                  <div>
                    <p className="text-muted-foreground text-xs tracking-wider uppercase mb-1">Dimensions</p>
                    <p className="text-foreground">{selectedProduct.dimensions}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs tracking-wider uppercase mb-1">Weight</p>
                    <p className="text-foreground">{selectedProduct.weight}</p>
                  </div>
                </div>

                {/* Care */}
                <div className="bg-muted rounded-lg p-4 mb-6">
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Care Instructions</p>
                  <p className="text-sm text-foreground">Dust with a soft dry cloth. Avoid prolonged contact with water.</p>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm tracking-widest uppercase font-medium hover:bg-primary/90 transition-all duration-300 rounded-sm group"
                  onClick={() => setSelectedProduct(null)}
                >
                  Inquire About This Piece
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <button
                  onClick={() => setSelectedProduct(null)}
                  className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
