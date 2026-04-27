import { Building, Route, Mountain, Layers } from "lucide-react";
import PageNav from "../components/PageNav";
import Reveal from "../components/Reveal";

const usages = [
  { icon: Building, label: "Ehitusmaterjalide tootmine" },
  { icon: Route, label: "Teedeehitus" },
  { icon: Layers, label: "Pinnase stabiliseerimine" },
  { icon: Mountain, label: "Kaevandusalade korrastamine" },
];

export default function AshPage() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-texture relative bg-surface overflow-hidden">
        <div
          aria-hidden
          className="gradient-drift pointer-events-none absolute -top-32 -right-24 w-105 h-105 rounded-full bg-amber-light blur-3xl opacity-50"
        />
        <div className="relative mx-auto max-w-5xl px-6 pt-28 pb-16 md:pt-36 md:pb-20">
          <p className="animate-fade-in-up text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-4">
            Saadus nr. 2
          </p>
          <h1 className="animate-fade-in-up animate-delay-100 font-display text-4xl sm:text-5xl font-bold text-heading mb-8">
            Tuhk
          </h1>
          <p className="animate-fade-in-up animate-delay-200 text-lg text-body leading-relaxed max-w-2xl">
            Põlevkivi töötlemisel tekkiv tahke jääk. Kuigi seda peetakse sageli
            jääkproduktiks, on tuhal mitmeid praktilisi kasutusvõimalusi —
            taaskasutamine aitab vähendada keskkonnamõju.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-white to-transparent" />
      </section>

      {/* Usage */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
            Rakendused
          </p>
          <h2 className="font-display text-3xl font-bold text-heading mb-8">
            Kasutusalad
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {usages.map(({ icon: Icon, label }, i) => (
            <Reveal key={label} delay={i * 80}>
              <div className="lift group flex items-center gap-5 p-5 rounded-2xl border border-border bg-white hover:border-amber-accent/30 hover:shadow-lg hover:shadow-amber-accent/5 h-full">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-light group-hover:bg-amber-accent transition-colors duration-300 icon-pop">
                  <Icon
                    size={22}
                    className="text-amber-accent group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <span className="font-medium text-heading">{label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 pb-16">
        <PageNav currentPath="/ash" />
      </div>
    </div>
  );
}
