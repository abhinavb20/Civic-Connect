<<<<<<< HEAD
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FiAlertCircle, FiMapPin, FiRefreshCw, FiSearch, FiTrash2, FiUser, FiUsers } from "react-icons/fi";
import { api, fileUrl } from "../../../api";
import Avatar from "../../../ui/Avatar";
import EmptyState from "../../../ui/EmptyState";
import PageHeader from "../../../ui/PageHeader";
import PageLoader from "../../../ui/PageLoader";
import { useConfirm } from "../../../ui/ConfirmDialog";
import { useToast } from "../../../ui/Toast";
import styles from "./Userlist.module.css";

const formatDate = (v) => v ? new Date(v).toLocaleDateString(undefined, { month: "short", year: "numeric" }) : "—";
=======
import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./Userlist.module.css";
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45

const Userlist = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
<<<<<<< HEAD
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [districtFilter, setDistrictFilter] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const toast = useToast();
  const confirm = useConfirm();

  const loadUsers = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const res = await api.get("/users");
      const sorted = [...(res.data?.users || [])].sort((a, b) => (a.userName || "").localeCompare(b.userName || ""));
      setUsers(sorted);
    } catch { setError("We couldn't load the citizen directory. Please try again."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadUsers(); }, [loadUsers]);

  const handleDelete = async (item) => {
    const ok = await confirm({ title: `Delete ${item.userName}?`, message: "This permanently removes the citizen account.", confirmLabel: "Delete citizen" });
    if (!ok) return;
    setDeletingId(item._id);
    try { await api.delete(`/users/${item._id}`); setUsers((p) => p.filter((u) => u._id !== item._id)); toast.success("Citizen deleted", `${item.userName} has been removed.`); }
    catch { toast.error("Couldn't delete citizen", "Please try again in a moment."); }
    finally { setDeletingId(null); }
  };

  const districts = useMemo(() => {
    const map = new Map();
    users.forEach((u) => { const d = u.wardId?.panchayathId?.districtId; if (d?._id) map.set(d._id, d.districtName); });
    return Array.from(map, ([id, name]) => ({ id, name })).sort((a, b) => a.name.localeCompare(b.name));
  }, [users]);

  const stats = useMemo(() => {
    const p = new Set(), w = new Set();
    users.forEach((u) => { if (u.wardId?.panchayathId?._id) p.add(u.wardId.panchayathId._id); if (u.wardId?._id) w.add(u.wardId._id); });
    return { total: users.length, panchayaths: p.size, wards: w.size };
  }, [users]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      const ward = u.wardId, panchayath = ward?.panchayathId, district = panchayath?.districtId;
      const matchesQuery = !q || u.userName?.toLowerCase().includes(q) || u.userEmail?.toLowerCase().includes(q) || u.userContact?.toLowerCase().includes(q) || u.userAddress?.toLowerCase().includes(q) || ward?.wardName?.toLowerCase().includes(q) || panchayath?.panchayathName?.toLowerCase().includes(q) || district?.districtName?.toLowerCase().includes(q);
      const matchesDistrict = !districtFilter || district?._id === districtFilter;
      return matchesQuery && matchesDistrict;
    });
  }, [users, query, districtFilter]);

  return (
    <div className="cc-page">
      <PageHeader eyebrow="Community" title="Citizens" description="Everyone registered on Civic Connect, with the ward they report from." actions={<button type="button" className="cc-btn cc-btn--secondary" onClick={loadUsers} disabled={loading}><FiRefreshCw className={loading ? styles.spin : ""} /> Refresh</button>} meta={<span className="cc-badge cc-badge--brand">{users.length} registered {users.length === 1 ? "citizen" : "citizens"}</span>} />
      {error && <div className="cc-note cc-note--rose" style={{ marginBottom: 20 }} role="alert"><FiAlertCircle /> {error}</div>}
      <div className={styles.stats}>
        <div className={styles.stat}><span className={styles.statIcon}><FiUsers /></span><div><strong>{stats.total}</strong><span>Registered citizens</span></div></div>
        <div className={styles.stat}><span className={`${styles.statIcon} ${styles.teal}`}><FiMapPin /></span><div><strong>{stats.panchayaths}</strong><span>Panchayaths reached</span></div></div>
        <div className={styles.stat}><span className={`${styles.statIcon} ${styles.violet}`}><FiUser /></span><div><strong>{stats.wards}</strong><span>Wards represented</span></div></div>
      </div>
      <section className={`cc-card ${styles.card}`}>
        <div className={styles.cardHead}>
          <div><h3>Citizen directory</h3><p className={styles.headSub}>{query || districtFilter ? `${filtered.length} of ${users.length} shown` : `${users.length} ${users.length === 1 ? "account" : "accounts"}`}</p></div>
          <div className={styles.tools}>
            <div className="cc-search"><FiSearch /><input type="search" placeholder="Search name, email, ward, or address" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search citizens" /></div>
            <select className={`cc-select ${styles.filterSelect}`} value={districtFilter} onChange={(e) => setDistrictFilter(e.target.value)} aria-label="Filter by district">
              <option value="">All districts</option>
              {districts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
        </div>
        {loading ? <PageLoader label="Loading the citizen directory" rows={3} /> : filtered.length === 0 ? (
          <EmptyState icon={FiUsers} title={users.length === 0 ? "No citizens yet" : "No matching citizens"} description={users.length === 0 ? "Citizens appear here as soon as they complete registration." : "Try a different search term or district."} action={users.length > 0 ? <button type="button" className="cc-btn cc-btn--secondary" onClick={() => { setQuery(""); setDistrictFilter(""); }}>Clear filters</button> : null} />
        ) : (
          <div className={styles.tableScroll}>
            <table className={`cc-table ${styles.table}`}>
              <thead><tr><th>Citizen</th><th>Contact</th><th>Jurisdiction</th><th>Address</th><th className="cc-td-actions">Actions</th></tr></thead>
              <tbody>
                {filtered.map((u) => {
                  const ward = u.wardId, panchayath = ward?.panchayathId, district = panchayath?.districtId;
                  return (
                    <tr key={u._id}>
                      <td><div className={styles.person}><Avatar src={u.userPhoto ? fileUrl(u.userPhoto) : ""} name={u.userName} /><div><strong>{u.userName}</strong><span>Joined {formatDate(u.createdAt)}</span></div></div></td>
                      <td><div className={styles.contact}><span className={styles.email}>{u.userEmail || "No email"}</span><span>{u.userContact || "No contact"}</span></div></td>
                      <td><div className={styles.jurisdiction}><span className="cc-badge cc-badge--brand"><FiMapPin /> {district?.districtName || "Unassigned"}</span><span className={styles.jurisdictionSub}>{panchayath?.panchayathName || "—"}{ward?.wardName ? ` · ${ward.wardName}` : ""}{ward?.wardNumber ? ` (#${ward.wardNumber})` : ""}</span></div></td>
                      <td className={styles.address}>{u.userAddress || "—"}</td>
                      <td className="cc-td-actions"><button type="button" className="cc-btn cc-btn--sm cc-btn--danger" onClick={() => handleDelete(u)} disabled={deletingId === u._id}><FiTrash2 /> {deletingId === u._id ? "Deleting…" : "Delete"}</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
=======

  const loadUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/users");
      const sorted = (res.data.users || []).sort((a, b) =>
        (a.userName || "").localeCompare(b.userName || "")
      );
      setUsers(sorted);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  if (loading) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.loadingCard}>Synchronizing Citizen Data...</div>
        </div>
      </div>
    );
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/users/${id}`);

      // remove user from UI instantly
      setUsers((prev) => prev.filter((user) => user._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete user");
    }
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Community Intelligence</span>
          <h2 className={style.title}>Citizen Registry</h2>
          <p className={style.subtitle}>
            A comprehensive directory of residents registered within the Civic Connect ecosystem.
          </p>
        </div>

        <div className={style.summaryCard}>
          <div className={style.summaryItem}>
            <h4>Verified Residents</h4>
            <span>{users.length}</span>
          </div>
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Identity Records</h3>
            <span className={style.countBadge}>{users.length} Total Users</span>
          </div>

          <div className={style.tableWrapper}>
            <table className={style.userTable}>
              <thead>
                <tr>
                  <th style={{ width: "60px" }}>ID</th>
                  <th style={{ width: "100px" }}>Profile</th>
                  <th>Legal Name</th>
                  <th>Communication</th>
                  <th>District&Panchayath</th>
                  <th>Ward Details</th>
                  <th>Residential Address</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((item, index) => (
                    <tr key={item._id}>
                      <td>{(index + 1).toString().padStart(2, '0')}</td>
                      <td>
                        {item.userPhoto ? (
                          <img
                            src={`http://localhost:5000${item.userPhoto}`}
                            alt={item.userName}
                            className={style.userPhoto}
                          />
                        ) : (
                          <div className={style.noPhoto}>No Photo</div>
                        )}
                      </td>
                      <td className={style.userName}>{item.userName}</td>
                      <td>
                        <div className={style.contactBox}>
                          <div className={style.emailText}>{item.userEmail}</div>
                          <div className={style.phoneText}>{item.userContact}</div>
                        </div>
                      </td>
                      <td>
                        <div className={style.jurisdictionSub}>{item.wardId?.panchayathId?.districtId?.districtName || "—"}</div>
                        <div className={style.jurisdictionMain}>{item.wardId?.panchayathId?.panchayathName || "—"}</div>
                      </td>
                      <td>
                        <div className={style.wardName}>{item.wardId?.wardName || "—"}</div>
                        <div className={style.wardSector}>Sector {item.wardId?.wardNumber || "-"}</div>
                      </td>
                      <td className={style.address}>{item.userAddress}</td>
                      <td>
                        <button
                          className={style.deleteBtn}
                          onClick={() => handleDelete(item._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className={style.emptyState}>
                      The citizen directory is currently empty.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
    </div>
  );
};

<<<<<<< HEAD
export default Userlist;
=======
export default Userlist;
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
