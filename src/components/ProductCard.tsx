import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/services/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl bg-slate-50">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 40vw, 90vw"
          className="object-contain p-6 transition duration-300 group-hover:scale-105"
          priority={false}
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex-1 space-y-2">
          <p className="line-clamp-1 text-sm font-medium text-indigo-600">
            {product.category}
          </p>
          <h3 className="line-clamp-2 text-lg font-semibold text-slate-900">
            {product.title}
          </h3>
          <p className="text-sm text-slate-600 line-clamp-2">
            {product.description}
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900">
            ${product.price.toFixed(2)}
          </span>
          <Link
            href={`/products/${product.id}`}
            className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:border-indigo-300 hover:bg-indigo-100"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

