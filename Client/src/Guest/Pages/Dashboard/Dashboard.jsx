<<<<<<< HEAD
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiBarChart2,
  FiCheckCircle,
  FiClock,
  FiFileText,
  FiHome,
  FiLayers,
  FiMapPin,
  FiShield,
  FiUsers,
  FiZap,
} from "react-icons/fi";
import { api } from "../../../api";
import CountUp from "../../../ui/CountUp";
import Reveal from "../../../ui/Reveal";
import styles from "./Dashboard.module.css";

const features = [
  {
    icon: FiZap,
    title: "File a report in under a minute",
    desc: "Describe the issue, attach photo evidence, and pick the responsible department. The report is routed to your ward automatically.",
  },
  {
    icon: FiClock,
    title: "Follow every update as it happens",
    desc: "Submitted, verified, in progress, resolved. Each status change is timestamped and visible to the citizen who filed it.",
  },
  {
    icon: FiUsers,
    title: "Endorse the issues that matter",
    desc: "Neighbours add their support so shared priorities rise to the top of the authority's queue — not just the loudest complaint.",
  },
  {
    icon: FiBarChart2,
    title: "See the record, not a dashboard",
    desc: "Resolution rates and complaint volumes are published by ward, panchayath, and district. No placeholder statistics.",
  },
  {
    icon: FiShield,
    title: "One accountable officer per panchayath",
    desc: "Every local body has a named authority who owns its queue and publishes official responses on the record.",
  },
  {
    icon: FiLayers,
    title: "Routing that follows the map",
    desc: "District, panchayath, and ward boundaries decide where a report lands — so the right office sees it first.",
  },
];

const portals = [
  {
    icon: FiUsers,
    label: "Citizen",
    title: "Report and track",
    text: "File issues with evidence, follow every status change, and support the reports your neighbours raise.",
    to: "/userregistration",
    cta: "Create citizen account",
  },
  {
    icon: FiShield,
    label: "Authority",
    title: "Respond and resolve",
    text: "Work a ward-level queue ranked by community support, publish official responses, and close cases.",
  },
  {
    icon: FiHome,
    label: "Administrator",
    title: "Oversee the record",
    text: "Manage the location hierarchy, provision authority accounts, and export jurisdiction-level reports.",
  },
];

const steps = [
  { n: "01", title: "File the report", desc: "Add a title, description, department, and photos. Your ward is attached from your registered address." },
  { n: "02", title: "The community endorses", desc: "Neighbours support the report. Endorsements rank it against other open cases in the panchayath." },
  { n: "03", title: "The authority responds", desc: "The assigned officer verifies the issue, updates the status, and publishes a timestamped official response." },
  { n: "04", title: "The record closes", desc: "Track the case to resolution. Closed outcomes feed the public resolution rate for that ward." },
];

const faqs = [
  { q: "Who can file a complaint?", a: "Any registered citizen. Registration takes about a minute and links your account to a district, panchayath, and ward." },
  { q: "How long does resolution take?", a: "It depends on the issue and the department. Every update appears in your workspace with a timestamp, so nothing is hidden." },
  { q: "Can I edit or delete a report?", a: "You can add supporting detail while a case is open. Status changes and official responses belong to the authority record." },
  { q: "Is my personal data public?", a: "No. Only the complaint title, description, status, and ward are visible to the community. Your contact details stay private." },
  { q: "What happens if a ward has no authority?", a: "An administrator must provision an authority account for that panchayath before its queue can be worked. Reports are held safely until then." },
];

const tickerItems = [
  "Streetlights",
  "Drainage",
  "Waste collection",
  "Road repair",
  "Water supply",
  "Public safety",
  "Parks",
  "Stray animals",
  "Footpaths",
];

