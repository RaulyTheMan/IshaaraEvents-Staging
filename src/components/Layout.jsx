import { NavLink, Outlet, useLocation } from "react-router-dom";
import logo from "../assets/logo.jpg";
import { contactDetails, navigation } from "../data/siteContent";

export default function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const leftNavItems = navigation.slice(0, 4);
  const rightNavItems = navigation.slice(4);

  return (
    <div className="site-shell">
      <header className={`site-header ${isHome ? "site-header-home" : ""}`}>
        <nav className="site-nav site-nav-left" aria-label="Primary">
          {leftNavItems.map((item) => (
            <NavLink
              key={item.href}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              to={item.href}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <NavLink className="brand-mark brand-mark-centered" to="/">
          <img alt="Ishaara Events logo" src={logo} />
        </NavLink>

        <nav className="site-nav site-nav-right" aria-label="Secondary">
          {rightNavItems.map((item) => (
            <NavLink
              key={item.href}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              to={item.href}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className={isHome ? "home-main" : ""}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <img alt="Ishaara Events logo" src={logo} />
        </div>

        <div className="footer-right">
          <div className="footer-columns">
            <div className="footer-column">
              <h3>Pages</h3>
              <NavLink to="/">Home</NavLink>
              <NavLink to="/projects">Portfolio</NavLink>
              <NavLink to="/about">About Us</NavLink>
              <NavLink to="/contact">Book Now</NavLink>
            </div>

            <div className="footer-column">
              <h3>Contact</h3>
              <p>
                Email:
                <br />
                <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
              </p>
              <p>
                Phone:
                <br />
                <a href={`tel:${contactDetails.phone.replace(/\s+/g, "")}`}>
                  {contactDetails.phone}
                </a>
              </p>
            </div>
          </div>

          <div className="footer-socials" aria-label="Social links">
            <a href="#" aria-label="Facebook">
              <span>f</span>
            </a>
            <a href={contactDetails.instagram} aria-label="Instagram" rel="noreferrer" target="_blank">
              <span>◎</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
