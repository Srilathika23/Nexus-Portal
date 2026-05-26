// ── User Model ─────────────────────────────────────────────
export type UserRole = 'Admin' | 'General User';
export type UserStatus = 'active' | 'inactive' | 'suspended';

export interface User {
  id: string;
  userId: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  joinedDate: string;
  avatar: string;
  status: UserStatus;
  lastLogin?: string;
}

export interface CreateUserPayload {
  userId: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  department: string;
  status: UserStatus;
}

export interface UpdateUserPayload {
  name?: string;
  email?: string;
  role?: UserRole;
  department?: string;
  status?: UserStatus;
  password?: string;
}

// ── Auth Models ────────────────────────────────────────────
export interface LoginRequest {
  userId: string;
  password: string;
  delay?: number;
}

export interface LoginResponse {
  success: boolean;
  token: string;
  user: User;
  expiresIn: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

// ── Record Model ───────────────────────────────────────────
export type RecordStatus = 'Pending' | 'In Progress' | 'Completed' | 'Rejected';
export type RecordPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type AccessLevel = 'public' | 'restricted' | 'admin-only';

export interface DataRecord {
  id: string;
  title: string;
  category: string;
  status: RecordStatus;
  priority: RecordPriority;
  assignedTo: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  description: string;
  accessLevel: AccessLevel;
  value: number;
}

export interface RecordsResponse {
  records: DataRecord[];
  stats: RecordStats;
  accessLevel: string;
  fetchedAt: string;
  delayApplied: number;
}

export interface RecordStats {
  total: number;
  completed: number;
  inProgress: number;
  pending: number;
  rejected: number;
  totalValue: number;
}

// ── API Response wrapper ───────────────────────────────────
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}
