<<<<<<< HEAD
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiAlertCircle, FiArrowRight, FiCheckCircle, FiClock, FiEdit3, FiFileText, FiInbox, FiLock, FiRefreshCw, FiTrendingUp, FiUser, FiUsers } from "react-icons/fi";
import { api, fileUrl } from "../../../api";
import Avatar from "../../../ui/Avatar";
import EmptyState from "../../../ui/EmptyState";
import PageHeader from "../../../ui/PageHeader";
import PageLoader from "../../../ui/PageLoader";
import StatCard from "../../../ui/StatCard";
import StatusPill from "../../../ui/StatusPill";
import styles from "./Dashboard.module.css";

const UserDashboard = () => {
  const userId = sessionStorage.getItem("userId");
  const userName = sessionStorage.getItem("userName") || "Citizen";
  const [complaints, setComplaints] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = React.useCallback(async () => {
    if (!userId) return;
    setLoading(true); setError("");
    try {
      const [compRes, userRes] = await Promise.all([api.get(`/complaintByUser/${userId}`), api.get(`/user/${userId}`).catch(() => null)]);
      setComplaints(compRes.data?.data || []);
      setProfile(userRes?.data?.user || null);
    } catch { setError("We couldn't load your civic overview. Please try again."); }
    finally { setLoading(false); }
  }, [userId]);

  useEffect(() => { load(); }, [load]);

  const stats = useMemo(() => {
    const total = complaints.length;
    const open = complaints.filter((c) => !["Resolved", "Closed", "Rejected"].includes(c.complaintStatus)).length;
    const resolved = complaints.filter((c) => c.complaintStatus === "Resolved").length;
    const rate = total > 0 ? Math.round((resolved / total) * 100) : 0;
    return { total, open, resolved, rate };
  }, [complaints]);

  const recent = useMemo(() => complaints.slice(0, 4), [complaints]);

  if (loading) return <div className="cc-page"><PageLoader label="Loading your civic overview" rows={4} /></div>;

  return (
    <div className="cc-page">
      <PageHeader eyebrow="Citizen portal" title={`Welcome back, ${userName.split(" ")[0]}.`} description="A live view of the reports you have filed, their progress, and what your ward is working on." actions={<><button type="button" className="cc-btn cc-btn--secondary" onClick={load}><FiRefreshCw /> Refresh</button><Link to="/user/complaint" className="cc-btn cc-btn--primary"><FiEdit3 /> File a report</Link></>} />
      {error && <div className="cc-note cc-note--rose" style={{ marginBottom: 20 }} role="alert">{error}</div>}
      <div className="cc-grid cc-grid--stats">
        <StatCard icon={FiFileText} label="Total reports filed" value={stats.total} hint="All time" tone="brand" />
        <StatCard icon={FiClock} label="Awaiting action" value={stats.open} hint="In progress" tone="amber" />
        <StatCard icon={FiCheckCircle} label="Resolved" value={stats.resolved} hint="Officially closed" tone="green" />
        <StatCard icon={FiTrendingUp} label="Resolution rate" value={stats.rate} suffix="%" hint="Of your reports" tone="teal" />
      </div>
      <div className="cc-split cc-section">
        <section className="cc-card">
          <div className="cc-card-head">
            <div><h3>Recent reports</h3><p className={styles.headSub}>Your latest submissions and their official status.</p></div>
            <Link to="/user/complaint" className="cc-link">View all <FiArrowRight /></Link>
          </div>
          {recent.length === 0 ? (
            <EmptyState icon={FiInbox} title="No reports yet" description="File your first report to start tracking issues in your ward." action={<Link to="/user/complaint" className="cc-btn cc-btn--primary"><FiEdit3 /> File a report</Link>} />
          ) : (
            <div className="cc-table-wrap" style={{ border: 0, borderRadius: 0 }}>
              <table className="cc-table cc-table--compact">
                <thead><tr><th>Complaint</th><th>Department</th><th>Ward</th><th>Status</th></tr></thead>
                <tbody>
                  {recent.map((c) => (
                    <tr key={c._id}>
                      <td><strong>{c.complaintTitle}</strong></td>
                      <td>{c.departmentId?.departmentName || "General"}</td>
                      <td>{c.wardId?.wardName || "—"}</td>
                      <td><StatusPill status={c.complaintStatus || "Submitted"} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <div className="cc-stack">
          <section className={`cc-card cc-card--pad ${styles.profileCard}`}>
            <div className={styles.profileRow}>
              <Avatar src={profile?.userPhoto ? fileUrl(profile.userPhoto) : ""} name={profile?.userName || userName} size="lg" />
              <div>
                <h3>{profile?.userName || userName}</h3>
                <span className={styles.tag}>Verified citizen</span>
                <p className={styles.profileMeta}>{profile?.wardId?.wardName ? `${profile.wardId.wardName} · ${profile.wardId?.panchayathId?.panchayathName || ""}` : "Ward not assigned"}</p>
              </div>
            </div>
            <div className={styles.profileLinks}>
              <Link to="/user/myprofile" className="cc-btn cc-btn--secondary cc-btn--sm cc-btn--block">View profile</Link>
              <Link to="/user/editprofile" className="cc-btn cc-btn--ghost cc-btn--sm cc-btn--block">Edit details</Link>
            </div>
          </section>
          <section className={`cc-card cc-card--pad ${styles.quickCard}`}>
            <h3 className={styles.cardTitle}>Quick actions</h3>
            <div className={styles.quickGrid}>
              <Link to="/user/complaint" className={styles.quickItem}><FiEdit3 /> File a new report</Link>
              <Link to="/user/allcomplaints" className={styles.quickItem}><FiUsers /> Community hub</Link>
              <Link to="/user/myprofile" className={styles.quickItem}><FiUser /> My profile</Link>
              <Link to="/user/changepassword" className={styles.quickItem}><FiLock /> Security</Link>
            </div>
          </section>
=======
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiFileText, FiCheckCircle, FiClock } from "react-icons/fi"; // Optional: npm install react-icons
import style from "./Dashboard.module.css";

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, resolved: 0, pending: 0 });
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const userId = sessionStorage.getItem("userId");
      if (!userId) return;

      const res = await axios.get(`http://localhost:5000/complaintByUser/${userId}`);
      const complaints = res.data.data || [];
      
      let resolvedCount = 0;
      let pendingCount = 0;
      
      complaints.forEach(c => {
        if (c.complaintStatus === "Resolved" || c.complaintStatus === "Rejected") {
          resolvedCount++;
        } else {
          pendingCount++;
        }
      });
      
      setStats({
        total: complaints.length,
        resolved: resolvedCount,
        pending: pendingCount
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className={style.page}>
        <div className={style.loaderContainer}>
          <div className={style.goldSpinner}></div>
          <p>Elevating your data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Elite Citizen Portal</span>
          <h2 className={style.title}>Welcome to your <span>Overview</span></h2>
          <p className={style.subtitle}>
            A sophisticated summary of your civic contributions and active resolutions.
          </p>
        </div>

        <div className={style.statsGrid}>
          <div className={style.statCard}>
            <div className={style.iconBox}><FiFileText /></div>
            <div className={style.cardContent}>
              <h4>Total Filings</h4>
              <span className={style.statNumber}>{stats.total}</span>
            </div>
            <div className={style.cardDecoration}></div>
          </div>

          <div className={style.statCard}>
            <div className={style.iconBox}><FiCheckCircle /></div>
            <div className={style.cardContent}>
              <h4>Resolved cases</h4>
              <span className={style.statNumber}>{stats.resolved}</span>
            </div>
            <div className={style.cardDecoration}></div>
          </div>

          <div className={style.statCard}>
            <div className={style.iconBox}><FiClock /></div>
            <div className={style.cardContent}>
              <h4>Active Petitions</h4>
              <span className={style.statNumber}>{stats.pending}</span>
            </div>
            <div className={style.cardDecoration}></div>
          </div>
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
        </div>
      </div>
    </div>
  );
};

<<<<<<< HEAD
export default UserDashboard;
=======
export default Dashboard;
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
