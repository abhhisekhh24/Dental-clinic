import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-beige-light" data-testid="site-footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-5xl sm:text-6xl leading-none tracking-tight">
              Janata
              <br />
              <span className="text-terracotta">Dental Clinic</span>
            </h3>
            <p className="mt-6 max-w-md text-bone/80 leading-relaxed font-sans text-sm">
              Caring smiles in the heart of Brahmapur since years. Modern
              dentistry rooted in old-school warmth.
            </p>
          </div>

          <div className="lg:col-span-3">
            <div className="text-xs uppercase tracking-[0.25em] text-terracotta mb-4">
              Visit
            </div>
            <div className="flex items-start gap-3 text-bone/90 text-sm leading-relaxed">
              <MapPin className="w-4 h-4 mt-1 flex-none" strokeWidth={1.5} />
              <span>
                Military line Main road,
                <br />
                Baidiya Nath Pur, Brahmapur,
                <br />
                Odisha 760001
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="text-xs uppercase tracking-[0.25em] text-terracotta mb-4">
              Reach
            </div>
            <a
              href="tel:+918109389054"
              data-testid="footer-phone"
              className="flex items-center gap-2 text-bone/90 hover:text-white text-sm mb-2"
            >
              <Phone className="w-4 h-4" strokeWidth={1.5} /> 081093 89054
            </a>
            <a
              href="mailto:hello@janatadental.com"
              className="flex items-center gap-2 text-bone/90 hover:text-white text-sm"
            >
              <Mail className="w-4 h-4" strokeWidth={1.5} /> hello@janatadental.com
            </a>
          </div>

          <div className="lg:col-span-2">
            <div className="text-xs uppercase tracking-[0.25em] text-terracotta mb-4">
              Hours
            </div>
            <div className="flex items-start gap-2 text-bone/90 text-sm leading-relaxed">
              <Clock className="w-4 h-4 mt-1 flex-none" strokeWidth={1.5} />
              <span>
                Mon – Sat
                <br />
                9:00 AM – 2:00 PM
                <br />
                5:00 PM – 9:00 PM
              </span>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-bone/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-bone/60">
          <p>© {new Date().getFullYear()} Janata Dental Clinic. All rights reserved.</p>
          <Link
            to="/admin/login"
            data-testid="footer-admin-link"
            className="hover:text-white transition-colors"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
