<<<<<<< HEAD
import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiLogIn, FiMenu, FiUserPlus, FiX } from "react-icons/fi";
import Logo from "../../../ui/Logo";
import GuestRoutes from "../../../Routes/GuestRoutes";
import styles from "./GuestHome.module.css";

const GuestHome = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isAuth = pathname === "/login" || pathname === "/userregistration";

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    return () => document.body.classList.remove("no-scroll");
  }, [open]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className={styles.shell}>
      {!isAuth && (
        <header className={styles.navbar}>
          <div className={styles.navInner}>
            <Link to="/" className={styles.brand} aria-label="Civic Connect home">
              <Logo variant="dark" size="sm" />
            </Link>

            <nav className={styles.nav} aria-label="Guest navigation">
              <NavLink to="/" end className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ""}`}>
                Home
              </NavLink>
              <NavLink to="/login" className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ""}`}>
                Sign in
              </NavLink>
              <Link to="/userregistration" className={`cc-btn cc-btn--primary cc-btn--sm ${styles.cta}`}>
                <FiUserPlus /> Get started
              </Link>
            </nav>

            <button
              type="button"
              className={styles.menuToggle}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="guest-mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>

          <div id="guest-mobile-nav" className={`${styles.mobilePanel} ${open ? styles.mobileOpen : ""}`}>
            <NavLink to="/" end onClick={() => setOpen(false)} className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileActive : ""}`}>
              Home
            </NavLink>
            <NavLink to="/login" onClick={() => setOpen(false)} className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileActive : ""}`}>
              <FiLogIn /> Sign in
            </NavLink>
            <Link to="/userregistration" onClick={() => setOpen(false)} className={`cc-btn cc-btn--primary cc-btn--block ${styles.mobileCta}`}>
              <FiUserPlus /> Create citizen account
            </Link>
          </div>
        </header>
      )}

      <main className={styles.main}>
        <GuestRoutes />
      </main>

      {!isAuth && (
        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerBrand}>
              <Logo variant="light" size="sm" />
              <p>Civic reporting, on the record. Built for accountable local governance.</p>
              <span className={styles.footerStatus}><span className={styles.statusDot} /> Platform operational</span>
            </div>
            <div className={styles.footerCols}>
              <div className={styles.footerCol}>
                <span className={styles.footerLabel}>Platform</span>
                <Link to="/">Home</Link>
                <Link to="/login">Sign in</Link>
                <Link to="/userregistration">Register</Link>
              </div>
              <div className={styles.footerCol}>
                <span className={styles.footerLabel}>Access</span>
                <Link to="/login">Citizen portal</Link>
                <Link to="/login">Authority portal</Link>
                <Link to="/login">Admin console</Link>
              </div>
              <div className={styles.footerCol}>
                <span className={styles.footerLabel}>Support</span>
                <a href="mailto:support@civicconnect.gov">Contact support</a>
                <a href="mailto:support@civicconnect.gov">Report an issue</a>
              </div>
            </div>
          </div>
          <div className={styles.footerBase}>
            <span>© 2026 Civic Connect. All records belong to the public.</span>
            <span className={styles.footerMeta}>Made for citizens, authorities, and administrators.</span>
          </div>
          <div className={styles.footerWord} aria-hidden="true">CIVIC CONNECT</div>
        </footer>
      )}
    </div>
  );
};

export default GuestHome;
=======
import React from 'react'
import { Link } from 'react-router'
import GuestRoutes from '../../../Routes/GuestRoutes'
import style from './GuestHome.module.css'
import Navbar from '../../Components/Navbar/Navbar'


const GuestHome = () => {
    return (
        <div>
            <div className={style.container}>
                <div><Navbar /></div>
            </div>
            <div className={style.router}><GuestRoutes /></div>
        </div>
    )
}

export default GuestHome
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
