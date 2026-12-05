"use client";

import { useState } from "react";
import neighborhood from "../data/neighborhood.json";
import { ArrowIcon } from "./arrow-icon";

export function NeighborhoodMap() {
  const [zoomed, setZoomed] = useState(false);
  const [x, y] = neighborhood.office;

  return (
    <div className="neighborhood-map">
      <div className="map-heading">
        <span>Нижнекамск</span>
        <strong>
          Всё начинается
          <br />с точки на карте.
        </strong>
      </div>
      <svg
        viewBox="0 100 1000 800"
        role="img"
        aria-label="Схема района по OpenStreetMap. Отмечен офис продаж Сити Центра"
        preserveAspectRatio="xMidYMid slice"
      >
        <g
          style={{
            transformOrigin: `${x}px ${y}px`,
            transform: zoomed ? "scale(1.45)" : "scale(1)",
          }}
          className="map-geometry"
        >
          <g className="map-roads">
            {neighborhood.roads.map((road, index) => (
              <path key={index} d={road.path} className={road.kind} />
            ))}
          </g>
          <g className="map-building-shadows" transform="translate(4 6)">
            {neighborhood.buildings.map((path, index) => (
              <path key={index} d={path} />
            ))}
          </g>
          <g className="map-buildings">
            {neighborhood.buildings.map((path, index) => (
              <path key={index} d={path} />
            ))}
          </g>
          <circle className="map-radius" cx={x} cy={y} r="105" />
          <g className="map-street-labels">
            {neighborhood.labels.map((label) => (
              <text key={label.text} x={label.point[0]} y={label.point[1] - 14}>
                {label.text}
              </text>
            ))}
          </g>
          <g className="map-pin" transform={`translate(${x} ${y})`}>
            <circle r="24" />
            <path d="M-7 9V-9H7V9M-2 9V3H2V9M-3-4H-2M2-4H3" />
            <path d="M0 24V52" className="pin-stem" />
            <rect x="-93" y="52" width="186" height="50" rx="3" />
            <text y="73" textAnchor="middle">
              СИТИ ЦЕНТР
            </text>
            <text className="map-pin-subtitle" y="91" textAnchor="middle">
              офис продаж
            </text>
          </g>
        </g>
      </svg>
      <div className="map-compass" aria-hidden="true">
        <span>С</span>
        <ArrowIcon direction="up" />
        <span>Ю</span>
      </div>
      <button
        className="map-zoom"
        aria-pressed={zoomed}
        aria-label="Приблизить офис на схеме"
        onClick={() => setZoomed(!zoomed)}
      >
        {zoomed ? "−" : "+"}
      </button>
      <div className="map-footer">
        <a
          href="https://yandex.ru/maps/?rtext=~55.638978,51.811744&rtt=auto"
          target="_blank"
          rel="noreferrer"
        >
          Открыть маршрут <ArrowIcon />
        </a>
        <a href={neighborhood.sourceUrl} target="_blank" rel="noreferrer">
          © OpenStreetMap
        </a>
      </div>
    </div>
  );
}
