import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "team", label: "Team" },
  { id: "testimonials", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-beige-light/80 border-b border-bone/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        <button
          onClick={() => scrollTo("home")}
          data-testid="nav-brand"
          className="flex items-center gap-3"
        >
          <span className="w-10 h-10 rounded-full bg-sage text-beige-light grid place-items-center font-display text-xl font-bold">
            J
          </span>
          <div className="text-left leading-tight">
            <div className="font-display text-lg font-semibold text-ink">
              Janata Dental
            </div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-sage font-medium">
              Brahmapur · Odisha
            </div>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-${l.id}-link`}
              onClick={() => scrollTo(l.id)}
              className="text-sm text-stone hover:text-sage transition-colors font-medium"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+918109389054"
            data-testid="nav-phone-link"
            className="hidden lg:flex items-center gap-2 text-sm text-stone hover:text-sage"
          >
            <Phone className="w-4 h-4" strokeWidth={1.5} />
            081093 89054
          </a>
          <button
            data-testid="nav-book-cta"
            onClick={() => scrollTo("booking")}
            className="rounded-full bg-sage text-beige-light px-6 py-2.5 text-sm font-medium hover:bg-sage-dark hover:-translate-y-0.5 transition-all"
          >
            Book Visit
          </button>
        </div>

        <button
          data-testid="nav-mobile-toggle"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden p-2 text-ink"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-beige-light border-t border-bone">
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <button
                key={l.id}
                data-testid={`nav-mobile-${l.id}-link`}
                onClick={() => scrollTo(l.id)}
                className="text-left text-base text-ink hover:text-sage"
              >
                {l.label}
              </button>
            ))}
            <button
              data-testid="nav-mobile-book-cta"
              onClick={() => scrollTo("booking")}
              className="mt-2 rounded-full bg-sage text-beige-light px-6 py-3 text-sm font-medium"
            >
              Book Visit
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
