import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/collection", label: "Collection" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isHome ? "bg-transparent" : "bg-background/95 backdrop-blur-sm border-b border-border"
        }`}
      >
        <nav className="container mx-auto flex items-center justify-between px-6 py-5">
          <Link to="/" className="font-serif text-2xl font-semibold tracking-wide text-foreground">
            qbitlog<span className="text-primary"> </span>clay
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`text-sm tracking-widest uppercase transition-colors duration-200 hover:text-primary ${
                    location.pathname === link.to
                      ? "text-primary font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-foreground"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-background/98 backdrop-blur-md border-b border-border">
            <ul className="flex flex-col items-center gap-6 py-8">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`text-sm tracking-widest uppercase transition-colors duration-200 hover:text-primary ${
                      location.pathname === link.to
                        ? "text-primary font-medium"
                        : "text-muted-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="font-serif text-xl mb-4">qbitlog<span className="text-primary"> </span>clay</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Sculpting the earth for modern living. Each piece is handmade with intention, 
                shaped by time, fire, and touch.
              </p>
            </div>
            <div>
              <h4 className="font-sans text-sm tracking-widest uppercase mb-4 text-muted-foreground">Explore</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-sans text-sm tracking-widest uppercase mb-4 text-muted-foreground">Connect</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#" className="text-foreground hover:text-primary transition-colors duration-200">Instagram</a>
                </li>
                <li>
                  <a href="#" className="text-foreground hover:text-primary transition-colors duration-200">Pinterest</a>
                </li>
                <li>
                  <a href="mailto:hello@qbitlogclay.com" className="text-foreground hover:text-primary transition-colors duration-200">
                    hello@qbitlogclay.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-12 pt-8 text-center">
            <p className="text-xs text-muted-foreground tracking-wide">
              © 2026 qbitlog clay — Handmade with earth, fire &amp; intention
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
