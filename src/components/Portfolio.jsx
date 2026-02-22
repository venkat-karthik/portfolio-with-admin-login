import './Portfolio.css';

const Portfolio = ({ skills, certificates, onAdminClick }) => {
  return (
    <div className="portfolio">
      <header className="header">
        <div className="header-content">
          <h1 className="title">Creative Developer</h1>
          <p className="subtitle">Building stunning digital experiences</p>
        </div>
        <button className="admin-btn" onClick={onAdminClick}>
          Admin
        </button>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h2 className="hero-title">Hi, I'm a Developer</h2>
          <p className="hero-text">
            Passionate about creating beautiful, functional, and user-friendly applications
          </p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.map(skill => (
            <div key={skill.id} className="skill-card">
              <h3 className="skill-name">{skill.name}</h3>
              <span className="skill-category">{skill.category}</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${skill.level}%` }}></div>
              </div>
              <div className="progress-labels">
                <span>Beginner</span>
                <span>Expert</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Certificates</h2>
        <div className="certificates-grid">
          {certificates.map(cert => (
            <div key={cert.id} className="cert-card">
              <div className="cert-header">
                <div className="cert-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="cert-name">{cert.name}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                </div>
              </div>
              <p className="cert-date">
                {new Date(cert.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
              </p>
              <p className="cert-description">{cert.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2024 Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Portfolio;
