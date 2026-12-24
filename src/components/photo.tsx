import { type CSSProperties } from "react";

import { familyScenes, type Tone } from "@/data/stages";
import { findPhoto } from "@/lib/photos";
import { productFamilies, type Product } from "@/lib/products";

export const toneStyle = (tone: Tone) =>
  ({
    "--bg": tone.bg,
    "--word": tone.word,
    "--ink-on": tone.ink,
    "--label": tone.label ?? tone.word,
    "--tint": tone.tint ?? `color-mix(in srgb, ${tone.bg} 52%, #fff)`,
  }) as CSSProperties;

export const sceneOf = (product: Product) =>
  familyScenes[productFamilies.findIndex((name) => name === product.family)] ?? familyScenes[0]!;

/** An image from src/assets/images, by base name. Nothing is shown if the file is missing. */
export function Photo({
  name,
  alt,
  className = "",
  eager = false,
}: {
  name: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const url = findPhoto(name);
  return url ? (
    <img
      className={className}
      src={url}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  ) : null;
}

/** One product, whole and centred, on a pale tint of its family colour. */
export function ProductPhoto({ product, eager }: { product: Product; eager?: boolean }) {
  return (
    <span className="product-photo" style={toneStyle(sceneOf(product))}>
      <Photo name={`produit-${product.slug}`} alt={product.name} eager={eager} />
    </span>
  );
}
