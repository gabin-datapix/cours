import Image from "next/image";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { PHONE_DISPLAY, TEL } from "@/lib/contact";

const DISPLAY = "font-display font-black uppercase [font-stretch:125%]";
const HALF = "group relative flex flex-col justify-end overflow-hidden px-6 pb-10 pt-24 md:px-12 md:pb-14";
const OBJ = "obj object-contain transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-rotate-3";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh flex-col font-body">
      <header className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-5 md:px-10">
        <span className="pointer-events-auto bg-bone px-4 py-2 text-sm font-bold text-carbon">Gabin Verhille</span>
        <a href={TEL} className="pointer-events-auto bg-bone px-4 py-2 text-sm font-bold text-carbon">{PHONE_DISPLAY}</a>
      </header>

      <div className="grid flex-1 md:grid-cols-[1fr_1fr] md:transition-[grid-template-columns] md:duration-700 md:ease-[cubic-bezier(0.16,1,0.3,1)] md:has-[.left:hover]:grid-cols-[1.35fr_1fr] md:has-[.right:hover]:grid-cols-[1fr_1.35fr]">
        <Link href="/maths-physique" className={`left bg-abyss text-bone ${HALF}`}>
          <div aria-hidden className="relative mx-auto mb-6 aspect-square w-[min(60vw,300px)] md:mb-10 md:w-[min(30vw,420px)]">
            <Image src={asset("/obj/m-compass.jpg")} alt="" fill sizes="(min-width: 768px) 30vw, 60vw" loading="eager" className={OBJ} />
          </div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-signal">Soutien scolaire</p>
          <h2 className={`${DISPLAY} mt-3 text-5xl leading-[0.86] tracking-[-0.03em] md:text-7xl`}>Maths et<br />physique</h2>
          <p className="mt-5 max-w-[34ch] text-lg text-mist">Du collège au post-bac. À domicile autour de Nantes ou en visio, 30 € de l&apos;heure.</p>
          <span className="mt-7 inline-flex w-fit items-center gap-2 bg-signal px-6 py-3.5 font-bold text-abyss">
            Voir les cours <ArrowRight weight="bold" className="transition-transform duration-500 group-hover:translate-x-1" />
          </span>
        </Link>

        <Link href="/ia" className={`right bg-carbon text-bone ${HALF}`}>
          <div aria-hidden className="relative mx-auto mb-6 aspect-square w-[min(60vw,300px)] md:mb-10 md:w-[min(30vw,420px)]">
            <Image src={asset("/obj/ia-laptop.jpg")} alt="" fill sizes="(min-width: 768px) 30vw, 60vw" loading="eager" className={OBJ} />
          </div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-ember">Cours d&apos;intelligence artificielle</p>
          <h2 className={`${DISPLAY} mt-3 text-5xl leading-[0.86] tracking-[-0.03em] md:text-7xl`}>L&apos;IA, à<br />votre niveau</h2>
          <p className="mt-5 max-w-[36ch] text-lg text-mist">De vos premiers pas sur ChatGPT jusqu&apos;aux automatisations du quotidien. À partir de 35 € de l&apos;heure.</p>
          <span className="mt-7 inline-flex w-fit items-center gap-2 bg-ember px-6 py-3.5 font-bold text-carbon">
            Voir les cours <ArrowRight weight="bold" className="transition-transform duration-500 group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </main>
  );
}
