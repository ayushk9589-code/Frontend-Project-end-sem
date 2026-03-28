export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'Pending' | 'In Progress' | 'Completed';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface TeamMember extends User {
  role: string;
  tasksAssigned: number;
  progress: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string; // User ID
  status: Status;
  priority: Priority;
  dueDate: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface AppState {
  tasks: Task[];
  members: TeamMember[];
  theme: 'light' | 'dark';
}
