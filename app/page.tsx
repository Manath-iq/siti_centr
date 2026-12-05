import { ApartmentCatalog } from "../components/apartment-catalog";
import { ArrowIcon } from "../components/arrow-icon";
import { Navigation } from "../components/navigation";
import { SiteMotion } from "../components/site-motion";
import { LivingGallery } from "../components/living-gallery";
import { NeighborhoodMap } from "../components/neighborhood-map";
import { imagePath } from "../lib/images";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <SiteMotion />
      <Navigation />
      <main id="main" tabIndex={-1}>
        <section className="poster-hero" id="home" aria-labelledby="hero-title">
          <div className="hero-location">
            <span>Нижнекамск, Татарстан</span>
            <span>Готовое жильё</span>
          </div>
          <h1 id="hero-title" className="hero-brand">
            СИТИ ЦЕНТР
          </h1>
          <div className="hero-story">
            <p className="hero-thesis">
              Жить.{" "}
              <br />
              По-своему.
            </p>
            <p className="hero-description">
              Квартиры в готовом доме в Нижнекамске.
            </p>
            <a className="button button-rust" href="#apartments">
              Выбрать планировку <ArrowIcon />
            </a>
          </div>
          <figure className="hero-building">
            <img
              src={imagePath("hero-building-h03-1572.webp")}
              srcSet={`${imagePath("hero-building-h03-800.webp")} 800w, ${imagePath("hero-building-h03-1572.webp")} 1572w`}
              sizes="(max-width: 480px) calc(100vw - 40px), (max-width: 760px) 440px, 55vw"
              alt="Архитектурная визуализация жилого комплекса «Сити Центр»"
              width="1572"
              height="1092"
              fetchPriority="high"
            />
            <figcaption>Архитектурная визуализация</figcaption>
          </figure>
        </section>

        <section className="ready-band" id="about">
          <div className="ready-intro">
            <h2>
              ДОМ ГОТОВ.
              <br />
              <span className="ready-serif">Выбирайте свой.</span>
            </h2>
            <p>
              Не только на картинке —
              <br />
              приезжайте посмотреть вживую.
            </p>
          </div>
          <div className="ready-facts">
            <div>
              <strong>9</strong>
              <span>этажей</span>
            </div>
            <div>
              <strong>3</strong>
              <span>подъезда</span>
            </div>
            <div>
              <strong>15</strong>
              <span>
                планировочных
                <br />
                решений
              </span>
            </div>
          </div>
        </section>

        <section className="manifesto section">
          <div className="manifesto-copy">
            <h2 data-heading>
              <span className="manifesto-lead">СВОЙ ДОМ —</span>
              <span className="serif-line">
                это только
                <br />
                начало.
              </span>
            </h2>
            <div className="manifesto-bottom">
              <p>
                Выберите планировку. Представьте свой интерьер. И приезжайте
                знакомиться с домом.
              </p>
              <a
                className="circle-link"
                href="#apartments"
                aria-label="Выбрать планировку"
              >
                <ArrowIcon />
              </a>
            </div>
          </div>
          <figure className="manifesto-photo">
            <img
              src={imagePath("studio-concept-1448.webp")}
              srcSet={`${imagePath("studio-concept-640.webp")} 640w, ${imagePath("studio-concept-1448.webp")} 1448w`}
              sizes="(max-width: 760px) 80vw, 37vw"
              alt="Идея уютного интерьера студии"
              width="1448"
              height="1086"
              loading="lazy"
            />
            <figcaption>Вариант оформления интерьера</figcaption>
          </figure>
        </section>

        <section className="architecture-stage" aria-label="Архитектура дома">
          <div className="architecture-frame">
            <picture>
              <source
                media="(max-width: 760px)"
                srcSet={`${imagePath("architecture-day-mobile-600.webp")} 600w, ${imagePath("architecture-day-mobile-1122.webp")} 1122w`}
                sizes="100vw"
              />
              <img
                src={imagePath("architecture-day-1672.webp")}
                srcSet={`${imagePath("architecture-day-1000.webp")} 1000w, ${imagePath("architecture-day-1672.webp")} 1672w`}
                sizes="100vw"
                alt="Фасад Сити Центра: кремовые плоскости, графитовые детали и остеклённые балконы"
                width="1672"
                height="941"
                loading="lazy"
              />
            </picture>
            <div className="architecture-caption">
              <h2>
                С ХАРАКТЕРОМ.
                <br />
                <span>Как и вы.</span>
              </h2>
              <p>
                Светлые фасады. Графитовые линии.
                <br />
                Дом, который легко узнать.
              </p>
            </div>
            <span className="image-credit">Архитектурная визуализация</span>
          </div>
          <div className="architecture-details">
            <p>Остеклённые балконы</p>
            <p>Кремовые и графитовые фасады</p>
            <a href="#contacts">Посмотреть дом <ArrowIcon /></a>
          </div>
        </section>

        <section className="life-section section" id="courtyard">
          <div className="life-heading">
            <h2 data-heading>
              Дома — больше,
              <br />
              чем квартира.
            </h2>
            <p>
              Рассмотрите ближе.
              <br />
              Выберите кадр.
            </p>
          </div>
          <LivingGallery />
          <div className="life-footnote">
            <a href="#contacts">Посмотреть своими глазами <ArrowIcon /></a>
          </div>
        </section>

        <section className="catalog section" id="apartments">
          <div className="catalog-heading">
            <div>
              <h2 className="display-title" data-heading>
                ВЫБИРАЙТЕ
                <br />
                <span className="catalog-serif">по себе.</span>
              </h2>
            </div>
            <div
              className="plan-showcase"
              aria-label="Пример планировки студии"
            >
              <img
                src={imagePath("plan-studio-blueprint-dark.webp")}
                alt="Схема студии 24,9 м² из каталога ЖК"
                width="880"
                height="600"
                loading="lazy"
              />
              <div>
                <strong>
                  24,9 <small>м²</small>
                </strong>
                <span>Одна из планировок студии</span>
              </div>
            </div>
          </div>
          <ApartmentCatalog />
        </section>

        <section
          className="interiors-section"
          aria-labelledby="interiors-title"
        >
          <div className="interiors-intro">
            <h2 id="interiors-title" data-heading>
              Всё остальное —<br />
              по вашему вкусу.
            </h2>
            <p>
              Планировка — начало.
              <br />
              Характер дому придаёте вы.
            </p>
          </div>
          <div className="interior-scene">
            <img
              src={imagePath("family-concept-1448.webp")}
              srcSet={`${imagePath("family-concept-640.webp")} 640w, ${imagePath("family-concept-1448.webp")} 1448w`}
              sizes="100vw"
              alt="Концепция семейной гостиной со светлым деревом и натуральным текстилем"
              width="1448"
              height="1086"
              loading="lazy"
            />
            <div className="interior-scene-copy">
              <p>
                Как хорошо,
                <br />
                что вы дома.
              </p>
              <span className="concept-label">
                Вариант оформления интерьера
              </span>
            </div>
          </div>
          <p className="interior-disclaimer">
            Интерьеры созданы нейросетью для иллюстрации идей оформления. Они не
            показывают конкретные квартиры, фактический вид из окон или отделку
            от застройщика.
          </p>
        </section>

        <section className="location-section section">
          <div className="location-heading">
            <h2 className="display-title" data-heading>
              В ЦЕНТРЕ
              <br />
              <span className="location-serif">вашей жизни.</span>
            </h2>
            <div>
              <p>
                Проверьте свой будущий маршрут и приезжайте знакомиться с домом.
                Отдел продаж поможет выбрать удобное время.
              </p>
              <a
                className="text-link"
                href="https://yandex.ru/maps/?text=Нижнекамск%20Студенческая%2022"
                target="_blank"
                rel="noreferrer"
              >
                Офис на карте <ArrowIcon />
              </a>
            </div>
          </div>
          <NeighborhoodMap />
          <div className="address-rail">
            <span>Офис продаж</span>
            <strong>СТУДЕНЧЕСКАЯ, 22</strong>
            <span>Подъезд 1 · этаж 1 · кв. 1</span>
          </div>
        </section>

        <section className="contact-section contact-evening" id="contacts">
          <div className="contact-backdrop" aria-hidden="true">
            <img
              src={imagePath("architecture-evening-1672.webp")}
              srcSet={`${imagePath("architecture-evening-1000.webp")} 1000w, ${imagePath("architecture-evening-1672.webp")} 1672w`}
              sizes="100vw"
              alt=""
              width="1672"
              height="941"
              loading="lazy"
            />
          </div>
          <div className="contact-heading">
            <h2 data-heading>
              ВСТРЕТИМСЯ
              <br />
              <span>ДОМА?</span>
            </h2>
            <a className="contact-circle" href="tel:+79178538707">
              <span>
                Записаться
                <br />
                на просмотр
              </span>
              <ArrowIcon />
            </a>
          </div>
          <p className="contact-visual-label">Архитектурная визуализация</p>
          <div className="contact-offices">
            <div>
              <span>Отдел продаж</span>
              <a className="large-phone" href="tel:+79178538707">
                +7 917 853 87 07
              </a>
              <a href="mailto:komfort-2025@mail.ru">komfort-2025@mail.ru</a>
            </div>
            <div>
              <span>Офис на Студенческой</span>
              <p>
                ул. Студенческая, 22
                <br />
                Подъезд 1, этаж 1, кв. 1
              </p>
              <small>Пн–Сб · 08:00–18:00</small>
            </div>
            <div>
              <span>Офис на Баки Урманче</span>
              <p>ул. Баки Урманче, 7</p>
              <small>Пн–Пт · 08:00–17:00</small>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-top">
          <a className="wordmark" href="#home">
            СИТИ ЦЕНТР
          </a>
          <a href="#home">Наверх <ArrowIcon direction="up" /></a>
        </div>
        <div className="footer-bottom">
          <p>
            Дизайн-концепция. Не является публичной офертой.
            <br />
            Наличие и условия покупки уточняйте в отделе продаж.
            <br />
            Характеристики — по данным действующего сайта ЖК.
          </p>
          <a href="https://xn--e1abgaivvdkd5b.xn--p1ai/privacy-policy">
            Политика обработки данных
          </a>
        </div>
      </footer>
      <a className="mobile-cta" href="#apartments" hidden>
        Выбрать планировку <ArrowIcon />
      </a>
    </>
  );
}
