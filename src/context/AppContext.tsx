import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Role,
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
  RequestStatus,
  Expense,
  Deliverable,
  InventoryItem,
  InventoryMovement,
  DepartmentReport,
  NotificationItem,
  AuditEvent,
  StaffClockRecord
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_DEPARTMENTS,
  INITIAL_PLANS,
  INITIAL_MEMBERS,
  INITIAL_CYCLES,
  INITIAL_ATTENDANCE,
  INITIAL_WORKOUTS,
  INITIAL_METRICS,
  INITIAL_ACHIEVEMENTS,
  INITIAL_REQUESTS,
  INITIAL_EXPENSES,
  INITIAL_DELIVERABLES,
  INITIAL_INVENTORY,
  INITIAL_MOVEMENTS,
  INITIAL_REPORTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_AUDIT_EVENTS,
  INITIAL_STAFF_CLOCK,
  ROLE_DEFAULT_PAGES
} from '../data/seedData';
import { verifyAndDecryptToken } from '../utils/qrSecurity';
import confetti from 'canvas-confetti';

interface ClockPunchResult {
  success: boolean;
  entityType?: 'client' | 'staff';
  action?: 'clock-in' | 'clock-out';
  name?: string;
  code?: string;
  message: string;
}

interface AppContextType {
  currentUser: UserProfile;
  users: UserProfile[];
  members: Member[];
  plans: MembershipPlan[];
  cycles: MembershipCycle[];
  attendance: AttendanceRecord[];
  staffClockHistory: StaffClockRecord[];
  workouts: WorkoutSession[];
  metrics: FitnessMetric[];
  achievements: Achievement[];
  departments: Department[];
  requests: OperationalRequest[];
  expenses: Expense[];
  deliverables: Deliverable[];
  inventory: InventoryItem[];
  movements: InventoryMovement[];
  reports: DepartmentReport[];
  notifications: NotificationItem[];
  auditLogs: AuditEvent[];

  // Navigation
  activeView: string;
  setActiveView: (view: string) => void;
  selectedMemberId: string | null;
  setSelectedMemberId: (id: string | null) => void;
  isQuickActionModalOpen: boolean;
  setIsQuickActionModalOpen: (open: boolean) => void;
  isCheckInOutModalOpen: boolean;
  setIsCheckInOutModalOpen: (open: boolean) => void;
  isStaffQrModalOpen: boolean;
  setIsStaffQrModalOpen: (open: boolean) => void;
  isMobileAppSimulatorOpen: boolean;
  setIsMobileAppSimulatorOpen: (open: boolean) => void;
  isMobileNavOpen: boolean;
  setIsMobileNavOpen: (open: boolean) => void;

