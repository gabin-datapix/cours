"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { asset } from "@/lib/asset";

const MOTION = "(prefers-reduced-motion: no-preference)";

/** Objet 3D posé dans une boîte carrée, bords fondus. */
export function Obj({ src, alt = "", className = "", eager = false }: { src: string; alt?: string; className?: string; eager?: boolean }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      <Image src={asset(src)} alt={alt} fill sizes="(min-width: 768px) 45vw, 80vw" className="obj object-contain" loading={eager ? "eager" : "lazy"} />
    </div>
  );
}

/**
 * Section épinglée : le scroll vertical fait défiler les panneaux de gauche à droite.
 * Dans un panneau, [data-in="left|right|up"] entre en glissant, [data-spin] tourne en entrant.
 */
export function HTrack({ children, barClass, className = "" }: { children: ReactNode; barClass: string; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const track = el.querySelector<HTMLElement>("[data-track]")!;
      const bar = el.querySelector<HTMLElement>("[data-bar]")!;
      // Largeur visible réelle (100vw compte la barre de défilement, d'où un décalage).
      const setW = () => el.style.setProperty("--pw", `${el.clientWidth}px`);
      setW();
      ScrollTrigger.addEventListener("refreshInit", setW);
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const panels = gsap.utils.toArray<HTMLElement>(".hpanel", el);
        const n = panels.length;
        // Chaque panneau s'arrête au centre : glissement, entrée des éléments, pause.
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: el, pin: true, scrub: 0.8, end: () => `+=${n * 115}%`, invalidateOnRefresh: true },
        });
        const enter = (panel: HTMLElement, at: number) => {
          panel.querySelectorAll<HTMLElement>("[data-in]").forEach((item, i) => {
            const dir = item.dataset.in;
            const spin = item.dataset.spin !== undefined;
            tl.from(
              item,
              {
                xPercent: dir === "left" ? -60 : dir === "right" ? 60 : 0,
                yPercent: dir === "up" ? 50 : 0,
                rotate: spin ? (dir === "left" ? -30 : 30) : 0,
                scale: spin ? 0.55 : 1,
                opacity: 0,
                duration: 0.7,
                ease: "power3.out",
              },
              at + i * 0.07,
            );
          });
        };
        enter(panels[0], 0);
        tl.to({}, { duration: 0.6 });
        for (let i = 1; i < n; i++) {
          const at = tl.duration();
          tl.to(track, { xPercent: (-100 * i) / n, duration: 1 }, at);
          tl.to(bar, { scaleX: i / (n - 1), duration: 1 }, at);
          enter(panels[i], at + 0.45);
          tl.to({}, { duration: 0.6 });
        }
      });
      return () => ScrollTrigger.removeEventListener("refreshInit", setW);
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`relative overflow-hidden motion-reduce:overflow-visible ${className}`}>
      <div data-track className="flex h-dvh w-max motion-reduce:h-auto motion-reduce:w-full motion-reduce:flex-col">
        {children}
      </div>
      <div className="pointer-events-none absolute inset-x-5 bottom-6 h-[3px] bg-white/10 motion-reduce:hidden md:inset-x-10">
        <div data-bar className={`h-full origin-left ${barClass}`} style={{ transform: "scaleX(0)" }} />
      </div>
    </div>
  );
}

export function HPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`hpanel relative grid h-dvh w-[var(--pw,100vw)] shrink-0 overflow-hidden motion-reduce:h-auto motion-reduce:min-h-dvh ${className}`}>{children}</section>;
}

