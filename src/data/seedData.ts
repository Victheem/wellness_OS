import {
  UserProfile,
  Department,
  MembershipPlan,
  Member,
  MembershipCycle,
  AttendanceRecord,
  WorkoutSession,
  FitnessMetric,
  Achievement,
  OperationalRequest,
  Expense,
  Deliverable,
  InventoryItem,
  InventoryMovement,
  DepartmentReport,
  NotificationItem,
  AuditEvent,
  Role,
  StaffClockRecord
} from '../types';

export const ALL_PLATFORM_PAGES: {
  id: string;
  label: string;
  description: string;
  category: 'Core' | 'Fitness & Clients' | 'Operations & Finance' | 'Admin';
}[] = [
  { id: 'dashboard', label: 'Executive Dashboard', description: 'Main command center & KPIs', category: 'Core' },
  { id: 'qr-checkin', label: 'QR Clock-In Station', description: 'Client & Staff QR/PIN attendance kiosk', category: 'Fitness & Clients' },
  { id: 'clients', label: 'Clients Directory', description: 'Manage member accounts & profiles', category: 'Fitness & Clients' },
  { id: 'memberships', label: 'Membership Plans', description: 'Subscription plans & pricing cycles', category: 'Fitness & Clients' },
  { id: 'attendance', label: 'Attendance Calendar', description: 'Daily floor attendance logs', category: 'Fitness & Clients' },
  { id: 'trainers', label: 'Coach / Trainer Hub', description: 'Add clients, workouts & progress tracking', category: 'Fitness & Clients' },
  { id: 'workouts', label: 'Workout Programs', description: 'Training splits & session logging', category: 'Fitness & Clients' },
  { id: 'reception', label: 'Reception Desk', description: 'Front desk check-ins & walk-ins', category: 'Fitness & Clients' },
  { id: 'client-portal', label: 'Client Portal', description: 'Member journey, body comp, QR & circulars', category: 'Fitness & Clients' },
  { id: 'operations', label: 'Operations OS', description: 'Cross-department workflow matrix', category: 'Operations & Finance' },
  { id: 'requests', label: 'Service Requests', description: 'Procurement & facilities tickets', category: 'Operations & Finance' },
  { id: 'approvals', label: 'Approval Center', description: 'Review & approve workflows', category: 'Operations & Finance' },
  { id: 'deliverables', label: 'Deliverables / My Work', description: 'Floor staff task execution', category: 'Operations & Finance' },
  { id: 'inventory', label: 'Inventory Store', description: 'Stock levels & movements', category: 'Operations & Finance' },
  { id: 'expenses', label: 'Expenses & Audits', description: 'Expense claims & finance reviews', category: 'Operations & Finance' },
  { id: 'billing', label: 'Billing & Payments', description: 'Settlements & revenue ledger', category: 'Operations & Finance' },
  { id: 'departments', label: 'Departments', description: 'Department overview & budgets', category: 'Operations & Finance' },
  { id: 'reports-analytics', label: 'Reports & Analytics', description: 'Upload & review staff/dept reports', category: 'Admin' },
  { id: 'settings', label: 'Settings & Access Control', description: 'Assign roles, page access & circulars', category: 'Admin' }
];

export const ROLE_DEFAULT_PAGES: Record<Role, string[]> = {
  super_admin: ALL_PLATFORM_PAGES.map(p => p.id),
  org_admin: ['dashboard', 'qr-checkin', 'clients', 'memberships', 'attendance', 'operations', 'requests', 'approvals', 'departments', 'reports-analytics', 'billing'],
  gym_admin: ['dashboard', 'qr-checkin', 'clients', 'memberships', 'attendance', 'workouts', 'trainers', 'reception', 'reports-analytics'],
  receptionist: ['reception', 'qr-checkin', 'clients', 'attendance', 'memberships'],
  trainer: ['trainers', 'clients', 'workouts', 'attendance', 'qr-checkin', 'reports-analytics'],
  dept_lead: ['departments', 'deliverables', 'inventory', 'requests', 'reports-analytics', 'qr-checkin'],
  dept_staff: ['deliverables', 'expenses', 'inventory', 'requests', 'qr-checkin', 'reports-analytics'],
  finance_reviewer: ['dashboard', 'expenses', 'approvals', 'billing', 'reports-analytics', 'qr-checkin'],
  procurement_reviewer: ['dashboard', 'requests', 'inventory', 'approvals', 'departments', 'qr-checkin'],
  facilities_reviewer: ['dashboard', 'requests', 'inventory', 'deliverables', 'qr-checkin', 'reports-analytics'],
  member: ['client-portal', 'qr-checkin', 'attendance', 'workouts', 'memberships', 'trainers']
};

