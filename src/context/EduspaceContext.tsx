import React, { createContext, useContext, useEffect, useState } from 'react';
import { COURSES, getCourseById } from '../data/courses';
import { getInstructorById } from '../data/instructors';
import {
  AppView,
  Certificate,
  CourseCategory,
  DemoUser,
  QuizAttempt,
  StudentProgress,
} from '../types/lms';

const USERS_KEY = 'eduspace_demo_users_v1';
const ACTIVE_USER_KEY = 'eduspace_active_user_id_v1';
const PROGRESS_MAP_KEY = 'eduspace_progress_map_v1';
const GUEST_FAVORITES_KEY = 'eduspace_guest_favorites_v1';

export const PRESEEDED_DEMO_USERS: DemoUser[] = [
  {
    id: 'demo-dilshod',
    fullName: 'Dilshodbek Alimov',
    email: 'dilshod.alimov@eduspace.uz',
    password: 'demo1234',
    track: 'Veb-dasturlash va UI/UX',
    isPreseededDemo: true,
    createdAt: '2026-09-14',
  },
  {
    id: 'demo-sevara',
    fullName: 'Sevara Toshmatova',
    email: 'sevara.toshmatova@eduspace.uz',
    password: 'demo1234',
    track: 'Marketing va Ma’lumotlar tahlili',
    isPreseededDemo: true,
    createdAt: '2026-10-03',
  },
];

function buildInitialProgressMap(): Record<string, StudentProgress> {
  const reactCourse = COURSES.find((c) => c.id === 'eduspace-111') ?? COURSES[10]; // React 19
  const pythonCourse = COURSES.find((c) => c.id === 'eduspace-101') ?? COURSES[0]; // Python
  const figmaCourse = COURSES.find((c) => c.id === 'eduspace-137') ?? COURSES[36]; // Figma

  const reactLessonIds = reactCourse.curriculum.flatMap((m) => m.lessons.map((l) => l.id));
  const pythonLessonIds = pythonCourse.curriculum.flatMap((m) => m.lessons.map((l) => l.id));
  const figmaLessonIds = figmaCourse.curriculum.flatMap((m) => m.lessons.map((l) => l.id));

  const reactInstructor = getInstructorById(reactCourse.instructorId);

  const mktCourse = COURSES.find((c) => c.id === 'eduspace-173') ?? COURSES[72];
  const sqlCourse = COURSES.find((c) => c.id === 'eduspace-201') ?? COURSES[100];
  const mktLessons = mktCourse.curriculum.flatMap((m) => m.lessons.map((l) => l.id));

  return {
    'demo-dilshod': {
      enrolledCourseIds: [reactCourse.id, pythonCourse.id, figmaCourse.id],
      completedLessonIds: {
        [reactCourse.id]: reactLessonIds,
        [pythonCourse.id]: pythonLessonIds.slice(0, 5),
        [figmaCourse.id]: figmaLessonIds.slice(0, 3),
      },
      lessonNotes: {
        [reactLessonIds[0]]:
          'React 19 da komponent arxitekturasini modullarga ajratish va TypeScript tiplarini qat’iy belgilash katta loyihalarda xatolarni keskin kamaytiradi.',
      },
      quizAttempts: {
        [reactCourse.id]: {
          courseId: reactCourse.id,
          scorePercent: 100,
          correctCount: 5,
          totalQuestions: 5,
          passed: true,
          attemptedAt: '2026-11-28',
        },
      },
      certificates: [
        {
          id: 'cert-demo-1',
          serialNumber: 'EDU-2026-8419',
          courseId: reactCourse.id,
          courseTitle: reactCourse.title,
          category: reactCourse.category,
          studentName: 'Dilshodbek Alimov',
          instructorName: reactInstructor.fullName,
          scorePercent: 100,
          issuedAt: '2026-11-28',
        },
      ],
      favoriteCourseIds: [
        COURSES[11]?.id ?? 'eduspace-112',
        COURSES[18]?.id ?? 'eduspace-119',
        COURSES[37]?.id ?? 'eduspace-138',
        COURSES[90]?.id ?? 'eduspace-191',
      ],
    },
    'demo-sevara': {
      enrolledCourseIds: [mktCourse.id, sqlCourse.id],
      completedLessonIds: {
        [mktCourse.id]: mktLessons.slice(0, 6),
        [sqlCourse.id]: [],
      },
      lessonNotes: {},
      quizAttempts: {},
      certificates: [],
      favoriteCourseIds: [
        COURSES[74]?.id ?? 'eduspace-175',
        COURSES[101]?.id ?? 'eduspace-202',
      ],
    },
  };
}

