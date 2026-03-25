import { Check, Ship, FlaskConical, Factory, Construction } from "lucide-react";
import PageNav from "../components/PageNav";

const properties = ["Tumepruun värv", "Tugev iseloomulik lõhn"];
const advantages = [
  "Väiksem viskoossus võrreldes naftaga",
  "Madalam väävlisisaldus",
  "Madal hangumispunkt",
];
const usages = [
  { icon: Ship, label: "Laevakütuste lisand" },
  { icon: FlaskConical, label: "Keemiatööstuse tooraine" },
  { icon: Factory, label: "Katlad ja tööstusahjud" },
  { icon: Construction, label: "Kuivatid ja asfaltitehased" },
];

export default function OilPage() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-texture bg-surface">
        <div className="mx-auto max-w-5xl px-6 pt-28 pb-16 md:pt-36 md:pb-20">
          <p className="animate-fade-in-up text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-4">
            Saadus nr. 1
          </p>
          <h1 className="animate-fade-in-up animate-delay-100 font-display text-4xl sm:text-5xl font-bold text-heading mb-3">
            Põlevkiviõli
          </h1>
          <p className="animate-fade-in-up animate-delay-200 text-lg text-muted mb-8">
            Vedelkütus põlevkivist
          </p>
          <p className="animate-fade-in-up animate-delay-300 text-lg text-body leading-relaxed max-w-2xl">
            Põlevkivi kuumutatakse orgaanilise osa lagundamiseks, aurud
            jahutatakse ja muudetakse vedelikuks.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-white to-transparent" />
      </section>

      {/* Properties & Advantages */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-white p-7">
            <h2 className="font-display text-xl font-semibold text-heading mb-5">
              Omadused
            </h2>
            <ul className="space-y-3">
              {properties.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-amber-light shrink-0 mt-0.5">
                    <Check size={14} className="text-amber-accent" />
                  </div>
                  <span className="text-body">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-border">
              <span className="text-sm text-muted">Tootja</span>
              <p className="font-display font-semibold text-heading mt-1">
                Viru Keemia Grupp (VKG)
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-7">
            <h2 className="font-display text-xl font-semibold text-heading mb-5">
              Eelised
            </h2>
            <ul className="space-y-3">
              {advantages.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-amber-light shrink-0 mt-0.5">
                    <Check size={14} className="text-amber-accent" />
                  </div>
                  <span className="text-body">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Usage */}
      <section className="bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
            Rakendused
          </p>
          <h2 className="font-display text-3xl font-bold text-heading mb-8">
            Kasutusalad
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {usages.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="group flex items-center gap-5 p-5 rounded-2xl border border-border bg-white hover:border-amber-accent/30 hover:shadow-lg hover:shadow-amber-accent/5 transition-all duration-300"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-light group-hover:bg-amber-accent transition-colors duration-300">
                  <Icon size={22} className="text-amber-accent group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="font-medium text-heading">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nav */}
      <div className="mx-auto max-w-5xl px-6 pb-16">
        <PageNav currentPath="/oil" />
      </div>
    </div>
  );
}
