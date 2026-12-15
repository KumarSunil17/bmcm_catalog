/* eslint-disable @next/next/no-img-element */
import Menu from '../components/Menu';
import FeaturedShowcase from '../components/FeaturedShowcase';

const PHONES = [
  { tel: '+919040082322', label: '+91 9040082322' }
];

export default function Home() {
  return (
    <>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Bade Miyan Chote Miyan home">
          <img src="/img/logo.png" alt="" width="40" height="40" />
          <span>Bade Miyan Chote Miyan</span>
        </a>
        <nav>
          <a href="#menu">Menu</a>
          <a href="#contact">Contact</a>
          <a className="btn btn-small" href={`tel:${PHONES[0].tel}`}>Call now</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <img className="hero-logo" src="/img/logo.png" alt="Bade Miyan Chote Miyan – Catering, Hotel, Event – since 2016" width="150" height="150" />
              <p className="eyebrow">Catering · Hotel · Event · Since 2016</p>
              <h1>Bade Miyan <span>Chote Miyan</span></h1>
              <p className="odia" lang="or">ବଡେମିଆ ଛୋଟେମିଆ</p>
              <p className="tagline">Delighting people with exquisite cuisines since 2016</p>
              <p className="cuisines"><span>Indian</span><span>Chinese</span><span>Tandoor</span></p>
              <div className="hero-cta">
                <a className="btn" href="#menu">Explore the menu</a>
                <a className="btn btn-ghost" href="#contact">Contact us</a>
              </div>
            </div>
            <FeaturedShowcase />
          </div>
        </section>

        <Menu />
      </main>

      <footer id="contact" className="footer">
        <div className="container footer-grid">
          <div>
            <div className="footer-brand">
              <img src="/img/logo.png" alt="" width="56" height="56" />
              <strong>Bade Miyan Chote Miyan</strong>
            </div>
            <p>Catering · Hotel · Event<br />Indian | Chinese | Tandoor<br />Delighting people with exquisite cuisines since 2016.</p>
          </div>
          <div>
            <h3>Contact us</h3>
            <ul className="contact-list">
              {PHONES.map((p) => (
                <li key={p.tel}><a href={`tel:${p.tel}`}><span aria-hidden="true">📞</span> {p.label}</a></li>
              ))}
            </ul>
            <p className="muted">Call us for bookings, catering and event enquiries.</p>
          </div>
          <div>
            <h3>Quick links</h3>
            <ul className="links">
              <li><a href="#menu">Full menu</a></li>
              <li><a href="#top">Back to top</a></li>
            </ul>
          </div>
        </div>
        <div className="copyright">© {new Date().getFullYear()} Bade Miyan Chote Miyan. All rights reserved.</div>
      </footer>
    </>
  );
}