function emptyProgress(): StudentProgress {
  return {
    enrolledCourseIds: [],
    completedLessonIds: {},
    lessonNotes: {},
    quizAttempts: {},
    certificates: [],
    favoriteCourseIds: [],
  };
}

interface EduspaceContextValue {
  view: AppView;
  navigate: (view: AppView, opts?: { courseId?: string; lessonId?: string; category?: CourseCategory | 'Barchasi'; instructorId?: string }) => void;
  selectedCourseId: string;
  selectedLessonId: string;
  selectedInstructorId: string | null;
  setSelectedInstructorId: (id: string | null) => void;
  catalogCategoryFilter: CourseCategory | 'Barchasi';
  setCatalogCategoryFilter: (cat: CourseCategory | 'Barchasi') => void;

  // Demo Auth
  users: DemoUser[];
  currentUser: DemoUser | null;
  authModalOpen: boolean;
  authModalTab: 'login' | 'register';
  openAuthModal: (tab?: 'login' | 'register') => void;
  closeAuthModal: () => void;
  loginDemoUser: (email: string, password: string) => { ok: boolean; error?: string };
  quickLoginDemoAccount: (userId: string) => void;
  registerDemoUser: (fullName: string, email: string, password: string, track: string) => { ok: boolean; error?: string };
  logoutUser: () => void;

  // Student Progress & Actions
  progress: StudentProgress;
  isEnrolled: (courseId: string) => boolean;
  enrollInCourse: (courseId: string) => void;
  toggleFavorite: (courseId: string) => void;
  isFavorite: (courseId: string) => boolean;
  toggleLessonComplete: (courseId: string, lessonId: string, forceComplete?: boolean) => void;
  saveLessonNote: (lessonId: string, note: string) => void;
  getCourseProgressPercent: (courseId: string) => number;
  submitQuizAttempt: (courseId: string, answers: number[]) => QuizAttempt;
  toastMessage: string | null;
  clearToast: () => void;
}