export const INITIAL_USERS: UserProfile[] = [
  {
    id: 'user-victor-admin',
    name: 'Victor Dan',
    email: 'victor.dan@takehealth.ng',
    role: 'super_admin',
    departmentId: 'dept-admin',
    departmentName: 'Administration',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    memberId: 'THF10023',
    staffCode: 'THS-100',
    pin: '1000',
    staffQrValue: 'TH-FITDESK:STAFF:THS-100:VICTOR_DAN',
    isCurrentlyClockedIn: true,
    lastClockInTime: '08:00:00 AM',
    assignedPages: ROLE_DEFAULT_PAGES.super_admin
  },
  {
    id: 'user-amaka-org',
    name: 'Amaka Obi',
    email: 'amaka.obi@takehealth.ng',
    role: 'org_admin',
    departmentId: 'dept-admin',
    departmentName: 'Administration',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80',
    staffCode: 'THS-101',
    pin: '1010',
    staffQrValue: 'TH-FITDESK:STAFF:THS-101:AMAKA_OBI',
    isCurrentlyClockedIn: true,
    lastClockInTime: '08:15:00 AM',
    assignedPages: ROLE_DEFAULT_PAGES.org_admin
  },
  {
    id: 'user-marcus-gym',
    name: 'Marcus Cole',
    email: 'marcus.cole@takehealth.ng',
    role: 'gym_admin',
    departmentId: 'dept-fitness',
    departmentName: 'Fitness & Wellness',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    staffCode: 'THS-102',
    pin: '1020',
    staffQrValue: 'TH-FITDESK:STAFF:THS-102:MARCUS_COLE',
    isCurrentlyClockedIn: true,
    lastClockInTime: '06:45:00 AM',
    assignedPages: ROLE_DEFAULT_PAGES.gym_admin
  },
  {
    id: 'user-blessing-recep',
    name: 'Blessing Adeyemi',
    email: 'blessing.adeyemi@takehealth.ng',
    role: 'receptionist',
    departmentId: 'dept-fitness',
    departmentName: 'Fitness & Wellness',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&q=80',
    staffCode: 'THS-103',
    pin: '1030',
    staffQrValue: 'TH-FITDESK:STAFF:THS-103:BLESSING_ADEYEMI',
    isCurrentlyClockedIn: true,
    lastClockInTime: '06:30:00 AM',
    assignedPages: ROLE_DEFAULT_PAGES.receptionist
  },
  {
    id: 'user-john-trainer',
    name: 'John Doe',
    email: 'john.doe@takehealth.ng',
    role: 'trainer',
    departmentId: 'dept-fitness',
    departmentName: 'Fitness & Wellness',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80',
    staffCode: 'THS-104',
    pin: '1040',
    staffQrValue: 'TH-FITDESK:STAFF:THS-104:JOHN_DOE',
    isCurrentlyClockedIn: true,
    lastClockInTime: '07:00:00 AM',
    assignedPages: ROLE_DEFAULT_PAGES.trainer
  },
  {
    id: 'user-fatima-spa',
    name: 'Dr. Fatima Bello',
    email: 'fatima.bello@takehealth.ng',
    role: 'dept_lead',
    departmentId: 'dept-spa',
    departmentName: 'Spa & Wellness',
    avatarUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=256&q=80',
    staffCode: 'THS-105',
    pin: '1050',
    staffQrValue: 'TH-FITDESK:STAFF:THS-105:FATIMA_BELLO',
    isCurrentlyClockedIn: false,
    assignedPages: ROLE_DEFAULT_PAGES.dept_lead
  },
  {
    id: 'user-chidi-staff',
    name: 'Chidi Nwosu',
    email: 'chidi.nwosu@takehealth.ng',
    role: 'dept_staff',
    departmentId: 'dept-fitness',
    departmentName: 'Fitness & Wellness',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=256&q=80',
    staffCode: 'THS-106',
    pin: '1060',
    staffQrValue: 'TH-FITDESK:STAFF:THS-106:CHIDI_NWOSU',
    isCurrentlyClockedIn: false,
    assignedPages: ROLE_DEFAULT_PAGES.dept_staff
  },
  {
    id: 'user-kelechi-fin',
    name: 'Kelechi Eze',
    email: 'kelechi.eze@takehealth.ng',
    role: 'finance_reviewer',
    departmentId: 'dept-finance',
    departmentName: 'Finance',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=256&q=80',
    staffCode: 'THS-107',
    pin: '1070',
    staffQrValue: 'TH-FITDESK:STAFF:THS-107:KELECHI_EZE',
    isCurrentlyClockedIn: false,
    assignedPages: ROLE_DEFAULT_PAGES.finance_reviewer
  },
  {
    id: 'user-zainab-proc',
    name: 'Zainab Aliyu',
    email: 'zainab.aliyu@takehealth.ng',
    role: 'procurement_reviewer',
    departmentId: 'dept-procurement',
    departmentName: 'Procurement',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
    staffCode: 'THS-108',
    pin: '1080',
    staffQrValue: 'TH-FITDESK:STAFF:THS-108:ZAINAB_ALIYU',
    isCurrentlyClockedIn: false,
    assignedPages: ROLE_DEFAULT_PAGES.procurement_reviewer
  },
  {
    id: 'user-tunde-fac',
    name: 'Tunde Bakare',
    email: 'tunde.bakare@takehealth.ng',
    role: 'facilities_reviewer',
    departmentId: 'dept-facilities',
    departmentName: 'Facilities',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&q=80',
    staffCode: 'THS-109',
    pin: '1090',
    staffQrValue: 'TH-FITDESK:STAFF:THS-109:TUNDE_BAKARE',
    isCurrentlyClockedIn: true,
    lastClockInTime: '06:00:00 AM',
    assignedPages: ROLE_DEFAULT_PAGES.facilities_reviewer
  },
  {
    id: 'user-victor-member',
    name: 'Victor Dan',
    email: 'victor.dan@client.takehealth.ng',
    role: 'member',
    memberId: 'THF10023',
    pin: '4829',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    assignedPages: ROLE_DEFAULT_PAGES.member
  }
];

