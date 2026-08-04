export type UserRole = 'alumna' | 'docente';

export interface User {
  id: string;
  name: string;
  code: string;
  username: string;
  role: UserRole;
  career?: string;
  avatar?: string;
  semester?: string;
  campus?: string;
}

export interface ScheduleOption {
  tab: 'Mañana' | 'Noche' | 'Virtual 24/7';
  section: string;
  timeSlot: string;
  teacher: string;
  modality: string;
}

export interface CourseData {
  id: string;
  code: string;
  name: string;
  weeklyHours?: string; // e.g., "4 hrs"
  credits: number;
  cycle: string | number; // e.g., "01", "02", "03" or 5
  type?: 'Obligatorio' | 'Electivo';
  teacher: string;
  
  // Optional extended fields for teacher panel mockData
  category?: string;
  section?: string;
  days?: string[];
  timeSlot?: string;
  startHour?: number;
  endHour?: number;
  dayIndexes?: number[];
  classroom?: string;
  campus?: string;
  totalCapacity?: number;
  availableSlots?: number;
  prerequisites?: string;
  description?: string;
}

// Alias for compatibility
export type Course = CourseData;

export interface StudentProgress {
  studentName?: string;
  studentCode?: string;
  career?: string;
  gpa: number;
  approvedCredits?: number;
  totalCredits?: number;
  totalCreditsRequired?: number;
  completedCredits?: number;
  currentSemesterCredits?: number;
  status?: string;
}

export interface SelectedCourseSchedule {
  courseId: string;
  schedule: ScheduleOption;
}

export interface EnrollmentVoucher {
  id: string;
  studentCode: string;
  studentName: string;
  career: string;
  semester: string;
  issuedAt: string;
  selectedSchedules: {
    course: CourseData;
    schedule: ScheduleOption;
  }[];
  totalCredits: number;
  status: 'Confirmada' | 'En Proceso' | 'Pendiente Pago';
  transactionCode: string;
}
