import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChatCircleText, Phone } from "@phosphor-icons/react/dist/ssr";
import { MathsHero, MathsLevelsTrack } from "@/components/maths-story";
import { ContactWipe, Deck, Principles, ScrubWords } from "@/components/story";
import { PHONE_DISPLAY, TEL, whatsapp } from "@/lib/contact";
import portrait from "@/public/gabin-pro.jpg";

export const metadata: Metadata = {
  title: "Cours de maths et physique à domicile autour de Nantes · Gabin Verhille",
  description: "Cours particuliers de maths et physique-chimie du collège au post-bac, à domicile autour de Sautron et Nantes ou en visio. 30 € de l'heure.",
};

const WA = whatsapp("Bonjour Gabin, je vous contacte pour des cours de maths / physique.");
const DISPLAY = "font-display font-black uppercase [font-stretch:125%]";

const STEPS = [
  { title: "Vous m'appelez ou m'écrivez", text: "Cinq minutes pour voir la classe, ce qui bloque et les créneaux qui vous arrangent." },
  { title: "Premier cours", text: "Chez vous ou en visio. On fait le point sur ce qui coince et on attaque directement les exercices." },
  { title: "On continue si ça vous va", text: "Une fois par semaine, avant un contrôle, ou juste quand il y en a besoin. Aucun engagement." },
];

const TOWNS = ["Sautron", "Orvault", "Saint-Herblain", "Couëron", "Treillières", "La Chapelle-sur-Erdre", "Nantes"];

