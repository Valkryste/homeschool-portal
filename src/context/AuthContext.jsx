import { createContext, useContext, useState, useEffect } from 'react';
import { studentProfiles } from '../data/curriculum';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentStudent, setCurrentStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for saved session
    const savedStudent = localStorage.getItem('currentStudent');
    if (savedStudent) {
      setCurrentStudent(JSON.parse(savedStudent));
    }
    setIsLoading(false);
  }, []);

  const login = (studentId) => {
    const student = studentProfiles.find(s => s.id === studentId);
    if (student) {
      setCurrentStudent(student);
      localStorage.setItem('currentStudent', JSON.stringify(student));
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentStudent(null);
    localStorage.removeItem('currentStudent');
  };

  return (
    <AuthContext.Provider value={{ currentStudent, login, logout, isLoading, studentProfiles }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