/** Cartes empilées : chaque carte arrive d'un côté et recouvre la précédente. */
export function Deck({ head, cards }: { head: ReactNode; cards: ReactNode[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const items = gsap.utils.toArray<HTMLElement>("[data-card]", el);
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: { trigger: el, pin: true, scrub: 0.8, end: `+=${items.length * 90}%` },
        });
        tl.from(el.querySelector("[data-head]"), { yPercent: 40, opacity: 0, duration: 0.6 });
        items.forEach((card, i) => {
          const side = i % 2 === 0 ? -1 : 1;
          tl.from(card, { xPercent: 130 * side, rotate: 12 * side, duration: 1 }, i === 0 ? ">-0.2" : ">");
          // Opaque très vite : pas de carte transparente qui se mélange à la précédente.
          tl.from(card, { opacity: 0, duration: 0.15, ease: "none" }, "<");
          if (i > 0) tl.to(items[i - 1], { scale: 0.9, yPercent: -6, opacity: 0.35, duration: 1 }, "<");
        });
        tl.to({}, { duration: 0.4 });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative flex h-dvh flex-col justify-center gap-8 overflow-hidden px-5 py-20 motion-reduce:h-auto md:px-10">
      <div data-head className="mx-auto w-full max-w-[1240px]">{head}</div>
      <div className="relative mx-auto grid h-[min(56vh,460px)] w-full max-w-[980px] motion-reduce:h-auto motion-reduce:gap-6">
        {cards.map((c, i) => (
          <div key={i} data-card className="col-start-1 row-start-1 motion-reduce:row-auto" style={{ zIndex: i }}>
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Mots qui s'allument un par un pendant que la section reste épinglée. */
export function ScrubWords({ text, className = "", dimClass = "opacity-15" }: { text: string; className?: string; dimClass?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const words = el.querySelectorAll("[data-w]");
        gsap
          .timeline({ scrollTrigger: { trigger: el, pin: true, scrub: 0.6, end: "+=140%" } })
          .fromTo(words, { opacity: 0.12, y: 18 }, { opacity: 1, y: 0, stagger: 0.08, ease: "none" })
          .to({}, { duration: 0.6 });
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} className="flex h-dvh items-center px-5 motion-reduce:h-auto motion-reduce:py-28 md:px-10">
      <p className={`mx-auto w-full max-w-[1240px] ${className}`}>
        {text.split(" ").map((w, i) => (
          <span key={i} data-w className={`inline-block ${dimClass} motion-reduce:opacity-100`}>
            {w}&nbsp;
          </span>
        ))}
      </p>
    </div>
  );
}

/** Contact : un panneau de couleur monte, le numéro arrive, les villes défilent. */
export function ContactWipe({ panelClass, children, marquee }: { panelClass: string; children: ReactNode; marquee?: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: el, pin: true, scrub: 0.8, end: "+=160%" } });
        tl.from(el.querySelector("[data-panel]"), { clipPath: "inset(100% 0% 0% 0%)", duration: 1, ease: "none" })
          .from(el.querySelectorAll("[data-rise]"), { yPercent: 80, opacity: 0, stagger: 0.15, duration: 0.8 }, "-=0.2")
          .from(el.querySelector("[data-big]"), { xPercent: 60, opacity: 0, duration: 1 }, "-=0.6");
        const mq = el.querySelector("[data-marquee]");
        if (mq) tl.fromTo(mq, { xPercent: 0 }, { xPercent: -45, ease: "none", duration: 2.2 }, 0.4);
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} className="relative h-dvh overflow-hidden motion-reduce:h-auto">
      <div data-panel className={`relative flex h-full flex-col justify-center gap-6 overflow-hidden px-5 pb-8 pt-20 md:gap-10 md:px-10 ${panelClass}`} style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
        <div className="mx-auto w-full max-w-[1240px]">{children}</div>
        {marquee && (
          <div data-marquee className="w-max whitespace-nowrap font-display text-[clamp(2rem,5.5vw,5rem)] font-black uppercase leading-none tracking-tight opacity-25 [font-stretch:125%]">
            {[...marquee, ...marquee].join(" · ")}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Le côté humain : la photo s'ouvre, puis les principes arrivent un par un
 * depuis la droite, les précédents restent visibles en plus discret.
 */
export function Principles({
  photo,
  head,
  items,
  accentText,
  ringClass,
}: {
  photo: StaticImageData;
  head: ReactNode;
  items: { title: string; text: string }[];
  accentText: string;
  ringClass: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const rows = q("[data-row]");
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: el, pin: true, scrub: 0.8, end: `+=${(items.length + 1) * 70}%` } });
        // Dès l'arrivée, la photo et le titre sont déjà là : l'écran n'est jamais vide.
        tl.fromTo(q("[data-pic]"), { clipPath: "inset(14% 14% 14% 14%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power2.inOut" })
          .from(q("[data-pic] img"), { scale: 1.2, duration: 0.8, ease: "power2.inOut" }, 0)
          .from(q("[data-head] > *"), { x: -24, opacity: 0.4, stagger: 0.08, duration: 0.5 }, 0);
        rows.forEach((row, i) => {
          tl.from(row, { xPercent: 40, opacity: 0, duration: 0.7 }, i === 0 ? 0.35 : ">-0.1");
          if (i > 0) tl.to(rows[i - 1], { opacity: 0.35, duration: 0.5 }, "<");
        });
        tl.to(rows[rows.length - 1], { opacity: 1, duration: 0.3 }).to(rows, { opacity: 1, duration: 0.5 }).to({}, { duration: 0.3 });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative flex h-dvh items-center overflow-hidden px-5 py-20 motion-reduce:h-auto md:px-10">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
        <div className="flex items-end gap-5 md:block">
          <div data-pic className={`relative aspect-square w-24 shrink-0 overflow-hidden ring-4 md:aspect-[4/5] md:w-full md:max-w-[min(330px,42vh)] ${ringClass}`}>
            <Image src={photo} alt="Gabin Verhille" fill sizes="(min-width: 768px) 30vw, 96px" className="object-cover object-[50%_20%]" />
          </div>
          <div data-head className="md:mt-6">{head}</div>
        </div>
        <ol className="divide-y divide-white/10 border-y border-white/10">
          {items.map((it, i) => (
            <li key={it.title} data-row className="grid grid-cols-[2.5rem_1fr] gap-x-4 py-3 md:grid-cols-[3.5rem_1fr] md:py-5">
              <span className={`font-display text-xl font-black [font-stretch:125%] md:text-2xl ${accentText}`}>0{i + 1}</span>
              <div>
                <h3 className="font-display text-[clamp(1.25rem,2.4vw,2rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] [font-stretch:125%]">{it.title}</h3>
                <p className="mt-1.5 max-w-[50ch] text-[15px] leading-snug text-mist md:text-base">{it.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
