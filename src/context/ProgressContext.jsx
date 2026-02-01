import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const { currentStudent } = useAuth();
  const [progress, setProgress] = useState({});

  // Load progress from localStorage
  useEffect(() => {
    if (currentStudent) {
      const savedProgress = localStorage.getItem(`progress_${currentStudent.id}`);
      if (savedProgress) {
        setProgress(JSON.parse(savedProgress));
      } else {
        setProgress({});
      }
    }
  }, [currentStudent]);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    if (currentStudent && Object.keys(progress).length > 0) {
      localStorage.setItem(`progress_${currentStudent.id}`, JSON.stringify(progress));
    }
  }, [progress, currentStudent]);

  const markActivityComplete = (day, subjectIndex, activityIndex) => {
    const key = `day${day}_subject${subjectIndex}_activity${activityIndex}`;
    setProgress(prev => ({
      ...prev,
      [key]: true
    }));
  };

  const markSubjectComplete = (day, subjectIndex, totalActivities) => {
    const newProgress = { ...progress };
    for (let i = 0; i < totalActivities; i++) {
      const key = `day${day}_subject${subjectIndex}_activity${i}`;
      newProgress[key] = true;
    }
    setProgress(newProgress);
  };

  const isActivityComplete = (day, subjectIndex, activityIndex) => {
    const key = `day${day}_subject${subjectIndex}_activity${activityIndex}`;
    return progress[key] || false;
  };

  const getSubjectProgress = (day, subjectIndex, totalActivities) => {
    let completed = 0;
    for (let i = 0; i < totalActivities; i++) {
      if (isActivityComplete(day, subjectIndex, i)) {
        completed++;
      }
    }
    return { completed, total: totalActivities };
  };

  const getDayProgress = (day, subjects) => {
    let totalActivities = 0;
    let completedActivities = 0;

    subjects.forEach((subject, subjectIndex) => {
      subject.activities.forEach((_, activityIndex) => {
        totalActivities++;
        if (isActivityComplete(day, subjectIndex, activityIndex)) {
          completedActivities++;
        }
      });
    });

    return {
      completed: completedActivities,
      total: totalActivities,
      percentage: totalActivities > 0 ? Math.round((completedActivities / totalActivities) * 100) : 0
    };
  };

  const getWeekProgress = (curriculum) => {
    let totalActivities = 0;
    let completedActivities = 0;

    curriculum.forEach(dayData => {
      dayData.subjects.forEach((subject, subjectIndex) => {
        subject.activities.forEach((_, activityIndex) => {
          totalActivities++;
          if (isActivityComplete(dayData.day, subjectIndex, activityIndex)) {
            completedActivities++;
          }
        });
      });
    });

    return {
      completed: completedActivities,
      total: totalActivities,
      percentage: totalActivities > 0 ? Math.round((completedActivities / totalActivities) * 100) : 0
    };
  };

  const resetProgress = () => {
    if (currentStudent) {
      setProgress({});
      localStorage.removeItem(`progress_${currentStudent.id}`);
    }
  };

  return (
    <ProgressContext.Provider value={{
      progress,
      markActivityComplete,
      markSubjectComplete,
      isActivityComplete,
      getSubjectProgress,
      getDayProgress,
      getWeekProgress,
      resetProgress
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
