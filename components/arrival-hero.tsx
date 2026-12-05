"use client";

import { useEffect, useRef } from "react";
import { ArrowIcon } from "./arrow-icon";
import { imagePath } from "../lib/images";

const stops = ["Фасад", "Двор", "Холл"];
const mediaPath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media`;

export function ArrivalHero() {
  const section = useRef<HTMLElement>(null);
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const hero = section.current!;
    const video = player.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const portrait = matchMedia("(max-width: 760px) and (max-aspect-ratio: 8/9)");
    let frame = 0;
    let visible = true;

    function draw() {
      frame = 0;
      if (!visible || document.hidden || !motion.matches || !video.duration || video.error) return;
      const span = hero.offsetHeight - video.offsetHeight;
      const progress = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / Math.max(1, span)));
      hero.style.setProperty("--progress", String(progress));
      hero.style.setProperty("--intro", String(Math.max(0, 1 - progress * 4)));
      hero.dataset.stop = String(progress < 0.24 ? 0 : progress < 0.56 ? 1 : 2);
      const lastFrame = Math.round(video.duration * 30) - 1;
      const time = Math.round(progress * lastFrame) / 30;
      if (!video.seeking && Math.abs(video.currentTime - time) > 1 / 60) video.currentTime = time;
    }

    function schedule() {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    }
    function ready() {
      hero.dataset.playable = "true";
      schedule();
    }
    function reset() {
      delete hero.dataset.playable;
      hero.dataset.stop = "0";
      hero.style.removeProperty("--intro");
      hero.style.removeProperty("--progress");
    }
    function configure() {
      reset();
      if (motion.matches) video.src = `${mediaPath}/${portrait.matches ? "arrival-portrait" : "arrival"}.mp4`;
      else video.removeAttribute("src");
      video.load();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(hero);
    video.addEventListener("loadeddata", ready);
    video.addEventListener("error", reset);
    video.addEventListener("seeked", schedule);
    motion.addEventListener("change", configure);
    portrait.addEventListener("change", configure);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", schedule);
    configure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      video.removeEventListener("loadeddata", ready);
      video.removeEventListener("error", reset);
      video.removeEventListener("seeked", schedule);
      motion.removeEventListener("change", configure);
      portrait.removeEventListener("change", configure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  return (
    <section ref={section} className="arrival" id="home" data-stop="0" aria-labelledby="hero-title">
      <div className="arrival-stage">
        <img className="arrival-poster" src={imagePath("arrival.webp")} alt="Вечерний фасад жилого комплекса «Сити Центр»" fetchPriority="high" />
        <video ref={player} muted playsInline preload="auto" aria-hidden="true" />
        <div className="arrival-content">
          <div className="arrival-title">
            <p>Жилой комплекс <span> / </span> Нижнекамск</p>
            <h1 id="hero-title">СИТИ ЦЕНТР</h1>
          </div>
          <div className="arrival-controls">
            <a className="button arrival-button" href="#apartments">Выбрать планировку <ArrowIcon /></a>
            <div className="arrival-route" aria-hidden="true">
              {stops.map((stop) => <span key={stop}>{stop}</span>)}
            </div>
          </div>
          <small>Архитектурная визуализация</small>
        </div>
      </div>
    </section>
  );
}
