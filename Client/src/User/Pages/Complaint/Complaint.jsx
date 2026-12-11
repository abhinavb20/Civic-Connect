import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiAlertCircle, FiCamera, FiCheckCircle, FiEdit3, FiFileText, FiImage, FiInbox, FiMapPin, FiPlus, FiSend, FiThumbsUp, FiTrash2, FiUsers, FiX } from "react-icons/fi";
import { api } from "../../../api";
import EmptyState from "../../../ui/EmptyState";
import Lightbox from "../../../ui/Lightbox";
import PageHeader from "../../../ui/PageHeader";
import PageLoader from "../../../ui/PageLoader";
import StatusPill from "../../../ui/StatusPill";
import { useToast } from "../../../ui/Toast";
import styles from "./Complaint.module.css";

const Complaint = () => {
  const userId = sessionStorage.getItem("userId");
  const toast = useToast();
  const [departments, setDepartments] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState(null);
  const fileRef = useRef(null);

  const load = React.useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const [depRes, compRes] = await Promise.all([api.get("/department"), api.get(`/complaintByUser/${userId}`)]);
      setDepartments(depRes.data?.departmentData || []);
      setComplaints(compRes.data?.data || []);
    } catch { toast.error("Couldn't load your reports", "Please try again."); }
    finally { setLoading(false); }
  }, [userId, toast]);

  useEffect(() => { load(); }, [load]);

  const handleFiles = (files) => {
    const next = [...photos];
    Array.from(files || []).forEach((f) => { if (next.length < 5) next.push(f); });
    setPhotos(next);
  };

  const removePhoto = (idx) => setPhotos((p) => p.filter((_, i) => i !== idx));

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (submitting) return;
    const nextErrors = {};
    if (!title.trim()) nextErrors.title = "Enter a title.";
    else if (title.trim().length < 4) nextErrors.title = "Use at least 4 characters.";
    if (!content.trim()) nextErrors.content = "Describe the issue.";
    else if (content.trim().length < 10) nextErrors.content = "Add a bit more detail.";
    if (!departmentId) nextErrors.department = "Choose a department.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("title", title.trim()); fd.append("content", content.trim()); fd.append("userId", userId); fd.append("departmentId", departmentId);
      photos.forEach((p) => fd.append("photos", p));
      await api.post("/complaint", fd, { headers: { "Content-Type": "multipart/form-data" } });
      toast.success("Report filed", "Your complaint has been submitted to your ward authority.");
      setTitle(""); setContent(""); setDepartmentId(""); setPhotos([]); if (fileRef.current) fileRef.current.value = "";
      await load();
    } catch { toast.error("Couldn't file report", "Please check your connection and try again."); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="cc-page">
      <PageHeader eyebrow="Report an issue" title="Tell us what needs fixing." description="File a report with photo evidence. We route it to the department responsible for your ward, then track it with you until it's resolved." actions={<Link to="/user/allcomplaints" className="cc-btn cc-btn--secondary cc-btn--sm"><FiUsers /> Community hub</Link>} />
      <div className={styles.layout}>
        <form className={`cc-card ${styles.formCard}`} onSubmit={handleSubmit} noValidate>
          <div className="cc-card-head"><div><h3>New report</h3><p className={styles.headSub}>Fields marked with an asterisk are required.</p></div><span className={styles.draftBadge}>DRAFT</span></div>
          <div className="cc-card-body">
            <div className={styles.fields}>
              <div className="cc-field">
                <label className="cc-label" htmlFor="complaint-title">Issue title *</label>
                <input id="complaint-title" className={`cc-input ${errors.title ? "is-invalid" : ""}`} placeholder="e.g. Street light not working on Market Road" maxLength={90} value={title} onChange={(e) => { setTitle(e.target.value); setErrors((p) => ({ ...p, title: "" })); }} />
                <span className="cc-hint">{title.length}/90 characters</span>
                {errors.title && <span className="cc-error">{errors.title}</span>}
              </div>
              <div className="cc-field">
                <label className="cc-label" htmlFor="complaint-department">Department *</label>
                <select id="complaint-department" className={`cc-select ${errors.department ? "is-invalid" : ""}`} value={departmentId} onChange={(e) => { setDepartmentId(e.target.value); setErrors((p) => ({ ...p, department: "" })); }}>
                  <option value="">Select the responsible department</option>
                  {departments.map((d) => <option key={d._id} value={d._id}>{d.departmentName}</option>)}
                </select>
                {errors.department && <span className="cc-error">{errors.department}</span>}
              </div>
              <div className="cc-field cc-col-span-2">
                <label className="cc-label" htmlFor="complaint-content">Detailed description *</label>
                <textarea id="complaint-content" className={`cc-textarea ${errors.content ? "is-invalid" : ""}`} rows={5} maxLength={1000} placeholder="Describe what happened, where, and since when." value={content} onChange={(e) => { setContent(e.target.value); setErrors((p) => ({ ...p, content: "" })); }} />
                <span className="cc-hint">{content.length}/1000 characters</span>
                {errors.content && <span className="cc-error">{errors.content}</span>}
              </div>
              <div className="cc-field cc-col-span-2">
                <label className="cc-label">Photo evidence <span className={styles.optional}>(optional, up to 5)</span></label>
                <div className={styles.photoDrop} onClick={() => fileRef.current?.click()}>
                  <FiCamera />
                  <div><strong>Upload photos</strong><span>JPG or PNG, a few MB each</span></div>
                </div>
                <input ref={fileRef} type="file" accept="image/*" multiple className="cc-sr-only" onChange={(e) => handleFiles(e.target.files)} />
                {photos.length > 0 && (
                  <div className={styles.photoGrid}>
                    {photos.map((p, i) => (
                      <div key={i} className={styles.photoThumb}>
                        <img src={URL.createObjectURL(p)} alt={`Evidence ${i + 1}`} />
                        <button type="button" className={styles.photoRemove} onClick={() => removePhoto(i)} aria-label="Remove photo"><FiX /></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="cc-card-foot">
            <div className={styles.formActions}>
              <button type="button" className="cc-btn cc-btn--ghost" onClick={() => { setTitle(""); setContent(""); setDepartmentId(""); setPhotos([]); if (fileRef.current) fileRef.current.value = ""; }}>Clear</button>
              <button type="submit" className="cc-btn cc-btn--primary" disabled={submitting}>{submitting ? "Submitting…" : <><FiSend /> Submit report</>}</button>
            </div>
          </div>
        </form>
        <aside className="cc-stack">
          <section className={`cc-card cc-card--pad ${styles.sideCard}`}>
            <h3 className={styles.sideTitle}>Your recent reports</h3>
            {loading ? <PageLoader label="Loading" rows={2} /> : complaints.length === 0 ? (
              <EmptyState icon={FiInbox} title="No reports yet" description="Your filed reports will appear here with their status." />
            ) : (
              <ul className={styles.recentList}>
                {complaints.slice(0, 5).map((c) => (
                  <li key={c._id}>
                    <div><strong>{c.complaintTitle}</strong><span>{c.departmentId?.departmentName || "General"}</span></div>
                    <StatusPill status={c.complaintStatus || "Submitted"} />
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section className={`cc-card cc-card--pad ${styles.tipsCard}`}>
            <h3 className={styles.sideTitle}>Tips for a good report</h3>
            <ul className={styles.tips}>
              <li>Be specific about the location and landmark.</li>
              <li>Attach clear photos taken in daylight if possible.</li>
              <li>Choose the department that owns the issue.</li>
              <li>One report per issue keeps tracking clean.</li>
            </ul>
          </section>
        </aside>
      </div>
      <Lightbox src={preview?.src} caption={preview?.caption} onClose={() => setPreview(null)} />
    </div>
  );
};

export default Complaint;
