"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { imagePath } from "../lib/images";
import { ArrowIcon } from "./arrow-icon";

export function NeighborhoodMap() {
  const [zoomed, setZoomed] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const map = viewport.current;
    if (!map || !zoomed) return;
    map.scrollLeft = map.scrollWidth * 0.46 - map.clientWidth / 2;
    map.scrollTop = map.scrollHeight * 0.59 - map.clientHeight / 2;
  }, [zoomed]);

  return (
    <div className="neighborhood-map">
      <div ref={viewport} className="map-viewport" id="district-map" data-zoomed={zoomed}
        data-lenis-prevent={zoomed ? "" : undefined} tabIndex={zoomed ? 0 : undefined}
        role="region" aria-label="Карта района">
        <img src={imagePath("neighborhood-illustration.webp")} width="1672" height="941"
          loading="lazy" alt="ЖК Сити Центр на Студенческой, 22. Рядом ТЦ «Сити Центр», школа № 23, детский сад «Эллюки», стадион «Нефтехимик» и парк Габдуллы Тукая." />
      </div>
      <div className="map-actions">
        <button type="button" aria-controls="district-map" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
          {zoomed ? "Показать карту целиком" : "Увеличить карту"}
        </button>
        <a href="https://yandex.ru/maps/?rtext=~55.638978,51.811744&rtt=auto" target="_blank" rel="noreferrer">
          Открыть маршрут <ArrowIcon />
        </a>
      </div>
    </div>
  );
}
