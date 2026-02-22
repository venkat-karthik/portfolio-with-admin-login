import { useState } from 'react';
import './AdminDashboard.css';

const AdminDashboard = ({ 
  onClose, 
  skills, 
  certificates, 
  onAddSkill, 
  onDeleteSkill, 
  onAddCertificate, 
  onDeleteCertificate 
}) => {
  const [skillForm, setSkillForm] = useState({
    name: '',
    category: 'Frontend',
    level: 80
  });

  const [certForm, setCertForm] = useState({
    name: '',
    issuer: '',
    date: '',
    description: ''
  });

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!skillForm.name.trim()) {
      alert('Skill name is required');
      return;
    }
    onAddSkill(skillForm);
    setSkillForm({ name: '', category: 'Frontend', level: 80 });
  };

  const handleAddCertificate = (e) => {
    e.preventDefault();
    if (!certForm.name.trim() || !certForm.issuer.trim() || !certForm.date) {
      alert('All fields are required');
      return;
    }
    onAddCertificate(certForm);
    setCertForm({ name: '', issuer: '', date: '', description: '' });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="dashboard-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="dashboard-title">Admin Dashboard</h2>

        <div className="dashboard-grid">
          <div className="dashboard-section">
            <h3 className="section-heading">Add New Skill</h3>
            <form onSubmit={handleAddSkill} className="admin-form">
              <div className="form-group">
                <label>Skill Name</label>
                <input
                  type="text"
                  value={skillForm.name}
                  onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                  placeholder="e.g., React"
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  value={skillForm.category}
                  onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Design">Design</option>
                  <option value="DevOps">DevOps</option>
                </select>
              </div>
              <div className="form-group">
                <label>Level ({skillForm.level}%)</label>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={skillForm.level}
                  onChange={(e) => setSkillForm({ ...skillForm, level: parseInt(e.target.value) })}
                />
              </div>
              <button type="submit" className="add-btn">Add Skill</button>
            </form>

            <div className="items-list">
              <h4 className="list-title">Current Skills</h4>
              {skills.map(skill => (
                <div key={skill.id} className="list-item">
                  <div>
                    <p className="item-name">{skill.name}</p>
                    <div className="item-meta">
                      <span className="item-badge">{skill.category}</span>
                      <span className="item-level">Level: {skill.level}%</span>
                    </div>
                  </div>
                  <button 
                    className="delete-btn" 
                    onClick={() => onDeleteSkill(skill.id)}
                    aria-label="Delete skill"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-section">
            <h3 className="section-heading">Add New Certificate</h3>
            <form onSubmit={handleAddCertificate} className="admin-form">
              <div className="form-group">
                <label>Certificate Name</label>
                <input
                  type="text"
                  value={certForm.name}
                  onChange={(e) => setCertForm({ ...certForm, name: e.target.value })}
                  placeholder="e.g., AWS Certified"
                />
              </div>
              <div className="form-group">
                <label>Issuer</label>
                <input
                  type="text"
                  value={certForm.issuer}
                  onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })}
                  placeholder="e.g., Amazon Web Services"
                />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  value={certForm.date}
                  onChange={(e) => setCertForm({ ...certForm, date: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={certForm.description}
                  onChange={(e) => setCertForm({ ...certForm, description: e.target.value })}
                  placeholder="Brief description..."
                  rows="3"
                />
              </div>
              <button type="submit" className="add-btn">Add Certificate</button>
            </form>

            <div className="items-list">
              <h4 className="list-title">Current Certificates</h4>
              {certificates.map(cert => (
                <div key={cert.id} className="list-item">
                  <div>
                    <p className="item-name">{cert.name}</p>
                    <p className="item-issuer">
                      {cert.issuer} - {new Date(cert.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                    </p>
                  </div>
                  <button 
                    className="delete-btn" 
                    onClick={() => onDeleteCertificate(cert.id)}
                    aria-label="Delete certificate"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
