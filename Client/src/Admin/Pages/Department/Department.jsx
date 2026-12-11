<<<<<<< HEAD
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FiAlertCircle, FiLayers, FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";
import { api } from "../../../api";
import EmptyState from "../../../ui/EmptyState";
import PageHeader from "../../../ui/PageHeader";
import PageLoader from "../../../ui/PageLoader";
import { useConfirm } from "../../../ui/ConfirmDialog";
import { useToast } from "../../../ui/Toast";
import styles from "./Department.module.css";

const Department = () => {
  const [value, setValue] = useState("");
  const [departments, setDepartments] = useState([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const toast = useToast();
  const confirm = useConfirm();

  const loadDepartments = useCallback(async () => {
    try {
      const res = await api.get("/department");
      const sorted = [...(res.data?.departmentData || [])].sort((a, b) => (a.departmentName || "").localeCompare(b.departmentName || ""));
      setDepartments(sorted);
    } catch { toast.error("Couldn't load departments", "Please refresh the page and try again."); }
    finally { setLoading(false); }
  }, [toast]);

  useEffect(() => { loadDepartments(); }, [loadDepartments]);

  const handleSave = async (e) => {
    e?.preventDefault();
    if (saving) return;
    const name = value.trim();
    if (!name) { setError("Enter a department name to continue."); return; }
    if (name.length < 2) { setError("Use at least 2 characters."); return; }
    if (departments.some((d) => d.departmentName?.toLowerCase() === name.toLowerCase())) { setError("That department already exists."); return; }
    setSaving(true);
    try { await api.post("/department", { departmentName: name }); setValue(""); setError(""); toast.success("Department added", `${name} is now available when filing a complaint.`); await loadDepartments(); }
    catch { toast.error("Couldn't add department", "Please check your connection and try again."); }
    finally { setSaving(false); }
  };

  const handleDelete = async (item) => {
    const ok = await confirm({ title: `Delete ${item.departmentName}?`, message: "Citizens will no longer be able to select this department.", confirmLabel: "Delete department" });
    if (!ok) return;
    setDeletingId(item._id);
    try { await api.delete(`/department/${item._id}`); setDepartments((p) => p.filter((d) => d._id !== item._id)); toast.success("Department deleted", `${item.departmentName} has been removed.`); }
    catch { toast.error("Couldn't delete department", "Please try again in a moment."); }
    finally { setDeletingId(null); }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return departments;
    return departments.filter((d) => d.departmentName?.toLowerCase().includes(q));
  }, [departments, query]);

  return (
    <div className="cc-page">
      <PageHeader eyebrow="Service catalogue" title="Departments" description="The civic teams that own complaint categories — from roads and drainage to street lighting and waste." meta={<span className="cc-badge cc-badge--teal">{departments.length} departments</span>} />
      <div className={styles.layout}>
        <section className={`cc-card ${styles.formCard}`}>
          <div className="cc-card-head">
            <div><h3>Add a department</h3><p className={styles.headSub}>Citizens choose a department when they file a report.</p></div>
            <span className={styles.headIcon}><FiLayers /></span>
          </div>
          <form className="cc-card-body" onSubmit={handleSave} noValidate>
            <div className="cc-field">
              <label className="cc-label" htmlFor="department-name">Department name</label>
              <div className="cc-input-wrap"><FiLayers /><input id="department-name" className={`cc-input ${error ? "is-invalid" : ""}`} placeholder="e.g. Public Works" maxLength={60} value={value} onChange={(e) => { setValue(e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1)); setError(""); }} /></div>
              {error ? <span className="cc-error"><FiAlertCircle /> {error}</span> : <span className="cc-hint">Keep names short and citizen-friendly.</span>}
            </div>
            <button type="submit" className="cc-btn cc-btn--primary cc-btn--block" disabled={saving}>{saving ? "Adding…" : <><FiPlus /> Add department</>}</button>
          </form>
        </section>
        <section className={`cc-card ${styles.tableCard}`}>
          <div className={styles.tableHead}>
            <div><h3>Department directory</h3><p className={styles.headSub}>{query ? `${filtered.length} of ${departments.length} shown` : `${departments.length} ${departments.length === 1 ? "department" : "departments"} available`}</p></div>
            <div className="cc-search"><FiSearch /><input type="search" placeholder="Search departments" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search departments" /></div>
          </div>
          {loading ? <PageLoader label="Loading departments" rows={2} /> : filtered.length === 0 ? (
            <EmptyState icon={FiLayers} title={departments.length === 0 ? "No departments yet" : "No matching departments"} description={departments.length === 0 ? "Add your first department so citizens know where to route their reports." : "Try a different search term."} action={departments.length > 0 ? <button type="button" className="cc-btn cc-btn--secondary" onClick={() => setQuery("")}>Clear search</button> : null} />
          ) : (
            <div className={styles.tableScroll}>
              <table className={`cc-table ${styles.table}`}>
                <thead><tr><th style={{ width: 64 }}>No.</th><th>Department</th><th className="cc-td-actions">Actions</th></tr></thead>
                <tbody>
                  {filtered.map((d, index) => (
                    <tr key={d._id}>
                      <td><span className={styles.index}>{String(index + 1).padStart(2, "0")}</span></td>
                      <td><div className={styles.nameCell}><span className={styles.nameIcon}><FiLayers /></span><strong>{d.departmentName}</strong></div></td>
                      <td className="cc-td-actions"><button type="button" className="cc-btn cc-btn--sm cc-btn--danger" onClick={() => handleDelete(d)} disabled={deletingId === d._id}><FiTrash2 /> {deletingId === d._id ? "Deleting…" : "Delete"}</button></td>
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
import style from './Department.module.css'
const Department = () => {
  const [value, setValue] = useState('');
  const [departments, setDepartments] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [error, setError] = useState('');

  const loadDepartments = async () => {
    try {
      const res = await axios.get('http://localhost:5000/department');
      const sorted = (res.data.departmentData || []).sort((a, b) =>
        (a.departmentName || '').localeCompare(b.departmentName || '')
      );
      setDepartments(sorted);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async () => {
    const currentValue = editId ? editName : value;
    if (!currentValue.trim()) {
      setError('Enter department name');
      return;
    }
    try {
      if (editId) {
      
      } else {
        const res = await axios.post('http://localhost:5000/department', {
          departmentName: value,
        });
        alert(res.data.msg);
        setValue('');
      }
      setError('');
      loadDepartments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this department?');
    if (!confirmDelete) return;
    try {
      await axios.delete(`http://localhost:5000/department/${id}`);
      loadDepartments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleInputChange = (e) => {
    let input = e.target.value;
    input = input.charAt(0).toUpperCase() + input.slice(1);
    setValue(input);
    setError('');
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Civic Connect Admin</span>
          <h2 className={style.title}>Department Management</h2>
          <p className={style.subtitle}>Manage complaint categories and civic departments.</p>
        </div>

        <div className={style.formCard}>
          <h3 className={style.sectionTitle}>Add New Department</h3>
          <div className={style.formRow}>
            <div className={style.field}>
              <label>Department Name</label>
              <input
                type="text"
                className={`${style.input} ${error ? style.inputError : ''}`}
                placeholder="Enter department"
                value={value}
                onChange={handleInputChange}
              />
              {error && <span className={style.error}>{error}</span>}
            </div>
            <div className={style.actionGroup}>
              <button className={style.primaryBtn} onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Department List</h3>
            <span className={style.countBadge}>{departments.length} Departments</span>
          </div>
          <div className={style.tableWrapper}>
            <table className={style.districtTable}>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Department Name</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {departments.length > 0 ? (
                  departments.map((d, index) => (
                    <tr key={d._id}><td className={style.districtName}>{index + 1}</td><td className={style.districtName}>{d.departmentName}</td>
                      <td>
                        <div className={style.tableActions}>
                          <button className={style.deleteBtn} onClick={() => handleDelete(d._id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="3" className={style.emptyState}>No departments found.</td></tr>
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

=======
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
export default Department;
