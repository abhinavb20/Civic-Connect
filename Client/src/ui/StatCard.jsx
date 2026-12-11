import React from "react";
import CountUp from "./CountUp";
import styles from "./StatCard.module.css";

const StatCard = ({ icon: Icon, label, value, suffix = "", decimals = 0, hint, tone = "brand", loading = false, footer, animate = true }) => {
  const numeric = typeof value === "number" && Number.isFinite(value);
  return (
    <article className={`${styles.card} ${styles[tone]}`}>
      <div className={styles.head}>
        <p className={styles.label}>{label}</p>
        {Icon && <span className={styles.icon}><Icon /></span>}
      </div>
      <p className={styles.value}>
        {loading ? (
          <span className="cc-skeleton cc-skeleton--title" style={{ width: 68, display: "inline-block" }} />
        ) : numeric && animate ? (
          <CountUp value={value} decimals={decimals} suffix={suffix} />
        ) : (
          <>{value}{suffix}</>
        )}
      </p>
      {(hint || footer) && (
        <div className={styles.meta}>
          {hint && <span className={styles.hint}>{hint}</span>}
          {footer}
        </div>
      )}
    </article>
  );
};

export default StatCard;
