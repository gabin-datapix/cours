"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { HPanel, HTrack, Obj } from "@/components/story";

const DISPLAY = "font-display font-black uppercase [font-stretch:125%]";

/** Hero : « L'IA » géant qui s'écarte, l'ordinateur qui grossit et prend sa place, le texte qui arrive. */
export function IAHero({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();
      mm.add(
        { desk: "(min-width: 768px) and (prefers-reduced-motion: no-preference)", mob: "(max-width: 767px) and (prefers-reduced-motion: no-preference)" },
        (ctx) => {
          const { desk } = ctx.conditions as { desk: boolean };
          gsap.set(q("[data-laptop]"), { rotate: -14 });
          const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: { trigger: el, pin: true, scrub: 0.9, end: "+=170%" } });
          tl.to(q("[data-hint]"), { opacity: 0, duration: 0.2 }, 0)
            .to(q("[data-g1]"), { xPercent: -115, duration: 1 }, 0)
            .to(q("[data-g2]"), { xPercent: 115, duration: 1 }, 0)
            .to(q("[data-laptop]"), desk ? { x: "21vw", y: "2vh", scale: 1.12, rotate: 0, duration: 1.1 } : { y: "-48vh", scale: 0.62, rotate: 0, opacity: 0.22, duration: 1.1 }, 0.05)
            .from(q("[data-final] > *"), { x: -90, opacity: 0, stagger: 0.12, duration: 0.6, ease: "power3.out" }, 0.55)
            .to({}, { duration: 0.35 });
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-dvh overflow-hidden bg-carbon motion-reduce:h-auto motion-reduce:min-h-dvh">
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-[2vh] motion-reduce:hidden">
        <p data-g1 className={`${DISPLAY} pl-[3vw] text-[31vw] leading-[0.78] tracking-[-0.04em] text-bone`}>L&apos;IA</p>
        <p data-g2 className={`${DISPLAY} stroke-text pr-[3vw] text-right text-[8.6vw] leading-none tracking-[-0.02em]`} style={{ ["--stroke" as string]: "var(--color-ember)" }}>
          à votre niveau
        </p>
      </div>
      <div data-laptop className="pointer-events-none absolute left-1/2 top-[70%] z-10 w-[min(78vw,640px)] md:top-1/2 -translate-x-1/2 -translate-y-1/2 motion-reduce:hidden md:w-[min(44vw,640px)]">
        <Obj src="/obj/ia-laptop.jpg" eager />
      </div>
      <p data-hint className="absolute inset-x-0 bottom-8 text-center text-xs font-semibold uppercase tracking-[0.3em] text-mist motion-reduce:hidden">Scrollez</p>

      <div className="relative z-20 mx-auto grid h-full max-w-[1240px] content-center px-5 pt-16 md:grid-cols-2 md:px-10">
        <div data-final>{children}</div>
      </div>
    </section>
  );
}

type Ex = { img: string; tag: string; title: string; before: string; label: string; lines: string[] };

