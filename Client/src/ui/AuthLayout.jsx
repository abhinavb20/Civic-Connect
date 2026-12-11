import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import Logo from "./Logo";
import styles from "./AuthLayout.module.css";

const AuthLayout = ({ children, title, subtitle, sideTitle, sideText, sidePoints }) => (
  <div className={styles.shell}>
    <aside className={styles.side}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.sideTop}>
        <Link to="/" className={styles.brand} aria-label="Civic Connect home">
          <Logo variant="light" size="sm" />
        </Link>
        <span className={styles.sideTag}>Public record · 2026</span>
      </div>

      <div className={styles.sideInner}>
        <span className={styles.sideEyebrow}>Civic infrastructure</span>
        <h2 className={styles.sideTitle}>{sideTitle}</h2>
        <p className={styles.sideText}>{sideText}</p>
        {sidePoints && (
          <ul className={styles.points}>
            {sidePoints.map((point, index) => (
              <li key={point}>
                <span className={styles.pointNum}>{String(index + 1).padStart(2, "0")}</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.board} aria-hidden="true">
        <div className={styles.boardTop}>
          <span className={styles.boardRef}>WARD 04 / MARKET ROAD</span>
          <span className={styles.boardStatus}><span className={styles.boardDot} /> IN PROGRESS</span>
        </div>
        <p className={styles.boardTitle}>Streetlight outage at the market junction</p>
        <div className={styles.boardTrack}>
          <span className={styles.nodeDone} />
          <span className={styles.trackLine} />
          <span className={styles.nodeDone} />
          <span className={styles.trackLine} />
          <span className={styles.nodeLive} />
          <span className={styles.trackLine} />
          <span className={styles.node} />
        </div>
        <div className={styles.boardMeta}>
          <span>Public Works</span>
          <span>12 endorsements</span>
          <span>Filed 12 Feb</span>
        </div>
      </div>

      <p className={styles.sideFoot}>Every report logged. Every update timestamped.</p>
    </aside>

    <main className={styles.main}>
      <div className={styles.mainInner}>
        <div className={styles.mainTop}>
          <span className={styles.mainMeta}>Secure access</span>
          <Link to="/" className={styles.backLink}>Back to site <FiArrowUpRight /></Link>
        </div>
        <div className={styles.card}>
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          {children}
        </div>
        <p className={styles.legal}>Civic Connect · Accountable local governance</p>
      </div>
    </main>
  </div>
);

export default AuthLayout;
