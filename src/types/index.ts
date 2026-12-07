export type Role =
  | 'super_admin'
  | 'org_admin'
  | 'gym_admin'
  | 'receptionist'
  | 'trainer'
  | 'dept_lead'
  | 'dept_staff'
  | 'finance_reviewer'
  | 'procurement_reviewer'
  | 'facilities_reviewer'
  | 'member';

export type DepartmentType =
  | 'fitness'
  | 'spa'
  | 'dental'
  | 'nutrition'
  | 'finance'
  | 'procurement'
  | 'facilities'
  | 'administration';

export interface StaffClockRecord {
  id: string;
  userId: string;
  userName: string;
  staffCode: string;
  role: Role;
  date: string;
  clockInTime: string;
  clockOutTime?: string;
  durationMinutes?: number;
  method: 'QR' | 'PIN';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  departmentId?: string;
  departmentName?: string;
  avatarUrl?: string;
  phone?: string;
  memberId?: string; // If role is member or staff also has member profile
  assignedPages?: string[]; // Pages assigned by Super Admin in Settings
  staffCode?: string; // e.g. THS-101
  pin?: string; // 4-digit clock-in/out PIN
  staffQrValue?: string;
  isCurrentlyClockedIn?: boolean;
  lastClockInTime?: string;
  lastClockOutTime?: string;
}

export interface Department {
  id: string;
  name: string;
  type: DepartmentType;
  description: string;
  leadName: string;
  leadEmail: string;
  staffCount: number;
  openRequestsCount: number;
  monthlyBudget: number;
  spentBudget: number;
  isSharedService: boolean;
}

export interface MembershipPlan {
  id: string;
  name: string;
  cycleDays: number;
  price: number; // in NGN (₦)
  description: string;
  features: string[];
  isActive: boolean;
  memberCount: number;
  color: string;
}

export interface MembershipCycle {
  id: string;
  memberId: string;
  cycleNumber: number;
  planId: string;
  planName: string;
  startDate: string; // ISO format or YYYY-MM-DD
  endDate: string;
  amountPaid: number;
  discount: number;
  trainerId?: string;
  trainerName?: string;
  attendanceDays: number;
  totalCycleDays: number;
  startingWeight?: number;
  endingWeight?: number;
  status: 'active' | 'completed' | 'expired' | 'frozen';
  notes?: string;
  createdAt: string;
}

export interface Member {
  id: string;
  memberNumber: string; // THF10023
  fullName: string;
  email: string;
  phone: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  bloodGroup: string;
  height: string; // e.g. "6ft 1in"
  currentWeight: number; // in kg
  targetWeight: number; // in kg
  bodyFat?: number; // %
  muscleMass?: number; // kg
  bmi?: number;
  restingHeartRate?: number;
  pin?: string; // 4-digit personalised clock-in PIN
  profilePhoto: string;
  address: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  currentPlanId: string;
  currentPlanName: string;
  status: 'Active' | 'Expiring Soon' | 'Expired' | 'Frozen';
  trainerId?: string;
  trainerName?: string;
  joinedDate: string;
  nextRenewalDate: string;
  daysRemaining: number;
  workoutStreak: number;
  monthlyAttendanceRate: number; // percentage e.g. 81
  qrCodeValue: string;
  isCurrentlyCheckedIn: boolean;
  lastCheckInTime?: string;
  lastCheckOutTime?: string;
  activeSessionId?: string;
  fitnessGoal: string;
  allergies?: string;
}

export interface AttendanceRecord {
  id: string;
  memberId: string;
  memberName: string;
  memberNumber: string;
  date: string; // YYYY-MM-DD
  checkInTime: string; // HH:mm:ss
  checkOutTime?: string; // HH:mm:ss
  durationMinutes?: number;
  status: 'present' | 'absent' | 'holiday' | 'future';
  trainerName?: string;
  workoutType?: string;
  caloriesBurned?: number;
  notes?: string;
}

export interface WorkoutSession {
  id: string;
  title: string;
  date: string;
  time: string;
  memberId: string;
  memberName: string;
  trainerName: string;
  type: string; // 'Upper Body Strength', 'Cardio HIIT', 'Full Body Conditioning'
  durationMinutes: number;
  exercises: {
    name: string;
    sets: number;
    reps: string;
    weight?: string;
  }[];
  completed: boolean;
}