export const INITIAL_STAFF_CLOCK: StaffClockRecord[] = [
  {
    id: 'stf-clk-1',
    userId: 'user-john-trainer',
    userName: 'John Doe',
    staffCode: 'THS-104',
    role: 'trainer',
    date: '2025-05-18',
    clockInTime: '07:00:00 AM',
    method: 'QR'
  },
  {
    id: 'stf-clk-2',
    userId: 'user-blessing-recep',
    userName: 'Blessing Adeyemi',
    staffCode: 'THS-103',
    role: 'receptionist',
    date: '2025-05-18',
    clockInTime: '06:30:00 AM',
    method: 'PIN'
  },
  {
    id: 'stf-clk-3',
    userId: 'user-john-trainer',
    userName: 'John Doe',
    staffCode: 'THS-104',
    role: 'trainer',
    date: '2025-05-17',
    clockInTime: '06:55:00 AM',
    clockOutTime: '04:05:00 PM',
    durationMinutes: 550,
    method: 'QR'
  }
];

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: 'dept-fitness',
    name: 'Fitness & Wellness',
    type: 'fitness',
    description: 'Gym floor, aerobic studios, personal training, and workout monitoring.',
    leadName: 'Marcus Cole',
    leadEmail: 'marcus.cole@takehealth.ng',
    staffCount: 14,
    openRequestsCount: 3,
    monthlyBudget: 3500000,
    spentBudget: 2420000,
    isSharedService: false
  },
  {
    id: 'dept-spa',
    name: 'Spa & Recovery',
    type: 'spa',
    description: 'Hydrotherapy, sports massage, sauna, steam rooms, and skin recovery.',
    leadName: 'Dr. Fatima Bello',
    leadEmail: 'fatima.bello@takehealth.ng',
    staffCount: 8,
    openRequestsCount: 2,
    monthlyBudget: 2200000,
    spentBudget: 1650000,
    isSharedService: false
  },
  {
    id: 'dept-dental',
    name: 'Dental Clinic',
    type: 'dental',
    description: 'Oral wellness, facility equipment sterilization, clinic consumables (non-clinical records).',
    leadName: 'Dr. Kunle Adewale',
    leadEmail: 'kunle.adewale@takehealth.ng',
    staffCount: 6,
    openRequestsCount: 1,
    monthlyBudget: 2800000,
    spentBudget: 1980000,
    isSharedService: false
  },
  {
    id: 'dept-nutrition',
    name: 'Nutrition & Dietetics',
    type: 'nutrition',
    description: 'Nutritional meal planning, body composition analysis, recovery shakes & supplements.',
    leadName: 'Ngozi Okeke',
    leadEmail: 'ngozi.okeke@takehealth.ng',
    staffCount: 5,
    openRequestsCount: 2,
    monthlyBudget: 1500000,
    spentBudget: 940000,
    isSharedService: false
  },
  {
    id: 'dept-finance',
    name: 'Finance & Accounts',
    type: 'finance',
    description: 'Budgeting, payroll, member billing settlements, and expense reviews.',
    leadName: 'Kelechi Eze',
    leadEmail: 'kelechi.eze@takehealth.ng',
    staffCount: 4,
    openRequestsCount: 0,
    monthlyBudget: 1200000,
    spentBudget: 800000,
    isSharedService: true
  },
  {
    id: 'dept-procurement',
    name: 'Procurement & Logistics',
    type: 'procurement',
    description: 'Vendor management, supply replenishment, and purchase orders.',
    leadName: 'Zainab Aliyu',
    leadEmail: 'zainab.aliyu@takehealth.ng',
    staffCount: 3,
    openRequestsCount: 4,
    monthlyBudget: 1000000,
    spentBudget: 650000,
    isSharedService: true
  },
  {
    id: 'dept-facilities',
    name: 'Facilities & Maintenance',
    type: 'facilities',
    description: 'Gym machinery servicing, air conditioning, power backups, and building safety.',
    leadName: 'Tunde Bakare',
    leadEmail: 'tunde.bakare@takehealth.ng',
    staffCount: 7,
    openRequestsCount: 2,
    monthlyBudget: 1800000,
    spentBudget: 1450000,
    isSharedService: true
  },
  {
    id: 'dept-admin',
    name: 'Administration & HR',
    type: 'administration',
    description: 'Organizational compliance, executive reporting, and cross-departmental operations.',
    leadName: 'Amaka Obi',
    leadEmail: 'amaka.obi@takehealth.ng',
    staffCount: 5,
    openRequestsCount: 1,
    monthlyBudget: 1400000,
    spentBudget: 1100000,
    isSharedService: true
  }
];

export const INITIAL_PLANS: MembershipPlan[] = [
  {
    id: 'plan-premium',
    name: 'Premium Plan',
    cycleDays: 28,
    price: 20000,
    description: 'Full access to all facilities, personal trainer sessions, spa & pool access.',
    features: ['Full Gym Floor Access', 'Dedicated Trainer', 'Spa & Hydrotherapy', 'Locker & Towel Service', 'Free InFit Body Scan'],
    isActive: true,
    memberCount: 192,
    color: '#16A34A'
  },
  {
    id: 'plan-standard',
    name: 'Standard Plan',
    cycleDays: 28,
    price: 15000,
    description: 'Gym floor access plus access to basic group fitness & aerobic classes.',
    features: ['Full Gym Access', 'Aerobic & Spin Classes', 'Locker Room Access', 'Quarterly Fitness Review'],
    isActive: true,
    memberCount: 142,
    color: '#3B82F6'
  },
  {
    id: 'plan-basic',
    name: 'Basic Plan',
    cycleDays: 28,
    price: 10000,
    description: 'Gym access only for self-guided training during standard hours.',
    features: ['Standard Gym Access (6 AM - 9 PM)', 'Cardio & Free Weights', 'Shower Facilities'],
    isActive: true,
    memberCount: 64,
    color: '#6366F1'
  },
  {
    id: 'plan-student',
    name: 'Student Plan',
    cycleDays: 28,
    price: 7000,
    description: 'Discounted access for students with valid institution identification.',
    features: ['Gym Access (10 AM - 5 PM)', 'Free Wi-Fi', 'Locker Access'],
    isActive: true,
    memberCount: 20,
    color: '#EC4899'
  }
];

