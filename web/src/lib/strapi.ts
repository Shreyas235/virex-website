import { cacheLife, cacheTag } from "next/cache";
import type { Application, Article, Category, Media, Product, Resource } from "./types";

// Server-side address of Strapi, and the address the visitor's browser uses for images.
const BASE = process.env.STRAPI_URL ?? "http://localhost:1337";
const PUBLIC_BASE = process.env.NEXT_PUBLIC_STRAPI_URL ?? BASE;
const TOKEN = process.env.STRAPI_API_TOKEN;

type Listing<T> = { data: T[] };

async function get<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${BASE}/api${path}`, {
      headers: TOKEN ? { Authorization: `Bearer ${TOKEN}` } : undefined,
    });
    if (!res.ok) {
      console.error(`[strapi] ${res.status} for ${path}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.error(`[strapi] could not reach ${BASE}`, err);
    return null;
  }
}

export function mediaUrl(m?: Media | null): string | null {
  if (!m?.url) return null;
  return m.url.startsWith("http") ? m.url : `${PUBLIC_BASE}${m.url}`;
}

const PRODUCT_CARD =
  "populate[images]=true&populate[category]=true";

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("strapi", "categories");
  const res = await get<Listing<Category>>(
    "/categories?sort=displayOrder:asc&populate[image]=true",
  );
  return res?.data ?? [];
}

export async function getCategory(slug: string): Promise<Category | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("strapi", "categories");
  const res = await get<Listing<Category>>(
    `/categories?filters[slug][$eq]=${encodeURIComponent(slug)}&populate[image]=true&populate[seo]=true`,
  );
  return res?.data?.[0] ?? null;
}

export async function getAllProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("strapi", "products");
  const res = await get<Listing<Product>>(
    `/products?sort=displayOrder:asc&${PRODUCT_CARD}&pagination[pageSize]=100`,
  );
  return res?.data ?? [];
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("strapi", "products");
  const res = await get<Listing<Product>>(
    `/products?filters[category][slug][$eq]=${encodeURIComponent(slug)}&sort=displayOrder:asc&${PRODUCT_CARD}&pagination[pageSize]=100`,
  );
  return res?.data ?? [];
}

export async function getProduct(
  categorySlug: string,
  productSlug: string,
): Promise<Product | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("strapi", "products");
  const q = [
    `filters[slug][$eq]=${encodeURIComponent(productSlug)}`,
    `filters[category][slug][$eq]=${encodeURIComponent(categorySlug)}`,
    "populate[images]=true",
    "populate[category]=true",
    "populate[applications]=true",
    "populate[construction]=true",
    "populate[specTable]=true",
    "populate[resources][populate][file]=true",
    "populate[faqs]=true",
    "populate[relatedProducts][populate][images]=true",
    "populate[relatedProducts][populate][category]=true",
    "populate[seo][populate][ogImage]=true",
  ].join("&");
  const res = await get<Listing<Product>>(`/products?${q}`);
  return res?.data?.[0] ?? null;
}

export async function getProductBySlug(
  slug: string,
): Promise<{ documentId: string; name: string; slug: string } | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("strapi", "products");
  const res = await get<Listing<{ documentId: string; name: string; slug: string }>>(
    `/products?filters[slug][$eq]=${encodeURIComponent(slug)}&fields[0]=name&fields[1]=slug`,
  );
  return res?.data?.[0] ?? null;
}

export async function getApplications(): Promise<Application[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("strapi", "applications");
  const res = await get<Listing<Application>>("/applications?sort=displayOrder:asc&populate[image]=true");
  return res?.data ?? [];
}

export async function getApplication(slug: string): Promise<(Application & { products?: Product[] }) | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("strapi", "applications", "products");
  const res = await get<Listing<Application & { products?: Product[] }>>(
    `/applications?filters[slug][$eq]=${encodeURIComponent(slug)}&populate[image]=true&populate[products][populate][images]=true&populate[products][populate][category]=true`,
  );
  return res?.data?.[0] ?? null;
}

export async function getResources(): Promise<Resource[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("strapi", "resources");
  const res = await get<Listing<Resource>>("/resources?sort=title:asc&populate[file]=true&pagination[pageSize]=100");
  return res?.data ?? [];
}

export async function getArticles(topic?: string): Promise<Article[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("strapi", "articles");
  const f = topic ? `&filters[topic][$eq]=${encodeURIComponent(topic)}` : "";
  const res = await get<Listing<Article>>(`/articles?sort=publishedAt:desc&populate[coverImage]=true&pagination[pageSize]=100${f}`);
  return res?.data ?? [];
}

export async function getArticle(slug: string): Promise<Article | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("strapi", "articles");
  const res = await get<Listing<Article>>(
    `/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&populate[coverImage]=true&populate[relatedProducts][populate][images]=true&populate[relatedProducts][populate][category]=true&populate[seo]=true`,
  );
  return res?.data?.[0] ?? null;
}