const EXAMPLES: Ex[] = [
  { img: "/obj/ia-mail.jpg", tag: "aller plus loin", title: "Vos mails résumés tous les matins", before: "80 mails non lus, aucune idée de par où commencer.", label: "Reçu à 8 h 00", lines: ["Urgent : la mairie attend l'inscription cantine avant vendredi.", "À lire : le devis du plombier est arrivé, 340 €.", "12 pubs et newsletters rangées, rien à faire."] },
  { img: "/obj/ia-letter.jpg", tag: "débutant", title: "Un courrier pénible en deux minutes", before: "Propriétaire, CAF, assurance : on repousse toujours.", label: "Prêt à envoyer", lines: ["Bonjour Monsieur,", "Le chauffage de l'appartement ne fonctionne plus depuis hier. Pourriez-vous faire intervenir un technicien rapidement ?", "Merci d'avance, bonne journée."] },
  { img: "/obj/ia-invoice.jpg", tag: "aller plus loin", title: "Vos factures rangées toutes seules", before: "Des PDF éparpillés entre les mails et les Téléchargements.", label: "Tableau mis à jour", lines: ["02/12 · EDF · 64,20 €", "05/12 · Box internet · 29,99 €", "07/12 · Leroy Merlin · 112,40 €"] },
  { img: "/obj/ia-doc.jpg", tag: "débutant", title: "40 pages résumées en une", before: "Un bail, un contrat, un compte rendu de copro.", label: "L'essentiel en 3 points", lines: ["Le loyer augmente de 2 % en janvier.", "Le préavis passe à un mois.", "Travaux de la façade prévus au printemps."] },
  { img: "/obj/ia-cart.jpg", tag: "débutant", title: "Les menus et la liste de courses", before: "Tous les soirs : on mange quoi ?", label: "Pour 4, avec ce qu'il reste au frigo", lines: ["Lundi gratin de courgettes · Mardi soupe de lentilles", "Mercredi poulet rôti, pommes de terre", "Courses : 3 courgettes, lentilles, 1 poulet, crème"] },
  { img: "/obj/ia-phone.jpg", tag: "pros", title: "Les rappels de rendez-vous automatiques", before: "Des clients qui oublient, des créneaux perdus.", label: "SMS envoyé la veille", lines: ["Bonjour Mme Le Goff, petit rappel : votre rendez-vous est demain à 14 h 30. À demain !"] },
];

export function IAExamplesTrack() {
  return (
    <HTrack barClass="bg-ember" className="bg-carbon">
      <HPanel className="content-center px-5 md:px-10">
        <div className="mx-auto w-full max-w-[1240px]">
          <p data-in="left" className="text-sm font-bold uppercase tracking-[0.2em] text-ember">Des exemples concrets</p>
          <h2 data-in="left" className={`${DISPLAY} mt-5 text-[clamp(2.3rem,7.2vw,7rem)] leading-[0.86] tracking-[-0.03em] text-bone`}>
            Concrètement,<br />
            <span className="stroke-text" style={{ ["--stroke" as string]: "var(--color-ember)" }}>ça donne quoi ?</span>
          </h2>
          <p data-in="up" className="mt-8 max-w-[44ch] text-lg text-mist">Six choses simples que vous saurez faire après quelques cours. Continuez à scroller.</p>
        </div>
      </HPanel>

      {EXAMPLES.map((ex, i) => (
        <HPanel key={ex.img} className="content-center px-5 md:px-10">
          <div className="mx-auto grid w-full max-w-[1240px] items-center gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:gap-14">
            <div className="order-2 md:order-1">
              <div data-in="left" className="flex items-center gap-3">
                <span className={`${DISPLAY} text-lg text-ember`}>0{i + 1}<span className="text-mist">/06</span></span>
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-mist">{ex.tag}</span>
              </div>
              <h3 data-in="left" className={`${DISPLAY} mt-3 max-w-[14ch] text-[clamp(1.9rem,4.6vw,4.2rem)] leading-[0.9] tracking-[-0.02em] text-bone`}>{ex.title}</h3>
              <p data-in="left" className="mt-3 max-w-[42ch] text-mist md:mt-5 md:text-lg">
                <span className="font-bold text-bone">Avant : </span>{ex.before}
              </p>
              <div data-in="up" className="mt-4 max-w-[480px] bg-carbon-2 p-4 ring-1 ring-white/10 md:mt-7 md:p-5">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ember">{ex.label}</p>
                <ul className="space-y-1.5 text-[14px] leading-snug text-bone md:text-[15px]">
                  {ex.lines.map((l) => <li key={l}>{l}</li>)}
                </ul>
              </div>
            </div>
            <div data-in="right" data-spin className="order-1 mx-auto w-[min(52vw,260px)] md:order-2 md:w-full md:max-w-[520px]">
              <Obj src={ex.img} />
            </div>
          </div>
        </HPanel>
      ))}
    </HTrack>
  );
}