export const INITIAL_MEMBERS: Member[] = [
  {
    id: 'mem-victor',
    memberNumber: 'THF10023',
    fullName: 'Victor Dan',
    email: 'victor.dan@client.takehealth.ng',
    phone: '+234 803 456 7890',
    gender: 'Male',
    dob: '1997-04-12',
    bloodGroup: 'O+',
    height: '6ft 1in',
    currentWeight: 82,
    targetWeight: 75,
    bodyFat: 15.8,
    muscleMass: 41.6,
    bmi: 23.8,
    restingHeartRate: 62,
    pin: '4829',
    profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    address: 'Plot 14 Admiralty Way, Lekki Phase 1, Lagos',
    emergencyContact: {
      name: 'Grace Dan',
      relationship: 'Sister',
      phone: '+234 802 112 3344'
    },
    currentPlanId: 'plan-premium',
    currentPlanName: 'Premium Plan',
    status: 'Active',
    trainerId: 'user-john-trainer',
    trainerName: 'John Doe',
    joinedDate: '2025-04-20',
    nextRenewalDate: '2025-05-28',
    daysRemaining: 10,
    workoutStreak: 8,
    monthlyAttendanceRate: 81,
    qrCodeValue: 'TH-FITDESK:MEMBER:THF10023:VICTOR_DAN:CYCLE3:20250528',
    isCurrentlyCheckedIn: true,
    lastCheckInTime: '10:15:30 AM',
    activeSessionId: 'sess-today-victor',
    fitnessGoal: 'Hypertrophy & Fat Loss',
    allergies: 'None'
  },
  {
    id: 'mem-esther',
    memberNumber: 'THF10024',
    fullName: 'Esther Bassey',
    email: 'esther.bassey@gmail.com',
    phone: '+234 814 234 5678',
    gender: 'Female',
    dob: '1999-08-22',
    bloodGroup: 'A+',
    height: '5ft 7in',
    currentWeight: 68,
    targetWeight: 62,
    bodyFat: 22.1,
    muscleMass: 28.4,
    bmi: 22.4,
    restingHeartRate: 66,
    pin: '2419',
    profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    address: 'Victoria Island, Lagos',
    emergencyContact: {
      name: 'Emeka Bassey',
      relationship: 'Brother',
      phone: '+234 809 332 2110'
    },
    currentPlanId: 'plan-premium',
    currentPlanName: 'Premium Plan',
    status: 'Expiring Soon',
    trainerId: 'user-john-trainer',
    trainerName: 'John Doe',
    joinedDate: '2025-01-15',
    nextRenewalDate: '2025-05-19',
    daysRemaining: 1,
    workoutStreak: 4,
    monthlyAttendanceRate: 75,
    qrCodeValue: 'TH-FITDESK:MEMBER:THF10024:ESTHER_BASSEY:20250519',
    isCurrentlyCheckedIn: false,
    fitnessGoal: 'Cardio endurance and core strength'
  },
  {
    id: 'mem-michael',
    memberNumber: 'THF10025',
    fullName: 'Michael Okafor',
    email: 'michael.okafor@yahoo.com',
    phone: '+234 805 987 6543',
    gender: 'Male',
    dob: '1992-11-05',
    bloodGroup: 'B+',
    height: '5ft 11in',
    currentWeight: 90,
    targetWeight: 82,
    profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    address: 'Ikoyi, Lagos',
    emergencyContact: {
      name: 'Nneka Okafor',
      relationship: 'Spouse',
      phone: '+234 807 554 4332'
    },
    currentPlanId: 'plan-standard',
    currentPlanName: 'Standard Plan',
    status: 'Expiring Soon',
    trainerId: 'user-john-trainer',
    trainerName: 'John Doe',
    joinedDate: '2025-02-10',
    nextRenewalDate: '2025-05-20',
    daysRemaining: 2,
    workoutStreak: 6,
    monthlyAttendanceRate: 88,
    qrCodeValue: 'TH-FITDESK:MEMBER:THF10025:MICHAEL_OKAFOR:20250520',
    isCurrentlyCheckedIn: false,
    fitnessGoal: 'Weight Loss and Mobility'
  },
  {
    id: 'mem-sarah',
    memberNumber: 'THF10026',
    fullName: 'Sarah John',
    email: 'sarah.john@gmail.com',
    phone: '+234 802 887 7665',
    gender: 'Female',
    dob: '1995-03-14',
    bloodGroup: 'O-',
    height: '5ft 6in',
    currentWeight: 63,
    targetWeight: 58,
    profilePhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
    address: 'Ikeja GRA, Lagos',
    emergencyContact: {
      name: 'Peter John',
      relationship: 'Father',
      phone: '+234 803 221 4455'
    },
    currentPlanId: 'plan-premium',
    currentPlanName: 'Premium Plan',
    status: 'Expiring Soon',
    trainerId: 'user-john-trainer',
    trainerName: 'John Doe',
    joinedDate: '2025-03-01',
    nextRenewalDate: '2025-05-21',
    daysRemaining: 3,
    workoutStreak: 12,
    monthlyAttendanceRate: 94,
    qrCodeValue: 'TH-FITDESK:MEMBER:THF10026:SARAH_JOHN:20250521',
    isCurrentlyCheckedIn: true,
    lastCheckInTime: '09:05:00 AM',
    fitnessGoal: 'Glute Hypertrophy & Agility'
  },
  {
    id: 'mem-david',
    memberNumber: 'THF10027',
    fullName: 'David Mark',
    email: 'david.mark@outlook.com',
    phone: '+234 818 443 3221',
    gender: 'Male',
    dob: '1989-07-19',
    bloodGroup: 'A-',
    height: '6ft 3in',
    currentWeight: 96,
    targetWeight: 88,
    profilePhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80',
    address: 'Chevron Drive, Lekki, Lagos',
    emergencyContact: {
      name: 'Rita Mark',
      relationship: 'Wife',
      phone: '+234 812 334 4556'
    },
    currentPlanId: 'plan-basic',
    currentPlanName: 'Basic Plan',
    status: 'Expiring Soon',
    joinedDate: '2025-02-18',
    nextRenewalDate: '2025-05-22',
    daysRemaining: 4,
    workoutStreak: 3,
    monthlyAttendanceRate: 64,
    qrCodeValue: 'TH-FITDESK:MEMBER:THF10027:DAVID_MARK:20250522',
    isCurrentlyCheckedIn: false,
    fitnessGoal: 'General Health & Blood Pressure control'
  },
  {
    id: 'mem-jane',
    memberNumber: 'THF10028',
    fullName: 'Jane Eze',
    email: 'jane.eze@gmail.com',
    phone: '+234 809 556 6778',
    gender: 'Female',
    dob: '2001-09-30',
    bloodGroup: 'B-',
    height: '5ft 8in',
    currentWeight: 65,
    targetWeight: 60,
    profilePhoto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80',
    address: 'Oniru, Victoria Island, Lagos',
    emergencyContact: {
      name: 'Obinna Eze',
      relationship: 'Brother',
      phone: '+234 802 998 8776'
    },
    currentPlanId: 'plan-standard',
    currentPlanName: 'Standard Plan',
    status: 'Active',
    joinedDate: '2025-04-10',
    nextRenewalDate: '2025-06-08',
    daysRemaining: 21,
    workoutStreak: 5,
    monthlyAttendanceRate: 85,
    qrCodeValue: 'TH-FITDESK:MEMBER:THF10028:JANE_EZE:20250608',
    isCurrentlyCheckedIn: false,
    fitnessGoal: 'Functional fitness and pilates'
  }
];

