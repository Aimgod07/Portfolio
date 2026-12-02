import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ArtGallery.css";

gsap.registerPlugin(ScrollTrigger);

const interfaceStudies = [
  { src: "/media/art/interface-01.png", title: "Habit rhythm", type: "Goal-setting interface" },
  { src: "/media/art/interface-02.png", title: "Care network", type: "Medical community concept" },
  { src: "/media/art/interface-03.png", title: "Everyday commerce", type: "Shopping experience" },
  { src: "/media/art/interface-04.png", title: "Quiet utility", type: "Product and cart flow" },
  { src: "/media/art/interface-05.png", title: "Sportswear edit", type: "Editorial commerce" },
];

const motionStudies = [
  "Immersive product page",
  "Soft commerce motion",
  "Landing-page choreography",
  "Digital product composition",
  "Interface in motion",
  "Wide-screen experiment",
  "Editorial interaction",
  "Mobile finance concept",
  "Smart-home interface",
  "Reward interaction",
  "Mobile spatial study",
];

const applications = [
  ['Progress & habit design', 'Progress rings, schedules and task cards make daily goals easy to follow.', 'Wellness apps, learning platforms and personal dashboards.'],
  ['Content hierarchy', 'Clear categories and visual icons help people find relevant information quickly.', 'Community apps, member portals and resource libraries.'],
  ['Product discovery', 'Search, category shortcuts and product cards help shoppers explore a catalogue.', 'Retail apps and ecommerce websites.'],
  ['Purchase-flow design', 'Product options, quantity controls and a clear order summary guide a purchase.', 'Product pages, carts and checkout flows.'],
  ['Visual storytelling', 'Strong imagery, bold type and layered screens give a product a distinct identity.', 'Fashion storefronts, campaign pages and product launches.'],
];
const motionSkills = ['Product reveals', 'Smooth transitions', 'Scroll storytelling', 'Visual hierarchy', 'Interaction feedback', 'Responsive composition', 'Editorial pacing', 'Dashboard clarity', 'Control interfaces', 'Reward feedback', 'Depth & layering'];

export default function ArtGallery() {
  const scope = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.from(".art-gallery-head > *", {
          y: 36, opacity: 0, stagger: 0.1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: scope.current, start: "top 82%" },
        });
        gsap.from(".interface-piece", {
          y: 65, opacity: 0, stagger: 0.08, duration: 0.95, ease: "power3.out",
          scrollTrigger: { trigger: ".interface-mosaic", start: "top 84%" },
        });
        gsap.from(".motion-piece", {
          y: 48, opacity: 0, stagger: 0.055, duration: 0.75, ease: "power2.out",
          scrollTrigger: { trigger: ".motion-grid", start: "top 88%" },
        });
      }, scope);
      return () => context.revert();
    });
    return () => media.revert();
  }, []);

  const play = (event) => event.currentTarget.play().catch(() => {});
  const pause = (event) => event.currentTarget.pause();

  return (
    <section className="art-gallery" ref={scope}>
      <header className="art-gallery-head">
        <p>VISUAL ARCHIVE / INTERFACE &amp; MOTION</p>
        <h2>Design skills.<br/><em>Real applications.</em></h2>
        <span>A visual guide to the interfaces and effects I can create for client apps and websites. These selected studies and references show the design approach, rather than shipped client work.</span>
      </header>

      <div className="gallery-section-label"><span>01</span><h3>Interface studies</h3><p>Five approaches to mobile product design.</p></div>
      <div className="interface-mosaic">
        {interfaceStudies.map((piece, index) => (
          <figure className={`interface-piece piece-${index + 1}`} key={piece.src}>
            <div><img src={piece.src} alt={`${piece.title} — ${piece.type}`} loading={index < 2 ? "eager" : "lazy"} /></div>
            <figcaption><span className="art-capability-label">{piece.type}</span><h3>{applications[index][0]}</h3><p>{applications[index][1]}</p><p className="art-client-use"><strong>For your business</strong>{applications[index][2]}</p></figcaption>
          </figure>
        ))}
      </div>

      <div className="gallery-section-label motion-label"><span>02</span><h3>Motion & interaction</h3><p>Play a reference to explore the effect.</p></div>
      <div className="motion-grid">
        {motionStudies.map((title, index) => {
          const id = String(index + 1).padStart(2, "0");
          return (
            <figure className={`motion-piece motion-${id}`} key={title}>
              <div className="motion-frame">
                <video
                  src={`/media/art/film-${id}.mp4`}
                  poster={`/media/art/film-${id}.jpg`}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  controls
                  onMouseEnter={play}
                  onMouseLeave={pause}
                  aria-label={`${title} motion design study`}
                />
                <span>{id}</span>
              </div>
              <figcaption><span className="art-capability-label">MOTION REFERENCE</span><h3>{motionSkills[index]}</h3><p>{title}. A reference for the type of visual treatment I can adapt to a client’s interface.</p></figcaption>
            </figure>
          );
        })}
      </div>

      <footer className="art-gallery-foot"><div><span>DESIGN FOR YOUR PRODUCT</span><p>Have an interface in mind?</p></div><a className="pill dark" href="mailto:ihyaet@gmail.com">Discuss your app or website ↗</a></footer>
    </section>
  );
}
