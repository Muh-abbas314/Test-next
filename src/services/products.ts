export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
};

const BASE_URL = "https://fakestoreapi.com/products";

export async function fetchProducts(limit?: number): Promise<Product[]> {
  const url = limit ? `${BASE_URL}?limit=${limit}` : BASE_URL;
  const res = await fetch(url, { next: { revalidate: 3600 } });

  if (!res.ok) {
    throw new Error(`Failed to fetch products (${res.status})`);
  }

  return res.json() as Promise<Product[]>;
}

export async function fetchProduct(id: string | number): Promise<Product> {
  const res = await fetch(`${BASE_URL}/${id}`, { next: { revalidate: 3600 } });

  if (!res.ok) {
    throw new Error(`Failed to fetch product (${res.status})`);
  }

  return res.json() as Promise<Product>;
}

