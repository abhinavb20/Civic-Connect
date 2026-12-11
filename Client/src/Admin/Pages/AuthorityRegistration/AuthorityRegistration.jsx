<<<<<<< HEAD
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FiAlertCircle, FiEye, FiEyeOff, FiHome, FiLock, FiMail, FiMapPin, FiPhone, FiPlus, FiSearch, FiShield, FiTrash2, FiUser } from "react-icons/fi";
import { api } from "../../../api";
import Avatar from "../../../ui/Avatar";
import EmptyState from "../../../ui/EmptyState";
import PageHeader from "../../../ui/PageHeader";
import PageLoader from "../../../ui/PageLoader";
import { useConfirm } from "../../../ui/ConfirmDialog";
import { useToast } from "../../../ui/Toast";
import styles from "./Authority.module.css";

const initialForm = { name: "", email: "", password: "", contact: "" };

const AuthorityRegistration = () => {
  const [form, setForm] = useState(initialForm);
  const [districtId, setDistrictId] = useState("");
  const [panchayathId, setPanchayathId] = useState("");
  const [districts, setDistricts] = useState([]);
  const [panchayaths, setPanchayaths] = useState([]);
  const [authorities, setAuthorities] = useState([]);
  const [query, setQuery] = useState("");
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const toast = useToast();
  const confirm = useConfirm();

  const loadAuthorities = useCallback(async () => {
    try { const res = await api.get("/authority"); setAuthorities(res.data?.authorityData || []); }
    catch { toast.error("Couldn't load authorities", "Please refresh the page and try again."); }
    finally { setLoading(false); }
  }, [toast]);

  const loadDistricts = useCallback(async () => {
    try { const res = await api.get("/district"); setDistricts(res.data?.districtData || []); }
    catch { toast.error("Couldn't load districts", "Please refresh the page and try again."); }
  }, [toast]);

  useEffect(() => { loadDistricts(); loadAuthorities(); }, [loadDistricts, loadAuthorities]);

  const fetchPanchayaths = async (dId) => {
    setDistrictId(dId); setPanchayathId(""); setErrors((p) => ({ ...p, district: "", panchayath: "" }));
    if (!dId) { setPanchayaths([]); return; }
    try { const res = await api.get(`/panchayathByDistrict/${dId}`); setPanchayaths(res.data?.panchayathData || []); }
    catch { setPanchayaths([]); toast.error("Couldn't load panchayaths", "Please choose the district again."); }
  };

  const setField = (key, value) => { setForm((p) => ({ ...p, [key]: value })); setErrors((p) => ({ ...p, [key]: "" })); };
  const resetForm = () => { setForm(initialForm); setDistrictId(""); setPanchayathId(""); setPanchayaths([]); setErrors({}); setShowPassword(false); };

  const handleSave = async (e) => {
    e?.preventDefault();
    if (saving) return;
    const nextErrors = {};
    if (!districtId) nextErrors.district = "Choose a district.";
    if (!panchayathId) nextErrors.panchayath = "Choose a panchayath.";
    if (!form.name.trim()) nextErrors.name = "Enter the authority's full name.";
    if (!form.email.trim()) nextErrors.email = "Enter an official email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!form.password.trim()) nextErrors.password = "Create a sign-in password.";
    else if (form.password.length < 6) nextErrors.password = "Use at least 6 characters.";
    if (!form.contact.trim()) nextErrors.contact = "Enter a contact number.";
    else if (!/^[0-9+\s-]{10,15}$/.test(form.contact.trim())) nextErrors.contact = "Enter a valid contact number.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSaving(true);
    try {
      await api.post("/authority", { name: form.name.trim(), email: form.email.trim(), password: form.password, contact: form.contact.trim(), panchayathId });
      toast.success("Authority created", `${form.name.trim()} can now sign in and manage complaints for this panchayath.`);
      resetForm(); await loadAuthorities();
    } catch { toast.error("Couldn't create authority", "Please check your connection and try again."); }
    finally { setSaving(false); }
  };

  const handleDelete = async (item) => {
    const ok = await confirm({ title: `Revoke access for ${item.authorityName}?`, message: "This permanently deletes the authority account.", confirmLabel: "Revoke access" });
    if (!ok) return;
    setDeletingId(item._id);
    try { await api.delete(`/authority/${item._id}`); setAuthorities((p) => p.filter((a) => a._id !== item._id)); toast.success("Access revoked", `${item.authorityName} has been removed.`); }
    catch { toast.error("Couldn't revoke access", "Please try again in a moment."); }
    finally { setDeletingId(null); }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return authorities;
    return authorities.filter((a) => a.authorityName?.toLowerCase().includes(q) || a.authorityEmail?.toLowerCase().includes(q) || a.authorityContact?.toLowerCase().includes(q) || a.panchayathId?.panchayathName?.toLowerCase().includes(q));
  }, [authorities, query]);

  return (
    <div className="cc-page">
      <PageHeader eyebrow="Access & governance" title="Authorities" description="Issue panchayath-level officer accounts. Each authority sees only the complaints raised inside their own panchayath." meta={<span className="cc-badge cc-badge--violet">{authorities.length} authority {authorities.length === 1 ? "account" : "accounts"}</span>} />
      <div className={styles.layout}>
        <section className={`cc-card ${styles.formCard}`}>
          <div className="cc-card-head">
            <div><h3>Register an authority</h3><p className={styles.headSub}>Assign one officer to a panchayath.</p></div>
            <span className={styles.headIcon}><FiShield /></span>
          </div>
          <form className="cc-card-body" onSubmit={handleSave} noValidate>
            <div className="cc-field">
              <label className="cc-label" htmlFor="authority-district">District</label>
              <select id="authority-district" className={`cc-select ${errors.district ? "is-invalid" : ""}`} value={districtId} onChange={(e) => fetchPanchayaths(e.target.value)}>
                <option value="">Choose a district</option>
                {districts.map((d) => <option key={d._id} value={d._id}>{d.districtName}</option>)}
              </select>
              {errors.district && <span className="cc-error"><FiAlertCircle /> {errors.district}</span>}
            </div>
            <div className="cc-field">
              <label className="cc-label" htmlFor="authority-panchayath">Panchayath</label>
              <select id="authority-panchayath" className={`cc-select ${errors.panchayath ? "is-invalid" : ""}`} value={panchayathId} onChange={(e) => { setPanchayathId(e.target.value); setErrors((p) => ({ ...p, panchayath: "" })); }} disabled={!districtId}>
                <option value="">{districtId ? "Choose a panchayath" : "Select a district first"}</option>
                {panchayaths.map((p) => <option key={p._id} value={p._id}>{p.panchayathName}</option>)}
              </select>
              {errors.panchayath ? <span className="cc-error"><FiAlertCircle /> {errors.panchayath}</span> : <span className="cc-hint">{districtId && panchayaths.length === 0 ? "No panchayaths in this district yet." : "Scope of this officer's complaint queue."}</span>}
            </div>
            <div className="cc-field">
              <label className="cc-label" htmlFor="authority-name">Full name</label>
              <input id="authority-name" className={`cc-input ${errors.name ? "is-invalid" : ""}`} placeholder="Officer's full name" maxLength={60} value={form.name} onChange={(e) => setField("name", e.target.value)} />
              {errors.name && <span className="cc-error"><FiAlertCircle /> {errors.name}</span>}
            </div>
            <div className="cc-field">
              <label className="cc-label" htmlFor="authority-email">Official email</label>
              <input id="authority-email" type="email" className={`cc-input ${errors.email ? "is-invalid" : ""}`} placeholder="officer@panchayath.gov" maxLength={80} value={form.email} onChange={(e) => setField("email", e.target.value)} />
              {errors.email && <span className="cc-error"><FiAlertCircle /> {errors.email}</span>}
            </div>
            <div className="cc-field">
              <label className="cc-label" htmlFor="authority-password">Sign-in password</label>
              <div className="cc-input-wrap">
                <FiLock />
                <input id="authority-password" type={showPassword ? "text" : "password"} className={`cc-input ${errors.password ? "is-invalid" : ""}`} placeholder="At least 6 characters" maxLength={40} autoComplete="new-password" value={form.password} onChange={(e) => setField("password", e.target.value)} />
                <button type="button" className="cc-input-action" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <FiEyeOff /> : <FiEye />}</button>
              </div>
              {errors.password ? <span className="cc-error"><FiAlertCircle /> {errors.password}</span> : <span className="cc-hint">Share this with the officer securely.</span>}
            </div>
            <div className="cc-field">
              <label className="cc-label" htmlFor="authority-contact">Contact number</label>
              <input id="authority-contact" className={`cc-input ${errors.contact ? "is-invalid" : ""}`} placeholder="+91 98765 43210" maxLength={15} inputMode="tel" value={form.contact} onChange={(e) => setField("contact", e.target.value)} />
              {errors.contact && <span className="cc-error"><FiAlertCircle /> {errors.contact}</span>}
            </div>
            <button type="submit" className="cc-btn cc-btn--primary cc-btn--block" disabled={saving}>{saving ? "Creating account…" : <><FiPlus /> Create authority</>}</button>
          </form>
          <div className={styles.formNote}>Authority accounts cannot manage other panchayaths or the location hierarchy.</div>
        </section>
        <section className={`cc-card ${styles.tableCard}`}>
          <div className={styles.tableHead}>
            <div><h3>Official directory</h3><p className={styles.headSub}>{query ? `${filtered.length} of ${authorities.length} shown` : `${authorities.length} active ${authorities.length === 1 ? "account" : "accounts"}`}</p></div>
            <div className="cc-search"><FiSearch /><input type="search" placeholder="Search name, email, or panchayath" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search authorities" /></div>
          </div>
          {loading ? <PageLoader label="Loading authorities" rows={2} /> : filtered.length === 0 ? (
            <EmptyState icon={FiShield} title={authorities.length === 0 ? "No authorities yet" : "No matching authorities"} description={authorities.length === 0 ? "Register an authority to put a panchayath's complaint queue under someone's care." : "Try a different search term."} action={authorities.length > 0 ? <button type="button" className="cc-btn cc-btn--secondary" onClick={() => setQuery("")}>Clear search</button> : null} />
          ) : (
            <div className={styles.tableScroll}>
              <table className={`cc-table ${styles.table}`}>
                <thead><tr><th>Authority</th><th>Jurisdiction</th><th>Contact</th><th className="cc-td-actions">Access</th></tr></thead>
                <tbody>
                  {filtered.map((a) => (
                    <tr key={a._id}>
                      <td><div className={styles.person}><Avatar name={a.authorityName} size="sm" /><div><strong>{a.authorityName}</strong><span className={styles.personSub}>Authority officer</span></div></div></td>
                      <td><div className={styles.jurisdiction}><strong>{a.panchayathId?.panchayathName || "Unassigned"}</strong><span>Panchayath officer</span></div></td>
                      <td><div className={styles.contact}><strong>{a.authorityEmail}</strong><span>{a.authorityContact || "No contact"}</span></div></td>
                      <td className="cc-td-actions"><button type="button" className="cc-btn cc-btn--sm cc-btn--danger" onClick={() => handleDelete(a)} disabled={deletingId === a._id}><FiTrash2 /> {deletingId === a._id ? "Revoking…" : "Revoke"}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
=======
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import style from './Authority.module.css';

const AuthorityRegistration = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [contact, setContact] = useState('');
  const [districtId, setDistrictId] = useState('');
  const [panchayathId, setPanchayathId] = useState('');

  const [districts, setDistricts] = useState([]);
  const [panchayaths, setPanchayaths] = useState([]);
  const [authorities, setAuthorities] = useState([]);
  const [errors, setErrors] = useState({});

  const fetchDistricts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/district');
      setDistricts(res.data.districtData || []);
    } catch (err) { console.error(err); }
  };

  const fetchPanchayaths = async (dId) => {
    try {
      setDistrictId(dId);
      setPanchayathId('');
      if (!dId) { setPanchayaths([]); return; }
      const res = await axios.get(`http://localhost:5000/panchayathByDistrict/${dId}`);
      setPanchayaths(res.data.panchayathData || []);
    } catch (err) { console.error(err); }
  };

  const loadAuthorities = async () => {
    try {
      const res = await axios.get('http://localhost:5000/authority');
      setAuthorities(res.data.authorityData || []);
    } catch (err) { console.error(err); }
  };

  const handleSave = async () => {
    let newErrors = {};
    if (!districtId) newErrors.district = 'Select district';
    if (!panchayathId) newErrors.panchayath = 'Select panchayath';
    if (!name.trim()) newErrors.name = 'Enter name';
    if (!email.trim()) newErrors.email = 'Enter email';
    if (!password.trim()) newErrors.password = 'Enter password';
    if (!contact.trim()) newErrors.contact = 'Enter contact';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      const res = await axios.post('http://localhost:5000/authority', {
        name, email, password, contact, panchayathId
      });
      alert(res.data.msg);
      setName(''); setEmail(''); setPassword(''); setContact('');
      setDistrictId(''); setPanchayathId(''); setPanchayaths([]); setErrors({});
      loadAuthorities();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Permanently remove this authority?')) return;
    try {
      await axios.delete(`http://localhost:5000/authority/${id}`);
      loadAuthorities();
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    fetchDistricts();
    loadAuthorities();
  }, []);

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Security & Governance</span>
          <h2 className={style.title}>Authority Registry</h2>
          <p className={style.subtitle}>Manage institutional access for regional administrators.</p>
        </div>

        <div className={style.formCard}>
          <h3 className={style.sectionTitle}>Identity Registration</h3>
          <div className={style.formGrid}>
            <div className={style.field}>
              <label>District Jurisdiction</label>
              <select className={`${style.input} ${errors.district ? style.inputError : ''}`} value={districtId} onChange={(e) => fetchPanchayaths(e.target.value)}>
                <option value="">Select District</option>
                {districts.map(d => <option key={d._id} value={d._id}>{d.districtName}</option>)}
              </select>
              {errors.district && <span className={style.error}>{errors.district}</span>}
            </div>

            <div className={style.field}>
              <label>Assigned Panchayath</label>
              <select className={`${style.input} ${errors.panchayath ? style.inputError : ''}`} value={panchayathId} onChange={(e) => { setPanchayathId(e.target.value); setErrors({...errors, panchayath: ''}) }} disabled={!districtId}>
                <option value="">Select Panchayath</option>
                {panchayaths.map(p => <option key={p._id} value={p._id}>{p.panchayathName}</option>)}
              </select>
              {errors.panchayath && <span className={style.error}>{errors.panchayath}</span>}
            </div>
            
            <div className={style.field}>
              <label>Full Name</label>
              <input type="text" className={`${style.input} ${errors.name ? style.inputError : ''}`} placeholder="Official name" value={name} onChange={(e) => {setName(e.target.value); setErrors({...errors, name: ''})}} />
              {errors.name && <span className={style.error}>{errors.name}</span>}
            </div>

            <div className={style.field}>
              <label>Professional Email</label>
              <input type="email" className={`${style.input} ${errors.email ? style.inputError : ''}`} placeholder="email@authority.gov" value={email} onChange={(e) => {setEmail(e.target.value); setErrors({...errors, email: ''})}} />
              {errors.email && <span className={style.error}>{errors.email}</span>}
            </div>

            <div className={style.field}>
              <label>Secure Password</label>
              <input type="password" className={`${style.input} ${errors.password ? style.inputError : ''}`} placeholder="••••••••" value={password} onChange={(e) => {setPassword(e.target.value); setErrors({...errors, password: ''})}} />
              {errors.password && <span className={style.error}>{errors.password}</span>}
            </div>

            <div className={style.field}>
              <label>Contact Number</label>
              <input type="text" className={`${style.input} ${errors.contact ? style.inputError : ''}`} placeholder="+91 XXXXX XXXXX" value={contact} onChange={(e) => {setContact(e.target.value); setErrors({...errors, contact: ''})}} />
              {errors.contact && <span className={style.error}>{errors.contact}</span>}
            </div>

            <div className={style.actionGroup}>
              <button className={style.primaryBtn} onClick={handleSave}>Confirm Registration</button>
            </div>
          </div>
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Registered Officials</h3>
            <span className={style.countBadge}>{authorities.length} Active Records</span>
          </div>
          <div className={style.tableWrapper}>
            <table className={style.districtTable}>
              <thead>
                <tr>
                  <th style={{width: '80px'}}>Sl No</th>
                  <th>Panchayath</th>
                  <th>Authority Name</th>
                  <th>Contact Details</th>
                  <th style={{textAlign: 'right'}}>Action</th>
                </tr>
              </thead>
              <tbody>
                {authorities.length > 0 ? (
                  authorities.map((a, index) => (
                    <tr key={a._id}>
                      <td className={style.districtName}>{index + 1}</td>
                      <td className={style.districtName}>{a.panchayathId?.panchayathName || '—'}</td>
                      <td className={style.districtName}>{a.authorityName}</td>
                      <td className={style.contactInfo}>
                        <div>{a.authorityEmail}</div>
                        <div style={{opacity: 0.6}}>{a.authorityContact}</div>
                      </td>
                      <td style={{textAlign: 'right'}}>
                        <button className={style.deleteBtn} onClick={() => handleDelete(a._id)}>Revoke Access</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="5" className={style.emptyState}>No registered authorities found in directory.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
      </div>
    </div>
  );
};

<<<<<<< HEAD
export default AuthorityRegistration;
=======
export default AuthorityRegistration;
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
