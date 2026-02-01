import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const { login, studentProfiles } = useAuth();
  const navigate = useNavigate();
  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleLogin = () => {
    if (selectedStudent) {
      login(selectedStudent);
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="logo">
            <span className="logo-icon">🏠</span>
            <span className="logo-text">HomeSchool</span>
          </div>
          <h1>Welcome to Learning!</h1>
          <p className="subtitle">Kindergarten - Week 1</p>
        </div>

        <div className="student-selection">
          <h2>Who's learning today?</h2>
          <p className="instruction">Click on your name to start!</p>

          <div className="student-grid">
            {studentProfiles.map(student => (
              <button
                key={student.id}
                className={`student-card ${selectedStudent === student.id ? 'selected' : ''}`}
                onClick={() => setSelectedStudent(student.id)}
              >
                <span className="student-avatar">{student.avatar}</span>
                <span className="student-name">{student.name}</span>
                <span className="student-grade">{student.grade}</span>
              </button>
            ))}
          </div>

          <button
            className={`login-button ${selectedStudent ? 'active' : ''}`}
            onClick={handleLogin}
            disabled={!selectedStudent}
          >
            <span>Let's Start Learning!</span>
            <span className="button-icon">🚀</span>
          </button>
        </div>

        <div className="login-footer">
          <p>A fun learning adventure awaits!</p>
          <div className="decorations">
            <span>📚</span>
            <span>✏️</span>
            <span>🎨</span>
            <span>🔢</span>
            <span>🌟</span>
          </div>
        </div>
      </div>
    </div>
  );
}