  // Actions
  switchRole: (role: Role) => void;
  loginUser: (input: { name: string; email: string; role: Role; password?: string }) => { user: UserProfile; landingView: string };
  hasPageAccess: (pageId: string) => boolean;
  updateUserRoleAndPages: (userId: string, role: Role, assignedPages: string[]) => void;
  createStaffUser: (data: { name: string; email: string; role: Role; departmentName?: string; assignedPages?: string[] }) => UserProfile;
  checkInMember: (memberId: string) => { success: boolean; message: string; member?: Member };
  checkOutMember: (memberId: string) => { success: boolean; message: string; duration?: number };
  toggleStaffClock: (userId: string, method?: 'QR' | 'PIN') => ClockPunchResult;
  clockInOutByPinOrQr: (codeOrPin: string) => ClockPunchResult;
  registerMember: (data: Partial<Member> & { planId: string; pin?: string }) => Member;
  renewMembership: (memberId: string, planId: string, discount?: number, notes?: string) => void;
  createRequest: (req: Omit<OperationalRequest, 'id' | 'createdAt' | 'comments' | 'status'>) => OperationalRequest;
  updateRequestStatus: (requestId: string, status: RequestStatus, comment?: string) => void;
  submitExpense: (expense: Omit<Expense, 'id' | 'status' | 'submittedBy'> & { submittedBy?: string }) => Expense;
  approveExpense: (expenseId: string) => void;
  rejectExpense: (expenseId: string, reason: string) => void;
  settleExpense: (expenseId: string) => void;
  updateDeliverableProgress: (id: string, progress: number, status?: Deliverable['status']) => void;
  recordInventoryMovement: (itemId: string, type: InventoryMovement['type'], qty: number, reason: string) => void;
  submitDepartmentReport: (report: Omit<DepartmentReport, 'id' | 'submissionDate' | 'status'>) => void;
  reviewDepartmentReport: (reportId: string, status: 'Approved' | 'Returned', feedback?: string) => void;
  publishOfficialCircular: (title: string, message: string, type?: NotificationItem['type']) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  resetDemoData: () => void;

  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'takehealth_fitdesk_state_v2';
const THEME_STORAGE_KEY = 'takehealth_theme_mode';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme) return savedTheme === 'dark';
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      if (isDarkMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem(THEME_STORAGE_KEY, 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem(THEME_STORAGE_KEY, 'light');
      }
    } catch (e) {
      console.error('Error saving theme', e);
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  // Try loading from localStorage or use initial seed
  const [hasLoaded, setHasLoaded] = useState(false);

  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_USERS[0]);
  const [users, setUsers] = useState<UserProfile[]>(INITIAL_USERS);
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [plans, setPlans] = useState<MembershipPlan[]>(INITIAL_PLANS);
  const [cycles, setCycles] = useState<MembershipCycle[]>(INITIAL_CYCLES);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE);
  const [staffClockHistory, setStaffClockHistory] = useState<StaffClockRecord[]>(INITIAL_STAFF_CLOCK);
  const [workouts, setWorkouts] = useState<WorkoutSession[]>(INITIAL_WORKOUTS);
  const [metrics, setMetrics] = useState<FitnessMetric[]>(INITIAL_METRICS);
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [departments, setDepartments] = useState<Department[]>(INITIAL_DEPARTMENTS);
  const [requests, setRequests] = useState<OperationalRequest[]>(INITIAL_REQUESTS);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [deliverables, setDeliverables] = useState<Deliverable[]>(INITIAL_DELIVERABLES);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [movements, setMovements] = useState<InventoryMovement[]>(INITIAL_MOVEMENTS);
  const [reports, setReports] = useState<DepartmentReport[]>(INITIAL_REPORTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState<AuditEvent[]>(INITIAL_AUDIT_EVENTS);

  // UI state
  const [activeView, setActiveView] = useState<string>('onboarding');
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [isQuickActionModalOpen, setIsQuickActionModalOpen] = useState(false);
  const [isCheckInOutModalOpen, setIsCheckInOutModalOpen] = useState(false);
  const [isStaffQrModalOpen, setIsStaffQrModalOpen] = useState(false);
  const [isMobileAppSimulatorOpen, setIsMobileAppSimulatorOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Load from local storage once on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.users) setUsers(parsed.users);
        if (parsed.members) setMembers(parsed.members);
        if (parsed.plans) setPlans(parsed.plans);
        if (parsed.cycles) setCycles(parsed.cycles);
        if (parsed.attendance) setAttendance(parsed.attendance);
        if (parsed.staffClockHistory) setStaffClockHistory(parsed.staffClockHistory);
        if (parsed.requests) setRequests(parsed.requests);
        if (parsed.expenses) setExpenses(parsed.expenses);
        if (parsed.deliverables) setDeliverables(parsed.deliverables);
        if (parsed.inventory) setInventory(parsed.inventory);
        if (parsed.movements) setMovements(parsed.movements);
        if (parsed.reports) setReports(parsed.reports);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.auditLogs) setAuditLogs(parsed.auditLogs);
      }
    } catch (e) {
      console.error('Error loading saved state', e);
    }
    setHasLoaded(true);
  }, []);

  // Save to local storage on changes
  useEffect(() => {
    if (!hasLoaded) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          users,
          members,
          plans,
          cycles,
          attendance,
          staffClockHistory,
          requests,
          expenses,
          deliverables,
          inventory,
          movements,
          reports,
          notifications,
          auditLogs
        })
      );
    } catch (e) {
      console.error('Error saving state', e);
    }
  }, [
    hasLoaded,
    users,
    members,
    plans,
    cycles,
    attendance,
    staffClockHistory,
    requests,
    expenses,
    deliverables,
    inventory,
    movements,
    reports,
    notifications,
    auditLogs
  ]);

  const getDefaultLandingView = (role: Role, allowedPages?: string[]): string => {
    const preferredOrder: Record<Role, string> = {
      super_admin: 'dashboard',
      org_admin: 'dashboard',
      gym_admin: 'dashboard',
      receptionist: 'reception',
      trainer: 'trainers',
      member: 'client-portal',
      dept_lead: 'departments',
      dept_staff: 'deliverables',
      finance_reviewer: 'expenses',
      procurement_reviewer: 'requests',
      facilities_reviewer: 'requests'
    };
    const ideal = preferredOrder[role] || 'dashboard';
    if (!allowedPages || allowedPages.length === 0) return ideal;
    if (allowedPages.includes(ideal)) return ideal;
    return allowedPages[0] || ideal;
  };

  // Switch role and update view appropriately
  const switchRole = (role: Role) => {
    const userMatch = users.find(u => u.role === role);
    const activeProfile: UserProfile = userMatch || {
      id: `user-${role}`,
      name: role.replace('_', ' ').toUpperCase(),
      email: `${role}@takehealth.ng`,
      role,
      staffCode: `THS-${Math.floor(110 + Math.random() * 890)}`,
      pin: String(Math.floor(1000 + Math.random() * 8999)),
      assignedPages: ROLE_DEFAULT_PAGES[role] || ['dashboard']
    };
    setCurrentUser(activeProfile);

    if (role === 'member') {
      const linked = members.find(m => m.memberNumber === activeProfile.memberId || m.email.toLowerCase() === activeProfile.email.toLowerCase());
      setSelectedMemberId(linked?.id || 'mem-victor');
    }
    setActiveView(getDefaultLandingView(role, activeProfile.assignedPages));
  };

  // Explicit login with Name, Email, Role, Password
  const loginUser = (input: { name: string; email: string; role: Role; password?: string }) => {
    const cleanEmail = input.email.trim().toLowerCase();
    const cleanName = input.name.trim() || 'TakeHealth User';

    // Match existing user by email first, or fall back to matching role defaults
    let existing = users.find(u => u.email.toLowerCase() === cleanEmail);

    if (!existing) {
      const roleTemplate = users.find(u => u.role === input.role);
      const matchedMember = members.find(
        m => m.email.toLowerCase() === cleanEmail || m.fullName.toLowerCase() === cleanName.toLowerCase()
      );
      const randomPin = String(Math.floor(1000 + Math.random() * 8999));
      const newCode = `THS-${Math.floor(200 + Math.random() * 799)}`;

      existing = {
        id: `user-${Date.now()}`,
        name: cleanName,
        email: input.email.trim() || `${cleanName.toLowerCase().replace(/\s+/g, '.')}@takehealth.ng`,
        role: input.role,
        departmentName: roleTemplate?.departmentName || (input.role === 'member' ? undefined : 'Operations'),
        avatarUrl: matchedMember?.profilePhoto || roleTemplate?.avatarUrl,
        memberId: matchedMember?.memberNumber,
        staffCode: input.role === 'member' ? undefined : newCode,
        pin: matchedMember?.pin || randomPin,
        staffQrValue: input.role === 'member' ? undefined : `TH-FITDESK:STAFF:${newCode}:${cleanName.toUpperCase().replace(/\s+/g, '_')}`,
        assignedPages: ROLE_DEFAULT_PAGES[input.role] || ['dashboard']
      };
      setUsers(prev => [existing!, ...prev]);
    } else {
      // Update name/role if user logged in with an updated name or switched role in dropdown
      const updatedRole = input.role;
      const updatedPages =
        existing.role === updatedRole && existing.assignedPages
          ? existing.assignedPages
          : ROLE_DEFAULT_PAGES[updatedRole];
      existing = {
        ...existing,
        name: cleanName || existing.name,
        role: updatedRole,
        assignedPages: updatedPages
      };
      setUsers(prev => prev.map(u => (u.id === existing!.id ? existing! : u)));
    }

    setCurrentUser(existing);

    if (existing.role === 'member') {
      const linked = members.find(
        m => m.memberNumber === existing!.memberId || m.email.toLowerCase() === existing!.email.toLowerCase()
      );
      setSelectedMemberId(linked?.id || 'mem-victor');
    }

    const landingView = getDefaultLandingView(existing.role, existing.assignedPages);
    setActiveView(landingView);
    return { user: existing, landingView };
  };

  // Super Admin dynamic page access check
  const hasPageAccess = (pageId: string): boolean => {
    if (currentUser.role === 'super_admin') return true;
    const assigned = currentUser.assignedPages ?? ROLE_DEFAULT_PAGES[currentUser.role] ?? [];
    // Always allow viewing client/qr-checkin when logged in or when explicitly assigned
    if (pageId === 'notifications' || pageId === 'onboarding' || pageId === 'login') return true;
    return assigned.includes(pageId);
  };

  const updateUserRoleAndPages = (userId: string, role: Role, assignedPages: string[]) => {
    setUsers(prev =>
      prev.map(u => {
        if (u.id === userId) {
          const updated = { ...u, role, assignedPages };
          if (currentUser.id === userId) {
            setCurrentUser(updated);
          }
          return updated;
        }
        return u;
      })
    );
    const target = users.find(u => u.id === userId);
    addAuditEvent(
      'UserAccess',
      userId,
      'Update Role & Page Access',
      `Super Admin assigned role "${role}" and ${assignedPages.length} pages to ${target?.name || userId}.`
    );
    addNotification(
      'Permissions Updated',
      `${target?.name || 'User'} access updated (${assignedPages.length} active pages).`,
      'info'
    );
  };

  const createStaffUser = (data: {
    name: string;
    email: string;
    role: Role;
    departmentName?: string;
    assignedPages?: string[];
  }): UserProfile => {
    const code = `THS-${Math.floor(110 + users.length + Math.random() * 80)}`;
    const pin = String(Math.floor(1000 + Math.random() * 8999));
    const newUser: UserProfile = {
      id: `user-${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role,
      departmentName: data.departmentName || 'Operations',
      staffCode: code,
      pin,
      staffQrValue: `TH-FITDESK:STAFF:${code}:${data.name.toUpperCase().replace(/\s+/g, '_')}`,
      isCurrentlyClockedIn: false,
      assignedPages: data.assignedPages || ROLE_DEFAULT_PAGES[data.role] || ['dashboard'],
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'
    };
    setUsers(prev => [newUser, ...prev]);
    addAuditEvent('UserAccess', newUser.id, 'Create Staff Account', `Created ${data.name} (${data.role}) with Staff Code ${code} & PIN ${pin}.`);
    addNotification('Staff Account Created', `${data.name} assigned as ${data.role.replace('_', ' ')} (${code}).`, 'success');
    return newUser;
  };

  const addAuditEvent = (
    recordType: AuditEvent['recordType'],
    recordId: string,
    action: string,
    comment: string,
    prev?: string,
    next?: string
  ) => {
    const now = new Date();
    const timeStr = `${now.toISOString().split('T')[0]} ${now.toLocaleTimeString()}`;
    const newEvent: AuditEvent = {
      id: `aud-${Date.now()}`,
      actor: currentUser.name,
      role: currentUser.role,
      timestamp: timeStr,
      department: currentUser.departmentName || 'Operations',
      recordType,
      recordId,
      action,
      previousStatus: prev,
      newStatus: next,
      comment
    };
    setAuditLogs(prevLogs => [newEvent, ...prevLogs]);
  };

  const addNotification = (title: string, message: string, type: NotificationItem['type'] = 'info') => {
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // CHECK IN MEMBER
  const checkInMember = (memberId: string) => {
    const member = members.find(m => m.id === memberId || m.memberNumber === memberId);
    if (!member) {
      return { success: false, message: 'Member not found. Please verify Member ID or QR code.' };
    }

    if (member.status === 'Expired') {
      return {
        success: false,
        message: `Membership Expired. Cycle ended. Please renew at reception.`
      };
    }

    if (member.isCurrentlyCheckedIn) {
      return {
        success: false,
        message: `${member.fullName} is already checked in since ${member.lastCheckInTime}.`
      };
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dateStr = now.toISOString().split('T')[0];

    // Update member
    const updatedMembers = members.map(m => {
      if (m.id === member.id) {
        return {
          ...m,
          isCurrentlyCheckedIn: true,
          lastCheckInTime: timeStr,
          workoutStreak: m.workoutStreak + 1
        };
      }
      return m;
    });
    setMembers(updatedMembers);

    // Create attendance record
    const newAttendance: AttendanceRecord = {
      id: `att-${Date.now()}`,
      memberId: member.id,
      memberName: member.fullName,
      memberNumber: member.memberNumber,
      date: dateStr,
      checkInTime: timeStr,
      status: 'present',
      trainerName: member.trainerName || 'Self-Guided',
      workoutType: 'Floor Workout'
    };
    setAttendance(prev => [newAttendance, ...prev]);

    // Audit and notif
    addAuditEvent('Attendance', newAttendance.id, 'Check-In', `${member.fullName} checked in via QR scanner.`, 'Away', 'Present');
    addNotification('Member Checked In', `${member.fullName} (${member.memberNumber}) has started workout session.`, 'success');

    // Confetti celebration
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#8CE024', '#15803D', '#3B82F6']
      });
    } catch {
      // ignore
    }

    return { success: true, message: `Welcome ${member.fullName}! Check-in confirmed at ${timeStr}.`, member };
  };

  // CHECK OUT MEMBER
  const checkOutMember = (memberId: string) => {
    const member = members.find(m => m.id === memberId || m.memberNumber === memberId);
    if (!member) {
      return { success: false, message: 'Member not found.' };
    }

    if (!member.isCurrentlyCheckedIn) {
      return {
        success: false,
        message: `${member.fullName} does not have an active open check-in session.`
      };
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const duration = Math.floor(Math.random() * 45) + 45; // 45-90 mins typical workout

    const updatedMembers = members.map(m => {
      if (m.id === member.id) {
        return {
          ...m,
          isCurrentlyCheckedIn: false,
          lastCheckOutTime: timeStr
        };
      }
      return m;
    });
    setMembers(updatedMembers);

    // Update active attendance record
    setAttendance(prev =>
      prev.map(a => {
        if (a.memberId === member.id && !a.checkOutTime) {
          return {
            ...a,
            checkOutTime: timeStr,
            durationMinutes: duration,
            caloriesBurned: Math.floor(duration * 6.5)
          };
        }
        return a;
      })
    );

    addAuditEvent('Attendance', member.id, 'Check-Out', `${member.fullName} checked out. Completed ${duration} mins session.`, 'Present', 'Completed');
    addNotification('Member Checked Out', `${member.fullName} finished their training (${duration} mins).`, 'info');

    return {
      success: true,
      message: `Checked out successfully! Great session of ${duration} minutes.`,
      duration
    };
  };

  // STAFF CLOCK IN / CLOCK OUT
  const toggleStaffClock = (userId: string, method: 'QR' | 'PIN' = 'QR'): ClockPunchResult => {
    const staff = users.find(u => u.id === userId || u.staffCode === userId);
    if (!staff) {
      return { success: false, message: 'Staff member not found.' };
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dateStr = now.toISOString().split('T')[0];

    if (staff.isCurrentlyClockedIn) {
      const duration = Math.floor(Math.random() * 120) + 240;
      setUsers(prev =>
        prev.map(u =>
          u.id === staff.id
            ? { ...u, isCurrentlyClockedIn: false, lastClockOutTime: timeStr }
            : u
        )
      );
      if (currentUser.id === staff.id) {
        setCurrentUser(prev => ({ ...prev, isCurrentlyClockedIn: false, lastClockOutTime: timeStr }));
      }
      setStaffClockHistory(prev =>
        prev.map(rec =>
          rec.userId === staff.id && !rec.clockOutTime
            ? { ...rec, clockOutTime: timeStr, durationMinutes: duration }
            : rec
        )
      );
      addAuditEvent('StaffClock', staff.id, 'Staff Clock-Out', `${staff.name} (${staff.staffCode}) clocked out via ${method}.`);
      addNotification('Staff Clocked Out', `${staff.name} clocked out at ${timeStr}.`, 'info');
      return {
        success: true,
        entityType: 'staff',
        action: 'clock-out',
        name: staff.name,
        code: staff.staffCode,
        message: `${staff.name} (${staff.staffCode}) clocked OUT at ${timeStr}. Shift logged.`
      };
    } else {
      const newClock: StaffClockRecord = {
        id: `stf-clk-${Date.now()}`,
        userId: staff.id,
        userName: staff.name,
        staffCode: staff.staffCode || 'THS-STAFF',
        role: staff.role,
        date: dateStr,
        clockInTime: timeStr,
        method
      };
      setUsers(prev =>
        prev.map(u =>
          u.id === staff.id
            ? { ...u, isCurrentlyClockedIn: true, lastClockInTime: timeStr }
            : u
        )
      );
      if (currentUser.id === staff.id) {
        setCurrentUser(prev => ({ ...prev, isCurrentlyClockedIn: true, lastClockInTime: timeStr }));
      }
      setStaffClockHistory(prev => [newClock, ...prev]);
      addAuditEvent('StaffClock', staff.id, 'Staff Clock-In', `${staff.name} (${staff.staffCode}) clocked in via ${method}.`);
      addNotification('Staff Clocked In', `${staff.name} started shift at ${timeStr}.`, 'success');
      try {
        confetti({ particleCount: 45, spread: 55, origin: { y: 0.7 }, colors: ['#8CE024', '#086938'] });
      } catch {}
      return {
        success: true,
        entityType: 'staff',
        action: 'clock-in',
        name: staff.name,
        code: staff.staffCode,
        message: `Welcome ${staff.name}! Staff Clock-In confirmed at ${timeStr}.`
      };
    }
  };

  // UNIFIED CLOCK IN / OUT BY PIN, ID OR QR TOKEN (Clients & Staff)
  const clockInOutByPinOrQr = (codeOrPin: string): ClockPunchResult => {
    const query = codeOrPin.trim();
    if (!query) {
      return { success: false, message: 'Please enter a Member/Staff ID, 4-digit PIN, or scan QR code.' };
    }

    // 1. Check encrypted member QR URL/token
    let token = query;
    if (token.includes('token=')) {
      const match = token.match(/token=([a-zA-Z0-9_-]+)/);
      if (match && match[1]) token = match[1];
    }
    const decrypted = verifyAndDecryptToken(token);
    if (decrypted.valid && decrypted.payload) {
      const m = members.find(
        mem => mem.id === decrypted.payload?.memberId || mem.memberNumber === decrypted.payload?.memberNumber
      );
      if (m) {
        if (m.isCurrentlyCheckedIn) {
          const res = checkOutMember(m.id);
          return {
            success: res.success,
            entityType: 'client',
            action: 'clock-out',
            name: m.fullName,
            code: m.memberNumber,
            message: res.message
          };
        }
        const res = checkInMember(m.id);
        return {
          success: res.success,
          entityType: 'client',
          action: 'clock-in',
          name: m.fullName,
          code: m.memberNumber,
          message: res.message
        };
      }
    }

    // 2. Check Staff by staffCode, staffQrValue, PIN, or name
    const staffMatch = users.find(
      u =>
        u.role !== 'member' &&
        ((u.staffCode && u.staffCode.toLowerCase() === query.toLowerCase()) ||
          (u.pin && u.pin === query) ||
          (u.staffQrValue && u.staffQrValue.toLowerCase() === query.toLowerCase()) ||
          u.name.toLowerCase() === query.toLowerCase())
    );
    if (staffMatch) {
      return toggleStaffClock(staffMatch.id, /^\d{4}$/.test(query) ? 'PIN' : 'QR');
    }

    // 3. Check Member by memberNumber, PIN, qrCodeValue, or name
    const memberMatch = members.find(
      m =>
        m.memberNumber.toLowerCase() === query.toLowerCase() ||
        (m.pin && m.pin === query) ||
        m.qrCodeValue.toLowerCase() === query.toLowerCase() ||
        m.fullName.toLowerCase() === query.toLowerCase()
    );
    if (memberMatch) {
      if (memberMatch.isCurrentlyCheckedIn) {
        const res = checkOutMember(memberMatch.id);
        return {
          success: res.success,
          entityType: 'client',
          action: 'clock-out',
          name: memberMatch.fullName,
          code: memberMatch.memberNumber,
          message: res.message
        };
      }
      const res = checkInMember(memberMatch.id);
      return {
        success: res.success,
        entityType: 'client',
        action: 'clock-in',
        name: memberMatch.fullName,
        code: memberMatch.memberNumber,
        message: res.message
      };
    }

    return {
      success: false,
      message: `No matching Client or Staff record found for "${query}". Try Member ID (THF10023), Staff Code (THS-104), or 4-digit PIN (4829 / 1040).`
    };
  };

  // REGISTER NEW MEMBER + AUTO-PROVISION CLIENT PORTAL ACCOUNT & QR PIN
  const registerMember = (data: Partial<Member> & { planId: string; pin?: string }): Member => {
    const count = members.length + 1;
    const memberNumber = `THF${10020 + count}`;
    const plan = plans.find(p => p.id === data.planId) || plans[0];
    const today = new Date();
    const renewalDate = new Date();
    renewalDate.setDate(today.getDate() + plan.cycleDays);
    const clientPin = data.pin || String(Math.floor(1000 + Math.random() * 8999));

    const newMember: Member = {
      id: `mem-${Date.now()}`,
      memberNumber,
      fullName: data.fullName || 'New Member',
      email: data.email || `${memberNumber.toLowerCase()}@client.takehealth.ng`,
      phone: data.phone || '+234 800 000 0000',
      gender: data.gender || 'Male',
      dob: data.dob || '1995-01-01',
      bloodGroup: data.bloodGroup || 'O+',
      height: data.height || '5ft 10in',
      currentWeight: data.currentWeight || 75,
      targetWeight: data.targetWeight || 70,
      bodyFat: data.bodyFat ?? 18.5,
      muscleMass: data.muscleMass ?? 36.2,
      bmi: data.bmi ?? 23.4,
      restingHeartRate: data.restingHeartRate ?? 65,
      pin: clientPin,
      profilePhoto: data.profilePhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
      address: data.address || 'Lekki, Lagos',
      emergencyContact: data.emergencyContact || {
        name: 'Family Contact',
        relationship: 'Guardian',
        phone: '+234 800 123 4567'
      },
      currentPlanId: plan.id,
      currentPlanName: plan.name,
      status: 'Active',
      trainerId: data.trainerId || currentUser.id,
      trainerName: data.trainerName || currentUser.name,
      joinedDate: today.toISOString().split('T')[0],
      nextRenewalDate: renewalDate.toISOString().split('T')[0],
      daysRemaining: plan.cycleDays,
      workoutStreak: 0,
      monthlyAttendanceRate: 100,
      qrCodeValue: `TH-FITDESK:MEMBER:${memberNumber}:${(data.fullName || 'MEMBER').toUpperCase().replace(/\s+/g, '_')}:${renewalDate.toISOString().split('T')[0]}`,
      isCurrentlyCheckedIn: false,
      fitnessGoal: data.fitnessGoal || 'General Fitness & Health',
      allergies: data.allergies || 'None'
    };

    setMembers(prev => [newMember, ...prev]);

    // Auto-create Client Portal Login Account
    const clientPortalAccount: UserProfile = {
      id: `user-client-${Date.now()}`,
      name: newMember.fullName,
      email: newMember.email,
      role: 'member',
      memberId: newMember.memberNumber,
      pin: clientPin,
      avatarUrl: newMember.profilePhoto,
      assignedPages: ROLE_DEFAULT_PAGES.member
    };
    setUsers(prev => [clientPortalAccount, ...prev]);

    // Create Cycle #1 (Historical integrity: never overwritten!)
    const cycle1: MembershipCycle = {
      id: `cyc-${Date.now()}`,
      memberId: newMember.id,
      cycleNumber: 1,
      planId: plan.id,
      planName: plan.name,
      startDate: today.toISOString().split('T')[0],
      endDate: renewalDate.toISOString().split('T')[0],
      amountPaid: plan.price,
      discount: 0,
      trainerId: newMember.trainerId,
      trainerName: newMember.trainerName,
      attendanceDays: 0,
      totalCycleDays: plan.cycleDays,
      startingWeight: newMember.currentWeight,
      status: 'active',
      notes: 'Initial registration onboarding cycle.',
      createdAt: new Date().toISOString()
    };
    setCycles(prev => [cycle1, ...prev]);

    addAuditEvent('Member', newMember.id, 'Register Client & Create Portal', `Created ${newMember.fullName} (${memberNumber}, PIN: ${clientPin}) with Client Portal access.`);
    addNotification('Client Portal Created', `${newMember.fullName} enrolled on ${plan.name} with personalised QR & PIN (${clientPin}).`, 'success');

    return newMember;
  };

  // RENEW MEMBERSHIP (Creates NEXT cycle, preserving all prior cycles!)
  const renewMembership = (memberId: string, planId: string, discount = 0, notes = '') => {
    const member = members.find(m => m.id === memberId);
    const plan = plans.find(p => p.id === planId) || plans[0];
    if (!member) return;

    const memberCycles = cycles.filter(c => c.memberId === memberId);
    const nextCycleNumber = memberCycles.length + 1;

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + plan.cycleDays);

    const newCycle: MembershipCycle = {
      id: `cyc-${Date.now()}`,
      memberId: member.id,
      cycleNumber: nextCycleNumber,
      planId: plan.id,
      planName: plan.name,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      amountPaid: Math.max(0, plan.price - discount),
      discount,
      trainerId: member.trainerId,
      trainerName: member.trainerName,
      attendanceDays: 0,
      totalCycleDays: plan.cycleDays,
      startingWeight: member.currentWeight,
      status: 'active',
      notes: notes || `Cycle ${nextCycleNumber} renewed on ${plan.name}.`,
      createdAt: new Date().toISOString()
    };

    // Close earlier active cycle
    const updatedCycles = cycles.map(c => {
      if (c.memberId === memberId && c.status === 'active') {
        return { ...c, status: 'completed' as const, endingWeight: member.currentWeight };
      }
      return c;
    });
    setCycles([newCycle, ...updatedCycles]);

    // Update member record
    setMembers(prev =>
      prev.map(m => {
        if (m.id === memberId) {
          return {
            ...m,
            currentPlanId: plan.id,
            currentPlanName: plan.name,
            status: 'Active',
            daysRemaining: plan.cycleDays,
            nextRenewalDate: endDate.toISOString().split('T')[0]
          };
        }
        return m;
      })
    );

    addAuditEvent('Member', member.id, 'Renew Membership', `Renewed ${member.fullName} for Cycle ${nextCycleNumber} on ${plan.name}. Payment: ₦${(plan.price - discount).toLocaleString()}`);
    addNotification('Membership Renewed', `${member.fullName} renewed for 28 days on ${plan.name}.`, 'success');

    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#8CE024', '#22C55E', '#F59E0B']
      });
    } catch {
      // ignore
    }
  };

  // OPERATIONS: Create Request
  const createRequest = (req: Omit<OperationalRequest, 'id' | 'createdAt' | 'comments' | 'status'>) => {
    const id = `REQ-2025-${Math.floor(100 + Math.random() * 900)}`;
    const newReq: OperationalRequest = {
      ...req,
      id,
      status: 'Submitted',
      createdAt: new Date().toISOString(),
      comments: [
        {
          id: `c-${Date.now()}`,
          author: currentUser.name,
          role: currentUser.role,
          message: `Created request for ${req.title}. Reason: ${req.businessReason}`,
          timestamp: new Date().toLocaleDateString()
        }
      ]
    };
    setRequests(prev => [newReq, ...prev]);
    addAuditEvent('Request', id, 'Submit Request', `New ${req.type} request created by ${currentUser.name} for ${req.departmentName}.`);
    addNotification('New Operational Request', `${req.title} submitted by ${currentUser.name}.`, 'info');
    return newReq;
  };

  // OPERATIONS: Update Request Status
  const updateRequestStatus = (requestId: string, status: RequestStatus, comment?: string) => {
    setRequests(prev =>
      prev.map(r => {
        if (r.id === requestId) {
          const updatedComments = [...r.comments];
          if (comment) {
            updatedComments.push({
              id: `c-${Date.now()}`,
              author: currentUser.name,
              role: currentUser.role,
              message: comment,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            });
          }
          return {
            ...r,
            status,
            comments: updatedComments
          };
        }
        return r;
      })
    );
    addAuditEvent('Request', requestId, `Status Update: ${status}`, comment || `Updated to ${status}`);
    addNotification('Request Status Changed', `Request ${requestId} is now ${status}.`, 'info');
  };

  // EXPENSES
  const submitExpense = (expense: Omit<Expense, 'id' | 'status' | 'submittedBy'> & { submittedBy?: string }) => {
    const id = `EXP-2025-${Math.floor(100 + Math.random() * 900)}`;
    const newExp: Expense = {
      ...expense,
      id,
      status: 'Pending Review',
      submittedBy: expense.submittedBy || currentUser.name
    };
    setExpenses(prev => [newExp, ...prev]);
    addAuditEvent('Expense', id, 'Submit Expense', `Submitted ₦${expense.amount.toLocaleString()} for ${expense.purpose}`);
    addNotification('Expense Awaiting Review', `₦${expense.amount.toLocaleString()} submitted by ${currentUser.name}.`, 'warning');
    return newExp;
  };

  const approveExpense = (expenseId: string) => {
    setExpenses(prev =>
      prev.map(e => (e.id === expenseId ? { ...e, status: 'Approved', reviewerName: currentUser.name } : e))
    );
    addAuditEvent('Expense', expenseId, 'Approve Expense', `Approved by ${currentUser.name}`);
    addNotification('Expense Approved', `Expense ${expenseId} was approved.`, 'success');
  };

  const rejectExpense = (expenseId: string, reason: string) => {
    setExpenses(prev =>
      prev.map(e =>
        e.id === expenseId ? { ...e, status: 'Rejected', reviewerName: currentUser.name, rejectionReason: reason } : e
      )
    );
    addAuditEvent('Expense', expenseId, 'Reject Expense', `Rejected by ${currentUser.name}. Reason: ${reason}`);
    addNotification('Expense Rejected', `Expense ${expenseId} was rejected.`, 'alert');
  };

  const settleExpense = (expenseId: string) => {
    const now = new Date().toISOString().split('T')[0];
    setExpenses(prev =>
      prev.map(e => (e.id === expenseId ? { ...e, status: 'Settled', settlementDate: now } : e))
    );
    addAuditEvent('Expense', expenseId, 'Settle Expense', `Settled and disbursed on ${now}`);
    addNotification('Expense Settled', `Disbursement completed for ${expenseId}.`, 'success');
  };

  // DELIVERABLES
  const updateDeliverableProgress = (id: string, progress: number, status?: Deliverable['status']) => {
    setDeliverables(prev =>
      prev.map(d => {
        if (d.id === id) {
          const determinedStatus = status || (progress === 100 ? 'Complete' : progress > 0 ? 'In Progress' : 'Not Started');
          return {
            ...d,
            progress,
            status: determinedStatus
          };
        }
        return d;
      })
    );
  };

  // INVENTORY MOVEMENTS (Movement-driven stock calculation)
  const recordInventoryMovement = (itemId: string, type: InventoryMovement['type'], qty: number, reason: string) => {
    const item = inventory.find(i => i.id === itemId);
    if (!item) return;

    const newQty = Math.max(0, item.quantity + qty);
    setInventory(prev =>
      prev.map(i => (i.id === itemId ? { ...i, quantity: newQty, lastUpdated: new Date().toISOString().split('T')[0] } : i))
    );

    const newMov: InventoryMovement = {
      id: `mov-${Date.now()}`,
      itemId,
      itemName: item.name,
      departmentName: item.departmentName,
      type,
      quantityChange: qty,
      newQuantity: newQty,
      reason,
      performedBy: currentUser.name,
      timestamp: `${new Date().toISOString().split('T')[0]} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    };
    setMovements(prev => [newMov, ...prev]);

    addAuditEvent('Inventory', itemId, `Inventory ${type}`, `${qty > 0 ? '+' : ''}${qty} ${item.unit}. New Stock: ${newQty}. Reason: ${reason}`);
    
    if (newQty <= item.minLevel) {
      addNotification('Low Stock Alert', `${item.name} is down to ${newQty} ${item.unit} (Below minimum of ${item.minLevel}).`, 'alert');
    }
  };

  // REPORTS
  const submitDepartmentReport = (report: Omit<DepartmentReport, 'id' | 'submissionDate' | 'status'>) => {
    const id = `rep-${Date.now()}`;
    const newRep: DepartmentReport = {
      ...report,
      id,
      submissionDate: new Date().toISOString().split('T')[0],
      status: 'Submitted'
    };
    setReports(prev => [newRep, ...prev]);
    addAuditEvent('Report', id, 'Submit Report', `${report.reportType} report for ${report.departmentName} submitted by ${report.submittedBy}.`);
    addNotification('Department Report Submitted', `${report.departmentName} submitted ${report.reportType} report.`, 'info');
  };

  const reviewDepartmentReport = (reportId: string, status: 'Approved' | 'Returned', feedback?: string) => {
    setReports(prev =>
      prev.map(r => (r.id === reportId ? { ...r, status, reviewedBy: currentUser.name, feedback } : r))
    );
    addAuditEvent('Report', reportId, `Review Report: ${status}`, feedback || `Report ${status}`);
    addNotification('Report Reviewed', `Report ${reportId} marked as ${status}.`, 'info');
  };

  const publishOfficialCircular = (
    title: string,
    message: string,
    type: NotificationItem['type'] = 'info'
  ) => {
    const newCircular: NotificationItem = {
      id: `notif-circular-${Date.now()}`,
      title: title.startsWith('Official Circular') ? title : `Official Circular: ${title}`,
      message,
      type,
      category: 'official_circular',
      senderName: `${currentUser.name} (${currentUser.role.replace('_', ' ')})`,
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newCircular, ...prev]);
    addAuditEvent('UserAccess', newCircular.id, 'Broadcast Official Circular', `Published circular: "${newCircular.title}"`);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUsers(INITIAL_USERS);
    setMembers(INITIAL_MEMBERS);
    setPlans(INITIAL_PLANS);
    setCycles(INITIAL_CYCLES);
    setAttendance(INITIAL_ATTENDANCE);
    setStaffClockHistory(INITIAL_STAFF_CLOCK);
    setRequests(INITIAL_REQUESTS);
    setExpenses(INITIAL_EXPENSES);
    setDeliverables(INITIAL_DELIVERABLES);
    setInventory(INITIAL_INVENTORY);
    setMovements(INITIAL_MOVEMENTS);
    setReports(INITIAL_REPORTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setAuditLogs(INITIAL_AUDIT_EVENTS);
    setCurrentUser(INITIAL_USERS[0]);
    setActiveView('dashboard');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        members,
        plans,
        cycles,
        attendance,
        staffClockHistory,
        workouts,
        metrics,
        achievements,
        departments,
        requests,
        expenses,
        deliverables,
        inventory,
        movements,
        reports,
        notifications,
        auditLogs,

        activeView,
        setActiveView,
        selectedMemberId,
        setSelectedMemberId,
        isQuickActionModalOpen,
        setIsQuickActionModalOpen,
        isCheckInOutModalOpen,
        setIsCheckInOutModalOpen,
        isStaffQrModalOpen,
        setIsStaffQrModalOpen,
        isMobileAppSimulatorOpen,
        setIsMobileAppSimulatorOpen,
        isMobileNavOpen,
        setIsMobileNavOpen,

        switchRole,
        loginUser,
        hasPageAccess,
        updateUserRoleAndPages,
        createStaffUser,
        checkInMember,
        checkOutMember,
        toggleStaffClock,
        clockInOutByPinOrQr,
        registerMember,
        renewMembership,
        createRequest,
        updateRequestStatus,
        submitExpense,
        approveExpense,
        rejectExpense,
        settleExpense,
        updateDeliverableProgress,
        recordInventoryMovement,
        submitDepartmentReport,
        reviewDepartmentReport,
        publishOfficialCircular,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        resetDemoData,

        isDarkMode,
        toggleDarkMode
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
