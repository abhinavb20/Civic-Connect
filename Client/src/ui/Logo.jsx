import React from "react";
import styles from "./Logo.module.css";

const Logo = ({ variant = "light", size = "md", compact = false }) => {
  const sizeClass = size === "sm" ? styles.sm : size === "lg" ? styles.lg : styles.md;
  const tone = variant === "dark" ? styles.onLight : styles.onDark;

  return (
    <span className={`${styles.logo} ${sizeClass} ${tone}`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className={styles.mark}>
        <rect className={styles.markBg} width="32" height="32" rx="7" />
        <path
          className={styles.arc}
          d="M21.6 10.4a8 8 0 1 0 0 11.2"
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle className={styles.signal} cx="21.6" cy="16" r="2.4" />
      </svg>
      {!compact && (
        <span className={styles.wordmark}>
          Civic<span className={styles.wordmarkAccent}>Connect</span>
        </span>
      )}
    </span>
  );
};

export default Logo;