export const INITIAL_CYCLES: MembershipCycle[] = [
  {
    id: 'cyc-victor-3',
    memberId: 'mem-victor',
    cycleNumber: 3,
    planId: 'plan-premium',
    planName: 'Premium Plan',
    startDate: '2025-04-30',
    endDate: '2025-05-28',
    amountPaid: 20000,
    discount: 0,
    trainerId: 'user-john-trainer',
    trainerName: 'John Doe',
    attendanceDays: 18,
    totalCycleDays: 28,
    startingWeight: 83.5,
    endingWeight: 82.0,
    status: 'active',
    notes: 'Client showing exceptional consistency in upper-body split.',
    createdAt: '2025-04-30T09:00:00Z'
  },
  {
    id: 'cyc-victor-2',
    memberId: 'mem-victor',
    cycleNumber: 2,
    planId: 'plan-premium',
    planName: 'Premium Plan',
    startDate: '2025-04-02',
    endDate: '2025-04-30',
    amountPaid: 20000,
    discount: 1000,
    trainerId: 'user-john-trainer',
    trainerName: 'John Doe',
    attendanceDays: 24,
    totalCycleDays: 28,
    startingWeight: 85.0,
    endingWeight: 83.5,
    status: 'completed',
    notes: 'Completed 24/28 days, reduced body fat by 1.8%.',
    createdAt: '2025-04-02T08:30:00Z'
  },
  {
    id: 'cyc-victor-1',
    memberId: 'mem-victor',
    cycleNumber: 1,
    planId: 'plan-standard',
    planName: 'Standard Plan',
    startDate: '2025-03-05',
    endDate: '2025-04-02',
    amountPaid: 15000,
    discount: 0,
    attendanceDays: 20,
    totalCycleDays: 28,
    startingWeight: 87.0,
    endingWeight: 85.0,
    status: 'completed',
    notes: 'Initial gym onboarding cycle.',
    createdAt: '2025-03-05T10:15:00Z'
  }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'att-today-victor',
    memberId: 'mem-victor',
    memberName: 'Victor Dan',
    memberNumber: 'THF10023',
    date: '2025-05-18',
    checkInTime: '10:15:30',
    status: 'present',
    trainerName: 'John Doe',
    workoutType: 'Upper Body Strength',
    caloriesBurned: 420
  },
  {
    id: 'att-today-sarah',
    memberId: 'mem-sarah',
    memberName: 'Sarah John',
    memberNumber: 'THF10026',
    date: '2025-05-18',
    checkInTime: '09:05:12',
    checkOutTime: '10:45:00',
    durationMinutes: 100,
    status: 'present',
    trainerName: 'John Doe',
    workoutType: 'Glute & Core Circuit',
    caloriesBurned: 510
  },
  {
    id: 'att-today-john',
    memberId: 'mem-michael',
    memberName: 'Michael Okafor',
    memberNumber: 'THF10025',
    date: '2025-05-18',
    checkInTime: '08:30:00',
    checkOutTime: '09:30:00',
    durationMinutes: 60,
    status: 'present',
    workoutType: 'Cardio Intervals',
    caloriesBurned: 380
  }
];

export const INITIAL_WORKOUTS: WorkoutSession[] = [
  {
    id: 'wkt-1',
    title: 'Upper Body Strength & Hypertrophy',
    date: '2025-05-18',
    time: '10:30 AM',
    memberId: 'mem-victor',
    memberName: 'Victor Dan',
    trainerName: 'John Doe',
    type: 'Upper Body Strength',
    durationMinutes: 60,
    completed: true,
    exercises: [
      { name: 'Barbell Incline Bench Press', sets: 4, reps: '8-10', weight: '80kg' },
      { name: 'Neutral Grip Dumbbell Rows', sets: 4, reps: '10-12', weight: '32kg' },
      { name: 'Overhead Standing Dumbbell Press', sets: 3, reps: '10', weight: '22kg' },
      { name: 'EZ-Bar Bicep Curls', sets: 3, reps: '12', weight: '30kg' },
      { name: 'Overhead Tricep Cable Rope Extension', sets: 3, reps: '15', weight: '25kg' }
    ]
  },
  {
    id: 'wkt-2',
    title: 'Lower Body & Posterior Chain',
    date: '2025-05-19',
    time: '07:00 AM',
    memberId: 'mem-victor',
    memberName: 'Victor Dan',
    trainerName: 'John Doe',
    type: 'Lower Body Strength',
    durationMinutes: 60,
    completed: false,
    exercises: [
      { name: 'Barbell Back Squats', sets: 4, reps: '6-8', weight: '110kg' },
      { name: 'Romanian Deadlifts', sets: 4, reps: '8-10', weight: '100kg' },
      { name: 'Bulgarian Split Squats', sets: 3, reps: '10/leg', weight: '20kg' },
      { name: 'Seated Hamstring Curls', sets: 3, reps: '12', weight: '55kg' },
      { name: 'Standing Calf Raises', sets: 4, reps: '15', weight: '60kg' }
    ]
  }
];

export const INITIAL_METRICS: FitnessMetric[] = [
  { date: '2025-05-01', weight: 83.5, bodyFat: 17.2, muscleMass: 42.1, bmi: 24.1, caloriesBurned: 480, steps: 11200, heartRateAvg: 68 },
  { date: '2025-05-05', weight: 83.1, bodyFat: 16.9, muscleMass: 42.3, bmi: 24.0, caloriesBurned: 520, steps: 12400, heartRateAvg: 66 },
  { date: '2025-05-10', weight: 82.6, bodyFat: 16.5, muscleMass: 42.5, bmi: 23.8, caloriesBurned: 610, steps: 13100, heartRateAvg: 65 },
  { date: '2025-05-14', weight: 82.2, bodyFat: 16.2, muscleMass: 42.8, bmi: 23.7, caloriesBurned: 590, steps: 10800, heartRateAvg: 64 },
  { date: '2025-05-18', weight: 82.0, bodyFat: 16.0, muscleMass: 43.0, bmi: 23.6, caloriesBurned: 640, steps: 12900, heartRateAvg: 63 }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: '8-Day Streak',
    description: 'Trained 8 consecutive days without missing a scheduled session.',
    icon: '🔥',
    earnedDate: '2025-05-18',
    category: 'streak'
  },
  {
    id: 'ach-2',
    title: '100 Visits Milestone',
    description: 'Checked into TakeHealth FitDesk 100 times across your lifetime memberships.',
    icon: '🏆',
    earnedDate: '2025-05-12',
    category: 'visits'
  },
  {
    id: 'ach-3',
    title: 'New PR: 110kg Squat',
    description: 'Surpassed personal record in barbell squat with perfect form.',
    icon: '💪',
    earnedDate: '2025-05-08',
    category: 'pr'
  },
  {
    id: 'ach-4',
    title: '5kg Weight Transformation',
    description: 'Reduced body weight sustainably from 87kg to 82kg.',
    icon: '🎯',
    earnedDate: '2025-04-28',
    category: 'weight'
  },
  {
    id: 'ach-5',
    title: 'Consistency Champion',
    description: 'Maintained over 80% monthly attendance rate for 2 consecutive cycles.',
    icon: '🏅',
    earnedDate: '2025-04-30',
    category: 'consistency'
  }
];

