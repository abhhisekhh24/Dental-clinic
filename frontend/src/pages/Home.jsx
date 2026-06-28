import { useEffect } from "react";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  MapPin,
  Phone,
  Clock,
  Star,
  Smile,
  Baby,
  Crown,
  Wrench,
  Stethoscope,
  Activity,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";

const SERVICES = [
  {
    icon: Stethoscope,
    title: "General Dentistry",
    desc: "Comprehensive check-ups, fillings & preventive care for the whole family.",
  },
  {
    icon: Sparkles,
    title: "Scaling & Polishing",
    desc: "Deep cleaning to remove plaque, tartar & surface stains for a brighter smile.",
  },
  {
    icon: Activity,
    title: "Root Canal Therapy",
    desc: "Pain-free single-sitting RCTs using modern rotary endodontics.",
  },
  {
    icon: Crown,
    title: "Crowns & Bridges",
    desc: "Custom porcelain & zirconia restorations crafted for longevity.",
  },
  {
    icon: Wrench,
    title: "Orthodontics & Braces",
    desc: "Metal, ceramic and clear aligners to align your smile with confidence.",
  },
  {
    icon: Baby,
    title: "Pediatric Dentistry",
    desc: "Gentle care that makes children look forward to their dental visits.",
  },
  {
    icon: Smile,
    title: "Cosmetic Dentistry",
    desc: "Veneers, whitening & smile makeovers tailored to your face.",
  },
  {
    icon: ShieldCheck,
    title: "Dental Implants",
    desc: "Permanent tooth replacements that look, feel and function natural.",
  },
];

const REVIEWS = [
  {
    name: "Smita Patnaik",
    role: "Brahmapur",
    text: "Dr. and the entire team made my root canal completely painless. I was nervous walking in, smiling walking out. Highly recommended.",
    rating: 5,
  },
  {
    name: "Ramesh Behera",
    role: "Aska Road",
    text: "Got my son's braces done here. They explained every step patiently. Very professional and the clinic is spotless.",
    rating: 5,
  },
  {
    name: "Lakshmi Rao",
    role: "Berhampur",
    text: "Affordable, honest and skilled. They told me only what I really needed and didn't push any extras. Will keep coming back.",
    rating: 5,
  },
];