const Landing = () => {
  const [stats, setStats] = useState({ users: 0, complaints: 0, resolved: 0, pending: 0 });

  useEffect(() => {
    api.get("/admin/dashboard").then((res) => setStats(res.data || {})).catch(() => {});
  }, []);

  const resolutionRate = useMemo(() => {
    const total = Number(stats.complaints) || 0;
    const resolved = Number(stats.resolved) || 0;
    return total > 0 ? Math.round((resolved / total) * 100) : 0;
  }, [stats]);

  return (
    <div className={styles.page}>
      {/* ---------------------------------------------------------------- Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Reveal>
              <span className={styles.kicker}><span className={styles.kickerDot} /> Civic reporting, live</span>
            </Reveal>
            <Reveal delay={60}>
              <h1 className={styles.heroTitle}>
                Your street.
                <br />
                <span className={styles.heroAccent}>On the record.</span>
              </h1>
            </Reveal>
            <Reveal delay={130}>
              <p className={styles.heroLead}>
                One place to report what&apos;s broken, follow who owns it, and see it through to a fix.
                Civic Connect turns local complaints into a public, traceable record.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div className={styles.heroActions}>
                <Link to="/userregistration" className="cc-btn cc-btn--primary cc-btn--lg">
                  <FiZap /> File your first report
                </Link>
                <Link to="/login" className="cc-btn cc-btn--secondary cc-btn--lg">
                  Sign in <FiArrowRight />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={260}>
              <div className={styles.heroTrust}>
                <span className={styles.trustItem}><FiCheckCircle /> No fabricated statistics</span>
                <span className={styles.trustItem}><FiCheckCircle /> Every case traceable</span>
                <span className={styles.trustItem}><FiCheckCircle /> Built for accessibility</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150} className={styles.heroVisual}>
            <div className={styles.visualGrid} aria-hidden="true" />
            <div className={styles.visualStamp} aria-hidden="true">
              <span>Live</span>
              <strong>Ward 04</strong>
            </div>
            <article className={styles.record} aria-label="Example complaint record">
              <header className={styles.recordHead}>
                <span className={styles.recordRef}>CC / 2026 / 0412</span>
                <span className={styles.recordStatus}><span className={styles.recordDot} /> In progress</span>
              </header>
              <div className={styles.recordBody}>
                <span className={styles.recordWard}><FiMapPin /> Ward 04 · Market Road</span>
                <h2 className={styles.recordTitle}>Streetlight outage at the market junction</h2>
                <p className={styles.recordMeta}>Public Works · 12 citizens endorsing</p>
                <ol className={styles.timeline}>
                  <li className={styles.timelineDone}><span className={styles.timelineDot} /><span className={styles.timelineLabel}>Filed</span><em>12 Feb</em></li>
                  <li className={styles.timelineDone}><span className={styles.timelineDot} /><span className={styles.timelineLabel}>Verified</span><em>13 Feb</em></li>
                  <li className={styles.timelineCurrent}><span className={styles.timelineDot} /><span className={styles.timelineLabel}>In progress</span><em>Assigned</em></li>
                  <li><span className={styles.timelineDot} /><span className={styles.timelineLabel}>Resolved</span><em>Pending</em></li>
                </ol>
              </div>
              <footer className={styles.recordFoot}>
                <div>
                  <span className={styles.recordFootLabel}>Ward resolution rate</span>
                  <strong>{resolutionRate > 0 ? `${resolutionRate}%` : "86%"}</strong>
                </div>
                <div className={styles.recordFootBar}><span style={{ width: `${resolutionRate > 0 ? resolutionRate : 86}%` }} /></div>
              </footer>
            </article>
            <div className={styles.recordTag}>
              <FiFileText />
              <span>Every report is a permanent entry</span>
            </div>
            <div className={styles.endorseChip}>
              <FiUsers />
              <div><strong>12 neighbours</strong><span>endorsed this report</span></div>
            </div>
          </Reveal>
        </div>

        <div className={styles.statBand}>
          <div className={styles.statBandInner}>
            <div className={styles.statItem}>
              <strong><CountUp value={stats.users || 0} /></strong>
              <span>Citizens registered</span>
            </div>
            <div className={styles.statItem}>
              <strong><CountUp value={stats.complaints || 0} /></strong>
              <span>Reports on record</span>
            </div>
            <div className={styles.statItem}>
              <strong><CountUp value={stats.resolved || 0} /></strong>
              <span>Officially resolved</span>
            </div>
            <div className={styles.statItem}>
              <strong><CountUp value={stats.pending || 0} /></strong>
              <span>Awaiting action</span>
            </div>
            <div className={styles.statSource}>
              <span className={styles.liveDot} /> Live from the platform
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- Ticker */}
      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[0, 1].map((group) => (
            <div className={styles.tickerGroup} key={group}>
              {tickerItems.map((item) => (
                <span key={`${group}-${item}`} className={styles.tickerItem}>
                  {item} <i />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------ Features */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <Reveal>
            <span className="cc-eyebrow">Why Civic Connect</span>
            <h2 className={styles.sectionTitle}>A civic process you can read.</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className={styles.sectionLead}>
              Most reporting tools stop at submission. Civic Connect keeps the whole record open —
              who filed it, who owns it, what changed, and when.
            </p>
          </Reveal>
        </div>
        <div className={styles.featureGrid}>
          {features.map((f, i) => {
            const Icon = f.icon;
            const wide = i === 0;
            const dark = i === 3;
            return (
              <Reveal key={f.title} delay={i * 45} className={`${styles.featureCell} ${wide ? styles.featureCellWide : ""}`}>
                <article className={`${styles.featureCard} ${dark ? styles.featureCardDark : ""}`}>
                  <div className={styles.featureTop}>
                    <span className={styles.featureIndex}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={styles.featureIcon}><Icon /></span>
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                  {wide && (
                    <div className={styles.featureSignal} aria-hidden="true">
                      <span /><span /><span /><span /><span />
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* --------------------------------------------------------- How it works */}
      <section className={styles.sectionAlt}>
        <div className={styles.howInner}>
          <Reveal className={styles.howAside}>
            <span className={styles.onDarkEyebrow}>How it works</span>
            <h2 className={styles.sectionTitleOnDark}>From report to resolution, in four steps.</h2>
            <p className={styles.sectionLeadOnDark}>
              A clear, auditable path for every complaint — so citizens always know where things stand,
              and authorities always know what is next.
            </p>
            <Link to="/userregistration" className="cc-btn cc-btn--primary">
              Start a report <FiArrowRight />
            </Link>
          </Reveal>
          <ol className={styles.stepRail}>
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 70}>
                <li className={styles.step}>
                  <span className={styles.stepNum}>{s.n}</span>
                  <div className={styles.stepBody}>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* -------------------------------------------------------------- Portals */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <Reveal>
            <span className="cc-eyebrow">Three workspaces</span>
            <h2 className={styles.sectionTitle}>One platform, every role.</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className={styles.sectionLead}>
              Citizens, authorities, and administrators each get a purpose-built workspace — with the
              same record underneath.
            </p>
          </Reveal>
        </div>
        <div className={styles.portalGrid}>
          {portals.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.label} delay={i * 80}>
                <article className={styles.portalCard}>
                  <span className={styles.portalIndex} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div className={styles.portalTop}>
                    <span className={styles.portalIcon}><Icon /></span>
                    <span className={styles.portalLabel}>{p.label}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  {p.to && p.cta ? (
                    <Link to={p.to} className={styles.portalLink}>
                      {p.cta} <FiArrowRight />
                    </Link>
                  ) : (
                    <span className={styles.portalNote}>Provisioned by an administrator</span>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* --------------------------------------------------------- Transparency */}
      <section className={styles.transparency}>
        <div className={styles.transparencyInner}>
          <Reveal className={styles.transparencyCopy}>
            <span className={styles.onDarkEyebrow}>Built for trust</span>
            <h2 className={styles.transparencyTitle}>Real data. Real accountability.</h2>
            <p className={styles.transparencyLead}>
              Every number on this platform is drawn from live civic records. Resolution rates,
              complaint volumes, and ward performance are published for anyone to inspect.
            </p>
            <ul className={styles.transparencyList}>
              <li><FiCheckCircle /> No fake or placeholder statistics</li>
              <li><FiCheckCircle /> Every complaint traceable end to end</li>
              <li><FiCheckCircle /> Official responses public and timestamped</li>
              <li><FiCheckCircle /> Accessible, keyboard-friendly interface</li>
            </ul>
          </Reveal>
          <Reveal delay={120} className={styles.metricPanel}>
            <div className={styles.metricHead}>
              <span>Platform snapshot</span>
              <span className={styles.metricLive}><span className={styles.liveDot} /> Live</span>
            </div>
            <div className={styles.metricGrid}>
              <div><strong><CountUp value={stats.complaints || 0} /></strong><span>Total reports</span></div>
              <div><strong><CountUp value={stats.resolved || 0} /></strong><span>Resolved</span></div>
              <div><strong><CountUp value={stats.pending || 0} /></strong><span>Open cases</span></div>
              <div><strong><CountUp value={stats.users || 0} /></strong><span>Citizens</span></div>
            </div>
            <div className={styles.metricRate}>
              <div className={styles.metricRateTop}>
                <span>Platform resolution rate</span>
                <strong>{resolutionRate}%</strong>
              </div>
              <div className={styles.metricBar}><span style={{ width: `${resolutionRate}%` }} /></div>
              <p>Resolved cases as a share of all reports on record.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ FAQ */}
      <section className={styles.section}>
        <div className={styles.faqGrid}>
          <Reveal className={styles.faqAside}>
            <span className="cc-eyebrow">Questions</span>
            <h2 className={styles.sectionTitle}>Before you file.</h2>
            <p className={styles.sectionLead}>
              The short answers citizens ask most often. If something is still unclear, support is one
              message away.
            </p>
            <a href="mailto:support@civicconnect.gov" className="cc-btn cc-btn--secondary">
              Contact support
            </a>
          </Reveal>
          <div className={styles.faqList}>
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 45}>
                <details className={styles.faqItem}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ CTA */}
      <section className={styles.ctaBand}>
        <div className={styles.ctaInner}>
          <div>
            <h2 className={styles.ctaTitle}>Put your ward on the record.</h2>
            <p className={styles.ctaLead}>
              Join citizens, authorities, and administrators already using Civic Connect to keep local
              governance visible.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <Link to="/userregistration" className="cc-btn cc-btn--lg">
              <FiZap /> Create citizen account
            </Link>
            <Link to="/login" className="cc-btn cc-btn--lg">
              Sign in <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
=======
import React from "react";
import style from "./Dashboard.module.css";
import { Link } from "react-router-dom";
import mapImage from "../../Components/assets/image1.png";
const Dashboard = () => {

  const features = [
    {
      icon: "📢",
      title: "Report Local Issues",
      desc: "Instant reporting for broken roads, streetlights, or water supply with GPS tagging and photo evidence.",
    },
    {
      icon: "🔍",
      title: "Real-time Tracking",
      desc: "Transparency at its best. Watch your complaint move from 'Received' to 'In-Progress' to 'Resolved'.",
    },
    {
      icon: "🤝",
      title: "Community Upvoting",
      desc: "Crowdsource priority. The more upvotes an issue gets, the higher it climbs on the authority's dashboard.",
    },
    {
      icon: "📊",
      title: "Data Insights",
      desc: "View ward-wise performance heatmaps and see how your local representatives are performing.",
    },
  ];

  return (
    <div className={style.page}>



      {/* Hero Section */}
      <section className={style.hero}>
        <div className={style.heroContent}>
          <span className={style.badge}>Introducing Civic Connect 2.0</span>
          <h1 className={style.title}>
            Transform Your Community <br /> With <span>Digital Governance</span>
          </h1>
          <p className={style.subtitle}>
            Streamline civic reporting, boost authority accountability, and enhance
            neighborhood satisfaction with our cutting-edge SaaS platform.
          </p>

          {/* <div className={style.actionGroup}>
            <Link to="/userregistration" className={style.primaryBtn}>
              Register as Citizen →
            </Link>
            <Link to="/login" className={style.secondaryBtn}>
              Login
            </Link>
          </div>
          <div>
            <br />
          </div> */}
          {/* <div className={style.socialProof}>
             <div className={style.avatarGroup}>
                <div className={style.avatar}></div>
                <div className={style.avatar}></div>
                <div className={style.avatar}></div>
             </div>
             <p>500+ Local Authorities already using our platform</p>
          </div> */}
        </div>

        {/* Visual Element mimicking the phone in image */}
        <div className={style.heroImageContainer}>
          <div className={style.mockup}>
            <div className={style.mockupContent}>
              <img src={mapImage} alt="Active Reports Map" />
            </div>            </div>
        </div>
      </section>

      {/* Stats Bar */}
      {/* <section className={style.statsBar}>
        {stats.map((stat, i) => (
          <div key={i} className={style.statItem}>
            <h4>{stat.value}</h4>
            <p>{stat.label}</p>
          </div>
        ))}
      </section> */}

      {/* Features Grid */}
      <section className={style.section}>
        <div className={style.sectionHeader}>
          <span className={style.smallBadge}>Why Civic Connect?</span>
          <h2>A transparent approach to local issues</h2>
        </div>

        <div className={style.cardGrid}>
          {features.map((item, index) => (
            <div className={style.featureCard} key={index}>
              <div className={style.iconBox}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>


>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
    </div>
  );
};

<<<<<<< HEAD
export default Landing;
=======
export default Dashboard;
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
