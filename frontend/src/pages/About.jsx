import React from 'react';

const About = () => {
  const containerStyle = {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '40px',
    background: '#18181b',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
    textAlign: 'center'
  };

  const socialBtnStyle = {
    display: 'inline-block',
    margin: '10px',
    padding: '10px 20px',
    background: '#27272a',
    color: '#fff',
    borderRadius: '8px',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  };

  return (
    <div style={containerStyle}>
      <img
        src="/ganesh-sonawane.png"
        alt="Ganesh Sonawane, CEO of MyFrido"
        style={{ width: '180px', height: '180px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #f97316', marginBottom: '20px', boxShadow: '0 4px 20px rgba(249, 115, 22, 0.4)' }}
      />

      <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', color: '#fff' }}>About Us</h2>
      <h3 style={{ fontSize: '1.8rem', color: '#f97316', marginBottom: '8px' }}>MyFrido</h3>
      <p style={{ color: '#71717a', fontSize: '1rem', marginBottom: '20px' }}>Freedom to do more.</p>

      <p style={{ color: '#a1a1aa', fontSize: '1.2rem', lineHeight: '1.8', maxWidth: '650px', margin: '0 auto 30px auto' }}>
        Welcome to <strong style={{ color: '#fff' }}>MyFrido</strong> — India's trusted brand for ergonomic comfort, pain relief, and better posture.
        From orthopedic cushions and pillows to ergonomic chairs and mobility solutions, we bring together innovation,
        comfort, and science-backed design to help you sit, sleep, work, and travel better.
      </p>

      <div style={{
        background: '#27272a',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '30px',
        border: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        <p style={{ color: '#71717a', fontSize: '0.9rem', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Chief Executive Officer
        </p>
        <h4 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '6px' }}>Ganesh Sonawane</h4>
        <p style={{ color: '#f97316', fontSize: '1rem', marginBottom: '16px' }}>@ganeshunwired</p>
        <p style={{ color: '#a1a1aa', fontSize: '1rem', lineHeight: '1.7', maxWidth: '550px', margin: '0 auto' }}>
          Co-founder and CEO of Frido since 2015, Ganesh leads MyFrido's mission to enhance human activities of daily living
          through innovative ergonomic products trusted by lakhs of customers across India.
        </p>
      </div>

      <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '12px' }}>Connect with Ganesh</h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginBottom: '30px' }}>
        <a href="https://www.linkedin.com/in/ganeshunwired" target="_blank" rel="noreferrer" style={{ ...socialBtnStyle, background: 'rgba(59, 130, 246, 0.2)', borderColor: '#3b82f6', color: '#3b82f6' }}>💼 LinkedIn</a>
        <a href="https://instagram.com/ganeshunwired" target="_blank" rel="noreferrer" style={{ ...socialBtnStyle, background: 'rgba(236, 72, 153, 0.2)', borderColor: '#ec4899', color: '#ec4899' }}>📸 Instagram</a>
        <a href="https://x.com/ganeshunwired" target="_blank" rel="noreferrer" style={socialBtnStyle}>✖️ X (Twitter)</a>
      </div>

      <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '12px' }}>Follow MyFrido</h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
        <a href="https://myfrido.com" target="_blank" rel="noreferrer" style={socialBtnStyle}>🌐 Website</a>
        <a href="https://instagram.com/myfrido" target="_blank" rel="noreferrer" style={{ ...socialBtnStyle, background: 'rgba(236, 72, 153, 0.2)', borderColor: '#ec4899', color: '#ec4899' }}>📸 Instagram</a>
        <a href="https://www.linkedin.com/company/myfrido" target="_blank" rel="noreferrer" style={{ ...socialBtnStyle, background: 'rgba(59, 130, 246, 0.2)', borderColor: '#3b82f6', color: '#3b82f6' }}>💼 LinkedIn</a>
        <a href="https://www.threads.com/@myfrido" target="_blank" rel="noreferrer" style={socialBtnStyle}>🧵 Threads</a>
      </div>
    </div>
  );
};

export default About;
