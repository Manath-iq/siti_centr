import { ArrivalHero } from "../components/arrival-hero";
import { ApartmentCatalog } from "../components/apartment-catalog";
import { ArrowIcon } from "../components/arrow-icon";
import { Navigation } from "../components/navigation";
import { SiteMotion } from "../components/site-motion";
import { LivingGallery } from "../components/living-gallery";
import { NeighborhoodMap } from "../components/neighborhood-map";
import { MortgageCalculator } from "../components/mortgage-calculator";
import { apartments } from "../data/apartments";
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
        <ArrivalHero />

        <section className="house-overview" id="about" aria-labelledby="about-title">
          <div className="overview-intro">
            <p>Нижнекамск · О доме</p>
            <h2 id="about-title">«Сити Центр» — готовый дом со своим двором и остеклёнными балконами.</h2>
            <nav aria-label="Подробнее о жилом комплексе">
              <a href="#courtyard">Двор и подъезд <ArrowIcon /></a>
              <a href="#apartments">Планировки <ArrowIcon /></a>
            </nav>
          </div>
          <div className="house-fact fact-floors">
            <img src={imagePath("facade-up-800.webp")} alt="" loading="lazy" />
            <p><strong>9</strong> этажей</p>
          </div>
          <div className="house-fact fact-area">
            <img src={imagePath("studio-model-800.webp")} alt="" loading="lazy" />
            <p><span>Площадь квартир</span><strong><small>от </small>{Math.min(...apartments.map(item => item.minArea)).toLocaleString("ru-RU")}<small> м²</small></strong></p>
          </div>
          <div className="house-fact fact-entries">
            <img src={imagePath("entry-keys-800.webp")} alt="" loading="lazy" />
            <p><strong>3</strong> подъезда</p>
          </div>
          <a className="house-fact fact-plans" href="#apartments">
            <img src={imagePath("plan-studio-blueprint-dark.webp")} alt="" loading="lazy" />
            <p><strong>{apartments.length}</strong> планировок</p>
            <ArrowIcon />
          </a>
        </section>

        <section className="manifesto section">
          <div className="manifesto-copy">
            <h2 data-heading>Студии</h2>
            <div className="studio-description">
              <p className="section-lead">Своё пространство для повседневной жизни.</p>
              <p>Утренний кофе на кухне, рабочее место у окна и уютная зона отдыха — даже небольшую квартиру можно устроить под свой ритм.</p>
              <p>Сравните площади и расположение комнат на планах, чтобы выбрать основу для будущего интерьера.</p>
            </div>
            <div className="manifesto-bottom">
              <a
                className="text-link"
                href="#apartments"
                aria-label="Выбрать планировку"
              >
                Выбрать планировку <ArrowIcon />
              </a>
            </div>
          </div>
          <figure className="manifesto-photo">
            <img
              src={imagePath("editorial-studio-1440.webp")}
              srcSet={`${imagePath("editorial-studio-640.webp")} 640w, ${imagePath("editorial-studio-1440.webp")} 1440w`}
              sizes="(max-width: 760px) 100vw, 52vw"
              alt="Идея уютного интерьера студии"
              width="1448"
              height="1086"
              loading="lazy"
            />
          </figure>
        </section>

        <section className="architecture-stage" aria-label="Архитектура дома">
          <div className="architecture-frame">
            <picture>
              <source
                media="(max-width: 760px)"
                srcSet={`${imagePath("editorial-facade-640.webp")} 640w, ${imagePath("editorial-facade-1440.webp")} 1440w`}
                sizes="100vw"
              />
              <img
                src={imagePath("editorial-facade-1440.webp")}
                srcSet={`${imagePath("editorial-facade-640.webp")} 640w, ${imagePath("editorial-facade-1440.webp")} 1440w`}
                sizes="100vw"
                alt="Фасад Сити Центра: кремовые плоскости, графитовые детали и остеклённые балконы"
                width="1672"
                height="941"
                loading="lazy"
              />
            </picture>
            <div className="architecture-caption">
              <h2>Архитектура дома</h2>
            </div>
          </div>
          <div className="architecture-details">
            <p>Остеклённые балконы</p>
            <p>Кремовые и графитовые фасады</p>
            <a href="#contacts">Посмотреть дом <ArrowIcon /></a>
          </div>
        </section>

        <section className="life-section section" id="courtyard">
          <div className="life-heading">
            <div>
              <h2 data-heading>Двор и подъезд</h2>
              <p className="section-lead">Выйти на прогулку — просто выйти из дома.</p>
              <p>На детской площадке — время для игр и новых знакомств. На спортивной — для разминки и движения после рабочего дня.</p>
              <p>Обе площадки рядом с домом: можно ненадолго выйти с ребёнком или добавить немного активности в привычный вечер.</p>
            </div>
            <figure>
              <img src={imagePath("yard-model-1280.webp")}
                srcSet={`${imagePath("yard-model-640.webp")} 640w, ${imagePath("yard-model-1280.webp")} 1280w`}
                sizes="(max-width: 700px) 92vw, 53vw" width="1536" height="1024"
                alt="Объёмная иллюстрация игровой площадки с горкой и лестницей" loading="lazy" />
            </figure>
          </div>
          <LivingGallery />
        </section>

        <section className="catalog section" id="apartments">
          <div className="catalog-heading">
            <div>
              <h2 data-heading>Планировки квартир</h2>
            </div>
          </div>
          <ApartmentCatalog />
        </section>

        <MortgageCalculator />

        <section
          className="interiors-section"
          aria-labelledby="interiors-title"
        >
          <div className="interiors-intro">
            <h2 id="interiors-title" data-heading>Идеи для интерьера</h2>
            <p>Представьте, каким будет ваш дом: мягкий свет, приятные на ощупь материалы и любимые цвета. Начните с деталей, которые делают пространство вашим.</p>
          </div>
          <div className="interior-scene">
            <img
              src={imagePath("woven-living-1600.webp")}
              srcSet={`${imagePath("woven-living-640.webp")} 640w, ${imagePath("woven-living-1600.webp")} 1600w`}
              sizes="100vw"
              alt="Интерьерная концепция с оливковым диваном и терракотовым настенным панно"
              width="1448"
              height="1086"
              loading="lazy"
            />
          </div>
          <div className="interior-notes">
            <div><h3>Тёплая палитра</h3><p>Светлая основа, оливковые и терракотовые акценты — спокойное сочетание для отдыха.</p></div>
            <div><h3>Живые фактуры</h3><p>Дерево, ткань и плетёные детали добавляют тепла даже лаконичному интерьеру.</p></div>
            <div><h3>Свет под настроение</h3><p>Общий свет для повседневных дел и отдельная лампа для чтения или тихого вечера.</p></div>
          </div>
          <p className="interior-disclaimer">Иллюстрация — идея оформления, а не комплектация квартиры.</p>
        </section>

        <section className="location-section section" id="location">
          <div className="location-heading">
            <h2 data-heading>Расположение</h2>
            <div>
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
          <div className="location-layout">
            <div className="location-copy">
              <p className="section-lead">Для обычных дел и свободного времени.</p>
              <p>Покупки, занятия спортом или прогулка в парке — вокруг «Сити Центра» есть места для разных планов на день.</p>
              <dl className="location-places">
                <div>
                  <dt>За покупками</dt>
                  <dd>Торговый центр «Сити Центр»</dd>
                </div>
                <div>
                  <dt>Для детей</dt>
                  <dd>Школа № 23 и детский сад «Эллюки»</dd>
                </div>
                <div>
                  <dt>Для прогулок и спорта</dt>
                  <dd>Парк Габдуллы Тукая и стадион «Нефтехимик»</dd>
                </div>
              </dl>
            </div>
            <NeighborhoodMap />
          </div>
          <div className="address-rail">
            <span>Офис продаж</span>
            <strong>Студенческая, 22</strong>
            <span>Подъезд 1 · этаж 1 · кв. 1</span>
          </div>
        </section>

        <section className="contact-section contact-evening" id="contacts">
          <div className="contact-backdrop" aria-hidden="true">
            <img
              src={imagePath("dusk-reflection-1440.webp")}
              srcSet={`${imagePath("dusk-reflection-640.webp")} 640w, ${imagePath("dusk-reflection-1440.webp")} 1440w`}
              sizes="100vw"
              alt=""
              width="1672"
              height="941"
              loading="lazy"
            />
          </div>
          <div className="contact-heading">
            <h2 data-heading>Отдел продаж</h2>
            <a className="contact-circle" href="tel:+79178538707">
              <span>
                Записаться на просмотр
              </span>
              <ArrowIcon />
            </a>
          </div>
          <div className="contact-offices">
            <div>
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
          <a className="footer-policy" href="https://xn--e1abgaivvdkd5b.xn--p1ai/privacy-policy">
            Политика обработки данных
          </a>
          <a href="#home">Наверх <ArrowIcon direction="up" /></a>
        </div>
      </footer>
      <a className="mobile-cta" href="#apartments" hidden>
        Выбрать планировку <ArrowIcon />
      </a>
    </>
  );
}
