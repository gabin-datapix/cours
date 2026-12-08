"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { HPanel, HTrack, Obj } from "@/components/story";

const DISPLAY = "font-display font-black uppercase [font-stretch:125%]";

/** Hero : MATHS et PHYSIQUE s'écartent, la photo s'ouvre et prend sa place, le texte arrive. */
export function MathsHero({ photo, children }: { photo: StaticImageData; children: ReactNode }) {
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
          const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: { trigger: el, pin: true, scrub: 0.9, end: "+=170%" } });
          tl.to(q("[data-hint]"), { opacity: 0, duration: 0.2 }, 0)
            .to(q("[data-g1]"), { xPercent: -120, duration: 1 }, 0)
            .to(q("[data-g2]"), { xPercent: 120, duration: 1 }, 0)
            .fromTo(q("[data-photo]"), { clipPath: "circle(16% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 0.8 }, 0)
            .to(q("[data-photo-box]"), desk ? { x: "22vw", scale: 1, duration: 1.1 } : { y: "-44vh", scale: 0.5, opacity: 0.25, duration: 1.1 }, 0.25)
            .from(q("[data-final] > *"), { x: -90, opacity: 0, stagger: 0.12, duration: 0.6, ease: "power3.out" }, 0.6)
            .to({}, { duration: 0.35 });
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-dvh overflow-hidden bg-abyss motion-reduce:h-auto motion-reduce:min-h-dvh">
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-center motion-reduce:hidden">
        <p data-g1 className={`${DISPLAY} pl-[3vw] text-[23vw] leading-[0.8] tracking-[-0.04em] text-bone`}>Maths</p>
        <p data-g2 className={`${DISPLAY} stroke-text pr-[3vw] text-right text-[15.5vw] leading-[0.85] tracking-[-0.03em]`} style={{ ["--stroke" as string]: "var(--color-signal)" }}>
          Physique
        </p>
      </div>
      <div data-photo-box className="pointer-events-none absolute left-1/2 top-[66%] z-10 w-[min(60vw,420px)] md:top-1/2 -translate-x-1/2 -translate-y-1/2 motion-reduce:hidden md:w-[min(34vw,460px)]">
        <div data-photo className="relative aspect-[4/5] overflow-hidden ring-4 ring-signal">
          <Image src={photo} alt="Gabin Verhille" fill sizes="(min-width: 768px) 34vw, 72vw" className="object-cover object-[50%_20%]" loading="eager" />
        </div>
      </div>
      <p data-hint className="absolute inset-x-0 bottom-8 text-center text-xs font-semibold uppercase tracking-[0.3em] text-mist motion-reduce:hidden">Scrollez</p>

      <div className="relative z-20 mx-auto grid h-full max-w-[1240px] content-center px-5 pt-16 md:grid-cols-2 md:px-10">
        <div data-final>{children}</div>
      </div>
    </section>
  );
}

const LEVELS = [
  { img: "/obj/m-compass.jpg", tag: "6e à 3e", title: "Collège", text: "Les bases qui manquent, les contrôles, le brevet. Fractions, équations, fonctions affines, premiers circuits en physique.", price: "30 €/h" },
  { img: "/obj/m-calc.jpg", tag: "2de à terminale", title: "Lycée", text: "Spé maths et spé physique-chimie, le bac. Dérivées, vecteurs, mécanique : des exercices du niveau des contrôles, et la méthode.", price: "30 €/h" },
  { img: "/obj/m-circuit.jpg", tag: "après le bac", title: "Prépa, BTS, licence", text: "Intégrales, algèbre linéaire, mécanique, électricité. C'est ce que je fais moi-même en école d'ingénieur.", price: "35 €/h" },
];

export function MathsLevelsTrack() {
  return (
    <HTrack barClass="bg-signal" className="bg-abyss">
      <HPanel className="content-center px-5 md:px-10">
        <div className="mx-auto w-full max-w-[1240px]">
          <p data-in="left" className="text-sm font-bold uppercase tracking-[0.2em] text-signal">Niveaux et tarifs</p>
          <h2 data-in="left" className={`${DISPLAY} mt-5 text-[clamp(3rem,10vw,9.5rem)] leading-[0.85] tracking-[-0.03em] text-bone`}>
            De la 6e<br />
            <span className="stroke-text" style={{ ["--stroke" as string]: "var(--color-signal)" }}>à la prépa</span>
          </h2>
          <p data-in="up" className="mt-8 max-w-[44ch] text-lg text-mist">Même tarif en visio. Pour plusieurs séances, on peut faire un forfait. Continuez à scroller.</p>
        </div>
      </HPanel>

      {LEVELS.map((l, i) => (
        <HPanel key={l.title} className="content-center px-5 md:px-10">
          <div className="mx-auto grid w-full max-w-[1240px] items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] md:gap-14">
            <div className="order-2 md:order-1">
              <p data-in="left" className={`${DISPLAY} text-lg text-signal`}>0{i + 1}<span className="text-mist">/03</span> · {l.tag}</p>
              <h3 data-in="left" className={`${DISPLAY} mt-3 text-[clamp(2.6rem,7vw,6.4rem)] leading-[0.86] tracking-[-0.03em] text-bone`}>{l.title}</h3>
              <p data-in="left" className="mt-5 max-w-[42ch] text-lg text-mist">{l.text}</p>
              <p data-in="up" className={`${DISPLAY} mt-7 inline-block bg-signal px-5 py-2 text-[clamp(1.6rem,3vw,2.4rem)] text-abyss`}>{l.price}</p>
            </div>
            <div data-in="right" data-spin className="order-1 mx-auto w-[min(56vw,280px)] md:order-2 md:w-full md:max-w-[540px]">
              <Obj src={l.img} />
            </div>
          </div>
        </HPanel>
      ))}
    </HTrack>
  );
}
