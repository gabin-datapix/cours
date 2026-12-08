import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChatCircleText, Phone } from "@phosphor-icons/react/dist/ssr";
import { IAExamplesTrack, IAHero } from "@/components/ia-story";
import { ContactWipe, Deck, Principles } from "@/components/story";
import portrait from "@/public/gabin-pro.jpg";
import { PHONE_DISPLAY, TEL, whatsapp } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Cours d'IA à domicile autour de Nantes · ChatGPT, Claude, automatisation · Gabin Verhille",
  description: "Apprendre à utiliser l'IA à votre niveau : ChatGPT et Claude pour les débutants, automatisations pour aller plus loin. À domicile autour de Nantes ou en visio, à partir de 35 € de l'heure.",
};

const WA = whatsapp("Bonjour Gabin, je vous contacte pour des cours d'IA.");
const DISPLAY = "font-display font-black uppercase [font-stretch:125%]";

const LEVELS = [
  { name: "Débuter", who: "Vous n'avez jamais utilisé l'IA, ou juste un peu.", what: ["Installer ChatGPT ou Claude sur votre ordinateur ou téléphone", "Lui poser les bonnes questions", "Écrire un mail, un courrier, résumer un document", "Savoir quand ne pas lui faire confiance"], price: "35 €/h" },
  { name: "Aller plus loin", who: "Vous l'utilisez déjà et vous voulez gagner du temps pour de vrai.", what: ["Mettre en place des automatisations simples", "Organiser vos mails, documents, agenda", "Créer un petit outil sans savoir coder", "Claude Code, si vous voulez aller jusque-là"], price: "40 €/h" },
  { name: "Pros et TPE", who: "Indépendants, artisans, petites équipes : on met l'IA dans votre travail.", what: ["On part de vos tâches à vous", "Mise en place des automatisations dans votre activité", "Atelier sur place pour l'équipe, sur devis"], price: "50 €/h" },
];