const EduspaceContext = createContext<EduspaceContextValue | null>(null);

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function EduspaceProvider({ children }: { children: React.ReactNode }) {
  const [view, setView] = useState<AppView>('home');
  const [selectedCourseId, setSelectedCourseId] = useState<string>(COURSES[0].id);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    COURSES[0].curriculum[0].lessons[0].id
  );
  const [selectedInstructorId, setSelectedInstructorId] = useState<string | null>(null);
  const [catalogCategoryFilter, setCatalogCategoryFilter] = useState<CourseCategory | 'Barchasi'>(
    'Barchasi'
  );

  const [users, setUsers] = useState<DemoUser[]>(() => {
    const saved = safeReadJson<DemoUser[]>(USERS_KEY, []);
    if (saved.length === 0) return PRESEEDED_DEMO_USERS;
    // Ensure preseeded accounts are always present
    const merged = [...saved];
    for (const demo of PRESEEDED_DEMO_USERS) {
      if (!merged.some((u) => u.id === demo.id)) {
        merged.unshift(demo);
      }
    }
    return merged;
  });

  const [activeUserId, setActiveUserId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ACTIVE_USER_KEY);
    } catch {
      return null;
    }
  });

  const [progressMap, setProgressMap] = useState<Record<string, StudentProgress>>(() => {
    const saved = safeReadJson<Record<string, StudentProgress> | null>(PROGRESS_MAP_KEY, null);
    if (!saved) return buildInitialProgressMap();
    const defaults = buildInitialProgressMap();
    return { ...defaults, ...saved };
  });

  const [guestFavorites, setGuestFavorites] = useState<string[]>(() =>
    safeReadJson<string[]>(GUEST_FAVORITES_KEY, [])
  );

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>('login');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch {
      // ignore storage quota errors
    }
  }, [users]);

  useEffect(() => {
    try {
      if (activeUserId) {
        localStorage.setItem(ACTIVE_USER_KEY, activeUserId);
      } else {
        localStorage.removeItem(ACTIVE_USER_KEY);
      }
    } catch {
      // ignore
    }
  }, [activeUserId]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_MAP_KEY, JSON.stringify(progressMap));
    } catch {
      // ignore
    }
  }, [progressMap]);

  useEffect(() => {
    try {
      localStorage.setItem(GUEST_FAVORITES_KEY, JSON.stringify(guestFavorites));
    } catch {
      // ignore
    }
  }, [guestFavorites]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3500);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const currentUser = users.find((u) => u.id === activeUserId) ?? null;

  const progress: StudentProgress = currentUser
    ? progressMap[currentUser.id] ?? emptyProgress()
    : {
        ...emptyProgress(),
        favoriteCourseIds: guestFavorites,
      };

  const navigate: EduspaceContextValue['navigate'] = (nextView, opts) => {
    if (opts?.courseId) {
      setSelectedCourseId(opts.courseId);
      const course = getCourseById(opts.courseId);
      if (opts.lessonId) {
        setSelectedLessonId(opts.lessonId);
      } else if (course) {
        const firstLesson = course.curriculum[0]?.lessons[0]?.id;
        if (firstLesson) setSelectedLessonId(firstLesson);
      }
    }
    if (opts?.category !== undefined) {
      setCatalogCategoryFilter(opts.category);
    }
    if (opts?.instructorId !== undefined) {
      setSelectedInstructorId(opts.instructorId);
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAuthModal = (tab: 'login' | 'register' = 'login') => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => setAuthModalOpen(false);

  const loginDemoUser = (email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    const found = users.find(
      (u) => u.email.toLowerCase() === normalized && u.password === password
    );
    if (!found) {
      return {
        ok: false,
        error: "Email yoki parol noto‘g‘ri. Demo hisoblardan birini tanlang yoki yangi ro‘yxatdan o‘ting.",
      };
    }
    setActiveUserId(found.id);
    setAuthModalOpen(false);
    showToast(`Xush kelibsiz, ${found.fullName}`);
    return { ok: true };
  };

  const quickLoginDemoAccount = (userId: string) => {
    const found = users.find((u) => u.id === userId);
    if (!found) return;
    setActiveUserId(found.id);
    setAuthModalOpen(false);
    showToast(`Demo hisob faollashtirildi: ${found.fullName}`);
  };

  const registerDemoUser = (
    fullName: string,
    email: string,
    password: string,
    track: string
  ) => {
    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (cleanName.length < 3) {
      return { ok: false, error: "Ism va familiya kamida 3 ta belgidan iborat bo‘lishi kerak." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: "To‘g‘ri elektron pochta manzilini kiriting." };
    }
    if (password.length < 6) {
      return { ok: false, error: "Parol kamida 6 ta belgidan iborat bo‘lishi kerak." };
    }
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: "Ushbu email bilan demo hisob allaqachon ro‘yxatdan o‘tgan." };
    }

    const newUser: DemoUser = {
      id: `user-${Date.now()}`,
      fullName: cleanName,
      email: cleanEmail,
      password,
      track: track.trim() || 'Umumiy kasbiy rivojlanish',
      isPreseededDemo: false,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setUsers((prev) => [...prev, newUser]);
    setProgressMap((prev) => ({
      ...prev,
      [newUser.id]: {
        ...emptyProgress(),
        favoriteCourseIds: [...guestFavorites],
      },
    }));
    setActiveUserId(newUser.id);
    setAuthModalOpen(false);
    showToast(`Demo hisob yaratildi: ${newUser.fullName}`);
    return { ok: true };
  };

  const logoutUser = () => {
    setActiveUserId(null);
    if (view === 'dashboard') {
      setView('home');
    }
    showToast("Demo hisobdan chiqdingiz.");
  };

  const updateUserProgress = (updater: (prev: StudentProgress) => StudentProgress) => {
    if (!currentUser) return;
    setProgressMap((prev) => {
      const current = prev[currentUser.id] ?? emptyProgress();
      return {
        ...prev,
        [currentUser.id]: updater(current),
      };
    });
  };

  const isEnrolled = (courseId: string) =>
    Boolean(currentUser && progress.enrolledCourseIds.includes(courseId));

  const enrollInCourse = (courseId: string) => {
    if (!currentUser) {
      openAuthModal('login');
      showToast("Kursga yozilish uchun avval demo hisobga kiring yoki ro‘yxatdan o‘ting.");
      return;
    }
    if (!progress.enrolledCourseIds.includes(courseId)) {
      updateUserProgress((prev) => ({
        ...prev,
        enrolledCourseIds: [courseId, ...prev.enrolledCourseIds],
      }));
      const course = getCourseById(courseId);
      showToast(`Kursga muvaffaqiyatli yozildingiz: ${course?.title ?? ''}`);
    }
  };

  const isFavorite = (courseId: string) => progress.favoriteCourseIds.includes(courseId);

  const toggleFavorite = (courseId: string) => {
    if (!currentUser) {
      setGuestFavorites((prev) => {
        const exists = prev.includes(courseId);
        const next = exists ? prev.filter((id) => id !== courseId) : [courseId, ...prev];
        showToast(exists ? "Sevimlilardan olib tashlandi." : "Sevimlilarga saqlandi.");
        return next;
      });
      return;
    }

    const exists = progress.favoriteCourseIds.includes(courseId);
    updateUserProgress((prev) => ({
      ...prev,
      favoriteCourseIds: exists
        ? prev.favoriteCourseIds.filter((id) => id !== courseId)
        : [courseId, ...prev.favoriteCourseIds],
    }));
    showToast(exists ? "Sevimlilardan olib tashlandi." : "Sevimlilarga saqlandi.");
  };

  const toggleLessonComplete = (
    courseId: string,
    lessonId: string,
    forceComplete?: boolean
  ) => {
    if (!currentUser) return;
    updateUserProgress((prev) => {
      const existing = prev.completedLessonIds[courseId] ?? [];
      const already = existing.includes(lessonId);
      const shouldAdd = forceComplete !== undefined ? forceComplete : !already;
      const nextList = shouldAdd
        ? already
          ? existing
          : [...existing, lessonId]
        : existing.filter((id) => id !== lessonId);
      return {
        ...prev,
        completedLessonIds: {
          ...prev.completedLessonIds,
          [courseId]: nextList,
        },
      };
    });
  };

  const saveLessonNote = (lessonId: string, note: string) => {
    if (!currentUser) return;
    updateUserProgress((prev) => ({
      ...prev,
      lessonNotes: {
        ...prev.lessonNotes,
        [lessonId]: note,
      },
    }));
    showToast("Dars qaydlari saqlandi.");
  };

  const getCourseProgressPercent = (courseId: string): number => {
    const course = getCourseById(courseId);
    if (!course || course.lessonCount === 0) return 0;
    const completed = progress.completedLessonIds[courseId]?.length ?? 0;
    return Math.min(100, Math.round((completed / course.lessonCount) * 100));
  };

  const submitQuizAttempt = (courseId: string, answers: number[]): QuizAttempt => {
    const course = getCourseById(courseId);
    const questions = course?.quiz ?? [];
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) correctCount += 1;
    });
    const totalQuestions = questions.length || 1;
    const scorePercent = Math.round((correctCount / totalQuestions) * 100);
    const passed = scorePercent >= 80;
    const attempt: QuizAttempt = {
      courseId,
      scorePercent,
      correctCount,
      totalQuestions,
      passed,
      attemptedAt: new Date().toISOString().slice(0, 10),
    };

    if (currentUser && course) {
      updateUserProgress((prev) => {
        const nextCertificates = [...prev.certificates];
        if (passed && !nextCertificates.some((c) => c.courseId === courseId)) {
          const inst = getInstructorById(course.instructorId);
          const randomDigits = Math.floor(1000 + Math.random() * 9000);
          const newCert: Certificate = {
            id: `cert-${Date.now()}`,
            serialNumber: `EDU-2026-${randomDigits}`,
            courseId: course.id,
            courseTitle: course.title,
            category: course.category,
            studentName: currentUser.fullName,
            instructorName: inst.fullName,
            scorePercent,
            issuedAt: new Date().toISOString().slice(0, 10),
          };
          nextCertificates.unshift(newCert);
        }
        return {
          ...prev,
          quizAttempts: {
            ...prev.quizAttempts,
            [courseId]: attempt,
          },
          certificates: nextCertificates,
        };
      });

      if (passed) {
        showToast("Tabriklaymiz! Test muvaffaqiyatli topshirildi va sertifikat rasmiylashtirildi.");
      }
    }

    return attempt;
  };

  return (
    <EduspaceContext.Provider
      value={{
        view,
        navigate,
        selectedCourseId,
        selectedLessonId,
        selectedInstructorId,
        setSelectedInstructorId,
        catalogCategoryFilter,
        setCatalogCategoryFilter,
        users,
        currentUser,
        authModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        loginDemoUser,
        quickLoginDemoAccount,
        registerDemoUser,
        logoutUser,
        progress,
        isEnrolled,
        enrollInCourse,
        toggleFavorite,
        isFavorite,
        toggleLessonComplete,
        saveLessonNote,
        getCourseProgressPercent,
        submitQuizAttempt,
        toastMessage,
        clearToast: () => setToastMessage(null),
      }}
    >
      {children}
    </EduspaceContext.Provider>
  );
}

export function useEduspace() {
  const ctx = useContext(EduspaceContext);
  if (!ctx) throw new Error('useEduspace must be used inside EduspaceProvider');
  return ctx;
}
