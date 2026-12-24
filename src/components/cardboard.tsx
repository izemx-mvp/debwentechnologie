import type { ReactNode } from "react";

import { findPhoto } from "@/lib/photos";
import { ProductArt } from "./product-art";

/** A closed carton seen from the front, its top and right side in light and shade. */
export function Carton({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`carton ${className}`}>
      <span className="carton-top" aria-hidden="true" />
      <span className="carton-side" aria-hidden="true" />
      <div className="carton-front">{children}</div>
    </div>
  );
}

/** The photo when the file exists in src/assets/images, otherwise the matching drawing on a plain panel. */
export function PhotoPanel({
  name,
  alt,
  drawing,
  tone = "kraft",
  className = "",
}: {
  name: string;
  alt: string;
  drawing: string;
  tone?: "kraft" | "lime";
  className?: string;
}) {
  const photo = findPhoto(name);
  return (
    <span className={`photo-panel photo-panel-${tone} ${className}`}>
      {photo ? (
        <img src={photo} alt={alt} loading="lazy" />
      ) : (
        <ProductArt product={{ slug: drawing }} large />
      )}
    </span>
  );
}

const waveLength = 200;
const wave = `M-100 170${Array.from({ length: 20 }, (_, i) => {
  const x = -100 + i * waveLength;
  return `C${x + 55} 170 ${x + 45} 30 ${x + 100} 30S${x + 145} 170 ${x + 200} 170`;
}).join("")}`;

/** The large fluted layer of a sheet of cardboard, as wide as the page. */
export function Flute({ thin = false }: { thin?: boolean }) {
  return (
    <svg
      className={thin ? "flute flute-thin" : "flute"}
      viewBox={thin ? "0 0 3600 200" : "0 0 1400 200"}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path className="flute-shadow" d={wave} transform="translate(9 9)" />
      <path className="flute-edge-line" d={wave} />
      <path className="flute-body" d={wave} />
      <path className="flute-light" d={wave} transform="translate(-3 -6)" />
    </svg>
  );
}

const torn = Array.from({ length: 121 }, (_, i) => {
  const jag = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  return `L${i * 10} ${(5 + jag * 11 + (i % 7 === 0 ? 6 : 0)).toFixed(1)}`;
}).join("");

/** A torn paper edge hanging from the block above it. */
export function TornEdge() {
  return (
    <svg className="torn-edge" viewBox="0 0 1200 28" preserveAspectRatio="none" aria-hidden="true">
      <path className="torn-fibre" d={`M0 0${torn}L1200 0Z`} transform="translate(0 5)" />
      <path className="torn-paper" d={`M0 0${torn}L1200 0Z`} />
    </svg>
  );
}
