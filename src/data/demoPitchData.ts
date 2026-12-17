import {
  Achievement,
  AttendanceRecord,
  AuditEvent,
  CoachProfile,
  Deliverable,
  Department,
  DepartmentReport,
  Expense,
  FitnessMetric,
  InventoryItem,
  InventoryMovement,
  Member,
  MembershipCycle,
  MembershipPlan,
  NotificationItem,
  OperationalRequest,
  StaffClockRecord,
  UserProfile,
  WorkoutSession
} from '../types';
import { DEFAULT_DEPARTMENTS, DEFAULT_PLANS, ROLE_DEFAULT_PAGES } from './seedData';
import { AFIT_STORAGE_KEY } from '../modules/AFitHealthIntegration/config';

export interface DemoPitchBundle {
  users: UserProfile[];
  coachProfiles: CoachProfile[];
  departments: Department[];
  plans: MembershipPlan[];
  members: Member[];
  cycles: MembershipCycle[];
  attendance: AttendanceRecord[];
  staffClockHistory: StaffClockRecord[];
  workouts: WorkoutSession[];
  metrics: FitnessMetric[];
  achievements: Achievement[];
  requests: OperationalRequest[];
  expenses: Expense[];
  deliverables: Deliverable[];
  inventory: InventoryItem[];
  movements: InventoryMovement[];
  reports: DepartmentReport[];
  notifications: NotificationItem[];
  auditLogs: AuditEvent[];
}

/**
 * Clean starting state with ZERO dummy client, attendance, financial, or AFit demo records.
 * Pre-configures only the Super Admin and each Department Staff Head (Coach, Dental Doctor,
 * Spa Lead, Nutritionist, Finance Head, Procurement Head, Facilities Head, Reception Lead)
 * plus standard TakeHealth department & membership plan structures.
 */
