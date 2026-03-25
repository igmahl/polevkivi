import { Check } from "lucide-react";
import PageNav from "../components/PageNav";

const usages = ["Ehitusmaterjalid", "Põllumaade parendamine", "Teede aluskihid"];

export default function AshPage() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-texture bg-surface">
        <div className="mx-auto max-w-5xl px-6 pt-28 pb-16 md:pt-36 md:pb-20">
          <p className="animate-fade-in-up text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-4">
            Saadus nr. 2
          </p>
          <h1 className="animate-fade-in-up animate-delay-100 font-display text-4xl sm:text-5xl font-bold text-heading mb-8">
            Tuhk
          </h1>
          <p className="animate-fade-in-up animate-delay-200 text-lg text-body leading-relaxed max-w-2xl">
            Tekib põlevkivi põletamisel elektrijaamades mineraalainetest.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-white to-transparent" />
      </section>

      {/* Usage */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
          Rakendused
        </p>
        <h2 className="font-display text-3xl font-bold text-heading mb-8">
          Kasutusalad
        </h2>
        <div className="space-y-4">
          {usages.map((item) => (
            <div
              key={item}
              className="flex items-center gap-4 p-5 rounded-2xl border border-border bg-white"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-light shrink-0">
                <Check size={18} className="text-amber-accent" />
              </div>
              <span className="font-medium text-heading">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 pb-16">
        <PageNav currentPath="/ash" />
      </div>
    </div>
  );
}
