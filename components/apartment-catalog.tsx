"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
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
  const [selected, setSelected] = useState<Apartment | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const sync = () => {
      const value = new URLSearchParams(window.location.search).get("area");
      setFilterId(
        filters.some((filter) => filter.id === value) ? value! : "all",
      );
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  function chooseFilter(id: string) {
    if (id === filterId) return;
    setFilterId(id);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("area");
    else url.searchParams.set("area", id);
    window.history.pushState(null, "", url);
  }

  function showApartment(apartment: Apartment) {
    flushSync(() => setSelected(apartment));
    dialog.current?.showModal();
  }

  const filter = filters.find((item) => item.id === filterId)!;
  const visible = apartments.filter(
    (item) => item.minArea >= filter.min && item.minArea < filter.max,
  );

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
          Вариантов: {visible.length}
        </span>
      </div>
      <div className="apartment-grid">
        {visible.map((apartment, index) => (
          <button
            className="apartment-card"
            key={apartment.id}
            onClick={() => showApartment(apartment)}
            aria-label={`Подробнее: ${apartment.title}`}
          >
            <div className="card-top">
              <span>{apartment.note}</span>
              <span>{String(index + 1).padStart(2, "0")}</span>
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
      <p className="catalog-disclaimer">
        Схемы с действующего сайта. Наличие, стоимость и обозначения
        комнат уточняются в отделе продаж.
      </p>
      <dialog
        ref={dialog}
        className="apartment-dialog"
        aria-labelledby="apartment-dialog-title"
        data-lenis-prevent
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
              <p className="eyebrow">ВАШЕ ПРОСТРАНСТВО</p>
              <h2 id="apartment-dialog-title">{selected.title}</h2>
              <p>
                {selected.area} м² · {selected.note}
              </p>
              <p className="muted">
                Уточните наличие и актуальную стоимость. Назовите менеджеру
                выбранную планировку.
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
