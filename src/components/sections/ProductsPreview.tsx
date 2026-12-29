import { products } from "@/content/products";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/products/ProductCard";

/** Homepage feature for NEXVYRA's own products. Renders nothing if there are none. */
export function ProductsPreview({ index }: { index?: string }) {
  if (products.length === 0) return null;
  return (
    <section className="bg-white py-24 sm:py-32" aria-labelledby="products-title">
      <Container>
        <SectionHeader
          index={index}
          label="Our products"
          title={<span id="products-title">Built by us. Run by us.</span>}
          intro="Software products we design, operate and support ourselves."
        />
        <ul className="mt-16 space-y-8">
          {products.map((p) => (
            <Reveal as="li" key={p.slug}>
              <ProductCard product={p} headingLevel="h3" />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
