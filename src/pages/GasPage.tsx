import { Zap } from "lucide-react";
import PageNav from "../components/PageNav";

export default function GasPage() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-texture bg-surface">
        <div className="mx-auto max-w-5xl px-6 pt-28 pb-16 md:pt-36 md:pb-20">
          <p className="animate-fade-in-up text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-4">
            Saadus nr. 4
          </p>
          <h1 className="animate-fade-in-up animate-delay-100 font-display text-4xl sm:text-5xl font-bold text-heading mb-3">
            Uttegaas
          </h1>
          <p className="animate-fade-in-up animate-delay-200 text-lg text-muted mb-8">
            Poolkoksgaas
          </p>
          <p className="animate-fade-in-up animate-delay-300 text-lg text-body leading-relaxed max-w-2xl">
            Põlevkivi termilisel lagundamisel tekkiv gaasiline kütus.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-white to-transparent" />
      </section>

      {/* Callout */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="rounded-2xl border border-amber-accent/20 bg-amber-light p-7 md:p-9 flex gap-5">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white shrink-0">
            <Zap size={22} className="text-amber-accent" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-heading mb-2">
              Kõrge kütteväärtus
            </h2>
            <p className="text-body leading-relaxed">
              Kõrge kütteväärtusega, kasutatakse soojus- ja elektrienergia
              tootmiseks.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 pb-16">
        <PageNav currentPath="/gas" />
      </div>
    </div>
  );
}
