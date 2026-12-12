import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { COURSES } from '../data/courses';
import { ALL_CATEGORIES } from '../data/domainTemplates';
import { getInstructorById } from '../data/instructors';
import { useEduspace } from '../context/EduspaceContext';
import { CourseCategory, DifficultyLevel } from '../types/lms';
import { CourseCard } from './CourseCard';

const PAGE_SIZE = 12;

type SortOption = 'popular' | 'rating' | 'price-asc' | 'price-desc' | 'duration-desc';
type PriceFilter = 'all' | 'free' | 'paid';

export function CatalogView() {
  const { catalogCategoryFilter, setCatalogCategoryFilter } = useEduspace();

  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<DifficultyLevel | 'Barchasi'>('Barchasi');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [currentPage, setCurrentPage] = useState(1);

  const handleCategoryChange = (cat: CourseCategory | 'Barchasi') => {
    setCatalogCategoryFilter(cat);
    setCurrentPage(1);
  };

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = COURSES.filter((course) => {
      if (catalogCategoryFilter !== 'Barchasi' && course.category !== catalogCategoryFilter) {
        return false;
      }
      if (levelFilter !== 'Barchasi' && course.level !== levelFilter) {
        return false;
      }
      if (priceFilter === 'free' && course.priceUzs !== 0) {
        return false;
      }
      if (priceFilter === 'paid' && course.priceUzs === 0) {
        return false;
      }
      if (q) {
        const inst = getInstructorById(course.instructorId);
        const haystack = `${course.title} ${course.shortDescription} ${course.category} ${inst.fullName}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.studentsCount - a.studentsCount);
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.priceUzs - b.priceUzs);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.priceUzs - a.priceUzs);
        break;
      case 'duration-desc':
        sorted.sort((a, b) => b.durationHours - a.durationHours);
        break;
      case 'popular':
      default:
        sorted.sort((a, b) => b.studentsCount - a.studentsCount);
        break;
    }
    return sorted;
  }, [catalogCategoryFilter, levelFilter, priceFilter, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCourses = filteredCourses.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const resetFilters = () => {
    setSearchQuery('');
    setCatalogCategoryFilter('Barchasi');
    setLevelFilter('Barchasi');
    setPriceFilter('all');
    setSortBy('popular');
    setCurrentPage(1);
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    catalogCategoryFilter !== 'Barchasi' ||
    levelFilter !== 'Barchasi' ||
    priceFilter !== 'all';

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950">
            Kurslar katalogi
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
            12 ta yo‘nalish bo‘yicha jami {COURSES.length} ta tizimli kurs. Qidiruv va filtrlar
            orqali o‘zingizga mos dasturni tanlang.
          </p>
        </div>

        <div className="font-mono text-sm font-medium text-slate-700 tabular-nums">
          Topildi: {filteredCourses.length} ta kurs
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="mb-8 space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Search Input */}
          <div className="relative lg:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Kurs nomi, mavzu yoki o‘qituvchi bo‘yicha qidirish..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none"
            />
          </div>

          {/* Level Select */}
          <div className="lg:col-span-2">
            <select
              aria-label="Qiyinchilik darajasi"
              value={levelFilter}
              onChange={(e) => {
                setLevelFilter(e.target.value as DifficultyLevel | 'Barchasi');
                setCurrentPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
            >
              <option value="Barchasi">Daraja: Barchasi</option>
              <option value="Boshlang'ich">Boshlang‘ich</option>
              <option value="O'rta">O‘rta</option>
              <option value="Yuqori">Yuqori</option>
            </select>
          </div>

          {/* Price Filter */}
          <div className="lg:col-span-2">
            <select
              aria-label="Narx turi"
              value={priceFilter}
              onChange={(e) => {
                setPriceFilter(e.target.value as PriceFilter);
                setCurrentPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
            >
              <option value="all">Narx: Barchasi</option>
              <option value="free">Faqat bepul</option>
              <option value="paid">Pullik kurslar</option>
            </select>
          </div>

          {/* Sort Select */}
          <div className="lg:col-span-3">
            <div className="relative flex items-center">
              <SlidersHorizontal className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
              <select
                aria-label="Saralash tartibi"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3 pl-9 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
              >
                <option value="popular">Saralash: Mashhurlik</option>
                <option value="rating">Saralash: Reyting yuqori</option>
                <option value="price-asc">Narx: Arzondan qimmatga</option>
                <option value="price-desc">Narx: Qimmatdan arzonga</option>
                <option value="duration-desc">Davomiylik: Eng uzun</option>
              </select>
            </div>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => handleCategoryChange('Barchasi')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              catalogCategoryFilter === 'Barchasi'
                ? 'bg-slate-950 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            Barchasi
          </button>
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                catalogCategoryFilter === cat
                  ? 'bg-violet-700 text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-200/70'
              }`}
            >
              {cat}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-50 whitespace-nowrap"
            >
              <X className="h-3.5 w-3.5" />
              Filtrlarni tozalash
            </button>
          )}
        </div>
      </div>

      {/* Course Grid or Empty State */}
      {paginatedCourses.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <h2 className="font-display text-xl font-bold text-slate-950">
            Mos keluvchi kurslar topilmadi
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Qidiruv so‘rovini o‘zgartiring yoki faol filtrlarni tozalab qayta urinib ko‘ring.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-lg bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
          >
            Barcha kurslarni ko‘rsatish
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginatedCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6"
              aria-label="Sahifalar"
            >
              <p className="text-sm text-slate-600 tabular-nums">
                Sahifa {safePage} / {totalPages} — jami {filteredCourses.length} ta kurs
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-300 px-3 text-sm font-medium text-slate-700 disabled:opacity-40 hover:border-slate-950"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Oldingi
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => {
                      setCurrentPage(pageNum);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`h-10 w-10 rounded-lg text-sm font-semibold tabular-nums transition-colors ${
                      safePage === pageNum
                        ? 'bg-slate-950 text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-300 px-3 text-sm font-medium text-slate-700 disabled:opacity-40 hover:border-slate-950"
                >
                  Keyingi
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </nav>
          )}
        </>
      )}
    </main>
  );
}
