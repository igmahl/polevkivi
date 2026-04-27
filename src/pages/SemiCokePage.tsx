import { AlertTriangle, Package, Flame } from "lucide-react";
import PageNav from "../components/PageNav";
import Reveal from "../components/Reveal";

const usages = [
  {
    icon: Package,
    title: "Täitematerjal",
    text: "Poolkoksi saab kasutada erinevates ehitus- ja taastusprojektides täitematerjalina.",
  },
  {
    icon: Flame,
    title: "Kütusena",
    text: "Mõningatel juhtudel saab poolkoksi kasutada ka kütusena, kuna sisaldab veel orgaanilist ainet.",
  },
];

export default function SemiCokePage() {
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
            Saadus nr. 3
          </p>
          <h1 className="animate-fade-in-up animate-delay-100 font-display text-4xl sm:text-5xl font-bold text-heading mb-8">
            Poolkoks
          </h1>
          <p className="animate-fade-in-up animate-delay-200 text-lg text-body leading-relaxed max-w-2xl">
            Osaliselt lagunenud põlevkivi jääk, mis tekib termilise töötlemise
            käigus. Sisaldab nii orgaanilist kui mineraalainet.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-white to-transparent" />
      </section>

      {/* Callout */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <Reveal variant="scale">
          <div className="rounded-2xl border border-amber-accent/20 bg-amber-light p-7 md:p-9 flex gap-5">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white shrink-0 float-soft">
              <AlertTriangle size={22} className="text-amber-accent" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-heading mb-2">
                Keskkonnamõju ja taaskasutus
              </h2>
              <p className="text-body leading-relaxed">
                Suur osa poolkoksist ladestatakse prügilatesse. Jääkide
                taaskasutamine aitab vähendada keskkonnamõju ja muuta
                tootmisprotsessi jätkusuutlikumaks.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Uses */}
      <section className="bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
              Rakendused
            </p>
            <h2 className="font-display text-3xl font-bold text-heading mb-8">
              Kasutusvõimalused
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {usages.map((u, i) => (
              <Reveal key={u.title} delay={i * 110}>
                <div className="lift group rounded-2xl border border-border bg-white p-7 hover:border-amber-accent/30 hover:shadow-xl hover:shadow-amber-accent/5 h-full">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-light mb-5 icon-pop">
                    <u.icon size={22} className="text-amber-accent" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-heading mb-2">
                    {u.title}
                  </h3>
                  <p className="text-body leading-relaxed">{u.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 pb-16 pt-16 md:pt-20">
        <PageNav currentPath="/semi-coke" />
      </div>
    </div>
  );
}
