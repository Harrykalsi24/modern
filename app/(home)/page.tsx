import Nav from "@/components/layout/Nav";
import MainContentSection from "@/components/home/MainContentSection";
import ContactSection from "@/components/home/ContactSection";
import DocumentClasses from "@/components/interactions/DocumentClasses";
import PageRuntime from "@/components/interactions/PageRuntime";
import { CatalogProvider } from "@/components/providers/CatalogProvider";
import { fetchCatalogData } from "@/lib/supabase/catalog";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { products, categories, error } = await fetchCatalogData();

  return (
    <CatalogProvider
      initialProducts={products}
      initialCategories={categories}
      initialError={error}
    >
      <DocumentClasses />
      <PageRuntime />
      <a
        className="skip py-2.5 px-4 z-[200] [background:var(--c-ink)] text-[color:var(--c-cream)] fixed -top-15 left-4 focus:top-4"
        href="#main"
      >
        Skip to content
      </a>
      <Nav />
      <MainContentSection />
      <ContactSection />
    </CatalogProvider>
  );
}
