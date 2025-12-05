import { Geist, Geist_Mono } from "next/font/google";
import type { GetStaticProps } from "next";
import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import Seo from "@/components/Seo";
import { fetchProducts, type Product } from "@/services/products";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

type HomeProps = {
  products: Product[];
};

export default function Home({ products: initialProducts }: HomeProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isLoading, setIsLoading] = useState(initialProducts.length === 0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialProducts.length > 0) {
      return;
    }

    const load = async () => {
      try {
        setIsLoading(true);
        const data = await fetchProducts(12);
        setProducts(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setIsLoading(false);
      }
    };

    void load();
  }, [initialProducts]);

  return (
    <div
      className={`${geistSans.className} ${geistMono.className} min-h-screen bg-slate-50`}
    >
      <Seo
        title="Next Shop | Modern storefront powered by Fake Store API"
        description="Discover featured products with beautiful visuals and responsive design. Built with Next.js, TailwindCSS, and the Fake Store API."
        url="https://next-shop.local"
      />
      <main className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        <Hero
          title="Elevate your everyday essentials."
          subtitle="Handpicked products from the Fake Store API, rendered statically for speed and enhanced with modern UI patterns."
         
        />

        <section id="featured" className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
                Featured
              </p>
              <h2 className="text-2xl font-bold text-slate-900">
                Customer favorites
              </h2>
              <p className="text-sm text-slate-600">
                Data sourced from the Fake Store API and pre-rendered via
                getStaticProps.
              </p>
            </div>
            <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-700 shadow-sm">
              {products.length} products
            </span>
          </div>

          <ProductGrid products={products} isLoading={isLoading} error={error} />
        </section>
      </main>
    </div>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  try {
    const products = await fetchProducts(12);

    return {
      props: { products },
      revalidate: 60 * 60, // revalidate hourly
    };
  } catch {
    return {
      props: { products: [] },
      revalidate: 10 * 60,
    };
  }
};
