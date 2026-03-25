import { Link } from "react-router-dom";
import { ArrowRight, Flame, Lightbulb, Globe } from "lucide-react";
import { sections } from "../sections";

const shortDescriptions: Record<string, string> = {
  ash: "Mineraalaine jääk",
  "semi-coke": "Tahke jääk põlevkivist",
  phenol: "Fenoole sisaldav vesi",
};

const keyPoints = [
  {
    num: "01",
    icon: Flame,
    title: "Energiajulgeoleku tagamine",
  },
  {
    num: "02",
    icon: Lightbulb,
    title: "Tehnoloogiline areng ja säästlik kasutus",
  },
  {
    num: "03",
    icon: Globe,
    title: "Eesti rahvusvaheline kogemus ja eksport",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-texture relative bg-surface overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 pt-32 pb-20 md:pt-40 md:pb-28">
          <p className="animate-fade-in-up text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-6">
            Sissejuhatus
          </p>
          <h1 className="animate-fade-in-up animate-delay-100 font-display text-4xl sm:text-5xl md:text-6xl font-bold text-heading leading-[1.1] mb-8 max-w-3xl">
            Põlevkivi Eesti
            <br />
            <span className="text-amber-accent">energiamajanduses</span>
          </h1>
          <p className="animate-fade-in-up animate-delay-200 text-lg md:text-xl text-body leading-relaxed max-w-2xl">
            Põlevkivi on pikaajaliselt olnud üks tähtsamaid Eesti
            loodusressursse. See mängib olulist rolli elektri- ja
            soojatootmises ning keemiatööstuses.
          </p>
        </div>
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-white to-transparent" />
      </section>

      {/* Key Points */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {keyPoints.map((point, i) => (
            <div
              key={point.num}
              className={`animate-fade-in-up animate-delay-${(i + 1) * 100} group p-6 rounded-2xl border border-border hover:border-amber-accent/30 hover:shadow-lg hover:shadow-amber-accent/5 transition-all duration-300 bg-white`}
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-light mb-5">
                <point.icon size={22} className="text-amber-accent" />
              </div>
              <span className="text-xs text-amber-accent font-medium tracking-wider">
                {point.num}
              </span>
              <h3 className="font-display text-lg font-semibold text-heading mt-1 leading-snug">
                {point.title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* Industry Usage */}
      <section className="bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-4">
              Tööstus
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-heading mb-6">
              Põlevkivi kasutusala
            </h2>
            <p className="text-lg text-body leading-relaxed mb-4">
              Kasutatakse tsemendi tootmises, teede ehituses ja
              keemiatööstuses.
            </p>
            <p className="text-body leading-relaxed text-muted italic">
              Peenkeemia tooteid kasutatakse kosmeetikas (Keune, Schwarzkopf),
              ravimites ja elektroonikas (LCD monitorid).
            </p>
          </div>
        </div>
      </section>

      {/* Section Cards */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
          Sektsioonid
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-heading mb-10">
          Uurige lähemalt
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sections.map((section, index) => (
            <Link
              key={section.id}
              to={section.path}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-white p-7 hover:border-amber-accent/30 hover:shadow-xl hover:shadow-amber-accent/5 transition-all duration-300 ${
                index === sections.length - 1 && sections.length % 2 !== 0
                  ? "md:col-span-2"
                  : ""
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="inline-block text-xs text-amber-accent font-medium tracking-wider mb-3">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-heading mb-1 group-hover:text-amber-accent transition-colors duration-200">
                    {section.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {section.subtitle ?? shortDescriptions[section.id] ?? ""}
                  </p>
                </div>
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-surface group-hover:bg-amber-light transition-colors duration-200 flex-shrink-0 ml-4">
                  <ArrowRight
                    size={18}
                    className="text-muted group-hover:text-amber-accent group-hover:translate-x-0.5 transition-all duration-200"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
