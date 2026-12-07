"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { apartments, type Apartment } from "../data/apartments";
import { ArrowIcon } from "./arrow-icon";

const filters = [
  { id: "all", label: "Все площади", min: 0, max: Infinity },
  { id: "compact", label: "До 35 м²", min: 0, max: 35 },
  { id: "medium", label: "35–55 м²", min: 35, max: 55 },
  { id: "large", label: "От 55 м²", min: 55, max: Infinity },
];

export function ApartmentCatalog() {
  const [filterId, setFilterId] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<Apartment | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(grid.current!.children, {
        y: 12,
        opacity: 0.65,
        duration: 0.24,
        stagger: { amount: 0.16 },
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    });
    return () => media.revert();
  }, [filterId]);

  useEffect(() => {
    const sync = () => {
      const value = new URLSearchParams(window.location.search).get("area");
      setFilterId(
        filters.some((filter) => filter.id === value) ? value! : "all",
      );
      setExpanded(false);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  function chooseFilter(id: string) {
    if (id === filterId) return;
    setFilterId(id);
    setExpanded(false);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("area");
    else url.searchParams.set("area", id);
    window.history.pushState(null, "", url);
  }

  function showApartment(apartment: Apartment, button: HTMLButtonElement) {
    opener.current = button;
    flushSync(() => setSelected(apartment));
    dialog.current?.showModal();
  }

  const filter = filters.find((item) => item.id === filterId)!;
  const visible = apartments.filter(
    (item) => item.minArea >= filter.min && item.minArea < filter.max,
  );
  const displayed = expanded ? visible : visible.slice(0, 3);

  return (
    <>
      <div className="catalog-toolbar">
        <div className="filters" aria-label="Фильтр по площади">
          {filters.map((item) => (
            <button
              key={item.id}
              aria-pressed={filterId === item.id}
              onClick={() => chooseFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="catalog-count" aria-live="polite">
          Показано {displayed.length} из {visible.length}
        </span>
      </div>
      <div className="apartment-grid" id="apartment-grid" ref={grid}>
        {displayed.map((apartment) => (
          <button
            className="apartment-card"
            key={apartment.id}
            onClick={(event) => showApartment(apartment, event.currentTarget)}
            aria-label={`Подробнее: ${apartment.title}`}
          >
            <div className="card-top">
              <span>{apartment.note}</span>
            </div>
            <img
              src={apartment.image}
              alt={`Схема: ${apartment.title}`}
              width="1060"
              height="759"
              loading="lazy"
            />
            <div className="card-bottom">
              <div>
                <span className="apartment-area">
                  {apartment.area}
                  <small> м²</small>
                </span>
                <span className="apartment-title">{apartment.title}</span>
              </div>
              <span className="circle-arrow">
                <ArrowIcon />
              </span>
            </div>
          </button>
        ))}
      </div>
      {visible.length > 3 && (
        <div className="catalog-more">
          <button
            type="button"
            className="button"
            aria-expanded={expanded}
            aria-controls="apartment-grid"
            onClick={() => {
              const wasExpanded = expanded;
              flushSync(() => setExpanded(!expanded));
              if (wasExpanded) {
                grid.current?.scrollIntoView({ block: "start", behavior: "instant" });
              }
            }}
          >
            {expanded ? "Скрыть" : "Показать все планировки"}
            <ArrowIcon direction={expanded ? "up" : "down"} />
          </button>
        </div>
      )}
      <dialog
        ref={dialog}
        className="apartment-dialog"
        aria-labelledby="apartment-dialog-title"
        data-lenis-prevent
        onClose={() => opener.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {selected && (
          <div className="dialog-inner">
            <form method="dialog">
              <button className="dialog-close" aria-label="Закрыть планировку">
                ✕
              </button>
            </form>
            <img
              src={selected.image}
              alt={`Увеличенная схема: ${selected.title}`}
              width="1060"
              height="759"
            />
            <div className="dialog-copy">
              <h2 id="apartment-dialog-title">{selected.title}</h2>
              <p>
                {selected.area} м² · {selected.note}
              </p>
              <a
                className="button button-dark"
                href={`mailto:komfort-2025@mail.ru?subject=${encodeURIComponent(`Просмотр: ${selected.title}`)}&body=${encodeURIComponent(`Здравствуйте! Интересует ${selected.title}, площадь ${selected.area} м² (${selected.id}). Хочу уточнить наличие и записаться на просмотр.`)}`}
              >
                Написать о квартире <ArrowIcon />
              </a>
              <a className="text-link" href="tel:+79178538707">
                Позвонить в отдел продаж
              </a>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
