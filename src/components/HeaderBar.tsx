import React from 'react';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';

interface HeaderBarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  showResetButton: boolean;
  onResetToStart: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  soundEnabled,
  onToggleSound,
  showResetButton,
  onResetToStart,
}) => {
  return (
    <header className="w-full border-b border-[#D6E6D8] bg-[#F5FBF6]/90 backdrop-blur-xs">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 36 36"
            className="h-8 w-8 shrink-0"
            aria-hidden="true"
          >
            <circle cx="18" cy="18" r="16" fill="#D92626" stroke="#7F1D1D" strokeWidth="2.5" />
            <ellipse
              cx="13"
              cy="12"
              rx="4.5"
              ry="3"
              transform="rotate(-25 13 12)"
              fill="#FCA5A5"
              opacity="0.75"
            />
          </svg>
          <span className="font-display text-2xl text-[#241D15] whitespace-nowrap shrink-0 sm:text-3xl">
            Nariz da Rena
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {showResetButton && (
            <button
              type="button"
              onClick={onResetToStart}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#C7DCC9] bg-white px-3 py-2 text-sm font-bold text-[#241D15] transition-colors hover:bg-[#F3F9F4] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#162A4A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Início</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={!soundEnabled}
            aria-label={soundEnabled ? 'Desligar som' : 'Ligar som'}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#162A4A] whitespace-nowrap shrink-0 cursor-pointer ${
              soundEnabled
                ? 'border-[#C7DCC9] bg-white text-[#241D15] hover:bg-[#F3F9F4]'
                : 'border-[#D9CFC1] bg-[#F7F2E8] text-[#5C4E3C] hover:bg-[#EFE7D6]'
            }`}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="h-4 w-4 text-[#1E6B3A]" aria-hidden="true" />
                <span className="hidden sm:inline">Som ligado</span>
                <span className="sm:hidden">Som</span>
              </>
            ) : (
              <>
                <VolumeX className="h-4 w-4 text-[#8C3B3B]" aria-hidden="true" />
                <span className="hidden sm:inline">Som desligado</span>
                <span className="sm:hidden">Sem som</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
