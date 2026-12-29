import Image from "next/image";
import Link from "next/link";
import { productStatusLabel, type Product } from "@/content/products";
import { ArrowUpRight } from "@/components/ui/Icons";

/** Wide product card: copy on one side, the real product screen on the other. */
export function ProductCard({ product: p, headingLevel = "h2" }: { product: Product; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group relative grid overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-white via-mist to-ice transition-[border-color] duration-500 hover:border-action/40 lg:grid-cols-12">
      <div className="bp-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative flex flex-col p-8 sm:p-10 lg:col-span-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[0.72rem] tracking-[0.14em] text-muted">{p.code}</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 font-mono text-[0.68rem] tracking-[0.12em] text-action uppercase">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {productStatusLabel[p.status]}
          </span>
        </div>
        <Heading className="mt-8 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-tight font-medium text-navy">
          <Link href={`/products/${p.slug}`} data-cursor="Explore" className="after:absolute after:inset-0 after:content-['']">
            {p.name}
          </Link>
        </Heading>
        <p className="mt-2 font-mono text-[0.74rem] tracking-[0.08em] text-action uppercase">{p.kicker}</p>
        <p className="mt-5 text-[1.02rem] leading-relaxed text-muted">{p.intro}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {p.audiences.map((a) => (
            <li key={a.title} className="rounded-full bg-white px-3 py-1.5 text-[0.82rem] text-navy ring-1 ring-line">
              {a.title}
            </li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-2 pt-9 text-[0.95rem] font-medium text-action" aria-hidden="true">
          Explore {p.name}
          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
      <div className="relative min-h-[16rem] lg:col-span-7">
        <div className="absolute inset-y-8 right-0 left-8 overflow-hidden rounded-l-[1.25rem] border border-r-0 border-line bg-white shadow-[0_40px_80px_-50px_rgb(16_43_70/0.6)] transition-transform duration-700 group-hover:-translate-x-2 max-lg:inset-x-8 max-lg:rounded-[1.25rem] max-lg:border-r lg:inset-y-10">
          <Image
            src={p.screens[0].src}
            alt={p.screens[0].alt}
            fill
            sizes="(min-width: 1024px) 700px, 100vw"
            className="object-cover object-left-top"
          />
        </div>
      </div>
    </article>
  );
}
