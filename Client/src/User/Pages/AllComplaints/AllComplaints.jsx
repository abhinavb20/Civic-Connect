<<<<<<< HEAD
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiAlertCircle, FiCheckCircle, FiImage, FiInbox, FiMapPin, FiPlus, FiSearch, FiThumbsUp } from "react-icons/fi";
import { api, fileUrl } from "../../../api";
import EmptyState from "../../../ui/EmptyState";
import Lightbox from "../../../ui/Lightbox";
import PageHeader from "../../../ui/PageHeader";
import PageLoader from "../../../ui/PageLoader";
import StatusPill from "../../../ui/StatusPill";
import { useToast } from "../../../ui/Toast";
import styles from "./AllComplaints.module.css";

const AllComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [votes, setVotes] = useState({});
  const [userVotes, setUserVotes] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [previewImage, setPreviewImage] = useState(null);
  const toast = useToast();
  const currentUserId = sessionStorage.getItem("userId");

  const fetchData = React.useCallback(async () => {
    setLoading(true); setError("");
    try {
      const [compRes, voteRes] = await Promise.all([api.get("/allcomplaints"), api.get("/complaints/all-votes")]);
      const list = compRes.data?.data || [];
      const voteMap = {};
      (voteRes.data?.data || []).forEach((v) => { voteMap[v._id] = v.totalVotes; });
      let userVoteMap = {};
      if (currentUserId && list.length > 0) {
        const checks = await Promise.all(list.map((c) => api.get(`/complaint/${c._id}/support/check/${currentUserId}`).catch(() => ({ data: { supported: false } }))));
        list.forEach((c, i) => { userVoteMap[c._id] = Boolean(checks[i]?.data?.supported); });
      }
      setComplaints(list); setVotes(voteMap); setUserVotes(userVoteMap);
    } catch { setError("The community feed couldn't be loaded. Please try again."); }
    finally { setLoading(false); }
  }, [currentUserId]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSupport = async (id) => {
    if (!currentUserId) return;
    try {
      await api.post(`/complaint/${id}/support`, { userId: currentUserId });
      setVotes((p) => ({ ...p, [id]: (p[id] || 0) + 1 }));
      setUserVotes((p) => ({ ...p, [id]: true }));
      toast.success("Endorsement added", "This issue now ranks higher for the ward.");
    } catch (err) {
      if (err.response?.status === 400) { setUserVotes((p) => ({ ...p, [id]: true })); toast.info("Already endorsed", "You have already supported this issue."); }
      else { toast.error("Couldn't endorse", "Please try again in a moment."); }
    }
  };

  const statuses = useMemo(() => ["All", ...Array.from(new Set(complaints.map((c) => c.complaintStatus || "Submitted")))], [complaints]);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return complaints.filter((c) => {
      const matchesStatus = status === "All" || (c.complaintStatus || "Submitted") === status;
      const matchesQuery = !q || c.complaintTitle?.toLowerCase().includes(q) || c.complaintContent?.toLowerCase().includes(q) || c.departmentId?.departmentName?.toLowerCase().includes(q) || c.wardId?.wardName?.toLowerCase().includes(q) || c.userId?.userName?.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [complaints, query, status]);

  const totalEndorsements = useMemo(() => Object.values(votes).reduce((s, n) => s + (Number(n) || 0), 0), [votes]);

  return (
    <div className="cc-page">
      <PageHeader eyebrow="Community hub" title="Issues your neighbours care about." description="Support the reports that matter to your area. Endorsements help ward authorities see shared priorities across the community." />
      <div className={styles.heroStats}>
        <div><strong>{complaints.length}</strong><span>Community reports</span></div>
        <div><strong>{totalEndorsements}</strong><span>Endorsements</span></div>
      </div>
      <div className={styles.toolbar}>
        <div className="cc-search"><FiSearch /><input type="search" placeholder="Search by issue, ward, or department" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search community reports" /></div>
        <div className={styles.filters}>
          {statuses.map((s) => (<button key={s} type="button" className={`cc-chip ${status === s ? "is-active" : ""}`} onClick={() => setStatus(s)}>{s}</button>))}
        </div>
        <Link to="/user/complaint" className="cc-btn cc-btn--primary cc-btn--sm"><FiPlus /> Report an issue</Link>
      </div>
      {error && <div className="cc-note cc-note--rose" style={{ marginBottom: 18 }}><FiAlertCircle /> {error}<button type="button" className="cc-btn cc-btn--secondary cc-btn--sm" style={{ marginLeft: "auto" }} onClick={fetchData}>Retry</button></div>}
      {loading ? <PageLoader label="Loading the community feed" rows={3} /> : visible.length === 0 ? (
        <div className="cc-card"><EmptyState icon={FiInbox} title={complaints.length === 0 ? "The community feed is empty" : "No matching reports"} description={complaints.length === 0 ? "Once citizens start filing reports, they will appear here for the community to support." : "Try a different search term or status filter."} action={complaints.length === 0 ? <Link to="/user/complaint" className="cc-btn cc-btn--primary"><FiPlus /> File the first report</Link> : <button type="button" className="cc-btn cc-btn--secondary" onClick={() => { setQuery(""); setStatus("All"); }}>Clear filters</button>} /></div>
      ) : (
        <div className={styles.grid}>
          {visible.map((item) => {
            const supported = userVotes[item._id];
            const image = item.complaintPhotos?.[0];
            return (
              <article key={item._id} className={styles.card}>
                <div className={styles.media}>
                  {image ? (<button type="button" className={styles.mediaBtn} onClick={() => setPreviewImage({ src: fileUrl(image), caption: item.complaintTitle })}><img src={fileUrl(image)} alt={item.complaintTitle} loading="lazy" /></button>) : (<div className={styles.mediaEmpty}><FiImage /><span>No photo evidence</span></div>)}
                  <span className={styles.mediaStatus}><StatusPill status={item.complaintStatus || "Submitted"} /></span>
                </div>
                <div className={styles.body}>
                  <h3 className={styles.cardTitle}>{item.complaintTitle}</h3>
                  <p className={styles.cardText}>{item.complaintContent}</p>
                  <div className={styles.metaRows}>
                    <span><FiMapPin /> {item.wardId?.wardName || "Ward not set"}</span>
                    <span className={styles.metaTag}>{item.departmentId?.departmentName || "General"}</span>
                  </div>
                  <div className={styles.cardFoot}>
                    <span className={styles.author}>{item.userId?.userName || "Anonymous citizen"}</span>
                    <button type="button" className={`cc-btn cc-btn--sm ${supported ? "cc-btn--soft" : "cc-btn--secondary"}`} onClick={() => handleSupport(item._id)} disabled={supported}>
                      {supported ? <FiCheckCircle /> : <FiThumbsUp />} {votes[item._id] || 0}<span className={styles.supportLabel}>{supported ? "Supported" : "Support"}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
      <Lightbox src={previewImage?.src} caption={previewImage?.caption} onClose={() => setPreviewImage(null)} />
    </div>
  );
};

export default AllComplaints;
=======
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiCheckCircle, FiThumbsUp } from 'react-icons/fi';
import styles from "./AllComplaints.module.css";

const AllComplaints = () => {
    const [complaints, setComplaints] = useState([]);
    const [votes, setVotes] = useState({});
    const [userVotes, setUserVotes] = useState({});
    const [loading, setLoading] = useState(true);
    const [previewImage, setPreviewImage] = useState(null); // NEW

    const currentUserId = sessionStorage.getItem("userId");

    const fetchData = async () => {
        try {
            const compRes = await axios.get('http://localhost:5000/allcomplaints');
            const voteRes = await axios.get('http://localhost:5000/complaints/all-votes');

            const voteMap = {};
            voteRes.data.data.forEach(v => {
                voteMap[v._id] = v.totalVotes;
            });

            const userVoteMap = {};
            if (currentUserId) {
                await Promise.all(
                    compRes.data.data.map(async (c) => {
                        const check = await axios.get(
                            `http://localhost:5000/complaint/${c._id}/support/check/${currentUserId}`
                        );
                        userVoteMap[c._id] = check.data.supported;
                    })
                );
            }

            setComplaints(compRes.data.data);
            setVotes(voteMap);
            setUserVotes(userVoteMap);
            setLoading(false);
        } catch (err) {
            console.log(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [currentUserId]);

    const handleSupport = async (id) => {
        if (!currentUserId) return alert("Please login");

        try {
            await axios.post(`http://localhost:5000/complaint/${id}/support`, {
                userId: currentUserId
            });
            fetchData();
        } catch (err) {
            alert(err.response?.data?.msg || "Error");
        }
    };

    if (loading) {
        return (
            <div className={styles.loadingWrapper}>
                <div className={styles.goldSpinner}></div>
                <p>Curating Community Feed...</p>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <span className={styles.badge}>Live Petitions</span>
                <h2 className={styles.title}>Community <span>Hub</span></h2>
                <p className={styles.subtitle}>Join forces with fellow citizens to amplify local concerns.</p>
            </div>

            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead className={styles.thead}>
                        <tr>
                            <th>Originator</th>
                            <th>Incident Detail</th>
                            <th>Jurisdiction</th>
                            <th>Image</th> {/* NEW */}
                            <th style={{ textAlign: 'center' }}>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {complaints.map((item) => (
                            <tr key={item._id} className={styles.tr}>
                                <td className={styles.userCell}>
                                    <div className={styles.userName}>
                                        {item.userId?.userName || "Anonymous"}
                                    </div>
                                    <div className={styles.wardLabel}>
                                        Ward: {item.wardId?.wardName}
                                    </div>
                                </td>

                                <td className={styles.contentCell}>
                                    <div className={styles.complaintTitle}>
                                        {item.complaintTitle}
                                    </div>
                                    <div className={styles.complaintContent}>
                                        {item.complaintContent}
                                    </div>
                                    <span className={styles.deptTag}>
                                        {item.departmentId?.departmentName}
                                    </span>
                                </td>

                                <td className={styles.locationCell}>
                                    {item.wardId?.wardName}
                                </td>

                                {/* IMAGE COLUMN */}
                                <td>
                                    {item.complaintPhotos && item.complaintPhotos.length > 0 ? (
                                        item.complaintPhotos.map((img, i) => (
                                            <img
                                                key={i}
                                                src={`http://localhost:5000${img}`}
                                                alt="complaint"
                                                style={{
                                                    width: "60px",
                                                    height: "60px",
                                                    objectFit: "cover",
                                                    borderRadius: "8px",
                                                    cursor: "pointer",
                                                    marginRight: "5px"
                                                }}
                                                onClick={() =>
                                                    setPreviewImage(`http://localhost:5000${img}`)
                                                }
                                            />
                                        ))
                                    ) : (
                                        "No Image"
                                    )}
                                </td>

                                <td className={styles.actionCell}>
                                    <div className={styles.supportBox}>
                                        <button
                                            onClick={() => handleSupport(item._id)}
                                            disabled={userVotes[item._id]}
                                            className={`${styles.button} ${userVotes[item._id] ? styles.disabledBtn : styles.activeBtn
                                                }`}
                                        >
                                            {userVotes[item._id] ? (
                                                <><FiCheckCircle /> Supported</>
                                            ) : (
                                                <><FiThumbsUp /> Support</>
                                            )}
                                        </button>
                                        <div className={styles.voteCount}>
                                            <span className={styles.countNumber}>{votes[item._id] || 0}</span>
                                            <span className={styles.countLabel}>Endorsements</span>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* IMAGE PREVIEW MODAL */}
            {previewImage && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: "rgba(0,0,0,0.85)",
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
                            objectFit: "contain",   // keeps full image visible
                            borderRadius: "10px"
                        }}
                    />
                </div>
            )}
        </div>
    );
};

export default AllComplaints;
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
