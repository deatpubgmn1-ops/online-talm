export type CourseCategory =
  | 'Dasturlash'
  | 'Veb-dasturlash'
  | "Sun'iy intellekt"
  | 'Grafik dizayn'
  | 'UI/UX dizayn'
  | 'Ingliz tili'
  | 'Matematika'
  | 'Biznes'
  | 'Marketing'
  | 'Moliya'
  | 'Kiberxavfsizlik'
  | "Ma'lumotlar ilmi";

export type DifficultyLevel = "Boshlang'ich" | "O'rta" | 'Yuqori';

export type LessonType = 'video' | 'matn' | 'amaliyot';

export interface Lesson {
  id: string;
  title: string;
  durationMinutes: number;
  type: LessonType;
  summary: string;
  keyTakeaways: string[];
  readingContent: string[];
  practiceTask: string;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Instructor {
  id: string;
  fullName: string;
  role: string;
  specialty: CourseCategory;
  experienceYears: number;
  studentsCount: number;
  rating: number;
  bio: string;
  education: string;
  skills: string[];
  avatarUrl: string;
  gender: 'male' | 'female';
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: CourseCategory;
  instructorId: string;
  priceUzs: number;
  durationHours: number;
  lessonCount: number;
  level: DifficultyLevel;
  rating: number;
  studentsCount: number;
  updatedYear: number;
  coverImage: string;
  outcomes: string[];
  curriculum: CourseModule[];
  quiz: QuizQuestion[];
}

export interface QuizAttempt {
  courseId: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  attemptedAt: string;
}

export interface Certificate {
  id: string;
  serialNumber: string;
  courseId: string;
  courseTitle: string;
  category: CourseCategory;
  studentName: string;
  instructorName: string;
  scorePercent: number;
  issuedAt: string;
}

export interface StudentProgress {
  enrolledCourseIds: string[];
  completedLessonIds: Record<string, string[]>;
  lessonNotes: Record<string, string>;
  quizAttempts: Record<string, QuizAttempt>;
  certificates: Certificate[];
  favoriteCourseIds: string[];
}

export interface DemoUser {
  id: string;
  fullName: string;
  email: string;
  password: string;
  track: string;
  isPreseededDemo: boolean;
  createdAt: string;
}

export type AppView =
  | 'home'
  | 'catalog'
  | 'course-detail'
  | 'lesson'
  | 'quiz'
  | 'dashboard'
  | 'certificates'
  | 'favorites'
  | 'instructors';
