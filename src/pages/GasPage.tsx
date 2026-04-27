import { Zap, Flame, Recycle, Building2 } from "lucide-react";
import PageNav from "../components/PageNav";
import Reveal from "../components/Reveal";

const benefits = [
  {
    icon: Building2,
    title: "Kohapealne kasutus",
    text: "Suurim eelis on see, et uttegaasi saab kasutada kohapeal energiaallikana.",
  },
  {
    icon: Flame,
    title: "Katlad ja turbiinid",
    text: "Põletatakse kateldes ja turbiinides, et toota elektrit ja soojust.",
  },
  {
    icon: Recycle,
    title: "Vähem jäätmeid",
    text: "Töötlemise kõrvalprodukti kasutamine vähendab jäätmete hulka ja tõstab tõhusust.",
  },
];

export default function GasPage() {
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
            Saadus nr. 4
          </p>
          <h1 className="animate-fade-in-up animate-delay-100 font-display text-4xl sm:text-5xl font-bold text-heading mb-3">
            Uttegaas
          </h1>
          <p className="animate-fade-in-up animate-delay-200 text-lg text-muted mb-8">
            Poolkoksgaas
          </p>
          <p className="animate-fade-in-up animate-delay-300 text-lg text-body leading-relaxed max-w-2xl">
            Uttegaas on gaasiline produkt, mis tekib põlevkivi termilisel
            töötlemisel. See sisaldab mitmesuguseid põlevaid gaase ning seda
            kasutatakse peamiselt energia tootmiseks.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-white to-transparent" />
      </section>

      {/* Callout */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <Reveal variant="scale">
          <div className="rounded-2xl border border-amber-accent/20 bg-amber-light p-7 md:p-9 flex gap-5">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white shrink-0 float-soft">
              <Zap size={22} className="text-amber-accent" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-heading mb-2">
                Kõrge kütteväärtus
              </h2>
              <p className="text-body leading-relaxed">
                Sageli kasutatakse uttegaasi koos teiste kütustega, et muuta
                tootmisprotsess efektiivsemaks. See aitab toota nii elektri-
                kui soojusenergiat.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Benefits */}
      <section className="bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
              Eelised
            </p>
            <h2 className="font-display text-3xl font-bold text-heading mb-8">
              Roll põlevkivi töötlemises
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {benefits.map((benefit, i) => (
              <Reveal key={benefit.title} delay={i * 100}>
                <div className="lift group rounded-2xl border border-border bg-white p-6 hover:border-amber-accent/30 hover:shadow-xl hover:shadow-amber-accent/5 h-full">
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-amber-light mb-4 icon-pop">
                    <benefit.icon size={20} className="text-amber-accent" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-heading mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-body leading-relaxed">
                    {benefit.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 pb-16 pt-16 md:pt-20">
        <PageNav currentPath="/gas" />
      </div>
    </div>
  );
}