export default function IAPage() {
  return (
    <div className="bg-carbon font-body text-bone">
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-4 md:px-10">
          <Link href="/" className="inline-flex items-center gap-2 bg-bone px-4 py-2 text-sm font-bold text-carbon"><ArrowLeft weight="bold" /> Gabin Verhille</Link>
          <a href={TEL} className="inline-flex items-center gap-2 bg-bone px-4 py-2 text-sm font-bold text-carbon"><Phone weight="bold" /> {PHONE_DISPLAY}</a>
        </div>
      </header>

      <main>
        <IAHero>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-ember">Cours d&apos;IA · Nantes et visio</p>
          <h1 className={`${DISPLAY} mt-4 text-[clamp(2.8rem,6.4vw,5.6rem)] leading-[0.86] tracking-[-0.03em]`}>
            L&apos;IA,<br /><span className="text-ember">à votre niveau.</span>
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-mist">
            Je m&apos;appelle Gabin, je suis élève ingénieur à l&apos;ICAM et j&apos;utilise l&apos;IA tous les jours. Je vous montre à quoi elle peut vous servir à vous, chez vous ou en visio. Pas besoin d&apos;être à l&apos;aise avec l&apos;informatique.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={TEL} className="inline-flex items-center gap-2 bg-ember px-6 py-4 font-bold text-carbon transition hover:brightness-110 active:scale-[0.98]"><Phone weight="bold" /> Appeler le {PHONE_DISPLAY}</a>
            <a href={WA} className="inline-flex items-center gap-2 px-6 py-4 font-bold ring-2 ring-bone/80 transition hover:bg-bone hover:text-carbon active:scale-[0.98]"><ChatCircleText weight="bold" /> WhatsApp</a>
          </div>
          <p className="mt-5 text-sm text-mist">35 à 40 €/h · 50 €/h pour les pros · soir et week-end</p>
        </IAHero>

        <Principles
          photo={portrait}
          accentText="text-ember"
          ringClass="ring-ember"
          head={
            <>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-ember">Ma façon de faire</p>
              <h2 className={`${DISPLAY} mt-2 text-[clamp(1.8rem,4.4vw,3.8rem)] leading-[0.9] tracking-[-0.03em]`}>On y va<br />pas à pas</h2>
              <p className="mt-3 max-w-[30ch] text-mist">Gabin, 21 ans, élève ingénieur à l&apos;ICAM, à Sautron.</p>
            </>
          }
          items={[
            { title: "Zéro jargon", text: "Si j'emploie un mot technique, je l'explique. Et si c'est flou, on reprend." },
            { title: "Vos exemples à vous", text: "On travaille sur vos mails, vos papiers, votre boulot. Pas sur des exemples de manuel." },
            { title: "À votre rythme", text: "On peut revenir dix fois sur la même chose. Il n'y a pas de question bête." },
            { title: "Vous repartez autonome", text: "Le but, c'est que vous refassiez tout seul après le cours, sans moi." },
          ]}
        />

        <IAExamplesTrack />

        <Deck
          head={
            <>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-ember">Formules</p>
              <h2 className={`${DISPLAY} mt-3 text-[clamp(2.2rem,5.6vw,5rem)] leading-[0.88] tracking-[-0.03em]`}>On part de là<br />où vous en êtes</h2>
            </>
          }
          cards={LEVELS.map((l, i) => (
            <article key={l.name} className="grid h-full content-between gap-6 bg-carbon-2 p-6 ring-1 ring-white/12 md:grid-cols-[1fr_1.1fr] md:p-10">
              <div>
                <span className={`${DISPLAY} text-sm text-ember`}>Niveau 0{i + 1}</span>
                <h3 className={`${DISPLAY} mt-2 text-[clamp(2rem,4.4vw,3.6rem)] leading-[0.9] tracking-[-0.02em]`}>{l.name}</h3>
                <p className="mt-3 max-w-[32ch] text-mist">{l.who}</p>
                <p className={`${DISPLAY} mt-6 text-[clamp(2rem,4vw,3.2rem)] leading-none text-ember`}>{l.price}</p>
              </div>
              <ul className="space-y-3 self-center">
                {l.what.map((w) => (
                  <li key={w} className="flex gap-3 border-b border-white/10 pb-3 text-[15px] md:text-base"><span className="mt-[0.55em] size-2 shrink-0 bg-ember" />{w}</li>
                ))}
              </ul>
            </article>
          ))}
        />

        <ContactWipe panelClass="bg-ember text-carbon" marquee={["ChatGPT", "Claude", "mails", "factures", "courriers", "automatisations", "Sautron", "Nantes"]}>
          <p data-rise className="text-sm font-bold uppercase tracking-[0.2em]">On commence quand vous voulez</p>
          <h2 data-rise className={`${DISPLAY} mt-3 max-w-[18ch] text-[clamp(2rem,4.2vw,3.8rem)] leading-[0.88] tracking-[-0.03em]`}>Appelez-moi ou écrivez sur WhatsApp</h2>
          <a data-big href={TEL} className="mt-5 block whitespace-nowrap font-display text-[clamp(2rem,9.5vw,6.4rem)] font-black leading-none tracking-[-0.03em] [font-stretch:100%] md:[font-stretch:125%]">{PHONE_DISPLAY}</a>
          <div data-rise className="mt-6 flex flex-wrap gap-3">
            <a href={TEL} className="inline-flex items-center gap-2 bg-carbon px-6 py-4 font-bold text-bone active:scale-[0.98]"><Phone weight="bold" /> Appeler</a>
            <a href={WA} className="inline-flex items-center gap-2 px-6 py-4 font-bold ring-2 ring-carbon active:scale-[0.98]"><ChatCircleText weight="bold" /> WhatsApp</a>
          </div>
          <p data-rise className="mt-5 max-w-[56ch] font-medium">À domicile dans la région nantaise ou en visio, même tarif. Au-delà de 30 minutes de trajet depuis Sautron, petit forfait de déplacement.</p>
        </ContactWipe>
      </main>

      <footer className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-mist md:px-10">
        <span>Gabin Verhille · Sautron, Loire-Atlantique</span>
        <Link href="/maths-physique" className="inline-flex items-center gap-2 font-bold text-bone hover:text-ember">Je donne aussi des cours de maths et physique <ArrowRight weight="bold" /></Link>
      </footer>
    </div>
  );
}
