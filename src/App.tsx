import { CheckCircle2, X } from 'lucide-react';
import { AuthModal } from './components/AuthModal';
import { CatalogView } from './components/CatalogView';
import { CertificatesView } from './components/CertificatesView';
import { CourseDetailView } from './components/CourseDetailView';
import { DashboardView } from './components/DashboardView';
import { FavoritesView } from './components/FavoritesView';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { InstructorsView } from './components/InstructorsView';
import { LessonPlayerView } from './components/LessonPlayerView';
import { Navbar } from './components/Navbar';
import { QuizView } from './components/QuizView';
import { EduspaceProvider, useEduspace } from './context/EduspaceContext';

function EduspaceShell() {
  const { view, toastMessage, clearToast } = useEduspace();

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />

      <div className="flex-1">
        {view === 'home' && <HomeView />}
        {view === 'catalog' && <CatalogView />}
        {view === 'course-detail' && <CourseDetailView />}
        {view === 'lesson' && <LessonPlayerView />}
        {view === 'quiz' && <QuizView />}
        {view === 'dashboard' && <DashboardView />}
        {view === 'certificates' && <CertificatesView />}
        {view === 'favorites' && <FavoritesView />}
        {view === 'instructors' && <InstructorsView />}
      </div>

      <Footer />
      <AuthModal />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed right-4 bottom-5 z-50 flex max-w-md items-center gap-3 rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-400" />
          <span className="flex-1">{toastMessage}</span>
          <button
            type="button"
            onClick={clearToast}
            aria-label="Bildirishnomani yopish"
            className="rounded p-1 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <EduspaceProvider>
      <EduspaceShell />
    </EduspaceProvider>
  );
}
