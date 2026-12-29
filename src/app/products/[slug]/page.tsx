import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { getProduct, productContactHref, products, productStatusLabel } from "@/content/products";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeader, SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Spotlight";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { ScreenGallery } from "@/components/products/ScreenGallery";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return pageMetadata({ title: p.name, seoTitle: p.seoTitle, description: p.seoDescription, path: `/products/${p.slug}` });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const contact = productContactHref(p);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: p.name,
          description: p.seoDescription,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web browser",
          url: `${siteConfig.siteUrl}/products/${p.slug}`,
          image: `${siteConfig.siteUrl}${p.screens[0].src}`,
          publisher: { "@id": `${siteConfig.siteUrl}/#organization` },
        }}
      />

      <PageHero
        label={`${p.code} — ${p.name}`}
        crumbs={[
          { name: "Products", path: "/products" },
          { name: p.name, path: `/products/${p.slug}` },
        ]}
        title={p.headline}
        intro={p.intro}
      >
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <ButtonLink href={contact} arrow data-cursor="Request">
            Request early access
          </ButtonLink>
          <ButtonLink href="#screens" variant="secondary">
            See the product
          </ButtonLink>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 font-mono text-[0.72rem] tracking-[0.12em] text-action uppercase">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {productStatusLabel[p.status]}
          </span>
        </div>
      </PageHero>

      <section id="screens" className="scroll-mt-24 bg-white pb-24 sm:pb-28" aria-labelledby="screens-title">
        <Container>
          <h2 id="screens-title" className="sr-only">
            Product screens
          </h2>
          <ScreenGallery screens={p.screens} label={`${p.name} screens`} />
          <p className="mt-3 text-[0.82rem] text-muted">Screens from the product, shown with invented example data.</p>
        </Container>
      </section>

      <section className="bg-mist py-24 sm:py-28" aria-labelledby="audience-title">
        <Container>
          <SectionHeader index="01" label="Who it’s for" title={<span id="audience-title">One platform, four ways of working.</span>} />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {p.audiences.map((a, n) => (
              <Reveal as="li" key={a.title} delay={n * 70} className="bg-white p-7">
                <span className="font-mono text-[0.72rem] tracking-[0.14em] text-muted">0{n + 1}</span>
                <h3 className="mt-4 font-display text-[1.2rem] font-medium text-navy">{a.title}</h3>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">{a.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white py-24 sm:py-28" aria-labelledby="flow-title">
        <Container>
          <SectionHeader
            index="02"
            label="How it works"
            title={<span id="flow-title">From first message to rent day.</span>}
            intro="Each step hands its record to the next, so nothing is retyped and nobody has to ask where a buyer got to."
          />
          <ol className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
            <span className="signal-line absolute top-[1.15rem] right-0 left-0 hidden h-px bg-action/30 lg:block" aria-hidden="true" />
            {p.flow.map((f, n) => (
              <Reveal as="li" key={f.step} delay={n * 90} className="relative">
                <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-action/40 bg-white font-mono text-[0.74rem] text-action">
                  {f.step}
                </span>
                <h3 className="mt-5 font-display text-[1.3rem] font-medium text-navy">{f.title}</h3>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">{f.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-mist py-24 sm:py-28" aria-labelledby="highlights-title">
        <Container>
          <SectionHeader
            index="03"
            label="What’s inside"
            title={<span id="highlights-title">Built for how property actually moves.</span>}
            intro="Modules switch on per workspace, so each team sees only what it uses."
          />
          <Spotlight>
            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {p.highlights.map((h, n) => (
                <Reveal as="li" key={h.title} delay={(n % 3) * 80} className="spot-card rounded-[1.5rem] border border-line bg-white p-7">
                  <h3 className="font-display text-[1.2rem] font-medium text-navy">{h.title}</h3>
                  <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">{h.body}</p>
                </Reveal>
              ))}
            </ul>
          </Spotlight>
        </Container>
      </section>

      <section className="bg-white py-24 sm:py-28" aria-labelledby="phone-title">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionLabel index="04">In the field</SectionLabel>
              <h2 id="phone-title" className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-medium text-navy">
                The office in every agent’s pocket.
              </h2>
              <p className="mt-5 max-w-xl text-[1.04rem] leading-relaxed text-muted">{p.phone.caption}</p>
              <ul className="mt-8 space-y-3">
                {["Directions and one-tap call for every visit", "Check-in on arrival — off unless the workspace turns it on", "Leads, notes and outcomes saved without signal, sent once back online"].map((t) => (
                  <li key={t} className="flex gap-3 text-[1rem] text-navy">
                    <CheckIcon size={18} className="mt-1 shrink-0 text-action" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <Reveal className="flex justify-center lg:col-span-5 lg:col-start-8">
              <div className="w-[min(18rem,78vw)] overflow-hidden rounded-[2.4rem] border-[6px] border-navy bg-navy shadow-[0_40px_80px_-40px_rgb(16_43_70/0.7)]">
                <Image src={p.phone.src} alt={p.phone.alt} width={p.phone.width} height={p.phone.height} sizes="18rem" className="block h-auto w-full rounded-[1.9rem]" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-navy-950 py-24 text-white sm:py-28" aria-labelledby="rules-title">
        <Container>
          <SectionHeader
            index="05"
            tone="dark"
            label="Rules that never bend"
            title={<span id="rules-title">Trust is engineered in, not added later.</span>}
            intro="These are enforced in the product itself, not left to policy documents."
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {p.rules.map((r, n) => (
              <Reveal as="li" key={r.title} delay={(n % 3) * 80} className="bg-navy-950 p-7">
                <h3 className="font-display text-[1.15rem] font-medium text-white">{r.title}</h3>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-sky/70">{r.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white py-24 sm:py-28" aria-labelledby="plans-title">
        <Container>
          <SectionHeader
            index="06"
            label="Plans"
            title={<span id="plans-title">Pay for the modules you use.</span>}
            intro="Two plans and three add-ons. Add-ons work with either plan."
          />
          <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {p.plans.map((plan, n) => (
              <Reveal
                as="li"
                key={plan.key}
                delay={(n % 3) * 80}
                className={
                  plan.key === "growth"
                    ? "flex flex-col rounded-[1.5rem] border border-navy bg-navy p-7 text-white"
                    : "flex flex-col rounded-[1.5rem] border border-line bg-white p-7"
                }
              >
                <p className={plan.key === "growth" ? "font-mono text-[0.72rem] tracking-[0.14em] text-sky uppercase" : "font-mono text-[0.72rem] tracking-[0.14em] text-action uppercase"}>{plan.kind}</p>
                <h3 className={plan.key === "growth" ? "mt-3 font-display text-[1.5rem] font-medium text-white" : "mt-3 font-display text-[1.5rem] font-medium text-navy"}>{plan.name}</h3>
                <p className={plan.key === "growth" ? "mt-1 text-[0.95rem] text-sky/80" : "mt-1 text-[0.95rem] text-muted"}>{plan.summary}</p>
                <ul className="mt-6 space-y-2.5">
                  {plan.modules.map((m) => (
                    <li key={m} className={plan.key === "growth" ? "flex gap-3 text-[0.94rem] text-white" : "flex gap-3 text-[0.94rem] text-navy"}>
                      <CheckIcon size={16} className={plan.key === "growth" ? "mt-1 shrink-0 text-sky" : "mt-1 shrink-0 text-action"} />
                      {m}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>

          <div className="mt-14 grid gap-10 rounded-[1.75rem] border border-line bg-mist p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-display text-[1.5rem] font-medium text-navy">How pricing works</h3>
              <div className="mt-6">
                <ButtonLink href={contact} arrow>
                  Ask for pricing
                </ButtonLink>
              </div>
            </div>
            <ul className="space-y-4 lg:col-span-8">
              {p.pricing.map((t) => (
                <li key={t} className="flex gap-4 text-[1rem] leading-relaxed text-navy">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-mist py-16" aria-labelledby="works-title">
        <Container>
          <h2 id="works-title" className="font-mono text-[0.75rem] tracking-[0.14em] text-muted uppercase">
            Works with
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {p.worksWith.map((w) => (
              <li key={w} className="rounded-full border border-line bg-white px-4 py-2 text-[0.94rem] text-navy">
                {w}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white py-24 sm:py-28" aria-labelledby="faq-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionLabel index="07">Questions</SectionLabel>
              <h2 id="faq-title" className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-medium text-navy">
                Before you ask.
              </h2>
            </div>
            <dl className="divide-y divide-line border-y border-line lg:col-span-8">
              {p.faqs.map((f) => (
                <div key={f.q} className="py-6">
                  <dt className="font-display text-[1.15rem] font-medium text-navy">{f.q}</dt>
                  <dd className="mt-2 text-[1rem] leading-relaxed text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <CtaBand
        title={`See ${p.name} with your own listings.`}
        body="Tell us how your team works and where enquiries come from. We’ll arrange a walkthrough and early access."
        cta={{ href: contact, label: "Request early access" }}
      />
    </>
  );
}
