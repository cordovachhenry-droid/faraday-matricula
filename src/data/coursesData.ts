import { CourseData, ScheduleOption } from '../types';

export const COURSES_DATA: CourseData[] = [
  {
    id: 'course-calc',
    code: 'MAT-101',
    name: 'Cálculo para la Toma de Decisiones',
    weeklyHours: '4 hrs',
    credits: 4,
    cycle: '01',
    type: 'Obligatorio',
    teacher: 'Henry Cordova',
  },
  {
    id: 'course-estatica',
    code: 'FIS-201',
    name: 'Estática',
    weeklyHours: '4 hrs',
    credits: 4,
    cycle: '02',
    type: 'Obligatorio',
    teacher: 'Henry Cordova',
  },
  {
    id: 'course-geomatica',
    code: 'GEO-301',
    name: 'Geomática',
    weeklyHours: '3 hrs',
    credits: 3,
    cycle: '03',
    type: 'Obligatorio',
    teacher: 'Henry Cordova',
  },
  {
    id: 'course-materiales',
    code: 'CIV-302',
    name: 'Materiales de Construcción',
    weeklyHours: '4 hrs',
    credits: 4,
    cycle: '03',
    type: 'Obligatorio',
    teacher: 'Henry Cordova',
  },
];

export const SCHEDULE_OPTIONS: ScheduleOption[] = [
  {
    tab: 'Mañana',
    section: '10001',
    timeSlot: '08:00 AM - 10:00 AM',
    teacher: 'Henry Cordova',
    modality: 'En Vivo por Zoom',
  },
  {
    tab: 'Noche',
    section: '20001',
    timeSlot: '08:30 PM - 11:00 PM',
    teacher: 'Henry Cordova',
    modality: 'En Vivo por Zoom',
  },
  {
    tab: 'Virtual 24/7',
    section: '30001',
    timeSlot: 'Disponible las 24 horas durante todo el ciclo.',
    teacher: 'Henry Cordova',
    modality: 'Virtual 24/7',
  },
];
