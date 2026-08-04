import { CourseData, ScheduleOption, SelectedCourseSchedule } from '../types';

export interface StoredEnrollment {
  id: string;
  studentCode: string;
  studentName: string;
  career: string;
  semester: string;
  date: string;       // e.g. "03/08/2026"
  time: string;       // e.g. "23:30"
  issuedAt: string;   // e.g. "03 de agosto de 2026, 23:30"
  selectedSchedules: {
    course: CourseData;
    schedule: ScheduleOption;
  }[];
  totalCredits: number;
  status: 'Matriculado' | 'Confirmada';
  transactionCode: string;
}

const KEY_SELECTED = 'faraday_selected_schedules';
const KEY_PROCESSED = 'faraday_processed_enrollment';
const KEY_ALL_ENROLLMENTS = 'faraday_all_enrollments';

// 1. Selected Schedules
export const getStoredSelectedSchedules = (): SelectedCourseSchedule[] => {
  try {
    const raw = localStorage.getItem(KEY_SELECTED);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveStoredSelectedSchedules = (schedules: SelectedCourseSchedule[]) => {
  try {
    localStorage.setItem(KEY_SELECTED, JSON.stringify(schedules));
    window.dispatchEvent(new Event('faraday-storage-change'));
  } catch (err) {
    console.error('Error saving selected schedules:', err);
  }
};

export const clearStoredSelectedSchedules = () => {
  try {
    localStorage.removeItem(KEY_SELECTED);
    window.dispatchEvent(new Event('faraday-storage-change'));
  } catch (err) {
    console.error('Error clearing selected schedules:', err);
  }
};

// 2. Processed Enrollment (Single Student)
export const getStoredProcessedEnrollment = (): StoredEnrollment | null => {
  try {
    const raw = localStorage.getItem(KEY_PROCESSED);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const saveStoredProcessedEnrollment = (enrollment: StoredEnrollment) => {
  try {
    localStorage.setItem(KEY_PROCESSED, JSON.stringify(enrollment));
    
    // Also save in all enrollments array for Docente
    const all = getStoredAllEnrollments();
    const existingIndex = all.findIndex((e) => e.studentCode === enrollment.studentCode);
    if (existingIndex >= 0) {
      all[existingIndex] = enrollment;
    } else {
      all.unshift(enrollment);
    }
    localStorage.setItem(KEY_ALL_ENROLLMENTS, JSON.stringify(all));

    window.dispatchEvent(new Event('faraday-storage-change'));
  } catch (err) {
    console.error('Error saving processed enrollment:', err);
  }
};

export const clearStoredProcessedEnrollment = (studentCode?: string) => {
  try {
    localStorage.removeItem(KEY_PROCESSED);
    const codeToRemove = studentCode || 'U23242981';
    const all = getStoredAllEnrollments();
    const filtered = all.filter((e) => e.studentCode !== codeToRemove);
    localStorage.setItem(KEY_ALL_ENROLLMENTS, JSON.stringify(filtered));

    window.dispatchEvent(new Event('faraday-storage-change'));
  } catch (err) {
    console.error('Error clearing processed enrollment:', err);
  }
};

// 3. All Enrollments (For Docente Panel)
export const getStoredAllEnrollments = (): StoredEnrollment[] => {
  try {
    const raw = localStorage.getItem(KEY_ALL_ENROLLMENTS);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
};
