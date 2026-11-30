import React, { useEffect } from 'react';
import { EyeOff, ArrowRight } from 'lucide-react';
import { PointCm, TurnResult } from '../types/game';
import { formatDistancePt, getFeedbackMessage } from '../utils/gameLogic';
import { ReindeerCardboard } from './ReindeerCardboard';

interface PlayStageProps {
  phase: 'memorize' | 'blindfold' | 'result';
  playerName: string;
  playerIndex: number;
  totalPlayers: number;
  offsetCm: PointCm;
  countdown: number;
  canPlace: boolean;
  lastResult: TurnResult | null;
  onPutBlindfold: () => void;
  onPlaceNose: (pointCm: PointCm) => void;
  onNextPlayer: () => void;
}

export const PlayStage: React.FC<PlayStageProps> = ({
  phase,
  playerName,
  playerIndex,
  totalPlayers,
  offsetCm,
  countdown,
  canPlace,
  lastResult,
  onPutBlindfold,
  onPlaceNose,
  onNextPlayer,
}) => {
  const isLastPlayer = playerIndex + 1 >= totalPlayers;

  // Allow Enter / Space to advance cleanly on Memorize and Result screens
  useEffect(() => {
    if (phase !== 'memorize' && phase !== 'result') return;

    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && target.tagName === 'BUTTON') return;
      if (event.key === 'Enter') {
        event.preventDefault();
        if (phase === 'memorize') onPutBlindfold();
        if (phase === 'result') onNextPlayer();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [phase, onPutBlindfold, onNextPlayer]);

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-5 sm:px-6 sm:py-8">
      {/* Turn header */}
      <div className="mb-5 text-center sm:mb-6">
        <p className="text-sm font-bold text-[#4B5D4E] tabular-nums">
          Jogador {playerIndex + 1} de {totalPlayers}
        </p>
        <h1 className="font-display mt-1 text-3xl text-[#241D15] sm:text-4xl">
          Vez de {playerName}
        </h1>

        {phase === 'memorize' && (
          <p className="mt-1.5 text-base font-bold text-[#B91C1C] sm:text-lg">
            Memoriza o focinho!
          </p>
        )}
        {phase === 'blindfold' && (
          <p className="mt-1.5 text-base font-bold text-[#162A4A] sm:text-lg">
            {canPlace
              ? 'Toca na cartolina ou usa as setas e Enter!'
              : `A dar voltas… ${countdown}`}
          </p>
        )}
        {phase === 'result' && lastResult && (
          <p className="mt-1.5 text-lg font-extrabold text-[#B91C1C] sm:text-xl">
            {getFeedbackMessage(lastResult.distanceCm)}
          </p>
        )}
      </div>

      {/* Central Cardboard */}
      <div className="w-full max-w-[330px] sm:max-w-[375px]">
        <ReindeerCardboard
          mode={phase}
          offsetCm={offsetCm}
          placedCm={lastResult?.placedCm ?? null}
          canPlace={canPlace}
          countdown={countdown}
          onPlaceNose={onPlaceNose}
          sizeClassName="w-full"
        />
      </div>

      {/* Bottom Action Area */}
      <div className="mt-6 flex w-full max-w-[375px] flex-col items-center gap-3">
        {phase === 'memorize' && (
          <button
            type="button"
            onClick={onPutBlindfold}
            className="inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl border-b-4 border-[#0B172B] bg-[#162A4A] px-6 py-3.5 text-xl font-extrabold text-white shadow-md transition-all hover:bg-[#1E3861] active:translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#D92626] cursor-pointer"
          >
            <EyeOff className="h-6 w-6" aria-hidden="true" />
            <span>Pôr a venda</span>
          </button>
        )}

        {phase === 'blindfold' && (
          <p className="text-center text-sm font-semibold text-[#4B5D4E]">
            {canPlace
              ? 'Clica, toca com o dedo ou move com as setas e carrega em Enter.'
              : 'Espera que a contagem termine antes de colar o nariz.'}
          </p>
        )}

        {phase === 'result' && lastResult && (
          <div className="w-full space-y-4">
            <div className="flex items-center justify-between rounded-2xl border-2 border-[#D9CFA9] bg-[#FFFDF4] px-5 py-3.5 shadow-xs">
              <span className="text-base font-bold text-[#4A3E2D]">
                Distância ao focinho
              </span>
              <span className="font-display text-3xl text-[#D92626] tabular-nums">
                {formatDistancePt(lastResult.distanceCm)}
              </span>
            </div>

            <button
              type="button"
              onClick={onNextPlayer}
              className="inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl border-b-4 border-[#8A1414] bg-[#D92626] px-6 py-3.5 text-xl font-extrabold text-white shadow-md transition-all hover:bg-[#C41E1E] active:translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#162A4A] cursor-pointer"
            >
              <span>
                {isLastPlayer ? 'Ver classificação' : 'Próximo jogador'}
              </span>
              <ArrowRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </main>
  );
};
