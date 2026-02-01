import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { curriculum } from '../data/curriculum';
import './DailyLesson.css';

export default function DailyLesson() {
  const { day } = useParams();
  const navigate = useNavigate();
  const { currentStudent } = useAuth();
  const {
    markActivityComplete,
    markSubjectComplete,
    isActivityComplete,
    getSubjectProgress,
    getDayProgress
  } = useProgress();

  const [expandedSubject, setExpandedSubject] = useState(0);

  const dayNumber = parseInt(day);
  const dayData = curriculum.find(d => d.day === dayNumber);

  if (!dayData) {
    return (
      <div className="lesson-page">
        <div className="not-found">
          <h1>Day not found</h1>
          <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
        </div>
      </div>
    );
  }

  const dayProgress = getDayProgress(dayNumber, dayData.subjects);

  const handleActivityComplete = (subjectIndex, activityIndex) => {
    markActivityComplete(dayNumber, subjectIndex, activityIndex);
  };

  const handleCompleteSubject = (subjectIndex, totalActivities) => {
    markSubjectComplete(dayNumber, subjectIndex, totalActivities);
  };

  const getActivityTypeIcon = (type) => {
    const icons = {
      music: '🎵',
      discussion: '💬',
      lesson: '📝',
      practice: '✏️',
      craft: '✂️',
      game: '🎮',
      art: '🎨',
      outdoor: '🌳',
      reading: '📖',
      exploration: '🔍',
      experiment: '🧪',
      movement: '💃',
      observation: '👀',
      activity: '🎯',
      review: '📋',
      creative: '🌟',
      drama: '🎭',
      celebration: '🎉',
      play: '🧸'
    };
    return icons[type] || '📌';
  };

  const goToNextDay = () => {
    if (dayNumber < 7) {
      navigate(`/day/${dayNumber + 1}`);
    } else {
      navigate('/dashboard');
    }
  };

  const goToPrevDay = () => {
    if (dayNumber > 1) {
      navigate(`/day/${dayNumber - 1}`);
    }
  };

  return (
    <div className="lesson-page">
      <header className="lesson-header">
        <button className="back-button" onClick={() => navigate('/dashboard')}>
          ← Dashboard
        </button>
        <div className="header-center">
          <span className="day-badge">Day {dayNumber}</span>
          <h1>{dayData.title}</h1>
        </div>
        <div className="student-badge">
          <span>{currentStudent?.avatar}</span>
          <span>{currentStudent?.name}</span>
        </div>
      </header>

      <div className="lesson-progress-bar">
        <div className="lesson-progress-info">
          <span>{dayData.icon} {dayData.theme}</span>
          <span>{dayProgress.percentage}% Complete</span>
        </div>
        <div className="lesson-progress-track">
          <div
            className="lesson-progress-fill"
            style={{ width: `${dayProgress.percentage}%` }}
          />
        </div>
      </div>

      <main className="lesson-main">
        <div className="subjects-container">
          {dayData.subjects.map((subject, subjectIndex) => {
            const subjectProgress = getSubjectProgress(
              dayNumber,
              subjectIndex,
              subject.activities.length
            );
            const isExpanded = expandedSubject === subjectIndex;
            const isComplete = subjectProgress.completed === subjectProgress.total;

            return (
              <div
                key={subjectIndex}
                className={`subject-card ${isExpanded ? 'expanded' : ''} ${isComplete ? 'completed' : ''}`}
              >
                <button
                  className="subject-header"
                  onClick={() => setExpandedSubject(isExpanded ? -1 : subjectIndex)}
                >
                  <div className="subject-icon">{subject.icon}</div>
                  <div className="subject-info">
                    <h2>{subject.name}</h2>
                    <p>{subject.description}</p>
                    <span className="subject-duration">{subject.duration}</span>
                  </div>
                  <div className="subject-status">
                    <span className="status-text">
                      {subjectProgress.completed}/{subjectProgress.total}
                    </span>
                    {isComplete ? (
                      <span className="status-check">✅</span>
                    ) : (
                      <span className={`expand-icon ${isExpanded ? 'expanded' : ''}`}>
                        ▼
                      </span>
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="subject-content">
                    <div className="activities-list">
                      {subject.activities.map((activity, activityIndex) => {
                        const isActivityDone = isActivityComplete(
                          dayNumber,
                          subjectIndex,
                          activityIndex
                        );

                        return (
                          <div
                            key={activityIndex}
                            className={`activity-card ${isActivityDone ? 'completed' : ''}`}
                          >
                            <div className="activity-header">
                              <span className="activity-type-icon">
                                {getActivityTypeIcon(activity.type)}
                              </span>
                              <div className="activity-title-group">
                                <h3>{activity.title}</h3>
                                <span className="activity-type">{activity.type}</span>
                              </div>
                              <button
                                className={`complete-button ${isActivityDone ? 'done' : ''}`}
                                onClick={() => handleActivityComplete(subjectIndex, activityIndex)}
                                disabled={isActivityDone}
                              >
                                {isActivityDone ? '✓ Done!' : 'Mark Done'}
                              </button>
                            </div>

                            <div className="activity-instructions">
                              <p>{activity.instructions}</p>
                            </div>

                            {activity.materials && activity.materials.length > 0 && (
                              <div className="activity-materials">
                                <span className="materials-label">Materials needed:</span>
                                <ul>
                                  {activity.materials.map((material, idx) => (
                                    <li key={idx}>{material}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {!isComplete && (
                      <button
                        className="complete-all-button"
                        onClick={() => handleCompleteSubject(subjectIndex, subject.activities.length)}
                      >
                        Mark All Activities Complete ✓
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="lesson-navigation">
          <button
            className="nav-button prev"
            onClick={goToPrevDay}
            disabled={dayNumber === 1}
          >
            ← Day {dayNumber - 1}
          </button>

          {dayProgress.percentage === 100 ? (
            <div className="day-complete-message">
              🎉 Great job! You completed Day {dayNumber}! 🎉
            </div>
          ) : (
            <div className="progress-reminder">
              Keep going! {dayProgress.total - dayProgress.completed} activities left!
            </div>
          )}

          <button
            className="nav-button next"
            onClick={goToNextDay}
          >
            {dayNumber === 7 ? 'Finish Week →' : `Day ${dayNumber + 1} →`}
          </button>
        </div>
      </main>
    </div>
  );
}
