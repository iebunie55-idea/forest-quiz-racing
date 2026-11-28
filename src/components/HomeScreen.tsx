import { CATEGORIES } from '../data/questions';
import type { CategoryId } from '../types/quiz';
import { CategoryIcon } from './Icons';

interface HomeScreenProps {
  selectedCategory: CategoryId | null;
  onSelectCategory: (category: CategoryId) => void;
  onStartQuiz: () => void;
  onStartReview: () => void;
  wrongCount: number;
}

export function HomeScreen({
  selectedCategory,
  onSelectCategory,
  onStartQuiz,
  onStartReview,
  wrongCount
}: HomeScreenProps) {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <section className="max-w-2xl mb-8 sm:mb-10">
        <p className="text-xs sm:text-sm font-bold text-emerald-700 tracking-wide mb-2">
          숲속 상식 레이싱 서킷 · 3개 코스 · 총 30문제
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3 text-balance">
          어떤 숲속 트랙을 달릴까요?
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          통나무와 바위를 피해 4차선 정답 게이트를 돌파하세요. 출전하고 싶은 레이싱 주제를 선택하면 바로 출발할 수 있습니다.
        </p>
      </section>

      {/* 3-column course grid */}
      <section aria-label="레이싱 주제 선택" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              aria-pressed={isSelected}
              className={`group w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 flex flex-col justify-between min-h-[192px] cursor-pointer ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600'
                  : 'border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/20'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-emerald-700 group-hover:bg-emerald-100'
                    }`}
                  >
                    <CategoryIcon categoryId={category.id} className="w-6 h-6" />
                  </div>

                  <span className="text-xs font-semibold text-slate-500 tabular-nums">
                    코스 {category.courseIndex} · 총 {category.questionCount}문제
                  </span>
                </div>

                <h2 className="text-xl font-extrabold text-slate-900 mb-1">
                  {category.title}
                </h2>
                <p className="text-xs font-medium text-emerald-700 mb-2">
                  {category.subtitle}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {category.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-200/70 flex items-center justify-between">
                <span
                  className={`text-sm font-bold ${
                    isSelected ? 'text-emerald-800' : 'text-slate-500 group-hover:text-emerald-700'
                  }`}
                >
                  {isSelected ? '선택된 레이싱 코스' : '이 코스 선택하기'}
                </span>
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-600'
                      : 'border-slate-300 group-hover:border-emerald-400'
                  }`}
                  aria-hidden="true"
                >
                  {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
                </span>
              </div>
            </button>
          );
        })}
      </section>

      {/* Primary actions & subtle controls guide */}
      <section className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
        <button
          type="button"
          disabled={!selectedCategory}
          onClick={onStartQuiz}
          className={`min-h-[52px] px-7 py-3 rounded-xl font-extrabold text-base sm:text-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-600 whitespace-nowrap ${
            selectedCategory
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {selectedCategory
            ? `${selectedCategory} 레이싱 출발하기`
            : '레이싱 코스를 먼저 선택해 주세요'}
        </button>

        <button
          type="button"
          onClick={onStartReview}
          className="min-h-[52px] px-6 py-3 rounded-xl bg-white hover:bg-amber-50 border border-amber-400 text-amber-900 font-bold text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 cursor-pointer whitespace-nowrap tabular-nums"
        >
          오답 노트 다시 풀기 ({wrongCount}문제)
        </button>
      </section>

      <footer className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500">
        <span>
          <strong className="text-slate-700 font-semibold">차선 이동</strong> ← → 또는 A · D 키
        </span>
        <span aria-hidden="true" className="hidden sm:inline text-slate-300">
          ·
        </span>
        <span>
          <strong className="text-slate-700 font-semibold">게이트 즉시 돌파</strong> Space / Enter / 숫자 1~4 키
        </span>
        <span aria-hidden="true" className="hidden sm:inline text-slate-300">
          ·
        </span>
        <span>
          <strong className="text-slate-700 font-semibold">득점</strong> 정답 +10점 · 연속 정답 시 부스터 가속
        </span>
      </footer>
    </main>
  );
}
