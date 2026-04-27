import {
  Droplets,
  Layers,
  CarFront,
  Palette,
  Sparkles,
  Pill,
  Monitor,
} from "lucide-react";
import PageNav from "../components/PageNav";
import Reveal from "../components/Reveal";

const phenolUses = [
  {
    icon: Layers,
    title: "Liimvaigud",
    text: "Vineeri- ja puidutööstuses kasutatavad sünteetilised vaigud.",
  },
  {
    icon: CarFront,
    title: "Rehvitööstus",
    text: "Vastupidavad ja kulumiskindlad rehvimaterjalid ning autotööstuse detailid.",
  },
  {
    icon: Palette,
    title: "Plastid ja värvid",
    text: "Toorainena plastide, värvide ja kattematerjalide valmistamisel.",
  },
];

const fineChemUses = [
  {
    icon: Sparkles,
    title: "Kosmeetika ja parfümeeria",
    text: "Juuksevärvide, nahahooldustoodete ja parfüümide koostisosad.",
  },
  {
    icon: Pill,
    title: "Farmaatsia",
    text: "Kõrge puhtusastmega kemikaalid ravimite tootmisel.",
  },
  {
    icon: Monitor,
    title: "Elektroonika",
    text: "Vedelkristallid, mida kasutatakse LCD-ekraanides ja muudes seadmetes.",
  },
];

export default function PhenolPage() {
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
            Saadus nr. 5
          </p>
          <h1 className="animate-fade-in-up animate-delay-100 font-display text-4xl sm:text-5xl font-bold text-heading mb-3">
            Fenoolvesi
          </h1>
          <p className="animate-fade-in-up animate-delay-200 text-lg text-muted mb-8">
            Fenoolid ja põlevkivikemikaalid
          </p>
          <p className="animate-fade-in-up animate-delay-300 text-lg text-body leading-relaxed max-w-2xl">
            Põlevkiviõli tootmisel tekkiv vesi sisaldab fenoolseid ühendeid ja
            teisi keemilisi aineid, mida kasutatakse laialdaselt tööstuses.
            Fenoolid on olulised toorained sünteetiliste materjalide tootmisel.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-white to-transparent" />
      </section>

      {/* Callout */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <Reveal variant="scale">
          <div className="rounded-2xl border border-amber-accent/20 bg-amber-light p-7 md:p-9 flex gap-5">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white shrink-0 float-soft">
              <Droplets size={22} className="text-amber-accent" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-heading mb-2">
                Väärtuslik keemiatooraine
              </h2>
              <p className="text-body leading-relaxed">
                Fenoolide väärtus seisneb selles, et neid saab kasutada väga
                erinevates tööstusharudes — alates puidutööstusest kuni
                elektroonikani.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Phenol Uses */}
      <section className="bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
              Põlevkivikemikaalid
            </p>
            <h2 className="font-display text-3xl font-bold text-heading mb-8">
              Tööstuslikud rakendused
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {phenolUses.map((u, i) => (
              <Reveal key={u.title} delay={i * 100}>
                <div className="lift group rounded-2xl border border-border bg-white p-6 hover:border-amber-accent/30 hover:shadow-xl hover:shadow-amber-accent/5 h-full">
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-amber-light mb-4 icon-pop">
                    <u.icon size={20} className="text-amber-accent" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-heading mb-2">
                    {u.title}
                  </h3>
                  <p className="text-sm text-body leading-relaxed">{u.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fine Chemistry */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
            Peenkeemia
          </p>
          <h2 className="font-display text-3xl font-bold text-heading mb-4">
            Kõrge lisandväärtusega tooted
          </h2>
          <p className="text-body leading-relaxed max-w-2xl mb-8">
            Peenkeemia hõlmab kõrge puhtusastmega ja spetsiifiliste omadustega
            kemikaale, mida kasutatakse väiksemates kogustes, kuid mille
            väärtus on väga suur.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {fineChemUses.map((u, i) => (
            <Reveal key={u.title} delay={i * 100}>
              <div className="lift group rounded-2xl border border-border bg-white p-6 hover:border-amber-accent/30 hover:shadow-xl hover:shadow-amber-accent/5 h-full">
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-amber-light mb-4 icon-pop">
                  <u.icon size={20} className="text-amber-accent" />
                </div>
                <h3 className="font-display text-base font-semibold text-heading mb-2">
                  {u.title}
                </h3>
                <p className="text-sm text-body leading-relaxed">{u.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 pb-16">
        <PageNav currentPath="/phenol" />
      </div>
    </div>
  );
}
