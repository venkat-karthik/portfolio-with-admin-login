import { useState } from 'react';
import Antigravity from './components/Antigravity';
import Portfolio from './components/Portfolio';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import './App.css';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [skills, setSkills] = useState([
    { id: 1, name: "HTML/CSS", category: "Frontend", level: 95 },
    { id: 2, name: "JavaScript", category: "Frontend", level: 90 },
    { id: 3, name: "React", category: "Frontend", level: 85 },
    { id: 4, name: "Node.js", category: "Backend", level: 80 },
    { id: 5, name: "Python", category: "Backend", level: 75 },
    { id: 6, name: "UI/UX Design", category: "Design", level: 85 }
  ]);
  
  const [certificates, setCertificates] = useState([
    { id: 1, name: "Full Stack Web Development", issuer: "Udacity", date: "2022-05-15", description: "Comprehensive program covering modern web development technologies and practices." },
    { id: 2, name: "UI/UX Design Professional", issuer: "Google", date: "2021-11-10", description: "Professional certification in user interface and experience design principles." },
    { id: 3, name: "AWS Certified Developer", issuer: "Amazon Web Services", date: "2022-02-20", description: "Certification for developing and maintaining applications on the AWS platform." }
  ]);

  const handleLogin = (username, password) => {
    if (username === 'admin' && password === 'admin123') {
      setShowLogin(false);
      setShowDashboard(true);
      return true;
    }
    return false;
  };

  const addSkill = (skill) => {
    setSkills([...skills, { ...skill, id: skills.length + 1 }]);
  };

  const deleteSkill = (id) => {
    setSkills(skills.filter(s => s.id !== id));
  };

  const addCertificate = (cert) => {
    setCertificates([...certificates, { ...cert, id: certificates.length + 1 }]);
  };

  const deleteCertificate = (id) => {
    setCertificates(certificates.filter(c => c.id !== id));
  };

  return (
    <div className="app">
      <div className="canvas-container">
        <Antigravity
          count={300}
          magnetRadius={10}
          ringRadius={10}
          waveSpeed={0.4}
          waveAmplitude={1}
          particleSize={2}
          lerpSpeed={0.1}
          color="#FF9FFC"
          autoAnimate={true}
          particleVariance={1}
          rotationSpeed={0.1}
          depthFactor={1}
          pulseSpeed={3}
          particleShape="capsule"
          fieldStrength={10}
        />
      </div>
      
      <Portfolio 
        skills={skills} 
        certificates={certificates}
        onAdminClick={() => setShowLogin(true)}
      />
      
      {showLogin && (
        <AdminLogin 
          onClose={() => setShowLogin(false)}
          onLogin={handleLogin}
        />
      )}
      
      {showDashboard && (
        <AdminDashboard
          onClose={() => setShowDashboard(false)}
          skills={skills}
          certificates={certificates}
          onAddSkill={addSkill}
          onDeleteSkill={deleteSkill}
          onAddCertificate={addCertificate}
          onDeleteCertificate={deleteCertificate}
        />
      )}
    </div>
  );
}

export default App;
