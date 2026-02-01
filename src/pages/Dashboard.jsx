import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { curriculum } from '../data/curriculum';
import './Dashboard.css';

export default function Dashboard() {
  const { currentStudent, logout } = useAuth();
  const { getDayProgress, getWeekProgress } = useProgress();
  const navigate = useNavigate();

  const weekProgress = getWeekProgress(curriculum);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDayStatus = (dayData) => {
    const progress = getDayProgress(dayData.day, dayData.subjects);
    if (progress.percentage === 100) return 'completed';
    if (progress.percentage > 0) return 'in-progress';
    return 'not-started';
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo-small">
            <span className="logo-icon">🏠</span>
            <span className="logo-text">HomeSchool</span>
          </div>
        </div>
        <div className="header-right">
          <div className="student-info">
            <span className="student-avatar">{currentStudent?.avatar}</span>
            <span className="student-name">{currentStudent?.name}</span>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="welcome-section">
          <h1>Welcome back, {currentStudent?.name}! {currentStudent?.avatar}</h1>
          <p>Ready for another day of fun learning?</p>
        </section>

        <section className="progress-section">
          <div className="week-progress-card">
            <div className="progress-header">
              <h2>Week 1 Progress</h2>
              <span className="progress-percentage">{weekProgress.percentage}%</span>
            </div>
            <div className="progress-bar-container">
              <div
                className="progress-bar-fill"
                style={{ width: `${weekProgress.percentage}%` }}
              />
            </div>
            <p className="progress-text">
              {weekProgress.completed} of {weekProgress.total} activities completed
            </p>
          </div>
        </section>

        <section className="days-section">
          <h2>Your Learning Journey</h2>
          <p className="section-subtitle">Click on a day to start your lessons!</p>

          <div className="days-grid">
            {curriculum.map((dayData) => {
              const dayProgress = getDayProgress(dayData.day, dayData.subjects);
              const status = getDayStatus(dayData);

              return (
                <button
                  key={dayData.day}
                  className={`day-card ${status}`}
                  onClick={() => navigate(`/day/${dayData.day}`)}
                >
                  <div className="day-icon">{dayData.icon}</div>
                  <div className="day-info">
                    <span className="day-number">Day {dayData.day}</span>
                    <span className="day-title">{dayData.title}</span>
                    <span className="day-theme">{dayData.theme}</span>
                  </div>
                  <div className="day-progress">
                    <div className="mini-progress-bar">
                      <div
                        className="mini-progress-fill"
                        style={{ width: `${dayProgress.percentage}%` }}
                      />
                    </div>
                    <span className="day-percentage">{dayProgress.percentage}%</span>
                  </div>
                  <div className="day-status-badge">
                    {status === 'completed' && '✅'}
                    {status === 'in-progress' && '📝'}
                    {status === 'not-started' && '🔒'}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="tips-section">
          <div className="tip-card">
            <span className="tip-icon">💡</span>
            <div className="tip-content">
              <h3>Learning Tip</h3>
              <p>Take breaks between subjects! Stand up, stretch, and drink some water to keep your brain fresh and ready to learn.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="dashboard-footer">
        <p>Kindergarten - Week 1 Curriculum</p>
        <p className="footer-note">Based on Montessori, Charlotte Mason & Play-Based Learning</p>
      </footer>
    </div>
  );
}
