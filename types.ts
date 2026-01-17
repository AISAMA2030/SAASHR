
export interface SystemError {
  id: string;
  errorCode: string;
  message: string;
  category: 'Integration' | 'Database' | 'Security' | 'UI/UX' | 'AI-Core';
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Resolved' | 'Investigating' | 'Patched' | 'Open';
  timestamp: string;
  resolvedAt?: string;
  resolutionTime?: string; // e.g. "2h 15m"
  rootCause?: string;
  sourceIp?: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  status: 'نشط' | 'إجازة' | 'غير نشط';
  nationality: 'سعودي' | 'مقيم';
  idNumber: string;
  idExpiry: string;
  gosiRegistered: boolean;
  turnoverRisk: number; 
  performance: number; 
  avatar: string;
  salary: number;
  iban?: string;
  bankName?: string;
  joinDate: string;
  contractType: 'محدد المدة' | 'غير محدد المدة';
  gosiNumber?: string;
  phoneNumber?: string;
  email?: string;
}

export interface KPI {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: string;
  category: string;
}

export interface PerformanceReview {
  id: string;
  employeeName: string;
  rating: number;
  status: 'completed' | 'pending' | 'draft';
  date: string;
  feedback: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  ip: string;
  severity: 'low' | 'medium' | 'high';
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  featured: boolean;
  features: string[];
}

export interface DiscountCode {
  id: string;
  code: string;
  discount: number;
  usageCount: number;
  expiry: string;
  status: 'active' | 'expired';
}

export interface SystemReport {
  id: string;
  title: string;
  type: 'PDF' | 'EXCEL';
  category: 'HR' | 'Payroll' | 'Compliance';
  lastGenerated: string;
  status: 'ready' | 'processing' | 'scheduled';
}

export interface StatItem {
  label: string;
  value: string | number;
  change: string;
  isPositive: boolean;
  icon: any;
}

export interface DailyAttendance {
  date: string;
  present: number;
  absent: number;
  late: number;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  checkIn: string;
  checkOut: string;
  status: 'on-time' | 'late' | 'absent';
}
