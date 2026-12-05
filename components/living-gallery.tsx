"use client";

import { useState } from "react";
import { imagePath } from "../lib/images";
import { ArrowIcon } from "./arrow-icon";

const scenes = [
  {
    title: "Двор",
    image: imagePath("courtyard-retouched-1254.webp"),
    srcSet: `${imagePath("courtyard-retouched-640.webp")} 640w, ${imagePath("courtyard-retouched-1254.webp")} 1254w`,
    alt: "Игровая площадка во дворе Сити Центра",
    description:
      "Место для маленьких открытий. Детская и спортивная площадки — рядом с домом.",
    note: "Фото двора с нейросетевой обработкой.",
  },
  {
    title: "Подъезд",
    image: imagePath("lobby-792.webp"),
    srcSet: `${imagePath("lobby-480.webp")} 480w, ${imagePath("lobby-792.webp")} 792w`,
    alt: "Лестница и отделка входной группы",
    description:
      "Возвращаться приятно. Спокойная отделка и простые, понятные детали входной группы.",
    note: "Фрагмент входной группы. Фото с нейросетевой обработкой.",
  },
  {
    title: "Архитектура",
    image: imagePath("hero-mobile-1122.webp"),
    srcSet: `${imagePath("hero-mobile-600.webp")} 600w, ${imagePath("hero-mobile-1122.webp")} 1122w`,
    alt: "Характерный кремово-графитовый торец жилого комплекса",
    description:
      "Дом со своим характером. Кремовые и графитовые плоскости, выразительный рисунок фасада.",
    note: "Обработка фотографии реального здания.",
  },
];

export function LivingGallery() {
  const [active, setActive] = useState(0);
  return (
    <div className="gallery-component">
      <div
        className="living-gallery"
        data-active={active}
        aria-label="Рассмотрите дом и двор"
      >
        {scenes.map((scene, index) => (
          <button
            className="gallery-panel"
            key={scene.title}
            aria-pressed={active === index}
            aria-label={`Показать: ${scene.title}`}
            onClick={() => setActive(index)}
            onFocus={() => setActive(index)}
            onPointerEnter={(event) => {
              if (
                event.pointerType === "mouse" &&
                window.matchMedia("(hover: hover)").matches
              )
                setActive(index);
            }}
          >
            <img
              src={scene.image}
              srcSet={scene.srcSet}
              sizes="(max-width: 760px) 100vw, 65vw"
              alt={scene.alt}
              width="1254"
              height="1254"
              loading="lazy"
            />
            <span className="gallery-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="gallery-title">{scene.title}</span>
            <span className="gallery-expand">
              <ArrowIcon />
            </span>
          </button>
        ))}
      </div>
      <div className="gallery-summary" aria-live="polite" aria-atomic="true">
        <p>{scenes[active].description}</p>
        <span>{scenes[active].note}</span>
      </div>
    </div>
  );
}
