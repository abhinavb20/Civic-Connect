<<<<<<< HEAD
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
=======
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiSend, FiPlus, FiImage, FiClock, FiCheckCircle } from "react-icons/fi";
import style from "./Complaint.module.css";

const Complaint = () => {
  const [complaints, setComplaints] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [votes, setVotes] = useState({});
  const [userVotes, setUserVotes] = useState({});
  const [replies, setReplies] = useState({});

>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
<<<<<<< HEAD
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
=======

  const [previewImage, setPreviewImage] = useState(null); // NEW

  const userId = sessionStorage.getItem("userId");

  const loadData = async () => {
    try {
      const depRes = await axios.get("http://localhost:5000/department");
      setDepartments(depRes.data.departmentData || []);

      if (userId) {
        const compRes = await axios.get(
          `http://localhost:5000/complaintByUser/${userId}`
        );
        const list = compRes.data.data || [];
        setComplaints(list);

        const voteRes = await axios.get("http://localhost:5000/complaints/all-votes");
        const voteMap = {};
        (voteRes.data.data || []).forEach((v) => {
          voteMap[v._id] = v.totalVotes;
        });
        setVotes(voteMap);

        const userVoteMap = {};
        const replyMap = {};

        await Promise.all(
          list.map(async (c) => {
            const [voteCheck, replyCheck] = await Promise.all([
              axios.get(
                `http://localhost:5000/complaint/${c._id}/support/check/${userId}`
              ),
              axios.get(`http://localhost:5000/complaint/${c._id}/replies`),
            ]);

            userVoteMap[c._id] = voteCheck.data.supported;
            replyMap[c._id] = replyCheck.data.replies || [];
          })
        );

        setUserVotes(userVoteMap);
        setReplies(replyMap);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async () => {
    const newErrors = {};

    if (!title.trim()) newErrors.title = "A title is required";
    if (!content.trim()) newErrors.content = "Please provide details";
    if (!departmentId) newErrors.department = "Select a department";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const fd = new FormData();
    fd.append("userId", userId);
    fd.append("departmentId", departmentId);
    fd.append("title", title);
    fd.append("content", content);

    photos.forEach((file) => {
      fd.append("photos", file);
    });

    try {
      await axios.post("http://localhost:5000/complaint", fd);
      alert("Submission successful.");

      setTitle("");
      setContent("");
      setDepartmentId("");
      setPhotos([]);
      setErrors({});

      loadData();
    } catch (err) {
      console.error(err);
      alert("Failed to submit");
    }
  };

  const handleSupport = async (id) => {
    try {
      await axios.post(`http://localhost:5000/complaint/${id}/support`, { userId });

      setVotes((prev) => ({
        ...prev,
        [id]: (prev[id] || 0) + 1,
      }));

      setUserVotes((prev) => ({
        ...prev,
        [id]: true,
      }));
    } catch (err) {
      console.error(err);

      if (err.response?.status === 400) {
        alert("You already supported this issue.");
      }
    }
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <header className={style.header}>
          <span className={style.badge}>Concierge Desk</span>
          <h2 className={style.title}>
            Report <span>Local Concerns</span>
          </h2>
          <p className={style.subtitle}>
            File high-priority reports directly to the relevant municipal departments.
          </p>
        </header>

        <section className={style.formCard}>
          <div className={style.formHeader}>
            <FiPlus className={style.formIcon} />
            <h3>New Filing</h3>
          </div>

          <div className={style.formGrid}>
            <div className={style.field}>
              <label>Issue Title</label>
              <input
                type="text"
                placeholder="Brief summary..."
                className={errors.title ? style.inputError : style.input}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setErrors((prev) => ({ ...prev, title: "" }));
                }}
              />
              {errors.title && <span className={style.error}>{errors.title}</span>}
            </div>

            <div className={style.field}>
              <label>Department</label>
              <select
                className={errors.department ? style.inputError : style.input}
                value={departmentId}
                onChange={(e) => {
                  setDepartmentId(e.target.value);
                  setErrors((prev) => ({ ...prev, department: "" }));
                }}
              >
                <option value="">Select Category</option>
                {departments.map((d) => (
                  <option key={d._id} value={d._id}>
                    {d.departmentName}
                  </option>
                ))}
              </select>
              {errors.department && (
                <span className={style.error}>{errors.department}</span>
              )}
            </div>

            <div className={`${style.field} ${style.fullWidth}`}>
              <label>Detailed Description</label>
              <textarea
                rows="4"
                placeholder="Provide specific details and landmarks..."
                className={errors.content ? style.inputError : style.textarea}
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  setErrors((prev) => ({ ...prev, content: "" }));
                }}
              />
              {errors.content && (
                <span className={style.error}>{errors.content}</span>
              )}
            </div>

            <div className={style.field}>
              <label className={style.fileLabel}>
                <FiImage />{" "}
                {photos.length > 0 ? `${photos.length} Selected` : "Upload Evidence"}
                <input
                  type="file"
                  multiple
                  hidden
                  onChange={(e) => setPhotos([...e.target.files])}
                />
              </label>
            </div>

            <div className={style.formActions}>
              <button className={style.primaryBtn} onClick={handleSubmit}>
                <FiSend /> Submit Petition
              </button>
            </div>
          </div>
        </section>

        <section className={style.tableCard}>
          <h3 className={style.sectionTitle}>Your History</h3>
          <div className={style.tableWrapper}>
            <table className={style.table}>
              <thead>
                <tr>
                  <th>Filing Details</th>
                  <th>Official Response</th>
                  <th>Status</th>
                  <th>Support</th>
                </tr>
              </thead>

              <tbody>
                {complaints.length > 0 ? (
                  complaints.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <div className={style.tableIssue}>
                          <strong>{item.complaintTitle}</strong>
                          <span>{item.departmentId?.departmentName}</span>

                          {item.complaintContent && (
                            <p className={style.contentSnippet}>
                              {item.complaintContent}
                            </p>
                          )}

                          {/* CLICKABLE IMAGES */}
                          {item.complaintPhotos &&
                            item.complaintPhotos.length > 0 &&
                            item.complaintPhotos.map((img, i) => (
                              <img
                                key={i}
                                src={`http://localhost:5000${img}`}
                                alt={`complaint-${i}`}
                                className={style.thumb}
                                style={{ cursor: "pointer" }}
                                onClick={() =>
                                  setPreviewImage(`http://localhost:5000${img}`)
                                }
                              />
                            ))}
                        </div>
                      </td>

                      <td>
                        <div className={style.responses}>
                          {replies[item._id]?.length > 0 ? (
                            replies[item._id].map((r, i) => (
                              <div key={i} className={style.replyItem}>
                                <p>{r.replyText}</p>
                                {r.replyPhoto && (
                                  <img
                                    src={`http://localhost:5000${r.replyPhoto}`}
                                    alt={`reply-${i}`}
                                    className={style.thumb}
                                    style={{ cursor: "pointer" }}
                                    onClick={() =>
                                      setPreviewImage(`http://localhost:5000${r.replyPhoto}`)
                                    }
                                  />
                                )}
                              </div>
                            ))
                          ) : (
                            <span className={style.placeholderText}>Pending...</span>
                          )}
                        </div>
                      </td>

                      <td>
                        <span
                          className={`${style.statusBadge} ${
                            style[item.complaintStatus?.toLowerCase()]
                          }`}
                        >
                          {item.complaintStatus || "Submitted"}
                        </span>
                      </td>

                      <td>
                        <button
                          className={userVotes[item._id] ? style.voted : style.voteBtn}
                          onClick={() => handleSupport(item._id)}
                          disabled={userVotes[item._id]}
                        >
                          {userVotes[item._id] ? <FiCheckCircle /> : <FiClock />}{" "}
                          {votes[item._id] || 0}
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className={style.emptyState}>
                      No complaints filed yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* FULLSCREEN IMAGE PREVIEW */}
      {previewImage && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.95)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000
          }}
          onClick={() => setPreviewImage(null)}
        >
          <img
            src={previewImage}
            alt="preview"
            style={{
              width: "95%",
              height: "95%",
              objectFit: "contain"
            }}
          />
        </div>
      )}
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
    </div>
  );
};

<<<<<<< HEAD
export default Complaint;
=======
export default Complaint;
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
