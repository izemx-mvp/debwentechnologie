import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import { Link } from "@tanstack/react-router";

import { familyInfo } from "@/data/content";
import { familyScenes, introScene, type Scene } from "@/data/stages";
import { productFamilies } from "@/lib/products";
import { Photo, toneStyle } from "./photo";

/** The word leans one way and the product the other when the pointer moves. */
function lean(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  const { style } = event.currentTarget;
  style.setProperty("--mx", String((event.clientX - box.left) / box.width - 0.5));
  style.setProperty("--my", String((event.clientY - box.top) / box.height - 0.5));
}

const sized = (scene: Scene) =>
  ({ ...toneStyle(scene), "--em": scene.em }) as CSSProperties;

/** One full screen: a colour, a giant word, and a product standing in front of it. */
export function Stage({
  scene,
  as: Heading = "p",
  className = "",
  children,
}: {
  scene: Scene;
  as?: "h1" | "h2" | "p";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section
      className={`stage ${className}`}
      style={sized(scene)}
      data-head={scene.bg}
      data-ink={scene.ink}
      onPointerMove={lean}
    >
      <Heading className="stage-word">{scene.title}</Heading>
      <div className="stage-cut" key={scene.cut}>
        <Photo name={scene.cut} alt="" eager />
      </div>
      <div className="stage-copy">{children}</div>
    </section>
  );
}

const slides = [introScene, ...familyScenes];

/** Home: the page stays put while scrolling changes the colour, the word and the product. */
export function HomeStage() {
  const trackRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track) return;
      const room = Math.max(1, track.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -track.getBoundingClientRect().top / room));
      setActive(Math.min(slides.length - 1, Math.floor(progress * slides.length)));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const room = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (room * (index + 0.5)) / slides.length, behavior: "smooth" });
  };

  const scene = slides[active] ?? introScene;
  const next = slides[active + 1];

  return (
    <section className="track" ref={trackRef} aria-label="Nos familles de produits">
      <div
        className="track-screen"
        style={toneStyle(scene)}
        data-head={scene.bg}
        data-ink={scene.ink}
        onPointerMove={lean}
      >
        {slides.map((slide, index) => {
          const family = productFamilies[index - 1];
          const info = familyInfo[index - 1];
          const state = index === active ? "is-active" : index < active ? "is-past" : "is-next";
          return (
            <div
              className={`slide ${state}`}
              key={slide.title}
              style={sized(slide)}
              inert={index !== active}
            >
              <p className="stage-word">{slide.title}</p>
              <div className={`stage-cut${index === 0 ? " stage-cut-pair" : ""}`}>
                {index === 0 && <Photo name="cut-industrie" alt="" eager />}
                <Photo name={slide.cut} alt="" eager={index < 3} />
              </div>
              <div className="stage-copy">
                {index === 0 ? (
                  <h1>
                    Debwen Technologie distribue des emballages alimentaires et industriels au
                    Maroc, depuis Casablanca.
                  </h1>
                ) : (
                  <>
                    <p>{info?.intro}</p>
                    <Link className="big-link" to="/produits" search={{ family }}>
                      {family}
                    </Link>
                  </>
                )}
              </div>
            </div>
          );
        })}
        <nav className="dots" aria-label="Familles">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              aria-label={slide.title}
              aria-current={index === active ? "true" : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </nav>
        {next && (
          <button className="next" type="button" onClick={() => goTo(active + 1)}>
            <span>Ensuite</span>
            {next.title}
          </button>
        )}
      </div>
    </section>
  );
}