export interface FitnessMetric {
  date: string;
  weight: number;
  bodyFat?: number;
  muscleMass?: number;
  bmi: number;
  caloriesBurned: number;
  steps: number;
  heartRateAvg: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedDate: string;
  category: 'streak' | 'visits' | 'weight' | 'pr' | 'consistency';
}

export type RequestType =
  | 'Equipment'
  | 'Consumables'
  | 'Maintenance'
  | 'Service'
  | 'Software'
  | 'Facility'
  | 'Other';

export type RequestStatus =
  | 'Draft'
  | 'Submitted'
  | 'In Review'
  | 'Needs Information'
  | 'Approved'
  | 'Rejected'
  | 'In Progress'
  | 'Fulfilled'
  | 'Complete';

export interface OperationalRequest {
  id: string; // REQ-2025-001
  title: string;
  departmentId: string;
  departmentName: string;
  requesterName: string;
  requesterEmail: string;
  ownerName: string;
  type: RequestType;
  businessReason: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  desiredDate: string;
  estimatedCost: number; // in NGN
  quantity?: number;
  specification: string;
  assignedSharedService: 'Procurement' | 'Facilities' | 'Finance' | 'Administration';
  status: RequestStatus;
  createdAt: string;
  comments: {
    id: string;
    author: string;
    role: string;
    message: string;
    timestamp: string;
  }[];
}

export interface Expense {
  id: string; // EXP-2025-001
  departmentId: string;
  departmentName: string;
  amount: number;
  currency: string; // 'NGN'
  category: 'Equipment' | 'Supplies' | 'Maintenance' | 'Utilities' | 'Staff' | 'Marketing';
  date: string;
  purpose: string;
  supplier: string;
  receiptName?: string;
  status: 'Pending Review' | 'Approved' | 'Rejected' | 'Settled';
  submittedBy: string;
  reviewerName?: string;
  rejectionReason?: string;
  settlementDate?: string;
}

export interface Deliverable {
  id: string;
  title: string;
  description: string;
  departmentId: string;
  departmentName: string;
  ownerName: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High';
  progress: number; // 0 - 100
  definitionOfDone: string;
  status: 'Not Started' | 'In Progress' | 'Blocked' | 'Due Soon' | 'Overdue' | 'Submitted' | 'Complete';
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  departmentId: string;
  departmentName: string;
  category: string;
  unit: string; // e.g. "Boxes", "Bottles", "Sets", "Units"
  quantity: number;
  minLevel: number;
  reorderLevel: number;
  location: string;
  custodian: string;
  lastUpdated: string;
}

export interface InventoryMovement {
  id: string;
  itemId: string;
  itemName: string;
  departmentName: string;
  type: 'Receipt' | 'Usage' | 'Transfer' | 'Correction' | 'Wastage';
  quantityChange: number;
  newQuantity: number;
  reason: string;
  performedBy: string;
  timestamp: string;
}

export interface DepartmentReport {
  id: string;
  departmentId: string;
  departmentName: string;
  reportType: 'Daily' | 'Weekly' | 'Monthly';
  period: string; // e.g., "18 May 2025", "Week 20, May 2025"
  submittedBy: string;
  submissionDate: string;
  status: 'Draft' | 'Submitted' | 'Reviewed' | 'Approved' | 'Returned';
  highlights: string;
  challenges: string;
  attendanceOrUsageSummary: string;
  metrics: {
    label: string;
    value: string;
  }[];
  attachmentName?: string;
  attachmentSize?: string;
  recipientRole?: 'super_admin' | 'org_admin';
  reviewedBy?: string;
  feedback?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'alert';
  category?: 'general' | 'official_circular';
  senderName?: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface AuditEvent {
  id: string;
  actor: string;
  role: string;
  timestamp: string;
  department: string;
  recordType: 'Member' | 'Attendance' | 'Request' | 'Expense' | 'Inventory' | 'Report' | 'Plan' | 'UserAccess' | 'StaffClock';
  recordId: string;
  action: string;
  previousStatus?: string;
  newStatus?: string;
  comment: string;
}
