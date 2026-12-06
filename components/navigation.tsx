"use client";

import { useRef, useState } from "react";

const links = [
  ["О доме", "#about"],
  ["Планировки", "#apartments"],
  ["Расчёт платежа", "#mortgage"],
  ["Двор", "#courtyard"],
  ["Контакты", "#contacts"],
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <a className="wordmark" href="#home" aria-label="Сити Центр — в начало">
        СИТИ ЦЕНТР<span>ЖИЛОЙ КОМПЛЕКС</span>
      </a>
      <nav className="desktop-nav" aria-label="Основная навигация">
        {links.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a className="header-phone" href="tel:+79178538707">
        +7 917 853 87 07
      </a>
      <button
        ref={menuButton}
        className="menu-button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Закрыть −" : "Меню +"}
      </button>
      <nav
        id="mobile-menu"
        className="mobile-nav"
        aria-label="Мобильная навигация"
        hidden={!open}
      >
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href="tel:+79178538707">+7 917 853 87 07</a>
      </nav>
    </header>
  );
}
