import Image from "next/image";
import Link from "next/link";
import { mediaUrl } from "@/lib/strapi";
import type { Product } from "@/lib/types";
import { ImagePlaceholder } from "../ImagePlaceholder";

export function ProductCard({ product }: { product: Product }) {
  const img = product.images?.[0];
  const src = mediaUrl(img);
  const href = `/products/${product.category?.slug ?? "all"}/${product.slug}`;
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-md border border-line bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] bg-surface">
        {src ? (
          <Image
            src={src}
            alt={img?.alternativeText ?? product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
            unoptimized
          />
        ) : (
          <ImagePlaceholder label="Product photo" className="absolute inset-0" />
        )}
      </div>
      <div className="p-5">
        <h3 className="mb-1.5 text-lg font-extrabold text-primary group-hover:text-secondary">{product.name}</h3>
        {product.shortDescription && (
          <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-muted">{product.shortDescription}</p>
        )}
        <span className="text-sm font-bold text-secondary">View details →</span>
      </div>
    </Link>
  );
}
