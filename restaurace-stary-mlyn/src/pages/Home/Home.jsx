import React from "react";
import "./Home.css";

export default function Home() {
  const onReserveSubmit = (e) => {
    // Statická stránka bez backendu: formulář jen zabrání reloadu
    e.preventDefault();
  };

  return (
    <>
      {/* Skip link pro přístupnost */}
      <a className="skip-link" href="#obsah">
        Přeskočit na obsah
      </a>

      {/* Horní navigace */}
      <header className="site-header" id="top">
        <nav className="nav container" aria-label="Hlavní navigace">
          <a className="nav__brand" href="#top">
            Starý Mlýn
          </a>

          <div className="nav__links">
            <a className="nav__link" href="#o-nas">
              O nás
            </a>
            <a className="nav__link" href="#speciality">
              Speciality
            </a>
            <a className="nav__link" href="#atmosfera">
              Atmosféra
            </a>
            <a className="nav__link" href="#rezervace">
              Rezervace
            </a>
            <a className="nav__link" href="#recenze">
              Recenze
            </a>
            <a className="nav__link" href="#kontakt">
              Kontakt
            </a>
          </div>

          <a className="btn btn--primary nav__cta" href="#rezervace">
            Rezervovat stůl
          </a>

          {/* Mobilní menu bez JS */}
          <details className="nav__mobile">
            <summary aria-label="Otevřít menu">Menu</summary>
            <div className="nav__panel" role="menu">
              <a role="menuitem" href="#o-nas">
                O nás
              </a>
              <a role="menuitem" href="#speciality">
                Speciality
              </a>
              <a role="menuitem" href="#atmosfera">
                Atmosféra
              </a>
              <a role="menuitem" href="#rezervace">
                Rezervace
              </a>
              <a role="menuitem" href="#recenze">
                Recenze
              </a>
              <a role="menuitem" href="#kontakt">
                Kontakt
              </a>
            </div>
          </details>
        </nav>
      </header>

      <main id="obsah">
        {/* 1) HERO */}
        <section className="hero" aria-label="Úvodní banner">
          <div className="container hero__content">
            <div className="hero__eyebrow">Horská kuchyně • Útulná atmosféra</div>
            <h1 className="hero__title">Restaurace Starý Mlýn</h1>
            <p className="hero__subtitle">
              Tradiční chutě z hor v moderním pojetí. Přijďte si odpočinout u krbu a ochutnat
              sezónní speciality z lokálních surovin.
            </p>

            <div className="hero__actions">
              <a className="btn btn--primary" href="#rezervace">
                Rezervovat stůl
              </a>
              <a className="btn btn--ghost" href="#speciality">
                Prohlédnout speciality
              </a>
            </div>

            <div className="hero__meta" aria-label="Rychlé informace">
              <span>Otevřeno dnes: 11:00–22:00</span>
              <span>Domácí kuchyně &amp; vína</span>
              <span>Rezervace doporučena</span>
            </div>
          </div>
        </section>

        {/* 2) Tradiční chutě moderně */}
        <section className="section section--cream" id="o-nas">
          <div className="container split">
            <div className="copy">
              <h2 className="h2">Tradiční chutě moderně</h2>
              <p>
                Vaříme s respektem k tradici, ale servírujeme moderně. Využíváme lokální suroviny,
                sezónní bylinky a poctivé řemeslo — od vývarů až po dezerty.
              </p>
              <p>
                Ať přijdete na rychlý oběd nebo večerní posezení, čeká vás pohodlí, klid a
                nezaměnitelná vůně dřeva.
              </p>

              <ul className="copy__list" aria-label="Naše hodnoty">
                <li>
                  <span className="check" aria-hidden="true" />
                  Sezónní menu a lokální dodavatelé
                </li>
                <li>
                  <span className="check" aria-hidden="true" />
                  Domácí omáčky, vývary a pečivo
                </li>
                <li>
                  <span className="check" aria-hidden="true" />
                  Útulný interiér v horském stylu
                </li>
              </ul>
            </div>

            {/* Malá galerie jídel (masonry/grid) */}
            <div className="mosaic" aria-label="Ukázka jídel">
              <img
                className="mosaic__img mosaic__img--a"
                src="https://picsum.photos/seed/food-a/900/900"
                alt="Servírované jídlo – detail"
                loading="lazy"
              />
              <img
                className="mosaic__img mosaic__img--b"
                src="https://picsum.photos/seed/food-b/900/700"
                alt="Jídlo na talíři – sezónní suroviny"
                loading="lazy"
              />
              <img
                className="mosaic__img mosaic__img--c"
                src="https://picsum.photos/seed/food-c/900/900"
                alt="Dezert – moderní prezentace"
                loading="lazy"
              />
              <img
                className="mosaic__img mosaic__img--d"
                src="https://picsum.photos/seed/food-d/900/700"
                alt="Polévka – teplé chutě"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* 3) Naše speciality */}
        <section className="section" id="speciality">
          <div className="container">
            <div className="section-head">
              <h2 className="h2">Naše speciality</h2>
              <p className="lead">
                Výběr oblíbených jídel, která ladíme podle sezóny — poctivě, jednoduše a s
                důrazem na chuť.
              </p>
            </div>

            <ul className="cards-grid" aria-label="Speciální nabídka">
              {[
                {
                  title: "Hovězí na víně",
                  desc: "Pomalé tažení, kořenová zelenina, bramborové pyré.",
                  price: "289 Kč",
                  seed: "dish-1",
                },
                {
                  title: "Pstruh na másle",
                  desc: "Bylinky, citrón, pečené brambory a salát.",
                  price: "319 Kč",
                  seed: "dish-2",
                },
                {
                  title: "Houbové risotto",
                  desc: "Lesní houby, parmazán, tymián, křupavé chipsy.",
                  price: "269 Kč",
                  seed: "dish-3",
                },
                {
                  title: "Svíčková po našem",
                  desc: "Houskový knedlík, brusinky, šlehačka.",
                  price: "299 Kč",
                  seed: "dish-4",
                },
                {
                  title: "Kachní stehno",
                  desc: "Červené zelí, lokše, šťáva z výpeku.",
                  price: "339 Kč",
                  seed: "dish-5",
                },
                {
                  title: "Domácí štrúdl",
                  desc: "Jablka, ořechy, skořice, vanilková omáčka.",
                  price: "149 Kč",
                  seed: "dish-6",
                },
              ].map((dish) => (
                <li className="dish-card" key={dish.title}>
                  <img
                    className="dish-card__media"
                    src={`https://picsum.photos/seed/${dish.seed}/900/600`}
                    alt={dish.title}
                    loading="lazy"
                  />
                  <div className="dish-card__body">
                    <div className="dish-card__title">
                      <h3>{dish.title}</h3>
                      <span className="dish-card__price">{dish.price}</span>
                    </div>
                    <p>{dish.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="section__cta">
              <a className="btn btn--primary" href="#kontakt">
                Zobrazit celé menu
              </a>
            </div>
          </div>
        </section>

        {/* 4) Atmosféra restaurace */}
        <section className="section section--cream" id="atmosfera">
          <div className="container">
            <div className="section-head">
              <h2 className="h2">Atmosféra restaurace</h2>
              <p className="lead">
                Teplé dřevo, měkké světlo a pohodlí, které vás zpomalí. Ideální pro rodinné
                oslavy i klidné večery.
              </p>
            </div>

            <div className="gallery-split" aria-label="Galerie interiéru">
              <img
                className="gallery-split__big"
                src="https://picsum.photos/seed/interior-main/1400/1000"
                alt="Interiér restaurace"
                loading="lazy"
              />
              <div className="gallery-split__small">
                <img
                  src="https://picsum.photos/seed/interior-1/800/600"
                  alt="Detail dřevěného interiéru"
                  loading="lazy"
                />
                <img
                  src="https://picsum.photos/seed/interior-2/800/600"
                  alt="Posezení u stolu"
                  loading="lazy"
                />
                <img
                  src="https://picsum.photos/seed/interior-3/800/600"
                  alt="Servírování jídla"
                  loading="lazy"
                />
                <img
                  src="https://picsum.photos/seed/interior-4/800/600"
                  alt="Dekorace a světla"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5) Rezervační formulář */}
        <section className="section section--forest" id="rezervace">
          <div className="container">
            <div className="section-head section-head--invert">
              <h2 className="h2 h2--invert">Rezervujte si stůl</h2>
              <p className="lead lead--invert">
                Vyplňte krátký formulář a my vám potvrdíme rezervaci. Bezpečně a rychle — ideálně
                alespoň den předem.
              </p>
            </div>

            <div className="reserve" role="region" aria-label="Rezervační formulář">
              <form onSubmit={onReserveSubmit}>
                <div className="reserve__grid">
                  <div className="field">
                    <label htmlFor="name">Jméno</label>
                    <input id="name" name="name" type="text" placeholder="Jan Novák" required />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="jan@novak.cz"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Telefon</label>
                    <input id="phone" name="phone" type="tel" placeholder="+420 777 123 456" />
                  </div>
                  <div className="field">
                    <label htmlFor="date">Datum</label>
                    <input id="date" name="date" type="date" required />
                  </div>
                  <div className="field">
                    <label htmlFor="time">Čas</label>
                    <input id="time" name="time" type="time" required />
                  </div>
                  <div className="field">
                    <label htmlFor="people">Počet osob</label>
                    <select id="people" name="people" defaultValue="2" required>
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="reserve__actions">
                  <button className="btn btn--accent" type="submit">
                    Odeslat rezervaci
                  </button>
                  <p className="reserve__note">
                    Tip: Pro větší skupiny nám raději zavolejte.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* 6) Recenze */}
        <section className="section" id="recenze">
          <div className="container">
            <div className="section-head">
              <h2 className="h2">Říkají o nás</h2>
              <p className="lead">
                Děkujeme za zpětnou vazbu — pomáhá nám držet laťku vysoko a pořád se zlepšovat.
              </p>
            </div>

            <ul className="reviews" aria-label="Recenze hostů">
              {[
                {
                  name: "Petra K.",
                  stars: 5,
                  text: "Skvělá atmosféra a poctivé porce. Svíčková byla výborná a obsluha velmi milá.",
                },
                {
                  name: "Martin H.",
                  stars: 5,
                  text: "Krásný interiér, dobré víno a perfektní pstruh. Určitě se vrátíme.",
                },
                {
                  name: "Lucie S.",
                  stars: 4,
                  text: "Útulné místo, rychlá obsluha. Dezerty jsou top — doporučuji domácí štrúdl.",
                },
              ].map((r) => (
                <li className="review" key={r.name}>
                  <div className="review__top">
                    <div className="review__name">{r.name}</div>
                    <div className="stars" aria-label={`${r.stars} z 5 hvězdiček`}>
                      {"★★★★★".slice(0, r.stars)}
                      <span className="sr-only">{r.stars} z 5</span>
                    </div>
                  </div>
                  <p>{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* 7) Footer */}
      <footer className="footer" id="kontakt">
        <div className="container">
          <div className="footer__grid">
            <div>
              <p className="footer__brand">Starý Mlýn</p>
              <p>
                Horská restaurace s moderním přístupem. Přijďte ochutnat sezónní kuchyni a užít si
                pohodový večer.
              </p>
            </div>

            <div>
              <h3>Kontakt</h3>
              <ul>
                <li>
                  <a href="tel:+420777123456">+420 777 123 456</a>
                </li>
                <li>
                  <a href="mailto:info@starymlyn.cz">info@starymlyn.cz</a>
                </li>
              </ul>
            </div>

            <div>
              <h3>Otevírací doba</h3>
              <ul>
                <li>Po–Pá: 11:00–22:00</li>
                <li>So: 12:00–23:00</li>
                <li>Ne: 12:00–21:00</li>
              </ul>
            </div>

            <div>
              <h3>Odkazy</h3>
              <ul>
                <li>
                  <a href="#speciality">Menu</a>
                </li>
                <li>
                  <a href="#rezervace">Rezervace</a>
                </li>
                <li>
                  <a href="#atmosfera">Galerie</a>
                </li>
                <li>
                  <a href="#top">Nahoru</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <small>© {new Date().getFullYear()} Restaurace Starý Mlýn. Všechna práva vyhrazena.</small>
            <small>Statická ukázka • HTML/CSS layout</small>
          </div>
        </div>
      </footer>
    </>
  );
}