import { ForestLogoIcon, VolumeIcon } from './Icons';

interface HeaderProps {
  bestScore: number;
  bestCombo: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onLogoClick: () => void;
}

export function Header({
  bestScore,
  bestCombo,
  isMuted,
  onToggleMute,
  onLogoClick
}: HeaderProps) {
  return (
    <header className="w-full bg-white/95 backdrop-blur-sm border-b border-slate-200/80 sticky top-0 z-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onLogoClick}
          className="flex items-center gap-2.5 text-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 transition-opacity hover:opacity-85 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ForestLogoIcon className="w-8 h-8 shrink-0" />
          <span className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight whitespace-nowrap">
            숲속 상식 탐험 퀴즈
          </span>
        </button>

        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm tabular-nums whitespace-nowrap">
            <span className="text-slate-500 font-medium">
              최고 점수{' '}
              <strong className="font-display font-bold text-emerald-700 text-sm sm:text-base">
                {bestScore}점
              </strong>
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-500 font-medium">
              최고 콤보{' '}
              <strong className="font-display font-bold text-amber-600 text-sm sm:text-base">
                {bestCombo}연속
              </strong>
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? '효과음 켜기' : '효과음 끄기'}
            title={isMuted ? '효과음 켜기' : '효과음 끄기'}
            className="min-h-[38px] min-w-[38px] px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors flex items-center justify-center gap-1.5 text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-pointer whitespace-nowrap shrink-0"
          >
            <VolumeIcon muted={isMuted} className="w-4 h-4" />
            <span className="hidden sm:inline">{isMuted ? '음소거' : '효과음'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
