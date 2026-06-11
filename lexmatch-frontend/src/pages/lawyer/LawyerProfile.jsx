import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { updateLawyer, getLawyerStatus } from '../../api';

const SPECS = ['Criminal Law','Civil Law','Family Law','Corporate Law','Tax Law','Property Law','Labor Law'];

export default function LawyerProfile() {
  const navigate = useNavigate();
  const [msg,       setMsg]      = useState('');
  const [error,     setError]    = useState('');
  const [loading,   setLoading]  = useState(false);
  const [isEditing, setIsEditing]= useState(false);
  const [lawyerId,  setLawyerId] = useState(null);
  const [form, setForm] = useState({
    specialization: 'Criminal Law', location: '',
    experienceYears: '', hourlyRate: '', bio: ''
  });

  useEffect(() => {
    // getLawyerStatus() uses /lawyers/me — reads JWT from header, no userId needed
    getLawyerStatus()
      .then(r => {
        if (r.data && r.data.id) {
          setLawyerId(r.data.id);
          setForm({
            specialization:  r.data.specialization  || 'Criminal Law',
            location:        r.data.location         || '',
            experienceYears: r.data.experienceYears  || '',
            hourlyRate:      r.data.hourlyRate        || '',
            bio:             r.data.bio               || ''
          });
        }
      })
      .catch(() => {
        // Profile doesn't exist yet — show empty form
        setError('Profile not found — fill in your details to get started.');
      });
  }, []);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!lawyerId) { setError('Cannot save — lawyer profile not found.'); return; }
    setLoading(true); setMsg(''); setError('');
    try {
      await updateLawyer(lawyerId, {
        ...form,
        experienceYears: Number(form.experienceYears),
        hourlyRate:      Number(form.hourlyRate),
      });
      setMsg('Profile updated successfully!');
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Save failed');
    }
    setLoading(false);
  };

  const isReadOnly = lawyerId && !isEditing;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Profile</h1>
          <p>Your professional details visible to clients.</p>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><i className="ti ti-user" /> Professional Details</div>

        {error && !lawyerId && (
          <div className="notification" style={{ marginBottom: 16 }}>
            <i className="ti ti-info-circle" /> {error}
          </div>
        )}

        <form onSubmit={submit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Specialization</label>
              <select name="specialization" value={form.specialization} onChange={handle} disabled={isReadOnly}>
                {SPECS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Location</label>
              <input name="location" placeholder="e.g. Mumbai"
                value={form.location} onChange={handle} disabled={isReadOnly} />
            </div>

            <div className="form-group">
              <label>Experience (years)</label>
              <input name="experienceYears" type="number" placeholder="8"
                value={form.experienceYears} onChange={handle} disabled={isReadOnly} />
            </div>

            <div className="form-group">
              <label>Hourly Rate (₹)</label>
              <input name="hourlyRate" type="number" placeholder="5000"
                value={form.hourlyRate} onChange={handle} disabled={isReadOnly} />
            </div>

            <div className="form-group form-full">
              <label>Bio</label>
              <textarea name="bio" rows={4} placeholder="Describe your expertise..."
                value={form.bio} onChange={handle} disabled={isReadOnly} />
            </div>
          </div>

          {msg   && <p style={{ fontSize: 12, color: 'var(--success)', margin: '8px 0' }}>{msg}</p>}
          {error && lawyerId && <p style={{ fontSize: 12, color: 'var(--danger)', margin: '8px 0' }}>{error}</p>}

          <div style={{ display: 'flex', gap: 8, marginTop: '1rem' }}>
            {isReadOnly ? (
              <button type="button" onClick={() => setIsEditing(true)} className="btn btn-gold">
                <i className="ti ti-pencil" /> Edit Profile
              </button>
            ) : (
              <>
                <button type="submit" className="btn btn-gold" disabled={loading}>
                  <i className="ti ti-device-floppy" /> {loading ? 'Saving...' : 'Save Profile'}
                </button>
                {lawyerId && (
                  <button type="button" onClick={() => setIsEditing(false)} className="btn">Cancel</button>
                )}
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}