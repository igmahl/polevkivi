import {
  Check,
  Ship,
  FlaskConical,
  Factory,
  Construction,
  Fuel,
  Plane,
  Droplet,
} from "lucide-react";
import PageNav from "../components/PageNav";
import Reveal from "../components/Reveal";

const properties = ["Tumepruun värv", "Tugev iseloomulik lõhn"];
const advantages = [
  "Väiksem viskoossus võrreldes naftaga",
  "Madalam väävlisisaldus",
  "Madal hangumispunkt",
];
const usages = [
  { icon: Fuel, label: "Vedelkütused (bensiin, diisel)" },
  { icon: Plane, label: "Lennukikütus" },
  { icon: Ship, label: "Laevakütuste lisand" },
  { icon: FlaskConical, label: "Keemiatööstuse tooraine" },
  { icon: Factory, label: "Katlad ja tööstusahjud" },
  { icon: Construction, label: "Kuivatid ja asfaltitehased" },
];

const oilTypes = [
  {
    title: "Parafiinitüüpi õlid",
    text: "Sarnanevad naftale ning sobivad vedelkütuste tootmiseks.",
  },
  {
    title: "Väävlirikkad õlid",
    text: "Kasutus on piiratud keskkonnakaalutlustel, kuna väävli eemaldamine on kulukas.",
  },
  {
    title: "Spetsiifilised õlid",
    text: "Siia kuulub Eesti kukersiidist saadav õli, mida kasutatakse peamiselt keemiatööstuse toorainena.",
  },
];

export default function OilPage() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-texture relative bg-surface overflow-hidden">
        <div
          aria-hidden
          className="gradient-drift pointer-events-none absolute -top-32 -right-24 w-[420px] h-[420px] rounded-full bg-amber-light blur-3xl opacity-50"
        />
        <div className="relative mx-auto max-w-5xl px-6 pt-28 pb-16 md:pt-36 md:pb-20">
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
            Põlevkiviõli tekib põlevkivi kuumutamisel hapnikuvaeses keskkonnas
            (pürolüüsi käigus), mille tulemusena eraldub vedel orgaaniline aine.
            See on üks olulisemaid põlevkivi töötlemisel saadavaid produkte.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-white to-transparent" />
      </section>

      {/* Properties & Advantages */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal variant="left">
            <div className="lift rounded-2xl border border-border bg-white p-7 hover:border-amber-accent/30 hover:shadow-xl hover:shadow-amber-accent/5 h-full">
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
          </Reveal>

          <Reveal variant="right" delay={120}>
            <div className="lift rounded-2xl border border-border bg-white p-7 hover:border-amber-accent/30 hover:shadow-xl hover:shadow-amber-accent/5 h-full">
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
          </Reveal>
        </div>
      </section>

      {/* Oil Types */}
      <section className="bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
              Klassifikatsioon
            </p>
            <h2 className="font-display text-3xl font-bold text-heading mb-8">
              Põlevkiviõlide tüübid
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {oilTypes.map((type, i) => (
              <Reveal key={type.title} delay={i * 100}>
                <div className="lift group rounded-2xl border border-border bg-white p-6 hover:border-amber-accent/30 hover:shadow-xl hover:shadow-amber-accent/5 h-full">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-light mb-4 icon-pop">
                    <Droplet size={18} className="text-amber-accent" />
                  </div>
                  <span className="text-xs text-amber-accent font-medium tracking-wider">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-base font-semibold text-heading mt-1 mb-2 leading-snug">
                    {type.title}
                  </h3>
                  <p className="text-sm text-body leading-relaxed">
                    {type.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kukersiit Highlight */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <Reveal variant="scale">
          <div className="rounded-2xl border border-amber-accent/20 bg-amber-light p-7 md:p-9">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
              Eesti eripära
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-heading mb-4">
              Kukersiidist saadav õli
            </h2>
            <p className="text-body leading-relaxed mb-3">
              Eestis toodetud põlevkiviõli on keemilise koostise poolest
              eripärane. Kuigi sellest ei ole alati võimalik toota
              kõrgekvaliteedilist transpordikütust, on see väärtuslik tooraine
              keemiatööstuses.
            </p>
            <p className="text-body leading-relaxed">
              Kukersiidist saadud õli kasutatakse vaikude, plastide ja teiste
              kemikaalide valmistamisel.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Usage */}
      <section className="bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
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
              <Reveal key={label} delay={i * 70}>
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
        </div>
      </section>

      {/* Nav */}
      <div className="mx-auto max-w-5xl px-6 pb-16">
        <PageNav currentPath="/oil" />
      </div>
    </div>
  );
}