export const INITIAL_REQUESTS: OperationalRequest[] = [
  {
    id: 'REQ-2025-084',
    title: 'Replacement Cable Crossover Pulleys & Grips',
    departmentId: 'dept-fitness',
    departmentName: 'Fitness & Wellness',
    requesterName: 'Marcus Cole',
    requesterEmail: 'marcus.cole@takehealth.ng',
    ownerName: 'Marcus Cole',
    type: 'Equipment',
    businessReason: 'High wear and tear on Station 3 pulleys causing friction during peak morning workouts.',
    priority: 'High',
    desiredDate: '2025-05-24',
    estimatedCost: 125000,
    quantity: 4,
    specification: 'Commercial grade steel reinforced aircraft cable with ball stops and ergonomic neoprene grips.',
    assignedSharedService: 'Procurement',
    status: 'In Review',
    createdAt: '2025-05-16T11:20:00Z',
    comments: [
      {
        id: 'c-1',
        author: 'Marcus Cole',
        role: 'Gym Admin',
        message: 'Requested urgent replacement before weekend member traffic peak.',
        timestamp: '2025-05-16 11:20 AM'
      },
      {
        id: 'c-2',
        author: 'Zainab Aliyu',
        role: 'Procurement Reviewer',
        message: 'Reviewing quotes from Lifefitness West Africa authorized supplier.',
        timestamp: '2025-05-17 02:40 PM'
      }
    ]
  },
  {
    id: 'REQ-2025-082',
    title: 'Organic Lavender Essential Oils & Hydro Massage Lotions',
    departmentId: 'dept-spa',
    departmentName: 'Spa & Recovery',
    requesterName: 'Dr. Fatima Bello',
    requesterEmail: 'fatima.bello@takehealth.ng',
    ownerName: 'Dr. Fatima Bello',
    type: 'Consumables',
    businessReason: 'Spa stock depleted after high weekend demand; 3 days overdue for replenishment.',
    priority: 'High',
    desiredDate: '2025-05-15',
    estimatedCost: 180000,
    quantity: 12,
    specification: 'Pure therapeutic grade French Lavender essential oils (500ml) & hypoallergenic hydro massage gel.',
    assignedSharedService: 'Procurement',
    status: 'Approved',
    createdAt: '2025-05-12T09:15:00Z',
    comments: [
      {
        id: 'c-3',
        author: 'Kelechi Eze',
        role: 'Finance Reviewer',
        message: 'Approved within Q2 operational replenishment threshold.',
        timestamp: '2025-05-13 10:00 AM'
      }
    ]
  },
  {
    id: 'REQ-2025-079',
    title: 'Autoclave Sterilizer Preventative Maintenance Service',
    departmentId: 'dept-dental',
    departmentName: 'Dental Clinic',
    requesterName: 'Dr. Kunle Adewale',
    requesterEmail: 'kunle.adewale@takehealth.ng',
    ownerName: 'Dr. Kunle Adewale',
    type: 'Maintenance',
    businessReason: 'Routine 6-month calibration and safety certification of clinic sterilization unit (non-clinical facility asset).',
    priority: 'Medium',
    desiredDate: '2025-05-25',
    estimatedCost: 85000,
    specification: 'Medical asset maintenance certified technician to perform pressure test, gasket replacement, and calibration certificate.',
    assignedSharedService: 'Facilities',
    status: 'In Progress',
    createdAt: '2025-05-14T14:30:00Z',
    comments: [
      {
        id: 'c-4',
        author: 'Tunde Bakare',
        role: 'Facilities Reviewer',
        message: 'Technician scheduled for Friday morning 9:00 AM.',
        timestamp: '2025-05-15 03:10 PM'
      }
    ]
  },
  {
    id: 'REQ-2025-075',
    title: 'InFit Body Composition Sensor Electrodes Replenishment',
    departmentId: 'dept-nutrition',
    departmentName: 'Nutrition & Dietetics',
    requesterName: 'Ngozi Okeke',
    requesterEmail: 'ngozi.okeke@takehealth.ng',
    ownerName: 'Ngozi Okeke',
    type: 'Consumables',
    businessReason: 'Sensor contact pads below minimum reorder point.',
    priority: 'Medium',
    desiredDate: '2025-05-22',
    estimatedCost: 65000,
    quantity: 100,
    specification: 'Gold-plated conductive adhesive pads for multi-frequency BIA analyzer.',
    assignedSharedService: 'Procurement',
    status: 'Submitted',
    createdAt: '2025-05-17T08:45:00Z',
    comments: []
  }
];

export const INITIAL_EXPENSES: Expense[] = [
  {
    id: 'EXP-2025-041',
    departmentId: 'dept-fitness',
    departmentName: 'Fitness & Wellness',
    amount: 125000,
    currency: 'NGN',
    category: 'Equipment',
    date: '2025-05-16',
    purpose: 'Emergency replacement of torn treadmill belt on RunTech Station 2',
    supplier: 'Fitness Pro Supplies Nigeria Ltd',
    receiptName: 'receipt-fps-10492.pdf',
    status: 'Pending Review',
    submittedBy: 'Marcus Cole',
    reviewerName: 'Kelechi Eze'
  },
  {
    id: 'EXP-2025-039',
    departmentId: 'dept-spa',
    departmentName: 'Spa & Recovery',
    amount: 180000,
    currency: 'NGN',
    category: 'Supplies',
    date: '2025-05-13',
    purpose: 'Restock of organic lavender aromatherapy oils and sauna salts',
    supplier: 'Oasis Organics Ltd',
    receiptName: 'oasis-inv-8842.pdf',
    status: 'Approved',
    submittedBy: 'Dr. Fatima Bello',
    reviewerName: 'Kelechi Eze'
  },
  {
    id: 'EXP-2025-035',
    departmentId: 'dept-facilities',
    departmentName: 'Facilities',
    amount: 450000,
    currency: 'NGN',
    category: 'Maintenance',
    date: '2025-05-08',
    purpose: 'Routine HVAC servicing and refrigerant gas top-up for main gym hall',
    supplier: 'CoolAir Solutions Nigeria',
    receiptName: 'coolair-serv-092.pdf',
    status: 'Settled',
    submittedBy: 'Tunde Bakare',
    reviewerName: 'Kelechi Eze',
    settlementDate: '2025-05-11'
  }
];

