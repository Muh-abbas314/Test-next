import type { Product } from "@/services/products";
import ProductCard from "./ProductCard";

type ProductGridProps = {
  products: Product[];
  isLoading?: boolean;
  error?: string | null;
};

const skeletonItems = Array.from({ length: 8 }, (_, i) => i);

export default function ProductGrid({
  products,
  isLoading = false,
  error = null,
}: ProductGridProps) {
  if (error) {
    return (
      <div className="rounded-2xl bg-red-50 p-6 text-red-700">
        <p className="font-semibold">Could not load products.</p>
        <p className="text-sm text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div
      id="products"
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {isLoading
        ? skeletonItems.map((item) => (
            <div
              key={item}
              className="animate-pulse rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="mb-4 aspect-[4/3] rounded-xl bg-slate-100" />
              <div className="mb-2 h-3 w-2/3 rounded bg-slate-100" />
              <div className="mb-2 h-3 w-full rounded bg-slate-100" />
              <div className="mb-2 h-3 w-5/6 rounded bg-slate-100" />
              <div className="mt-4 flex items-center justify-between">
                <div className="h-4 w-16 rounded bg-slate-100" />
                <div className="h-8 w-24 rounded-full bg-slate-100" />
              </div>
            </div>
          ))
        : products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
    </div>
  );
}

