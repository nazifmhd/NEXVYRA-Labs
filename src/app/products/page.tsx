import { pageMetadata } from "@/lib/seo";
import { products } from "@/content/products";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = pageMetadata({
  title: "Products",
  seoTitle: "Products — EstateAI Real-Estate Operations Platform",
  description: "Software products built and run by NEXVYRA Labs, starting with EstateAI: real-estate operations from first enquiry to rent day.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        label="Products"
        crumbs={[{ name: "Products", path: "/products" }]}
        title={<>Products we build, run and stand behind.</>}
        intro="Alongside client work, we build our own software products — designed with the same engineering discipline and supported by the team that wrote them."
      />
      <section className="bg-white pb-24 sm:pb-32" aria-label="Products">
        <Container>
          <ul className="space-y-8">
            {products.map((p) => (
              <Reveal as="li" key={p.slug}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand
        title="Need something built for you instead?"
        body="If a product doesn’t fit how your organisation works, we design and engineer systems around it."
      />
    </>
  );
}
