<<<<<<< HEAD
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiAlertCircle,
  FiCamera,
  FiCheckCircle,
  FiLock,
  FiMail,
  FiMapPin,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import { api } from "../../../api";
import AuthLayout from "../../../ui/AuthLayout";
import { useToast } from "../../../ui/Toast";
import styles from "./UserRegistration.module.css";

const UserRegistration = () => {
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [panchayathId, setPanchayathId] = useState("");
  const [wardId, setWardId] = useState("");
=======
import React, { useEffect, useState } from 'react';
import style from './UserRegistration.module.css';
import axios from 'axios';
import { FiImage, FiUserCheck, FiMapPin, FiCamera } from 'react-icons/fi'; // Added icons for polish

const UserRegistration = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');
  const [photo, setPhoto] = useState(null); // Single file for profile
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45

  const [districts, setDistricts] = useState([]);
  const [panchayaths, setPanchayaths] = useState([]);
  const [wards, setWards] = useState([]);

<<<<<<< HEAD
  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const fileRef = useRef(null);
  const toast = useToast();

  const preview = useMemo(() => (photo ? URL.createObjectURL(photo) : ""), [photo]);
  useEffect(() => () => { if (photo && preview) URL.revokeObjectURL(preview); }, [photo, preview]);

  useEffect(() => {
    api.get("/district").then((res) => setDistricts(res.data?.districtData || [])).catch(() => {});
  }, []);

  const fetchPanchayaths = (dId) => {
    setDistrictId(dId);
    setPanchayathId("");
    setWardId("");
    setPanchayaths([]);
    setWards([]);
    setErrors((p) => ({ ...p, district: "", panchayath: "", ward: "" }));
    if (!dId) return;
    api.get(`/panchayathByDistrict/${dId}`).then((res) => setPanchayaths(res.data?.panchayathData || [])).catch(() => {});
  };

  const fetchWards = (pId) => {
    setPanchayathId(pId);
    setWardId("");
    setWards([]);
    setErrors((p) => ({ ...p, panchayath: "", ward: "" }));
    if (!pId) return;
    api.get(`/wardByPanchayath/${pId}`).then((res) => setWards(res.data?.wardData || [])).catch(() => {});
  };

  const setField = (key, value, setter) => {
    setter(value);
    setErrors((p) => ({ ...p, [key]: "" }));
  };

  const handleSubmit = async (event) => {
    event?.preventDefault();
    if (submitting) return;

    const nextErrors = {};
    if (!fullName.trim()) nextErrors.fullName = "Enter your full name.";
    if (!contact.trim()) nextErrors.contact = "Enter a contact number.";
    else if (!/^[0-9+\s-]{10,15}$/.test(contact.trim())) nextErrors.contact = "Enter a valid contact number.";
    if (!email.trim()) nextErrors.email = "Enter an email address.";
    else if (!/^\S+@\S+\.\S+$/.test(email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!password.trim()) nextErrors.password = "Create a password.";
    else if (password.length < 6) nextErrors.password = "Use at least 6 characters.";
    if (!address.trim()) nextErrors.address = "Enter your residential address.";
    if (!districtId) nextErrors.district = "Choose your district.";
    if (!panchayathId) nextErrors.panchayath = "Choose your panchayath.";
    if (!wardId) nextErrors.ward = "Choose your ward.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("fullName", fullName.trim());
      formData.append("contact", contact.trim());
      formData.append("email", email.trim());
      formData.append("password", password);
      formData.append("address", address.trim());
      formData.append("wardId", wardId);
      if (photo) formData.append("photo", photo);

      await api.post("/userregistration", formData, { headers: { "Content-Type": "multipart/form-data" } });
      setSuccess(true);
      toast.success("Account created", "You can now sign in to Civic Connect.");
    } catch {
      toast.error("Registration failed", "Please check your details and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <AuthLayout
        title="You're registered"
        subtitle="Your citizen account is ready. Sign in to start reporting issues in your ward."
        sideTitle="Welcome to Civic Connect."
        sideText="You've joined a community working to make local governance more accountable."
        sidePoints={["File and track civic reports", "Endorse your neighbours' issues", "See official responses in real time"]}
      >
        <div className={styles.success}>
          <span className={styles.successIcon}><FiCheckCircle /></span>
          <h3>Account created successfully</h3>
          <p>Use the email and password you just set to sign in.</p>
          <Link to="/login" className="cc-btn cc-btn--primary cc-btn--block">Sign in now</Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create your citizen account"
      subtitle="Register with your ward details so reports route to the right authority."
      sideTitle="Report. Track. Resolve."
      sideText="Join citizens, authorities, and administrators working together for accountable local governance."
      sidePoints={["File reports with photo evidence", "Track status in real time", "Support community priorities"]}
    >
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.grid}>
          <div className="cc-field">
            <label className="cc-label" htmlFor="reg-name"><span><FiUser /> Full name</span></label>
            <input id="reg-name" className={`cc-input ${errors.fullName ? "is-invalid" : ""}`} placeholder="Your full name" maxLength={40} value={fullName} onChange={(e) => setField("fullName", e.target.value, setFullName)} />
            {errors.fullName && <span className="cc-error">{errors.fullName}</span>}
          </div>
          <div className="cc-field">
            <label className="cc-label" htmlFor="reg-contact"><span><FiPhone /> Contact number</span></label>
            <input id="reg-contact" className={`cc-input ${errors.contact ? "is-invalid" : ""}`} placeholder="+91 98765 43210" maxLength={15} inputMode="tel" value={contact} onChange={(e) => setField("contact", e.target.value, setContact)} />
            {errors.contact && <span className="cc-error">{errors.contact}</span>}
          </div>
          <div className="cc-field">
            <label className="cc-label" htmlFor="reg-email"><span><FiMail /> Email address</span></label>
            <input id="reg-email" type="email" className={`cc-input ${errors.email ? "is-invalid" : ""}`} placeholder="you@example.com" maxLength={80} value={email} onChange={(e) => setField("email", e.target.value, setEmail)} />
            {errors.email && <span className="cc-error">{errors.email}</span>}
          </div>
          <div className="cc-field">
            <label className="cc-label" htmlFor="reg-password"><span><FiLock /> Password</span></label>
            <input id="reg-password" type="password" className={`cc-input ${errors.password ? "is-invalid" : ""}`} placeholder="At least 6 characters" maxLength={40} autoComplete="new-password" value={password} onChange={(e) => setField("password", e.target.value, setPassword)} />
            {errors.password && <span className="cc-error">{errors.password}</span>}
          </div>
          <div className="cc-field cc-col-span-2">
            <label className="cc-label" htmlFor="reg-address"><span><FiMapPin /> Residential address</span></label>
            <textarea id="reg-address" className={`cc-textarea ${errors.address ? "is-invalid" : ""}`} rows={2} maxLength={220} placeholder="House, street, landmark" value={address} onChange={(e) => setField("address", e.target.value, setAddress)} />
            {errors.address && <span className="cc-error">{errors.address}</span>}
          </div>
        </div>

        <div className={styles.sectionLabel}>Your location</div>
        <p className={styles.sectionHint}>Your ward decides which local authority receives your reports.</p>

        <div className={styles.grid}>
          <div className="cc-field">
            <label className="cc-label" htmlFor="reg-district"><span><FiMapPin /> District</span></label>
            <select id="reg-district" className={`cc-select ${errors.district ? "is-invalid" : ""}`} value={districtId} onChange={(e) => fetchPanchayaths(e.target.value)}>
              <option value="">Select district</option>
              {districts.map((d) => <option key={d._id} value={d._id}>{d.districtName}</option>)}
            </select>
            {errors.district && <span className="cc-error">{errors.district}</span>}
          </div>
          <div className="cc-field">
            <label className="cc-label" htmlFor="reg-panchayath"><span><FiMapPin /> Panchayath</span></label>
            <select id="reg-panchayath" className={`cc-select ${errors.panchayath ? "is-invalid" : ""}`} value={panchayathId} onChange={(e) => fetchWards(e.target.value)} disabled={!districtId}>
              <option value="">{districtId ? "Select panchayath" : "Select district first"}</option>
              {panchayaths.map((p) => <option key={p._id} value={p._id}>{p.panchayathName}</option>)}
            </select>
            {errors.panchayath && <span className="cc-error">{errors.panchayath}</span>}
          </div>
          <div className="cc-field cc-col-span-2">
            <label className="cc-label" htmlFor="reg-ward"><span><FiMapPin /> Ward</span></label>
            <select id="reg-ward" className={`cc-select ${errors.ward ? "is-invalid" : ""}`} value={wardId} onChange={(e) => { setWardId(e.target.value); setErrors((p) => ({ ...p, ward: "" })); }} disabled={!panchayathId}>
              <option value="">{panchayathId ? "Select ward" : "Select panchayath first"}</option>
              {wards.map((w) => <option key={w._id} value={w._id}>{w.wardName} (#{w.wardNumber})</option>)}
            </select>
            {errors.ward && <span className="cc-error">{errors.ward}</span>}
          </div>
        </div>

        <div className="cc-field">
          <label className="cc-label">Profile photo <span className={styles.optional}>(optional)</span></label>
          <div className={styles.photoRow}>
            <div className={styles.photoPreview}>
              {preview ? <img src={preview} alt="Profile preview" /> : <FiCamera />}
            </div>
            <div className={styles.photoActions}>
              <button type="button" className="cc-btn cc-btn--secondary cc-btn--sm" onClick={() => fileRef.current?.click()}>
                <FiCamera /> {photo ? "Change photo" : "Upload photo"}
              </button>
              {photo && (
                <button type="button" className="cc-btn cc-btn--ghost cc-btn--sm" onClick={() => { setPhoto(null); if (fileRef.current) fileRef.current.value = ""; }}>
                  Remove
                </button>
              )}
              <span className="cc-hint">JPG or PNG, up to a few MB.</span>
            </div>
            <input ref={fileRef} type="file" accept="image/*" className="cc-sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(f); }} />
          </div>
        </div>

        <button type="submit" className="cc-btn cc-btn--primary cc-btn--block" disabled={submitting}>
          {submitting ? "Creating account…" : "Create citizen account"}
        </button>

        <p className={styles.foot}>
          Already registered? <Link to="/login" className="cc-link">Sign in instead</Link>
        </p>
        <p className={styles.footNote}>
          By creating an account you agree to use Civic Connect responsibly and provide accurate information.
        </p>
      </form>
    </AuthLayout>
  );
};

export default UserRegistration;
=======
  const [districtId, setDistrictId] = useState('');
  const [panchayathId, setPanchayathId] = useState('');
  const [wardId, setWardId] = useState('');

  const [errors, setErrors] = useState({});

  const fetchDistricts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/district');
      setDistricts(res.data.districtData || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchPanchayaths = async (dId) => {
    try {
      setDistrictId(dId);
      setPanchayathId('');
      setWardId('');
      setWards([]);
      const res = await axios.get(`http://localhost:5000/panchayathByDistrict/${dId}`);
      setPanchayaths(res.data.panchayathData || []);
      setErrors((prev) => ({ ...prev, district: '', panchayath: '', ward: '' }));
    } catch (err) {
      console.error(err);
    }
  };

  const fetchWards = async (pId) => {
    try {
      setPanchayathId(pId);
      setWardId('');
      const res = await axios.get(`http://localhost:5000/wardByPanchayath/${pId}`);
      setWards(res.data.wardData || []);
      setErrors((prev) => ({ ...prev, panchayath: '', ward: '' }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async () => {
    let newErrors = {};

    if (!fullName.trim()) newErrors.fullName = 'Enter your name';
    if (!email.trim()) {
      newErrors.email = 'Enter your email';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = 'Enter valid email';
    }

    if (!password.trim()) {
      newErrors.password = 'Enter password';
    } else if (password.length < 6) {
      newErrors.password = 'Minimum 6 characters';
    }

    if (!contact.trim()) newErrors.contact = 'Enter contact number';
    if (!address.trim()) newErrors.address = 'Enter address';
    if (!districtId) newErrors.district = 'Select district';
    if (!panchayathId) newErrors.panchayath = 'Select panchayath';
    if (!wardId) newErrors.ward = 'Select ward';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const fd = new FormData();
    fd.append('wardId', wardId);
    fd.append('fullName', fullName);
    fd.append('contact', contact);
    fd.append('email', email);
    fd.append('password', password);
    fd.append('address', address);
    if (photo) fd.append('photo', photo);

    try {
      await axios.post('http://localhost:5000/userregistration', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      alert('Citizen Registered Successfully');
      window.location.reload(); 
    } catch (err) {
      console.error(err);
      alert('Registration failed');
    }
  };

  useEffect(() => {
    fetchDistricts();
  }, []);

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Join the Community</span>
          <h2 className={style.title}>Citizen Registration</h2>
          <p className={style.subtitle}>
            Connect with your local authorities and help improve your ward.
          </p>
        </div>

        <div className={style.formCard}>
          <div className={style.section}>
            <h3 className={style.sectionTitle}><FiUserCheck /> Personal Details</h3>
            <div className={style.gridTwo}>
              <div className={style.field}>
                <label>Full Name</label>
                <input
                  className={`${style.input} ${errors.fullName ? style.inputError : ''}`}
                  placeholder="Name"
                  value={fullName}
                  maxLength={20}
                  pattern='A-Z,a-z,0-9'
                  onChange={(e) => setFullName(e.target.value)}
                />
                {errors.fullName && <span className={style.error}>{errors.fullName}</span>}
              </div>
              <div className={style.field}>
                <label>Contact Number</label>
                <input
                  className={`${style.input} ${errors.contact ? style.inputError : ''}`}
                  placeholder="+91 0000 000000"
                  value={contact}
                  minLength={10}
                  maxLength={13}
                  pattern='0-9,+'
                  onChange={(e) => setContact(e.target.value)}
                />
                {errors.contact && <span className={style.error}>{errors.contact}</span>}
              </div>
            </div>

            <div className={style.gridTwo}>
              <div className={style.field}>
                <label>Email Address</label>
                <input
                  className={`${style.input} ${errors.email ? style.inputError : ''}`}
                  placeholder="name@example.com"
                  value={email}
                  maxLength={40}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && <span className={style.error}>{errors.email}</span>}
              </div>
              <div className={style.field}>
                <label>Password</label>
                <input
                  type="password"
                  className={`${style.input} ${errors.password ? style.inputError : ''}`}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                {errors.password && <span className={style.error}>{errors.password}</span>}
              </div>
            </div>

            <div className={style.field}>
              <label>Residential Address</label>
              <textarea
                className={`${style.textarea} ${errors.address ? style.inputError : ''}`}
                placeholder="House name, Street, etc."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              {errors.address && <span className={style.error}>{errors.address}</span>}
            </div>
          </div>

          <div className={style.section}>
            <h3 className={style.sectionTitle}><FiMapPin /> Location</h3>
            <div className={style.gridThree}>
              <div className={style.field}>
                <label>District</label>
                <select
                  className={`${style.input} ${errors.district ? style.inputError : ''}`}
                  value={districtId}
                  onChange={(e) => fetchPanchayaths(e.target.value)}
                >
                  <option value="">Select</option>
                  {districts.map((d) => (
                    <option key={d._id} value={d._id}>{d.districtName}</option>
                  ))}
                </select>
              </div>

              <div className={style.field}>
                <label>Panchayath</label>
                <select
                  className={`${style.input} ${errors.panchayath ? style.inputError : ''}`}
                  value={panchayathId}
                  onChange={(e) => fetchWards(e.target.value)}
                  disabled={!districtId}
                >
                  <option value="">Select</option>
                  {panchayaths.map((p) => (
                    <option key={p._id} value={p._id}>{p.panchayathName}</option>
                  ))}
                </select>
              </div>

              <div className={style.field}>
                <label>Ward</label>
                <select
                  className={`${style.input} ${errors.ward ? style.inputError : ''}`}
                  value={wardId}
                  onChange={(e) => setWardId(e.target.value)}
                  disabled={!panchayathId}
                >
                  <option value="">Select</option>
                  {wards.map((w) => (
                    <option key={w._id} value={w._id}>{w.wardName} ({w.wardNumber})</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className={style.section}>
            <h3 className={style.sectionTitle}><FiCamera /> Identity</h3>
            <div className={style.field}>
              <label>Profile Photo</label>
              <div className={style.fileUploadContainer}>
                {/* NEW STYLED FILE UPLOAD */}
                <label className={style.fileLabel}>
                  <FiImage /> 
                  {photo ? `${photo.name}` : "Upload ID Proof / Photo"}
                  <input 
                    type="file" 
                    hidden 
                    onChange={(e) => setPhoto(e.target.files[0])} 
                  />
                </label>
              </div>
            </div>
          </div>

          <button type="button" className={style.submitBtn} onClick={handleSubmit}>
            Create Citizen Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserRegistration;
>>>>>>> 0d813fcd473bbb3f13d2e7a1ba371088265f5a45
