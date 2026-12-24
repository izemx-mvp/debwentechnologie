import type { ReactNode } from "react";

import type { Product } from "@/lib/products";

type Fill = "k" | "d" | "l" | "c" | "g" | "o" | "n";

/** A cut line, with its paper colour. k kraft, d shaded kraft, l light kraft, c cream, g lime, o olive, n none. */
const S = ({ d, f = "n" }: { d: string; f?: Fill }) => (
  <path className={`art-line art-${f}`} d={d} />
);
/** A dashed fold line. */
const F = ({ d }: { d: string }) => <path className="art-fold" d={d} />;
const E = ({
  x,
  y,
  rx,
  ry,
  f = "n",
}: {
  x: number;
  y: number;
  rx: number;
  ry: number;
  f?: Fill;
}) => <ellipse className={`art-line art-${f}`} cx={x} cy={y} rx={rx} ry={ry} />;

const glove =
  "M62 124V92L48 76c-4-5 2-11 7-7l9 9V42c0-7 9-7 9 0v24-32c0-7 9-7 9 0v32-28c0-7 9-7 9 0v30-20c0-7 9-7 9 0v40c0 12-4 16-4 22v14Z";

const drawings: Record<string, ReactNode> = {
  "sachet-kraft-poignees-plates": (
    <>
      <S f="l" d="M50 50l16-10h64l-14 10Z" />
      <S f="l" d="M66 50V18h34v32h-9V27H75v23Z" />
      <S f="k" d="M50 50h66v78H50Z" />
      <S f="d" d="M116 50l14-10v76l-14 12Z" />
      <S f="g" d="M70 72h26v26H70Z" />
      <F d="M50 114h66l14-11" />
    </>
  ),
  "sachet-kraft-fond-plat": (
    <>
      <S f="d" d="M112 40l18-10v82l-18 16Z" />
      <S f="k" d="M52 40l5-7 5 7 5-7 5 7 5-7 5 7 5-7 5 7 5-7 5 7 5-7 5 7v88H52Z" />
      <S f="c" d="M52 62h60v22H52Z" />
      <F d="M121 36v84M52 108h60l18-13M52 108l12 20m48-20-12 20" />
    </>
  ),
  "papier-kraft-emballage": (
    <>
      <S f="d" d="M18 98l58-34h86l-58 34Z" />
      <S f="l" d="M18 89l58-34h86l-58 34Z" />
      <S f="k" d="M18 80l58-34h58c4 10 14 14 28 0l-58 34Z" />
      <S f="c" d="M134 46c-2-16 10-24 22-16-8 0-12 8 6 16-12 12-24 10-28 0Z" />
      <F d="M47 63h86" />
    </>
  ),
  "boite-patissiere": (
    <>
      <S f="c" d="M28 70l26-26h100l-26 26Z" />
      <S f="k" d="M28 70h100v44H28Z" />
      <S f="d" d="M128 70l26-26v44l-26 26Z" />
      <S f="g" d="M72 70l26-26h10L82 70v44H72Z" />
      <S f="g" d="M90 55c-22-4-26-24-14-26 8-1 14 14 14 26 2-14 12-26 20-22 10 5 0 22-20 22Z" />
    </>
  ),
  "boite-gateau-fenetre": (
    <>
      <S f="l" d="M30 48l20-20h100l-20 20Z" />
      <S f="k" d="M30 48h100v74H30Z" />
      <S f="d" d="M130 48l20-20v74l-20 20Z" />
      <S f="c" d="M42 60h76v50H42Z" />
      <S f="g" d="M56 88h48v22H56Z" />
      <S
        f="l"
        d="M56 88c0-12 48-12 48 0 0 8-8 8-8 2 0 9-10 9-10 1 0 10-12 9-12 0 0 8-9 7-9-1 0 6-9 5-9-2Z"
      />
      <S f="o" d="M76 78a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z" />
      <F d="M48 104l18-38M100 70l12-6" />
    </>
  ),
  "barquette-carton-patissiere": (
    <>
      <S f="l" d="M20 72l22-22h96l22 22Z" />
      <S f="c" d="M36 74c-2-28 36-28 34 0Z" />
      <S f="g" d="M72 74c-2-30 38-30 36 0Z" />
      <S f="c" d="M110 74c-2-28 36-28 34 0Z" />
      <S f="k" d="M20 72h140l-16 42H36Z" />
      <F d="M28 82h124M42 82l8 32m88-32-8 32" />
    </>
  ),
  "assiettes-jetables": (
    <>
      <S f="d" d="M22 84c0 40 136 40 136 0Z" />
      <E x={90} y={84} rx={68} ry={28} f="k" />
      <E x={90} y={75} rx={68} ry={28} f="l" />
      <E x={90} y={65} rx={68} ry={28} f="c" />
      <E x={90} y={67} rx={42} ry={15} f="g" />
      <F d="M36 65c0-26 108-26 108 0" />
    </>
  ),
  "gobelets-jetables": (
    <>
      <S f="k" d="M96 34h50l-8 78h-34Z" />
      <E x={121} y={34} rx={25} ry={6} f="l" />
      <S f="c" d="M38 44h62l-10 84H48Z" />
      <S f="g" d="M42 72h54l-4 32H46Z" />
      <E x={69} y={44} rx={31} ry={8} f="l" />
      <F d="M47 112h44" />
    </>
  ),
  "couverts-jetables": (
    <>
      <S f="k" d="M38 16v30c0 9 5 13 9 14v62h10V60c4-1 9-5 9-14V16h-6v26h-5V16h-6v26h-5V16Z" />
      <S f="c" d="M84 122V16c14 6 18 28 18 56h-8v50Z" />
      <S f="g" d="M126 62c-20-8-18-46 5-46s25 38 5 46v60h-10Z" />
      <F d="M47 106h10m27 0h10m32 0h10" />
    </>
  ),
  "papier-aluminium-rouleau": (
    <>
      <S f="c" d="M36 74l22-52h86l-18 52Z" />
      <F d="M52 60l26-30m-6 36 34-38m-8 38 26-30" />
      <S f="l" d="M20 84l14-14h122l-14 14Z" />
      <S f="k" d="M20 84h122v32H20Z" />
      <S f="d" d="M142 84l14-14v32l-14 14Z" />
      <S f="g" d="M34 92h58v16H34Z" />
      <S d="M20 84l5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5" />
    </>
  ),
  "feuilles-aluminium": (
    <>
      <S f="k" d="M52 34l84-10 10 82-84 10Z" />
      <S f="l" d="M42 30h84v84H42Z" />
      <S f="c" d="M32 40l82-12 10 66c-8 2-16 8-18 18l-62 8Z" />
      <S f="g" d="M106 112c2-10 10-16 18-18l-4 12Z" />
      <F d="M32 40l38 26 44-38M70 66l-26 54m26-54 54 28M70 66l36 46" />
    </>
  ),
  "papier-cuisson-rouleau": (
    <>
      <S f="c" d="M44 56h92l26 62H18Z" />
      <S f="l" d="M44 28h92v36H44Z" />
      <E x={136} y={46} rx={10} ry={18} f="k" />
      <E x={136} y={46} rx={4} ry={8} f="o" />
      <S f="l" d="M44 28c-14 0-14 36 0 36" />
      <F d="M36 78h108M28 98h124" />
    </>
  ),
  "carton-ondule-rouleau": (
    <>
      <S f="k" d="M34 42v66c0 24 88 24 88 0V42Z" />
      <S f="d" d="M122 60c14 2 26 8 34 16v44c-10-8-22-12-34-12Z" />
      <E x={78} y={42} rx={44} ry={20} f="l" />
      <S d="M112 42c0 18-66 18-66 0s54-16 54 0-42 12-42 0 28-10 28 0-14 6-14 0" />
      <F d="M44 58v60m12-56v60m12-58v61m12-61v61m12-61v60m12-62v58m30-48v48m12-42v44" />
    </>
  ),
  "carton-expedition": (
    <>
      <S f="l" d="M32 50l58-24 58 24-58 24Z" />
      <S f="k" d="M32 50l58 24v58l-58-26Z" />
      <S f="d" d="M148 50L90 74v58l58-26Z" />
      <S f="g" d="M55 40.5l12-5 58 24v14l-12 5v-14Z" />
      <S f="c" d="M42 76l26 11v18L42 94Z" />
      <S d="M107 112V96l-5 7m5-7 5 3m16 4V87l-5 7m5-7 5 3" />
    </>
  ),
  "plaque-carton-ondule": (
    <>
      <S f="d" d="M16 98l44-36h104v14l-44 36H16Z" />
      <S f="l" d="M16 66l44-36h104l-44 36Z" />
      <S f="d" d="M120 66l44-36v18l-44 36Z" />
      <S f="c" d="M16 66h104v18H16Z" />
      <S d="M16 82c6 0 6-14 13-14s7 14 13 14 7-14 13-14 7 14 13 14 7-14 13-14 7 14 13 14 7-14 13-14 7 14 13 14" />
      <F d="M48 40h104M34 52h104" />
    </>
  ),
  "film-etirable-manuel": (
    <>
      <S f="c" d="M104 38l48-8v74l-48 10Z" />
      <S f="o" d="M66 10h16v22H66Zm0 104h16v20H66Z" />
      <S f="g" d="M42 34v76c0 14 64 14 64 0V34Z" />
      <E x={74} y={34} rx={32} ry={10} f="l" />
      <E x={74} y={34} rx={10} ry={4} f="k" />
      <F d="M52 48v66m44-66v66M118 46v58m18-62v58" />
    </>
  ),
  "film-a-bulles": (
    <>
      <S f="c" d="M34 40h106v84H34Z" />
      {[62, 82, 102].map((y, row) =>
        [48, 66, 84, 102, 120].map((x) => (
          <E
            key={`${x}-${y}`}
            x={x + (row % 2) * 6}
            y={y}
            rx={7}
            ry={7}
            f={(x + y) % 4 === 0 ? "g" : "l"}
          />
        )),
      )}
      <S f="k" d="M34 18h106v32H34c-12 0-12-32 0-32Z" />
      <E x={140} y={34} rx={9} ry={16} f="l" />
      <E x={140} y={34} rx={3} ry={6} f="o" />
      <F d="M34 116h106" />
    </>
  ),
  "housse-protection": (
    <>
      <S f="k" d="M20 112h140v7H20Zm8 7h18v11H28Zm53 0h18v11H81Zm53 0h18v11h-18Z" />
      <S
        f="g"
        d="M40 30c0-8 6-12 14-12h72c8 0 14 4 14 12l8 76c-8 8-14-4-22 2s-14-6-24 0-14-6-24 0-14-6-24 0-14-4-22-2Z"
      />
      <S f="l" d="M56 60h34v44H56Zm34 0h34v44H90ZM73 32h34v28H73Z" />
      <F d="M48 34l-6 62m90-62 6 62M56 24h66" />
    </>
  ),
  "ruban-adhesif-emballage": (
    <>
      <S f="d" d="M88 26a42 42 0 1 1 0 84h20a42 42 0 1 0 0-84Z" />
      <E x={82} y={68} rx={42} ry={42} f="g" />
      <E x={82} y={68} rx={24} ry={24} f="k" />
      <E x={82} y={68} rx={18} ry={18} f="c" />
      <S f="g" d="M82 110h66l5-4 -3-5 4-4-4-5H112" />
      <F d="M49 68a33 33 0 0 1 33-33" />
    </>
  ),
  "ruban-papier-kraft": (
    <>
      <S f="d" d="M26 56v26c0 26 100 26 100 0V56Z" />
      <E x={76} y={56} rx={50} ry={20} f="k" />
      <E x={76} y={56} rx={20} ry={8} f="c" />
      <F d="M40 56c0-18 72-18 72 0M46 58c4 14 58 14 62 0" />
      <S f="l" d="M126 58c4 22 14 24 30 18v26c-20 8-60 12-88 0 30 2 58-6 58-22Z" />
      <S f="g" d="M134 80c6 2 12 0 18-3v12c-6 3-12 4-18 3Z" />
    </>
  ),
  "devidoir-ruban": (
    <>
      <S f="d" d="M98 34a30 30 0 1 1-34 44l12-6Z" />
      <E x={82} y={58} rx={36} ry={36} f="g" />
      <E x={82} y={58} rx={20} ry={20} f="c" />
      <S f="o" d="M18 120l8-46h22c4 26 58 30 70 6l8-26h16l-2 26 18 40Z" />
      <E x={82} y={58} rx={6} ry={6} f="k" />
      <S f="c" d="M126 54l-3-7 6 2 3-6 4 5 6-3v9Z" />
      <S f="g" d="M108 33l28 16" />
      <F d="M30 110h114" />
    </>
  ),
  "charlotte-jetable": (
    <>
      <S f="g" d="M34 92C10 74 22 44 44 42 50 20 78 14 92 24c18-10 44 0 46 20 22 6 28 34 8 48Z" />
      <S f="c" d="M34 92c-6-2-10 12 0 14 30 10 82 10 112 0 10-2 6-16 0-14-34 8-78 8-112 0Z" />
      <F d="M52 90c-8-16-6-32 4-42m18 44c-6-24-4-40 4-60m16 62c2-24 0-42 4-60m12 58c8-18 8-32 2-46m14 42c6-10 8-18 6-28" />
      <F d="M36 99c34 9 74 9 108 0" />
    </>
  ),
  "blouse-jetable": (
    <>
      <S
        f="c"
        d="M72 16L46 28 22 86l18 9 12-26-6 60h88l-6-60 12 26 18-9-24-58-26-12c-6 12-30 12-36 0Z"
      />
      <S f="g" d="M50 74h80l1 11H49Z" />
      <S f="k" d="M22 86l18 9-3 7-18-9Zm136 0-18 9 3 7 18-9Z" />
      <S d="M90 25v49m0 11v44" />
      <F d="M52 69V44m76 25V44M100 98h20v16h-20Z" />
    </>
  ),
  "gants-usage-unique": (
    <>
      <g transform="translate(192 4) scale(-1 1) rotate(8 80 80)">
        <S f="k" d={glove} />
      </g>
      <g transform="translate(-16 2) rotate(-6 80 80)">
        <S f="g" d={glove} />
        <S f="c" d="M58 114h42v14H58Z" />
        <F d="M70 88c6 8 16 8 24 0" />
      </g>
    </>
  ),
};

export function ProductArt({
  product,
  large = false,
}: {
  product: Pick<Product, "slug">;
  large?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      className={large ? "product-art product-art-large" : "product-art"}
      viewBox="0 0 180 140"
      fill="none"
    >
      <g className="product-art-main">{drawings[product.slug]}</g>
    </svg>
  );
}