export function buildDemoPitchBundle(): DemoPitchBundle {
  const users: UserProfile[] = [
    {
      id: 'user-super-admin',
      name: 'Manager',
      email: 'ravoltng@gmail.com',
      role: 'super_admin',
      jobTitle: 'Super Admin & General Manager',
      departmentId: 'dept-admin',
      departmentName: 'Administration & HR',
      phone: '+234 803 100 0001',
      staffCode: 'THS-001',
      pin: '0001',
      staffQrValue: 'TH-FITDESK:STAFF:THS-001:MANAGER',
      isCurrentlyClockedIn: false,
      shiftStartTime: '08:00',
      assignedPages: ROLE_DEFAULT_PAGES.super_admin
    },
    {
      id: 'user-head-coach',
      name: 'Coach Tunde Bakare',
      email: 'coach.tunde@takehealthglobal.com',
      role: 'trainer',
      jobTitle: 'Head Coach & Personal Trainer',
      departmentId: 'dept-fitness',
      departmentName: 'Fitness & Wellness',
      phone: '+234 805 300 2222',
      staffCode: 'THS-002',
      pin: '2222',
      staffQrValue: 'TH-FITDESK:STAFF:THS-002:COACH_TUNDE_BAKARE',
      isCurrentlyClockedIn: false,
      shiftStartTime: '08:00',
      assignedPages: ROLE_DEFAULT_PAGES.trainer,
      coachTitle: 'Head Coach & Body Recomposition Specialist',
      experienceYears: 8,
      bio: 'NASM-certified strength and metabolic conditioning specialist guiding TakeHealth clients through structured assessments and AFit progress tracking.',
      philosophy: 'Consistency beats intensity. Every rep has a clinical purpose toward moving better and living fully.',
      certifications: ['NASM-CPT', 'Precision Nutrition L1', 'CPR / AED Certified', 'FMS Functional Movement'],
      specialties: ['Strength & Conditioning', 'Body Recomposition', 'AFit BIA Coaching', 'Posture & Mobility'],
      studioLocation: 'Studio A • TakeHealth Premium Plaza, Abuja',
      availableHours: 'Mon – Sat • 06:30 AM – 04:00 PM',
      languages: ['English', 'Yoruba', 'Pidgin']
    },
    {
      id: 'user-dental-doctor',
      name: 'Dr. Chisom Okonkwo',
      email: 'dental@takehealthglobal.com',
      role: 'dental_doctor',
      jobTitle: 'Lead Dental Doctor',
      departmentId: 'dept-dental',
      departmentName: 'Dental Clinic',
      phone: '+234 803 400 3333',
      staffCode: 'THS-003',
      pin: '3333',
      staffQrValue: 'TH-FITDESK:STAFF:THS-003:DR_CHISOM_OKONKWO',
      isCurrentlyClockedIn: false,
      shiftStartTime: '08:30',
      assignedPages: ROLE_DEFAULT_PAGES.dental_doctor
    },
    {
      id: 'user-spa-head',
      name: 'Amina Yusuf',
      email: 'spa@takehealthglobal.com',
      role: 'spa_specialist',
      jobTitle: 'Spa & Recovery Head',
      departmentId: 'dept-spa',
      departmentName: 'Spa & Recovery',
      phone: '+234 806 500 4444',
      staffCode: 'THS-004',
      pin: '4444',
      staffQrValue: 'TH-FITDESK:STAFF:THS-004:AMINA_YUSUF',
      isCurrentlyClockedIn: false,
      shiftStartTime: '08:30',
      assignedPages: ROLE_DEFAULT_PAGES.spa_specialist
    },
    {
      id: 'user-nutrition-head',
      name: 'Halima Sadiq',
      email: 'nutrition@takehealthglobal.com',
      role: 'nutritionist',
      jobTitle: 'Lead Nutritionist & Dietitian',
      departmentId: 'dept-nutrition',
      departmentName: 'Nutrition & Dietetics',
      phone: '+234 808 600 5555',
      staffCode: 'THS-005',
      pin: '5555',
      staffQrValue: 'TH-FITDESK:STAFF:THS-005:HALIMA_SADIQ',
      isCurrentlyClockedIn: false,
      shiftStartTime: '08:30',
      assignedPages: ROLE_DEFAULT_PAGES.nutritionist
    },
    {
      id: 'user-finance-head',
      name: 'Ngozi Eze',
      email: 'finance@takehealthglobal.com',
      role: 'finance_reviewer',
      jobTitle: 'Finance & Accounts Head',
      departmentId: 'dept-finance',
      departmentName: 'Finance & Accounts',
      phone: '+234 812 700 6666',
      staffCode: 'THS-006',
      pin: '6666',
      staffQrValue: 'TH-FITDESK:STAFF:THS-006:NGOZI_EZE',
      isCurrentlyClockedIn: false,
      shiftStartTime: '08:30',
      assignedPages: ROLE_DEFAULT_PAGES.finance_reviewer
    },
    {
      id: 'user-procurement-head',
      name: 'Ibrahim Danjuma',
      email: 'procurement@takehealthglobal.com',
      role: 'procurement_reviewer',
      jobTitle: 'Procurement & Logistics Head',
      departmentId: 'dept-procurement',
      departmentName: 'Procurement & Logistics',
      phone: '+234 814 800 7777',
      staffCode: 'THS-007',
      pin: '7777',
      staffQrValue: 'TH-FITDESK:STAFF:THS-007:IBRAHIM_DANJUMA',
      isCurrentlyClockedIn: false,
      shiftStartTime: '08:30',
      assignedPages: ROLE_DEFAULT_PAGES.procurement_reviewer
    },
    {
      id: 'user-facilities-head',
      name: 'Emeka Nwachukwu',
      email: 'facilities@takehealthglobal.com',
      role: 'facilities_reviewer',
      jobTitle: 'Facilities & Maintenance Head',
      departmentId: 'dept-facilities',
      departmentName: 'Facilities & Maintenance',
      phone: '+234 807 900 8888',
      staffCode: 'THS-008',
      pin: '8888',
      staffQrValue: 'TH-FITDESK:STAFF:THS-008:EMEKA_NWACHUKWU',
      isCurrentlyClockedIn: false,
      shiftStartTime: '08:00',
      assignedPages: ROLE_DEFAULT_PAGES.facilities_reviewer
    },
    {
      id: 'user-receptionist',
      name: 'Zainab Bello',
      email: 'reception@takehealthglobal.com',
      role: 'receptionist',
      jobTitle: 'Front Desk & Reception Lead',
      departmentId: 'dept-admin',
      departmentName: 'Administration & HR',
      phone: '+234 809 400 9999',
      staffCode: 'THS-009',
      pin: '9999',
      staffQrValue: 'TH-FITDESK:STAFF:THS-009:ZAINAB_BELLO',
      isCurrentlyClockedIn: false,
      shiftStartTime: '07:45',
      assignedPages: ROLE_DEFAULT_PAGES.receptionist
    }
  ];

  const coachProfiles: CoachProfile[] = users
    .filter(u => u.role === 'trainer')
    .map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      departmentName: u.departmentName,
      coachTitle: u.coachTitle || u.jobTitle,
      experienceYears: u.experienceYears,
      bio: u.bio,
      philosophy: u.philosophy,
      certifications: u.certifications,
      specialties: u.specialties,
      studioLocation: u.studioLocation,
      availableHours: u.availableHours,
      languages: u.languages,
      isActive: true
    }));

  const departments: Department[] = DEFAULT_DEPARTMENTS.map(d => {
    const deptHead = users.find(u => u.departmentId === d.id || u.departmentName === d.name);
    const deptStaffCount = users.filter(u => u.departmentId === d.id || u.departmentName === d.name).length;
    return {
      ...d,
      leadName: deptHead?.name || d.leadName,
      leadEmail: deptHead?.email || d.leadEmail,
      staffCount: deptStaffCount,
      openRequestsCount: 0,
      monthlyBudget: d.monthlyBudget,
      spentBudget: 0
    };
  });

  const plans: MembershipPlan[] = DEFAULT_PLANS.map(p => ({ ...p, memberCount: 0 }));

  return {
    users,
    coachProfiles,
    departments,
    plans,
    members: [],
    cycles: [],
    attendance: [],
    staffClockHistory: [],
    workouts: [],
    metrics: [],
    achievements: [],
    requests: [],
    expenses: [],
    deliverables: [],
    inventory: [],
    movements: [],
    reports: [],
    notifications: [],
    auditLogs: []
  };
}

/**
 * Clears any legacy demo AFit records so only real or newly created client syncs appear.
 */
export function seedDemoAFitStorageIfEmpty(): void {
  // Intentionally no dummy AFit records seeded in clean workspace mode.
}

export function clearLegacyDemoKeys(): void {
  try {
    localStorage.removeItem('takehealth_demo_pitch_v1');
    localStorage.removeItem(AFIT_STORAGE_KEY);
  } catch {
    // ignore
  }
}