const TEAM = [
  {
    name: "Dr. Anand Mishra",
    role: "BDS, MDS · Chief Dentist",
    img: "https://images.pexels.com/photos/4270090/pexels-photo-4270090.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    name: "Dr. Priya Sahu",
    role: "BDS · Orthodontist",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Dr. Rakesh Patnaik",
    role: "BDS, MDS · Implantologist",
    img: "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Home() {
  useEffect(() => {
    document.title = "Janata Dental Clinic · Brahmapur, Odisha";
  }, []);

  return (
    <div className="bg-beige-light text-ink">
      <Navbar />

      {/* HERO */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sage/10 border border-sage/20 text-sage text-xs uppercase tracking-[0.25em] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
              Now accepting new patients
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight font-semibold mt-6 text-ink">
              Smiles that feel
              <br />
              <span className="italic text-sage">like home.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-stone leading-relaxed">
              At Janata Dental Clinic, Brahmapur, we blend modern dentistry with old-school
              warmth. Painless treatments, transparent pricing, and a team that listens —
              for the whole family.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                data-testid="hero-book-cta"
                href="#booking"
                className="rounded-full bg-sage hover:bg-sage-dark text-beige-light px-8 py-4 font-medium hover:-translate-y-0.5 transition-all flex items-center gap-2"
              >
                Book an Appointment <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                data-testid="hero-call-cta"
                href="tel:+918109389054"
                className="rounded-full border border-sage text-sage hover:bg-sage/5 px-8 py-4 font-medium transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4" strokeWidth={1.5} /> 081093 89054
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 max-w-lg">
              <div>
                <div className="font-display text-4xl text-sage font-semibold">12+</div>
                <div className="text-xs uppercase tracking-[0.18em] text-stone mt-1">
                  Years of Care
                </div>
              </div>
              <div>
                <div className="font-display text-4xl text-sage font-semibold">8K+</div>
                <div className="text-xs uppercase tracking-[0.18em] text-stone mt-1">
                  Happy Smiles
                </div>
              </div>
              <div>
                <div className="font-display text-4xl text-sage font-semibold">4.9★</div>
                <div className="text-xs uppercase tracking-[0.18em] text-stone mt-1">
                  Google Rating
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl border border-bone shadow-[0_20px_60px_rgba(74,107,83,0.15)]">
              <img
                src="https://images.pexels.com/photos/5355921/pexels-photo-5355921.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700"
                alt="Janata Dental Clinic"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div className="hidden lg:flex absolute -bottom-6 -left-6 bg-white border border-bone rounded-2xl p-5 shadow-[0_10px_40px_rgba(74,107,83,0.1)] items-center gap-4">
              <HeartHandshake className="w-8 h-8 text-terracotta" strokeWidth={1.5} />
              <div>
                <div className="font-display text-lg font-semibold text-ink">
                  Pain-free promise
                </div>
                <div className="text-xs text-stone">Modern, gentle techniques</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 lg:py-32 bg-beige">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.25em] text-sage font-semibold">
              What we do
            </div>
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight font-semibold mt-4 text-ink">
              Complete dental care, under one warm roof.
            </h2>
            <p className="mt-5 text-stone leading-relaxed">
              From routine cleanings to advanced implants — every treatment is
              done in-house, by our specialist team, with sterilized
              international-grade tools.
            </p>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  data-testid={`service-card-${s.title.replace(/\s+/g, "-").toLowerCase()}`}
                  className="bg-white border border-bone rounded-3xl p-7 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(74,107,83,0.08)] hover:border-sage/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-sage/10 grid place-items-center">
                    <Icon className="w-5 h-5 text-sage" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-2xl font-semibold mt-5 text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-stone leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-3xl overflow-hidden border border-bone">
                <img
                  src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=600&q=80"
                  alt="Modern dental tools"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-3xl overflow-hidden border border-bone mt-10">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80"
                  alt="Dental check-up"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="text-xs uppercase tracking-[0.25em] text-sage font-semibold">
              About the clinic
            </div>
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight font-semibold mt-4 text-ink">
              Honest dentistry, rooted in Brahmapur.
            </h2>
            <p className="mt-6 text-stone leading-relaxed">
              Janata Dental Clinic has been serving the families of Brahmapur and
              surrounding villages for over a decade. We built this clinic on a simple
              idea — dental care should be honest, painless, and within reach.
            </p>
            <p className="mt-4 text-stone leading-relaxed">
              From the moment you walk in, you'll find a calm, hygienic space designed
              to put you at ease. Our specialists explain every option in your language,
              quote you a fair price up-front, and never recommend a procedure you don't
              need.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-5">
              {[
                "Autoclave sterilization for every tool",
                "Digital X-rays with low radiation",
                "Single-sitting root canals available",
                "Transparent, written price quotes",
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-sage/10 grid place-items-center flex-none mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-sage" strokeWidth={2} />
                  </div>
                  <span className="text-sm text-ink">{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" className="py-24 lg:py-32 bg-beige">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
            <div className="max-w-xl">
              <div className="text-xs uppercase tracking-[0.25em] text-sage font-semibold">
                Meet the team
              </div>
              <h2 className="font-display text-4xl sm:text-5xl tracking-tight font-semibold mt-4 text-ink">
                The people behind your smile.
              </h2>
            </div>
            <p className="text-stone max-w-sm">
              A small, specialist team that genuinely cares — not a factory floor.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM.map((m) => (
              <div
                key={m.name}
                data-testid={`team-card-${m.name.replace(/\s+/g, "-").toLowerCase()}`}
                className="group"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-t-full rounded-b-3xl border border-bone">
                  <img
                    src={m.img}
                    alt={m.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="mt-5 px-2">
                  <div className="font-display text-2xl font-semibold text-ink">
                    {m.name}
                  </div>
                  <div className="text-xs uppercase tracking-[0.18em] text-sage mt-1">
                    {m.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs uppercase tracking-[0.25em] text-sage font-semibold">
              From our patients
            </div>
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight font-semibold mt-4 text-ink">
              Real stories, real smiles.
            </h2>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <div
                key={i}
                data-testid={`review-card-${i}`}
                className="bg-white border border-bone rounded-3xl p-8 flex flex-col"
              >
                <div className="flex gap-1">
                  {Array.from({ length: r.rating }).map((_, k) => (
                    <Star
                      key={k}
                      className="w-4 h-4 fill-terracotta text-terracotta"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <p className="mt-5 font-display text-xl leading-snug text-ink italic">
                  “{r.text}”
                </p>
                <div className="mt-auto pt-6 border-t border-bone/60 mt-6">
                  <div className="font-semibold text-ink">{r.name}</div>
                  <div className="text-xs text-stone">{r.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING + CONTACT */}
      <section id="booking" className="py-24 lg:py-32 bg-beige">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="text-xs uppercase tracking-[0.25em] text-sage font-semibold">
              Book a visit
            </div>
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight font-semibold mt-4 text-ink">
              Reserve a chair —
              <br />
              <span className="italic text-sage">we'll take it from here.</span>
            </h2>
            <p className="mt-5 text-stone leading-relaxed">
              Tell us when and what — we'll call you back within a few hours to
              confirm. Walk-ins welcome too.
            </p>

            <div id="contact" className="mt-10 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-sage/10 grid place-items-center flex-none">
                  <MapPin className="w-4 h-4 text-sage" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-stone">Address</div>
                  <div className="text-ink mt-1">
                    Military line Main road, Baidiya Nath Pur,
                    <br />
                    Brahmapur, Odisha 760001
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-sage/10 grid place-items-center flex-none">
                  <Phone className="w-4 h-4 text-sage" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-stone">Call us</div>
                  <a
                    href="tel:+918109389054"
                    data-testid="contact-phone"
                    className="text-ink mt-1 block hover:text-sage"
                  >
                    081093 89054
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-sage/10 grid place-items-center flex-none">
                  <Clock className="w-4 h-4 text-sage" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-stone">Hours</div>
                  <div className="text-ink mt-1">
                    Mon – Sat · 9:00 AM – 2:00 PM &amp; 5:00 PM – 9:00 PM
                  </div>
                </div>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Janata+Dental+Clinic+Brahmapur+Odisha"
              target="_blank"
              rel="noreferrer"
              data-testid="contact-map-link"
              className="inline-flex items-center gap-2 mt-8 text-sm text-sage hover:text-sage-dark"
            >
              View on Google Maps <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-bone rounded-3xl p-8 lg:p-10 shadow-[0_10px_40px_rgba(74,107,83,0.06)]">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