export default function MathsPage() {
  return (
    <div className="bg-abyss font-body text-bone">
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-4 md:px-10">
          <Link href="/" className="inline-flex items-center gap-2 bg-bone px-4 py-2 text-sm font-bold text-abyss"><ArrowLeft weight="bold" /> Gabin Verhille</Link>
          <a href={TEL} className="inline-flex items-center gap-2 bg-bone px-4 py-2 text-sm font-bold text-abyss"><Phone weight="bold" /> {PHONE_DISPLAY}</a>
        </div>
      </header>

      <main>
        <MathsHero photo={portrait}>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-signal">Soutien scolaire · Nantes et visio</p>
          <h1 className={`${DISPLAY} mt-4 text-[clamp(2.8rem,6.4vw,5.6rem)] leading-[0.86] tracking-[-0.03em]`}>
            Maths<br /><span className="text-signal">et physique.</span>
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-mist">
            Cours particuliers du collège à la prépa, à domicile autour de Nantes ou en visio. Je suis élève ingénieur à l&apos;ICAM, à Sautron.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={TEL} className="inline-flex items-center gap-2 bg-signal px-6 py-4 font-bold text-abyss transition hover:brightness-105 active:scale-[0.98]"><Phone weight="bold" /> Appeler le {PHONE_DISPLAY}</a>
            <a href={WA} className="inline-flex items-center gap-2 px-6 py-4 font-bold ring-2 ring-bone/80 transition hover:bg-bone hover:text-abyss active:scale-[0.98]"><ChatCircleText weight="bold" /> WhatsApp</a>
          </div>
          <p className="mt-5 text-sm text-mist">30 €/h · 35 €/h après le bac · soir et week-end</p>
        </MathsHero>

        <ScrubWords
          className={`${DISPLAY} max-w-[22ch] text-[clamp(2rem,5.4vw,4.8rem)] leading-[0.95] tracking-[-0.02em]`}
          text="On reprend ce qui bloque, on fait des exercices du niveau des contrôles, et l'élève repart avec une méthode qui marche pour lui."
        />

        <Principles
          photo={portrait}
          accentText="text-signal"
          ringClass="ring-signal"
          head={
            <>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-signal">Ma façon de faire</p>
              <h2 className={`${DISPLAY} mt-2 text-[clamp(1.8rem,4.4vw,3.8rem)] leading-[0.9] tracking-[-0.03em]`}>On prend<br />le temps</h2>
              <p className="mt-3 max-w-[30ch] text-mist">Gabin, 21 ans, en 4e année à l&apos;ICAM, une école d&apos;ingénieur.</p>
            </>
          }
          items={[
            { title: "Pas de question bête", text: "On peut demander dix fois. Si une explication ne passe pas, j'en cherche une autre." },
            { title: "On part de ses erreurs", text: "Je regarde comment il s'y prend, pas juste le résultat. C'est là qu'on voit ce qui bloque." },
            { title: "La méthode avant la réponse", text: "Le but, c'est qu'il refasse l'exercice tout seul, pas qu'il recopie la correction." },
            { title: "Le même langage", text: "J'ai passé le bac il n'y a pas si longtemps. Je sais où ça coince, et je ne parle pas comme un manuel." },
          ]}
        />

        <MathsLevelsTrack />

        <Deck
          head={
            <>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-signal">Comment ça se passe</p>
              <h2 className={`${DISPLAY} mt-3 text-[clamp(2.2rem,5.6vw,5rem)] leading-[0.88] tracking-[-0.03em]`}>Simple,<br />sans engagement</h2>
            </>
          }
          cards={STEPS.map((s, i) => (
            <article key={s.title} className={`grid h-full content-between gap-6 p-6 md:grid-cols-[auto_1fr] md:items-end md:gap-12 md:p-10 ${i === 1 ? "bg-signal text-abyss" : i === 2 ? "bg-bone text-abyss" : "bg-abyss-2 ring-1 ring-white/12"}`}>
              <span className={`${DISPLAY} text-[clamp(6rem,16vw,12rem)] leading-[0.75]`}>{i + 1}</span>
              <div>
                <h3 className={`${DISPLAY} text-[clamp(1.8rem,3.8vw,3.2rem)] leading-[0.9] tracking-[-0.02em]`}>{s.title}</h3>
                <p className="mt-4 max-w-[40ch] text-lg opacity-80">{s.text}</p>
              </div>
            </article>
          ))}
        />

        <ContactWipe panelClass="bg-signal text-abyss" marquee={TOWNS}>
          <p data-rise className="text-sm font-bold uppercase tracking-[0.2em]">On en parle ?</p>
          <h2 data-rise className={`${DISPLAY} mt-3 max-w-[18ch] text-[clamp(2rem,4.2vw,3.8rem)] leading-[0.88] tracking-[-0.03em]`}>Appelez-moi ou écrivez sur WhatsApp</h2>
          <a data-big href={TEL} className="mt-5 block whitespace-nowrap font-display text-[clamp(2rem,9.5vw,6.4rem)] font-black leading-none tracking-[-0.03em] [font-stretch:100%] md:[font-stretch:125%]">{PHONE_DISPLAY}</a>
          <div data-rise className="mt-6 flex flex-wrap gap-3">
            <a href={TEL} className="inline-flex items-center gap-2 bg-abyss px-6 py-4 font-bold text-bone active:scale-[0.98]"><Phone weight="bold" /> Appeler</a>
            <a href={WA} className="inline-flex items-center gap-2 px-6 py-4 font-bold ring-2 ring-abyss active:scale-[0.98]"><ChatCircleText weight="bold" /> WhatsApp</a>
          </div>
          <p data-rise className="mt-5 max-w-[56ch] font-medium">Dispo surtout le soir et le week-end. Au-delà de 30 minutes de trajet depuis Sautron, petit forfait de déplacement. Si je ne décroche pas, je vous rappelle.</p>
        </ContactWipe>
      </main>

      <footer className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-mist md:px-10">
        <span>Gabin Verhille · Sautron, Loire-Atlantique</span>
        <Link href="/ia" className="inline-flex items-center gap-2 font-bold text-bone hover:text-signal">Je donne aussi des cours d&apos;IA <ArrowRight weight="bold" /></Link>
      </footer>
    </div>
  );
}
