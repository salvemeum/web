import React, { useState } from "react";
import "./App.css";
import translations from "./locales";
import type { Lang } from "./translations";

const phoneNumber = "+47 56 51 13 40";
const email = "post@vosstaxi.no";
const address = "Uttrågata 19, 5700 Voss";
const orgNumber = "Org.nr: 971 447 610";

/**
 * Galleri-bilder.
 * Legg til så mange du vil her – opp til 100+.
 * Filene må ligge i /public/images/
 */
const galleryImages: string[] = [
  "/images/hero-taxi.jpg",
  "/images/voss-winter.jpg",
  "/images/voss-summer.jpg",
  "/images/wheelchair-taxi.jpg",
  // legg til videre:
  // "/images/taxi-5.jpg",
  // "/images/taxi-6.jpg",
  // ...
];

function App() {
  const [lang, setLang] = useState<Lang>("no");
  const [showFullGallery, setShowFullGallery] = useState(false);

  const t = translations[lang];

  // Hvor mange bilder som vises på forsida før man klikker "Vis alle"
  const previewCount = 6;
  const imagesToShow = showFullGallery
    ? galleryImages
    : galleryImages.slice(0, previewCount);

  return (
    <div className={`app app--${t.dir}`} dir={t.dir}>
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <img
              src="/images/logo-voss-taxi.png"
              alt="Voss Taxi logo"
              className="logo-img"
            />
            <span className="logo-sub">På vegen for deg</span>
          </div>

          <nav className="nav">
            <a href="#home">{t.nav.home}</a>
            <a href="#services">{t.nav.services}</a>
            <a href="#tourist">{t.nav.tourist}</a>
            <a href="#prices">{t.nav.prices}</a>
            <a href="#gallery">{t.nav.gallery}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>

          <div className="header-actions">
            <select
              className="lang-select"
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
            >
              <option value="no">🇳🇴 Norsk</option>
              <option value="en">🇬🇧 English</option>
              <option value="de">🇩🇪 Deutsch</option>
              <option value="es">🇪🇸 Español</option>
              <option value="ar">🌍 العربية</option>
              <option value="zh">🇨🇳 中文</option>
              <option value="ja">🇯🇵 日本語</option>
            </select>
            <a className="header-phone" href={`tel:${phoneNumber}`}>
              {t.hero.phoneLabel}: {phoneNumber}
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero">
          <div className="hero-inner">
            <div className="hero-text">
              <h1>{t.hero.title}</h1>
              <p className="hero-subtitle">{t.hero.subtitle}</p>

              <div className="hero-badges">
                {t.badges.map((b, i) => (
                  <span key={i} className="hero-badge">
                    {b}
                  </span>
                ))}
              </div>

              <div className="hero-cta">
                <a className="btn btn-primary" href={`tel:${phoneNumber}`}>
                  {t.hero.callNow} – {phoneNumber}
                </a>
                <a className="btn btn-secondary" href="#contact">
                  {t.hero.bookNow}
                </a>
              </div>

              <div className="hero-stats">
                {t.stats.map((s, i) => (
                  <div key={i} className="hero-stat">
                    <div className="hero-stat-value">{s.value}</div>
                    <div className="hero-stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-image">
              <div className="hero-image-frame">
                <img
                  src="/images/hero-taxi.jpg"
                  alt="Taxi i Voss på kveldstid"
                  className="hero-image-img"
                />
                <div className="hero-image-tag">Voss • Taxi 24/7</div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section">
          <div className="section-inner">
            <h2>{t.services.title}</h2>
            <p className="section-intro">{t.services.intro}</p>
            <div className="cards-grid">
              {t.services.items.map((item, idx) => (
                <article key={idx} className="card">
                  <div className="card-icon">
                    <span>🚕</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TOURIST */}
        <section id="tourist" className="section">
          <div className="section-inner tourist-layout">
            <div>
              <h2>{t.tourist.title}</h2>
              <p className="section-intro">{t.tourist.intro}</p>
              <h3 className="section-subtitle">{t.tourist.routesTitle}</h3>
              <ul className="routes-list">
                {t.tourist.routes.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
            <div className="tourist-images">
              <div className="tourist-image big">
                <img
                  src="/images/voss-winter.jpg"
                  alt="Vinter og ski på Voss"
                />
              </div>
              <div className="tourist-image small">
                <img
                  src="/images/voss-summer.jpg"
                  alt="Sommar og fjordlandskap ved Voss"
                />
              </div>
            </div>
          </div>
        </section>

        {/* PRICES */}
        <section id="prices" className="section">
          <div className="section-inner">
            <h2>{t.prices.title}</h2>
            <p className="section-intro">{t.prices.text}</p>
            <a
              className="btn btn-primary"
              href="https://www.taxikalkulator.no"
              target="_blank"
              rel="noreferrer"
            >
              {t.prices.button}
            </a>
          </div>
        </section>

        {/* GALLERY – med "Vis alle bilder" */}
        <section id="gallery" className="section section-gallery">
          <div className="section-inner">
            <h2>{t.gallery.title}</h2>
            <p className="section-intro">{t.gallery.text}</p>

            <div className="gallery-grid">
              {imagesToShow.map((src, idx) => (
                <figure key={idx} className="gallery-item">
                  <img
                    src={src}
                    alt={`Voss Taxi galleri ${idx + 1}`}
                    loading={idx > 3 ? "lazy" : "eager"}
                  />
                </figure>
              ))}
            </div>

            {galleryImages.length > previewCount && (
              <button
                type="button"
                className="btn btn-secondary gallery-toggle"
                onClick={() => setShowFullGallery((v) => !v)}
              >
                {showFullGallery ? "Vis færre bilder" : "Vis alle bilder"}
              </button>
            )}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="section-inner contact-grid">
            <div className="contact-main">
              <h2>{t.contact.title}</h2>
              <p className="section-intro">{t.contact.text}</p>

              <div className="contact-actions">
                <a
                  className="btn btn-primary contact-call"
                  href={`tel:${phoneNumber}`}
                >
                  📞 {t.hero.callNow} – {phoneNumber}
                </a>
                <a
                  className="btn btn-secondary contact-email"
                  href={`mailto:${email}`}
                >
                  ✉️ {email}
                </a>
              </div>

              <div className="contact-hours">
                <span className="contact-hours-icon">🕒</span>
                <span className="contact-hours-text">
                  Døgnåpen – 24/7 heile året
                </span>
              </div>
            </div>

            <div className="contact-side">
              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span className="contact-label">{t.contact.address}:</span>
                  <span className="contact-value">{address}</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">☎️</span>
                  <span className="contact-label">{t.contact.phone}:</span>
                  <a className="contact-value" href={`tel:${phoneNumber}`}>
                    {phoneNumber}
                  </a>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <span className="contact-label">{t.contact.email}:</span>
                  <a className="contact-value" href={`mailto:${email}`}>
                    {email}
                  </a>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🏢</span>
                  <span className="contact-label">{t.contact.org}:</span>
                  <span className="contact-value">{orgNumber}</span>
                </div>
              </div>

              <div className="contact-map">
                <iframe
                  title="Voss Taxi kart"
                  src="https://www.google.com/maps?q=Uttr%C3%A5gata+19,+5700+Voss&hl=no&z=15&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span>{t.footer.rights}</span>
          <span className="footer-small">
            Nettside: modernisert versjon – innhald basert på vosstaxi.no
          </span>
        </div>
      </footer>

      {/* Sticky call-knapp på mobil */}
      <a className="mobile-sticky-call" href={`tel:${phoneNumber}`}>
        📞 {t.hero.callNow} – {phoneNumber}
      </a>
    </div>
  );
}

export default App;
