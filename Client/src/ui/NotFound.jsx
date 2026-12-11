import React from "react";
import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

const NotFound = () => (
  <div className={styles.page}>
    <div className={styles.grid} aria-hidden="true" />
    <div className={styles.inner}>
      <span className={styles.code}>404</span>
      <span className={styles.tag}>Record not found</span>
      <h1 className={styles.title}>This page isn&rsquo;t in the ledger.</h1>
      <p className={styles.desc}>
        The page you are looking for may have moved, been renamed, or never existed. Check the address, or head back to a known entry.
      </p>
      <div className={styles.actions}>
        <Link to="/" className="cc-btn cc-btn--primary">Back to home</Link>
        <Link to="/login" className="cc-btn cc-btn--secondary">Sign in instead</Link>
        <Link to="/userregistration" className="cc-btn cc-btn--ghost">Create an account</Link>
      </div>
    </div>
  </div>
);

export default NotFound;
