import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import type { GetStaticPaths, GetStaticProps } from "next";
import Seo from "@/components/Seo";
import { fetchProduct, fetchProducts, type Product } from "@/services/products";

type ProductPageProps = {
  product: Product | null;
};

export default function ProductPage({ product }: ProductPageProps) {
  const router = useRouter();

  if (router.isFallback) {
    return (
      <main className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-6 py-12">
        <div className="flex w-full max-w-xl flex-col gap-4 rounded-2xl bg-white p-8 shadow-md">
          <div className="h-6 w-32 animate-pulse rounded bg-slate-200" />
          <div className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-slate-200" />
          <div className="space-y-3">
            <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
          </div>
          <div className="flex gap-3">
            <div className="h-10 flex-1 animate-pulse rounded-full bg-slate-200" />
            <div className="h-10 w-36 animate-pulse rounded-full bg-slate-200" />
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-6 py-12">
        <div className="rounded-2xl bg-red-50 p-8 text-center text-red-700 shadow">
          <p className="text-lg font-semibold">Product not found.</p>
          <Link href="/" className="mt-4 inline-block text-sm font-medium underline">
            Back to products
          </Link>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    alert(`${product.title} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Seo
        title={`${product.title} | Next Shop`}
        description={product.description}
        url={`https://next-shop.local/products/${product.id}`}
        image={product.image}
      />
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:underline"
        >
          ← Back to products
        </Link>

        <div className="mt-8 grid gap-10 rounded-3xl bg-white p-8 shadow-xl md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-50">
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-contain p-8"
              priority
            />
          </div>

          <div className="flex flex-col gap-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
                {product.category}
              </p>
              <h1 className="text-3xl font-bold text-slate-900">{product.title}</h1>
              <p className="text-lg text-slate-700">{product.description}</p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-slate-900">
                ${product.price.toFixed(2)}
              </span>
              {product.rating ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700">
                  ★ {product.rating.rate} ({product.rating.count})
                </span>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleAddToCart}
                className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl"
              >
                Add to Cart
              </button>
              <a
                href="#details"
                className="rounded-full border border-indigo-100 bg-indigo-50 px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:border-indigo-200 hover:bg-indigo-100"
              >
                View Details
              </a>
            </div>

            <div id="details" className="rounded-2xl bg-slate-50 p-4">
              <h2 className="text-lg font-semibold text-slate-900">Product details</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>Category: {product.category}</li>
                <li>SKU: #{product.id}</li>
                <li>Ships in 2-4 business days.</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const products = await fetchProducts(6);
    const paths = products.map((product) => ({ params: { id: String(product.id) } }));
    return { paths, fallback: true };
  } catch {
    return { paths: [], fallback: true };
  }
};

export const getStaticProps: GetStaticProps<ProductPageProps> = async (context) => {
  const idParam = context.params?.id;

  if (!idParam || Array.isArray(idParam)) {
    return { notFound: true };
  }

  try {
    const product = await fetchProduct(idParam);

    return {
      props: { product },
      revalidate: 60 * 60,
    };
  } catch {
    return { notFound: true, revalidate: 10 * 60 };
  }
};

