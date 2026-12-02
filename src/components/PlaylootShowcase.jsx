import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./PlaylootShowcase.css";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  { value: "01", label: "Find & play games", text: "Players browse the arcade, choose a game and explore missions and daily rewards." },
  { value: "02", label: "Manage the platform", text: "The management studio brings content, advertisements, events and publishing into one workspace." },
  { value: "03", label: "Track player progress", text: "Player profiles bring together wallet information, statistics and rewards so progress is easy to find." },
];

export default function PlaylootShowcase({ compact = false }) {
  const scope = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.from(".playloot-heading > *", {
          y: 42, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: scope.current, start: "top 78%" },
        });
        gsap.from(".playloot-mobile", {
          y: 90, rotate: -4, opacity: 0, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: ".playloot-stage", start: "top 82%" },
        });
        gsap.from(".playloot-desktop", {
          x: 80, rotate: 3, opacity: 0, duration: 1.1, delay: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: ".playloot-stage", start: "top 82%" },
        });
        gsap.to(".playloot-mobile", { y: -18, duration: 4.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }, scope);
      return () => context.revert();
    });
    return () => media.revert();
  }, []);

  return (
    <section className={`playloot-showcase ${compact ? "is-compact" : ""}`} ref={scope}>
      <div className="playloot-heading">
        <div>
          <p className="playloot-kicker">FEATURED CASE STUDY / PRODUCT ECOSYSTEM</p>
          <h2>Playloot</h2>
        </div>
        <div><p className="playloot-lede">A <strong>100-game arcade</strong> and a connected <strong>product management studio</strong>. Built around game discovery, player rewards and content operations.</p><div className="project-feature-chips"><span>100 games</span><span>Missions & rewards</span><span>Management studio</span></div></div>
      </div>

      <div className="playloot-stage">
        <span className="playloot-orbit" aria-hidden="true" />
        <div className="playloot-mobile media-frame">
          <div className="media-topline"><span>PLAYER APP</span><span>01</span></div>
          <video src="/media/playloot-mobile.mp4" poster="/media/playloot-mobile-01.jpg" muted loop autoPlay playsInline controls={!compact} preload="metadata" aria-label="Playloot mobile arcade application walkthrough" />
        </div>
        <div className="playloot-desktop media-frame">
          <div className="media-topline"><span>PRODUCT MANAGEMENT STUDIO</span><span>02</span></div>
          <video src="/media/playloot-pms.mp4" poster="/media/playloot-pms-02.jpg" muted loop autoPlay playsInline controls={!compact} preload="metadata" aria-label="Playloot product management studio walkthrough" />
        </div>
        <span className="playloot-float-tag tag-product">FULL-STACK PRODUCT</span>
        <span className="playloot-float-tag tag-motion">UI IN MOTION</span>
      </div>

      <>
        <div className="playloot-highlights">
          {highlights.map((item) => <article key={item.value}><span>{item.value}</span><h3>{item.label}</h3><p>{item.text}</p></article>)}
        </div>
        {!compact && <div className="playloot-gallery" aria-label="Selected Playloot interface frames">
          <figure className="mobile-shot"><img src="/media/playloot-mobile-02.jpg" alt="Playloot player profile with wallet, statistics and rewards" /><figcaption>PLAYER PROFILE / WALLET &amp; PROGRESS</figcaption></figure>
          <figure><img src="/media/playloot-pms-01.jpg" alt="Playloot studio advertisement management interface" /><figcaption>PRODUCT STUDIO / AD MANAGEMENT</figcaption></figure>
          <figure><img src="/media/playloot-pms-03.jpg" alt="Playloot studio tournament moderation interface" /><figcaption>PRODUCT STUDIO / EVENTS &amp; MODERATION</figcaption></figure>
        </div>}
      </>

      {compact && <a className="playloot-link" href="#/projects">Explore the full case study <span aria-hidden="true">↗</span></a>}
    </section>
  );
}
