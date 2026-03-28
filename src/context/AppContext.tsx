import React, { createContext, useContext, useState, useEffect } from 'react';
import { Task, TeamMember, User, AuthState, Status, Priority } from '../types';

interface AppContextType {
  tasks: Task[];
  members: TeamMember[];
  theme: 'light' | 'dark';
  auth: AuthState;
  toggleTheme: () => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  addMember: (member: Omit<TeamMember, 'id' | 'tasksAssigned' | 'progress'>) => void;
  updateMember: (id: string, updates: Partial<TeamMember>) => void;
  deleteMember: (id: string) => void;
  login: (email: string) => void;
  logout: () => void;
  signup: (name: string, email: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const MOCK_MEMBERS: TeamMember[] = [
  { id: '1', name: 'Rahul Sharma', email: 'rahul@example.com', role: 'Frontend Developer', tasksAssigned: 3, progress: 75 },
  { id: '2', name: 'Priya Reddy', email: 'priya@example.com', role: 'UI/UX Designer', tasksAssigned: 2, progress: 50 },
  { id: '3', name: 'Arjun Patel', email: 'arjun@example.com', role: 'Backend Developer', tasksAssigned: 4, progress: 90 },
  { id: '4', name: 'Sneha Iyer', email: 'sneha@example.com', role: 'Project Manager', tasksAssigned: 1, progress: 100 },
  { id: '5', name: 'Karan Singh', email: 'karan@example.com', role: 'QA Engineer', tasksAssigned: 2, progress: 30 },
];

const MOCK_TASKS: Task[] = [
  { id: 't1', title: 'Design System Update', description: 'Update the primary color palette and component library.', assignedTo: '2', status: 'In Progress', priority: 'High', dueDate: '2024-03-01' },
  { id: 't2', title: 'API Integration', description: 'Connect the dashboard to the new analytics endpoint.', assignedTo: '1', status: 'Pending', priority: 'Medium', dueDate: '2024-03-05' },
  { id: 't3', title: 'Database Migration', description: 'Migrate legacy data to the new schema.', assignedTo: '3', status: 'Completed', priority: 'High', dueDate: '2024-02-20' },
  { id: 't4', title: 'User Testing', description: 'Conduct usability tests with 5 participants.', assignedTo: '4', status: 'Completed', priority: 'Low', dueDate: '2024-02-25' },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [members, setMembers] = useState<TeamMember[]>(MOCK_MEMBERS);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as 'light' | 'dark') || 'light';
  });
  const [auth, setAuth] = useState<AuthState>(() => {
    const saved = localStorage.getItem('auth_user');
    return saved ? { user: JSON.parse(saved), isAuthenticated: true } : { user: null, isAuthenticated: false };
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask = { ...task, id: Math.random().toString(36).substr(2, 9) };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const addMember = (member: Omit<TeamMember, 'id' | 'tasksAssigned' | 'progress'>) => {
    const newMember: TeamMember = {
      ...member,
      id: Math.random().toString(36).substr(2, 9),
      tasksAssigned: 0,
      progress: 0
    };
    setMembers(prev => [...prev, newMember]);
  };

  const updateMember = (id: string, updates: Partial<TeamMember>) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const deleteMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
    // Also clear tasks assigned to this member
    setTasks(prev => prev.filter(t => t.assignedTo !== id));
  };

  const login = (email: string) => {
    const user = { id: 'u1', name: 'Rahul Sharma', email };
    setAuth({ user, isAuthenticated: true });
    localStorage.setItem('auth_user', JSON.stringify(user));
  };

  const logout = () => {
    setAuth({ user: null, isAuthenticated: false });
    localStorage.removeItem('auth_user');
  };

  const signup = (name: string, email: string) => {
    const user = { id: 'u1', name, email };
    setAuth({ user, isAuthenticated: true });
    localStorage.setItem('auth_user', JSON.stringify(user));
  };

  return (
    <AppContext.Provider value={{
      tasks, members, theme, auth, toggleTheme, addTask, updateTask, deleteTask, 
      addMember, updateMember, deleteMember, login, logout, signup,
      searchQuery, setSearchQuery
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
