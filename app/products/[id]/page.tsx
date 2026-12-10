import Nav from "@/components/layout/Nav";
import ContactSection from "@/components/home/ContactSection";
import DocumentClasses from "@/components/interactions/DocumentClasses";
import PageRuntime from "@/components/interactions/PageRuntime";
import ArrivalsAndCart from "@/components/interactions/ArrivalsAndCart";
import ProductDetailMotion from "@/components/interactions/ProductDetailMotion";
import ProductPreset from "@/components/products/ProductPreset";
import { fetchProductById } from "@/lib/supabase/catalog";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { product, related, error } = await fetchProductById(id);

  return (
    <>
      <DocumentClasses />
      <PageRuntime />
      <ArrivalsAndCart />
      <ProductDetailMotion />
      <Nav solid />
      <ProductPreset product={product} related={related} error={error} />
      <ContactSection />
    </>
  );
}
