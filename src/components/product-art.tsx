import type { Product } from "@/lib/products";

export function ProductArt({ product, large = false }: { product: Product; large?: boolean }) {
  const line = "art-line";
  const fold = "art-fold";
  const art = product.art;

  return (
    <svg
      aria-hidden="true"
      className={large ? "product-art product-art-large" : "product-art"}
      viewBox="0 0 180 140"
      fill="none"
      role="presentation"
    >
      <g className="product-art-main">
        {art === 0 && (
          <>
            <path className={line} d="M56 48 90 61 124 48 118 118H62L56 48Z" />
            <path className={line} d="M70 52c0-22 8-32 20-32s20 10 20 32M72 55c0-16 6-24 18-24s18 8 18 24" />
            <path className={fold} d="M60 66h60M64 103h52" />
            <path className={line} d="M46 47 90 30l44 17-44 17-44-17Z" />
          </>
        )}
        {art === 1 && (
          <>
            <path className={line} d="m45 54 25-18h40l25 18-10 15v43H55V69L45 54Z" />
            <path className={fold} d="M55 69h70M70 36l-9 33m54-33 10 33M72 112V69m36 43V69" />
            <path className={line} d="M70 36V23h40v13M45 54h90" />
          </>
        )}
        {art === 2 && (
          <>
            <ellipse className={line} cx="89" cy="72" rx="48" ry="25" />
            <ellipse className={fold} cx="89" cy="72" rx="30" ry="15" />
            <path className={line} d="M70 103h15l7-57h-15l-7 57Zm31 0h15l-7-57H94l7 57Z" />
            <path className={fold} d="M70 90h17m15 0h17" />
          </>
        )}
        {art === 3 && (
          <>
            <path className={line} d="M55 36h70l-9 74H64l-9-74Z" />
            <path className={fold} d="M61 49h58m-53 45h48" />
            <path className={line} d="M68 28h45v10H68zM73 122h35" />
            <path className={fold} d="M78 53c-6 10 7 11 2 21s8 10 2 19m19-40c-5 10 7 11 2 21s7 10 2 19" />
          </>
        )}
        {art === 4 && (
          <>
            <path className={line} d="M51 53 89 34l40 19v48l-40 20-38-20V53Z" />
            <path className={line} d="m51 53 38 20 40-20M89 73v48" />
            <path className={fold} d="M70 43v49m38-49v49M61 101l28-15 30 15" />
            <path className={line} d="M72 26 89 17l18 9" />
          </>
        )}
        {art === 5 && (
          <>
            <ellipse className={line} cx="87" cy="52" rx="34" ry="14" />
            <path className={line} d="M53 52v40c0 8 15 15 34 15s34-7 34-15V52" />
            <ellipse className={fold} cx="87" cy="92" rx="34" ry="15" />
            <ellipse className={line} cx="87" cy="52" rx="13" ry="6" />
            <path className={fold} d="M100 53c15 7 28 17 26 27-1 6-7 9-16 10" />
          </>
        )}
        {art === 6 && (
          <>
            <circle className={line} cx="77" cy="70" r="34" />
            <circle className={fold} cx="77" cy="70" r="17" />
            <path className={line} d="m104 90 33 20-6 10-34-22" />
            <path className={fold} d="M111 93 86 55M67 52l20 36" />
            <path className={line} d="M48 119h64" />
          </>
        )}
        {art === 7 && (
          <>
            <path className={line} d="M54 62c0-19 15-33 36-33s36 14 36 33v12H54V62Z" />
            <path className={fold} d="M62 64c2-13 12-23 28-23s26 10 28 23" />
            <path className={line} d="M67 80v38m46-38v38M67 95h46m-46 17h46" />
            <path className={fold} d="M74 81v36m32-36v36" />
          </>
        )}
      </g>
    </svg>
  );
}
