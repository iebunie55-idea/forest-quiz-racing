import { useEffect, useRef } from 'react';

interface QuitConfirmModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function QuitConfirmModal({
  isOpen,
  onConfirm,
  onCancel
}: QuitConfirmModalProps) {
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    cancelBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quit-modal-title"
      aria-describedby="quit-modal-desc"
    >
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200">
        <h3
          id="quit-modal-title"
          className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2"
        >
          탐험을 종료할까요?
        </h3>
        <p
          id="quit-modal-desc"
          className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6"
        >
          이번 판의 점수는 저장되지 않습니다. 이미 기록된 오답은 유지됩니다.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            ref={cancelBtnRef}
            type="button"
            onClick={onCancel}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm sm:text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-pointer whitespace-nowrap"
          >
            계속 탐험하기
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm sm:text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 cursor-pointer whitespace-nowrap"
          >
            탐험 종료하기
          </button>
        </div>
      </div>
    </div>
  );
}