export const INITIAL_DELIVERABLES: Deliverable[] = [
  {
    id: 'del-1',
    title: 'Execute Q2 Gym Floor Equipment Safety Audit',
    description: 'Inspect all 45 resistance machines, cables, bolts, and emergency stop cords.',
    departmentId: 'dept-fitness',
    departmentName: 'Fitness & Wellness',
    ownerName: 'Marcus Cole',
    dueDate: '2025-05-25',
    priority: 'High',
    progress: 70,
    definitionOfDone: 'Signed physical inspection checklist uploaded and any flagged items registered as maintenance requests.',
    status: 'In Progress'
  },
  {
    id: 'del-2',
    title: 'Roll Out TakeHealth Hydration & Electrolyte Station',
    description: 'Commission infused cucumber-mint water dispensers and post-workout electrolyte bar.',
    departmentId: 'dept-nutrition',
    departmentName: 'Nutrition & Dietetics',
    ownerName: 'Ngozi Okeke',
    dueDate: '2025-05-20',
    priority: 'Medium',
    progress: 90,
    definitionOfDone: 'Dispensers installed in lobby, hygiene protocols signed off, staff trained.',
    status: 'Due Soon'
  },
  {
    id: 'del-3',
    title: 'Complete Bi-Annual Fire Extinguisher & Sprinkler Recertification',
    description: 'Ensure full regulatory safety compliance for gym, dental clinic, and spa wings.',
    departmentId: 'dept-facilities',
    departmentName: 'Facilities',
    ownerName: 'Tunde Bakare',
    dueDate: '2025-05-30',
    priority: 'High',
    progress: 40,
    definitionOfDone: 'Lagos State Fire Safety Service compliance certificate displayed at reception.',
    status: 'In Progress'
  },
  {
    id: 'del-4',
    title: 'Member Retention Campaign for 18 Expiring Accounts',
    description: 'Front desk direct outreach via WhatsApp/phone with personalized loyalty renewal incentives.',
    departmentId: 'dept-fitness',
    departmentName: 'Fitness & Wellness',
    ownerName: 'Blessing Adeyemi',
    dueDate: '2025-05-22',
    priority: 'High',
    progress: 60,
    definitionOfDone: 'All 18 members contacted and renewal status logged.',
    status: 'In Progress'
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-1',
    sku: 'FIT-GRIP-001',
    name: 'Neoprene Foam Dumbbell Grips',
    departmentId: 'dept-fitness',
    departmentName: 'Fitness & Wellness',
    category: 'Gym Floor Hardware',
    unit: 'Pairs',
    quantity: 14,
    minLevel: 8,
    reorderLevel: 12,
    location: 'Gym Equipment Store A',
    custodian: 'Marcus Cole',
    lastUpdated: '2025-05-17'
  },
  {
    id: 'inv-2',
    sku: 'SPA-OIL-LAV',
    name: 'Pure French Lavender Essential Oil (500ml)',
    departmentId: 'dept-spa',
    departmentName: 'Spa & Recovery',
    category: 'Spa Consumables',
    unit: 'Bottles',
    quantity: 3,
    minLevel: 6,
    reorderLevel: 10,
    location: 'Spa Dispensary Cabinet 2',
    custodian: 'Dr. Fatima Bello',
    lastUpdated: '2025-05-18'
  },
  {
    id: 'inv-3',
    sku: 'DENT-STER-004',
    name: 'Autoclave Sterilization Indicator Pouches',
    departmentId: 'dept-dental',
    departmentName: 'Dental Clinic',
    category: 'Clinical Sterilization Supplies',
    unit: 'Boxes (200 pcs)',
    quantity: 18,
    minLevel: 10,
    reorderLevel: 15,
    location: 'Clinic Sterilization Bay 1',
    custodian: 'Dr. Kunle Adewale',
    lastUpdated: '2025-05-16'
  },
  {
    id: 'inv-4',
    sku: 'NUT-ELEC-PADS',
    name: 'InFit Body Composition Sensor Electrodes',
    departmentId: 'dept-nutrition',
    departmentName: 'Nutrition & Dietetics',
    category: 'Diagnostic Supplies',
    unit: 'Boxes',
    quantity: 4,
    minLevel: 5,
    reorderLevel: 8,
    location: 'Nutrition Consultation Room B',
    custodian: 'Ngozi Okeke',
    lastUpdated: '2025-05-15'
  },
  {
    id: 'inv-5',
    sku: 'FAC-HYG-WIPES',
    name: 'Gym Equipment Sanitizing Disinfectant Wipes',
    departmentId: 'dept-facilities',
    departmentName: 'Facilities',
    category: 'Hygiene & Cleanliness',
    unit: 'Rolls (1000 wipes)',
    quantity: 26,
    minLevel: 15,
    reorderLevel: 25,
    location: 'Central Storage Room C',
    custodian: 'Tunde Bakare',
    lastUpdated: '2025-05-18'
  }
];

export const INITIAL_MOVEMENTS: InventoryMovement[] = [
  {
    id: 'mov-1',
    itemId: 'inv-5',
    itemName: 'Gym Equipment Sanitizing Disinfectant Wipes',
    departmentName: 'Facilities',
    type: 'Usage',
    quantityChange: -4,
    newQuantity: 26,
    reason: 'Daily replenishment of 4 wall dispensers across cardio floor',
    performedBy: 'Tunde Bakare',
    timestamp: '2025-05-18 07:15 AM'
  },
  {
    id: 'mov-2',
    itemId: 'inv-2',
    itemName: 'Pure French Lavender Essential Oil (500ml)',
    departmentName: 'Spa & Recovery',
    type: 'Usage',
    quantityChange: -2,
    newQuantity: 3,
    reason: 'Weekend deep relaxation spa packages consumption',
    performedBy: 'Dr. Fatima Bello',
    timestamp: '2025-05-17 06:30 PM'
  },
  {
    id: 'mov-3',
    itemId: 'inv-3',
    itemName: 'Autoclave Sterilization Indicator Pouches',
    departmentName: 'Dental Clinic',
    type: 'Receipt',
    quantityChange: 10,
    newQuantity: 18,
    reason: 'Monthly restock delivery from MedEquip West Africa',
    performedBy: 'Dr. Kunle Adewale',
    timestamp: '2025-05-16 02:15 PM'
  }
];

