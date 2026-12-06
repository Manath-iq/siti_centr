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
        // Native anchors retain focus/history and land correctly even when
        // opening the mobile menu or keyboard focus changes native scroll.
        anchors: false,
      });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);

      // The title's parent already follows the film's scroll progress.
      // Animate its children so the two motions never compete.
      if (window.scrollY < window.innerHeight / 2 && !window.location.hash) {
        gsap.from(".arrival-title > *, .arrival-button", {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-heading], .overview-intro, .mortgage-heading, .architecture-caption, .address-rail").forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        gsap.from(element, {
          y: 24,
          opacity: 0.35,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(".house-fact, .contact-offices > div").forEach((element, index) => {
        if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        gsap.from(element, {
          y: 26,
          opacity: 0.5,
          duration: 0.6,
          delay: (index % 3) * 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 96%", once: true },
        });
      });

      let refreshFrame = 0;
      const refresh = () => {
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => {
          if (!disposed) ScrollTrigger.refresh();
        });
      };
      // The video changes the hero height after loading; filtering changes
      // the catalogue height. Keep all later reveal positions in sync.
      const resize = new ResizeObserver(refresh);
      document.querySelectorAll("#home, .apartment-grid").forEach((element) => resize.observe(element));
      document.fonts.ready.then(refresh);
      window.addEventListener("load", refresh);
      return () => {
        resize.disconnect();
        cancelAnimationFrame(refreshFrame);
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
