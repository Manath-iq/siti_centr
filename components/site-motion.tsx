"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function SiteMotion() {
  useEffect(() => {
    const hero = document.querySelector("#home");
    const catalog = document.querySelector("#apartments");
    const shortcut = document.querySelector<HTMLAnchorElement>(".mobile-cta");
    if (!hero || !catalog || !shortcut) return;

    const observer = new IntersectionObserver(() => {
      const catalogBounds = catalog.getBoundingClientRect();
      const catalogInView = catalogBounds.top < window.innerHeight && catalogBounds.bottom > 0;
      shortcut.hidden = hero.getBoundingClientRect().bottom > 0 || catalogInView;
    });
    observer.observe(hero);
    observer.observe(catalog);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    let disposed = false;

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
      });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.from(".hero-brand", { y: 40, duration: 1.1 });
      intro.from(".hero-building", { y: 65, duration: 1.35 }, 0.1);
      intro.from(".hero-story", { y: 22, duration: 0.85 }, 0.2);

      gsap.to(".hero-brand", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: ".poster-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-heading]").forEach((heading) => {
        gsap.from(heading, {
          y: 38,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "top 90%", once: true },
        });
      });

      const desktop = gsap.matchMedia();
      desktop.add("(min-width: 900px)", () => {
        gsap.fromTo(
          ".architecture-frame",
          { clipPath: "inset(5% 9% 5% 9%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: ".architecture-stage",
              start: "top 85%",
              end: "top 10%",
              scrub: 0.6,
            },
          },
        );
        gsap.fromTo(
          ".architecture-frame img",
          { scale: 1.13 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".architecture-stage",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
        gsap.fromTo(
          ".interior-scene > img",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: ".interior-scene",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      const refresh = () => {
        if (!disposed) ScrollTrigger.refresh();
      };
      document.fonts.ready.then(refresh);
      window.addEventListener("load", refresh);
      return () => {
        window.removeEventListener("load", refresh);
        desktop.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => {
      disposed = true;
      media.revert();
    };
  }, []);

  return null;
}