export const INITIAL_REPORTS: DepartmentReport[] = [
  {
    id: 'rep-2025-05-18-fit',
    departmentId: 'dept-fitness',
    departmentName: 'Fitness & Wellness',
    reportType: 'Daily',
    period: 'Sunday, 18 May 2025',
    submittedBy: 'Marcus Cole',
    submissionDate: '2025-05-18 10:30 AM',
    status: 'Approved',
    highlights: 'High early morning surge; 92% attendance rate recorded. Peak floor occupancy reached 62 members at 09:30 AM.',
    challenges: 'Station 3 cable crossover pulley requiring replacement (procurement request REQ-2025-084 logged).',
    attendanceOrUsageSummary: '126 check-ins, 79 check-outs, average session duration 68 mins.',
    metrics: [
      { label: 'Total Check-ins', value: '126' },
      { label: 'Attendance Rate', value: '92%' },
      { label: 'Peak Occupancy', value: '62 members' },
      { label: 'Renewals Processed', value: '3' }
    ],
    reviewedBy: 'Amaka Obi',
    feedback: 'Excellent attendance. Ensure front desk follows up on the 18 upcoming renewals due this week.'
  },
  {
    id: 'rep-2025-w20-spa',
    departmentId: 'dept-spa',
    departmentName: 'Spa & Recovery',
    reportType: 'Weekly',
    period: 'Week 20 (12 - 18 May 2025)',
    submittedBy: 'Dr. Fatima Bello',
    submissionDate: '2025-05-18 08:45 AM',
    status: 'Submitted',
    highlights: 'Spa delivered 74 post-workout recovery therapies, hydrotherapy jacuzzi utilized at 88% capacity.',
    challenges: 'Essential oils running low, awaiting procurement order fulfillment.',
    attendanceOrUsageSummary: '74 sessions conducted, ₦890,000 service add-on revenue generated.',
    metrics: [
      { label: 'Therapy Sessions', value: '74' },
      { label: 'Average Rating', value: '4.9 / 5.0' },
      { label: 'Revenue Generated', value: '₦890,000' }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-circular-1',
    title: 'Official Circular: Q2 QR & 4-Digit PIN Clock-In Protocol',
    message: 'All TakeHealth staff and active members must clock in and out using either their personalised QR pass or 4-digit security PIN at the Front Gate terminal.',
    type: 'info',
    category: 'official_circular',
    senderName: 'Victor Dan (Super Admin)',
    timestamp: 'Today, 07:30 AM',
    read: false
  },
  {
    id: 'notif-circular-2',
    title: 'Official Circular: Hydrotherapy & Studio B Maintenance Window',
    message: 'Routine sterilization and HVAC filter calibration will run Sunday 10:00 PM – Monday 5:00 AM. Morning classes resume normally at 6:00 AM.',
    type: 'warning',
    category: 'official_circular',
    senderName: 'TakeHealth Operations & Facilities',
    timestamp: 'Yesterday',
    read: false
  },
  {
    id: 'notif-1',
    title: '18 Membership Renewals Due',
    message: '18 memberships are expiring in the next 7 days, including 5 expiring tomorrow.',
    type: 'warning',
    category: 'general',
    timestamp: '10 mins ago',
    read: false
  },
  {
    id: 'notif-2',
    title: 'Equipment Request Approved',
    message: 'REQ-2025-082 for Spa Lavender Essential Oils was approved by Kelechi Eze (Finance).',
    type: 'success',
    category: 'general',
    timestamp: '1 hour ago',
    read: false
  },
  {
    id: 'notif-3',
    title: 'Inventory Alert: Below Reorder Point',
    message: 'Pure French Lavender Essential Oil is down to 3 bottles (Minimum: 6).',
    type: 'alert',
    category: 'general',
    timestamp: '3 hours ago',
    read: false
  },
  {
    id: 'notif-4',
    title: 'New Member Registration',
    message: 'Jane Eze registered for Standard Membership via Reception.',
    type: 'info',
    category: 'general',
    timestamp: 'Yesterday',
    read: true
  }
];

export const INITIAL_AUDIT_EVENTS: AuditEvent[] = [
  {
    id: 'aud-001',
    actor: 'Victor Dan',
    role: 'Member',
    timestamp: '2025-05-18 10:15:30',
    department: 'Fitness & Wellness',
    recordType: 'Attendance',
    recordId: 'att-today-victor',
    action: 'QR Scan Check-In',
    newStatus: 'Present',
    comment: 'Checked in via front desk scanner kiosk. Validated active cycle 3.'
  },
  {
    id: 'aud-002',
    actor: 'Blessing Adeyemi',
    role: 'Receptionist',
    timestamp: '2025-05-18 09:45:10',
    department: 'Fitness & Wellness',
    recordType: 'Member',
    recordId: 'mem-jane',
    action: 'Renew Membership Plan',
    previousStatus: 'Expiring Soon',
    newStatus: 'Active',
    comment: 'Processed standard plan renewal for Jane Eze. Payment confirmed.'
  },
  {
    id: 'aud-003',
    actor: 'Kelechi Eze',
    role: 'Finance Reviewer',
    timestamp: '2025-05-17 14:10:00',
    department: 'Finance',
    recordType: 'Expense',
    recordId: 'EXP-2025-039',
    action: 'Approve Expense',
    previousStatus: 'Pending Review',
    newStatus: 'Approved',
    comment: 'Verified receipt and approved ₦180,000 for Spa essential oils.'
  },
  {
    id: 'aud-004',
    actor: 'Tunde Bakare',
    role: 'Facilities Reviewer',
    timestamp: '2025-05-17 08:30:20',
    department: 'Facilities',
    recordType: 'Inventory',
    recordId: 'inv-5',
    action: 'Record Stock Movement',
    comment: 'Dispensed 4 sanitizing wipe rolls for gym floor sanitation.'
  },
  {
    id: 'aud-005',
    actor: 'Amaka Obi',
    role: 'Org Admin',
    timestamp: '2025-05-16 16:00:00',
    department: 'Administration',
    recordType: 'Report',
    recordId: 'rep-2025-05-18-fit',
    action: 'Review Department Report',
    previousStatus: 'Submitted',
    newStatus: 'Approved',
    comment: 'Signed off daily gym operations report.'
  }
];
