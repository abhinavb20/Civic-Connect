import React, { useEffect } from "react";
import Logo from "./Logo";
import styles from "./BootScreen.module.css";

const BootScreen = ({ closing }) => {
  useEffect(() => {
    document.body.classList.add("no-scroll");
    return () => document.body.classList.remove("no-scroll");
  }, []);

  return (
    <div className={`${styles.backdrop} ${closing ? styles.closing : ""}`} role="status" aria-live="polite" aria-label="Loading Civic Connect">
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.mark}>
        <span className={styles.halo} aria-hidden="true" />
        <Logo variant="light" size="lg" />
      </div>
      <p className={styles.tagline}>Your street. On the record.</p>
      <div className={styles.track} aria-hidden="true">
        <span className={styles.fill} />
      </div>
      <span className={styles.caption}>Opening the public record</span>
    </div>
  );
};

export default BootScreen;
