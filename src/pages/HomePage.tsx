import { Link } from "react-router-dom";
import {
  ArrowRight,
  Flame,
  Lightbulb,
  Globe,
  Mountain,
  Pickaxe,
  Layers,
} from "lucide-react";
import { sections } from "../sections";

const shortDescriptions: Record<string, string> = {
  ash: "Mineraalaine jääk",
  "semi-coke": "Tahke jääk põlevkivist",
  phenol: "Fenoolid ja peenkeemia",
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

const worldFacts = [
  {
    icon: Globe,
    title: "Üle 30 riigi",
    text: "Põlevkivi leiukohti on teada enam kui 30 riigis ja üle 600 leiukohas kõikidel mandritel.",
  },
  {
    icon: Mountain,
    title: "Suurimad varud",
    text: "USA, Brasiilia, Jordaania, Venemaa, Hiina, Austraalia ja Maroko. Väiksemaid leiukohti on Ukrainas ja Tais.",
  },
  {
    icon: Layers,
    title: "Geoloogiline päritolu",
    text: "Moodustunud Kambriumist Kvaternaarini, intensiivseim teke toimus Karboni, Permi ja Juura ajastutel.",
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
          <p className="animate-fade-in-up animate-delay-200 text-lg md:text-xl text-body leading-relaxed max-w-2xl mb-5">
            Põlevkivi on üks Eesti olulisemaid loodusressursse ning on
            aastakümneid mänginud keskset rolli riigi energiamajanduses. Seda
            kasutatakse peamiselt elektri- ja soojatootmises ning
            keemiatööstuses, kus tähtsaim väljund on põlevkiviõli.
          </p>
          <p className="animate-fade-in-up animate-delay-300 text-base md:text-lg text-muted leading-relaxed max-w-2xl">
            Pikaajaline kogemus on andnud Eestile tugeva teadmistepagasi
            põlevkivitööstuse arendamisel ning muutnud riigi selles valdkonnas
            rahvusvaheliselt tuntuks.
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

      {/* World Distribution */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
          Põlevkivi maailmas
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-heading mb-6">
          Levik ja varud
        </h2>
        <p className="text-lg text-body leading-relaxed max-w-2xl mb-10">
          Põlevkivi esineb enamasti kihiliste ladestustena savi- ja lubjakivis.
          Mõnel juhul leidub seda koos teiste maavaradega, näiteks söega
          (Kasahstan, Hiina).
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {worldFacts.map((fact) => (
            <div
              key={fact.title}
              className="rounded-2xl border border-border bg-white p-6 hover:border-amber-accent/30 hover:shadow-lg hover:shadow-amber-accent/5 transition-all duration-300"
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-amber-light mb-4">
                <fact.icon size={20} className="text-amber-accent" />
              </div>
              <h3 className="font-display text-base font-semibold text-heading mb-2">
                {fact.title}
              </h3>
              <p className="text-sm text-body leading-relaxed">{fact.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Estonia */}
      <section className="bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
                Põlevkivi Eestis
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-heading mb-6">
                Eesti tähtsaim maavara
              </h2>
              <p className="text-body leading-relaxed mb-4">
                Eesti põlevkivimaardla asub peamiselt Ida- ja Lääne-Virumaal
                ning on jaotatud 23 maardlaosaks. Suurem osa kaevandamisest
                toimub Ida-Virumaal, Lääne-Virumaal asub näiteks Ubja karjäär.
              </p>
              <p className="text-muted leading-relaxed">
                Märkimisväärne osa maardlast on tänaseks juba kasutusele
                võetud. Osa varudest paikneb looduskaitse- ja
                asustuspiirangutega aladel, mis seab kaevandamisele
                täiendavaid tingimusi.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-7">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-light mb-5">
                <Layers size={22} className="text-amber-accent" />
              </div>
              <h3 className="font-display text-lg font-semibold text-heading mb-3">
                Kukersiit – Eesti põlevkivi
              </h3>
              <p className="text-body leading-relaxed mb-4">
                Eestis kaevandatav põlevkivi liik on kukersiit, mida
                kasutatakse alates 1918. aastast elektritootmises ja
                keemiatööstuses.
              </p>
              <p className="text-sm text-muted leading-relaxed">
                Eesti kukersiidimaardla on Balti piirkonna suurim — ulatub
                umbes 130–140 km ida-lääne ja 15–45 km põhja-lõuna suunas. See
                kattub mitmete teiste maavarade leiukohtadega: liiv, turvas,
                kruus, fosforiit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mining */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-3">
          Kaevandamine
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-heading mb-10">
          Tehnoloogiad ja meetodid
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          <div className="rounded-2xl border border-border bg-white p-7">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-light mb-5">
              <Pickaxe size={22} className="text-amber-accent" />
            </div>
            <h3 className="font-display text-lg font-semibold text-heading mb-3">
              Pealmaakaevandamine
            </h3>
            <p className="text-body leading-relaxed">
              Toimub karjäärides, kus kasutatakse vaal- ja transportkaevandamise
              tehnoloogiaid.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-7">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-light mb-5">
              <Mountain size={22} className="text-amber-accent" />
            </div>
            <h3 className="font-display text-lg font-semibold text-heading mb-3">
              Allmaakaevandamine
            </h3>
            <p className="text-body leading-relaxed">
              Põhineb kamberkaevandamise meetodil, kus jäetakse maa-alused
              toestavad sambad maapinna stabiilsuse tagamiseks.
            </p>
          </div>
        </div>
        <p className="text-sm text-muted leading-relaxed italic max-w-3xl">
          Kaevandamistegevust mõjutavad tugevalt keskkonnanõuded, eriti pärast
          Eesti liitumist Euroopa Liiduga. Üha enam tähelepanu pööratakse
          keskkonnamõjude vähendamisele ja uute tehnoloogiate arendamisele.
        </p>
      </section>

      {/* Industry Usage */}
      <section className="bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-accent font-medium mb-4">
              Tööstus
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-heading mb-6">
              Põlevkivi kasutusalad
            </h2>
            <p className="text-lg text-body leading-relaxed mb-4">
              Elektri- ja soojusenergia tootmine, põlevkiviõli valmistamine,
              tsemenditööstus, keemiatööstus ning teedeehitus.
            </p>
            <p className="text-body leading-relaxed text-muted italic">
              Peenkeemia tooteid kasutatakse kosmeetikas (juuksevärvid,
              nahahooldus), ravimites, elektroonikas (LCD-ekraanid) ning
              rehvi- ja autotööstuses.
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
