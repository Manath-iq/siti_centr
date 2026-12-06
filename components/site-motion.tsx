"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function SiteMotion() {
  useEffect(() => {
    const hero = document.querySelector("#home");
    const catalog = document.querySelector("#apartments");
    const mortgage = document.querySelector("#mortgage");
    const shortcut = document.querySelector<HTMLAnchorElement>(".mobile-cta");
    if (!hero || !catalog || !shortcut) return;

    const observer = new IntersectionObserver(() => {
      const catalogBounds = catalog.getBoundingClientRect();
      const catalogInView = catalogBounds.top < window.innerHeight && catalogBounds.bottom > 0;
      const mortgageBounds = mortgage?.getBoundingClientRect();
      const mortgageInView = mortgageBounds && mortgageBounds.top < window.innerHeight && mortgageBounds.bottom > 0;
      shortcut.hidden = hero.getBoundingClientRect().bottom > 0 || catalogInView || Boolean(mortgageInView);
    });
    observer.observe(hero);
    observer.observe(catalog);
    if (mortgage) observer.observe(mortgage);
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

      gsap.utils.toArray<HTMLElement>("[data-heading]").forEach((heading) => {
        gsap.from(heading, {
          y: 38,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "top 90%", once: true },
        });
      });

      const refresh = () => {
        if (!disposed) ScrollTrigger.refresh();
      };
      document.fonts.ready.then(refresh);
      window.addEventListener("load", refresh);
      return () => {
        window.removeEventListener("load", refresh);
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
