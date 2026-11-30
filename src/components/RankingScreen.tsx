import React, { useEffect, useRef, useState } from 'react';
import { Award, RotateCw, Sparkles, Trophy, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { RankedTurn } from '../types/game';
import { formatDistancePt, getFeedbackMessage } from '../utils/gameLogic';
import { playPodiumStepSound } from '../utils/sound';
import { ReindeerCardboard } from './ReindeerCardboard';

interface RankingScreenProps {
  rankedTurns: RankedTurn[];
  soundEnabled: boolean;
  onPlayAgain: () => void;
  onNewPlayers: () => void;
}

interface PodiumSlotConfig {
  turn: RankedTurn;
  slotPosition: 'left' | 'center' | 'right';
  revealThreshold: number;
  heightClass: string;
  pedestalClass: string;
  badgeClass: string;
}

export const RankingScreen: React.FC<RankingScreenProps> = ({
  rankedTurns,
  soundEnabled,
  onPlayAgain,
  onNewPlayers,
}) => {
  const [highlightedOrder, setHighlightedOrder] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [revealStep, setRevealStep] = useState<number>(
    prefersReducedMotion ? 3 : 0
  );
  const [replayCount, setReplayCount] = useState(0);

  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const topThree = rankedTurns.slice(0, 3);
  const hasSecond = topThree.length >= 2;
  const hasThird = topThree.length >= 3;

  // Staggered Kahoot-style podium reveal: 3rd -> 2nd -> 1st
  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealStep(3);
      return;
    }

    setRevealStep(0);
    const timers: number[] = [];

    if (hasThird) {
      timers.push(
        window.setTimeout(() => {
          setRevealStep(1);
          playPodiumStepSound(soundEnabledRef.current, 3);
        }, 220)
      );
      timers.push(
        window.setTimeout(() => {
          setRevealStep(2);
          playPodiumStepSound(soundEnabledRef.current, 2);
        }, 900)
      );
      timers.push(
        window.setTimeout(() => {
          setRevealStep(3);
          playPodiumStepSound(soundEnabledRef.current, 1);
        }, 1620)
      );
    } else if (hasSecond) {
      timers.push(
        window.setTimeout(() => {
          setRevealStep(2);
          playPodiumStepSound(soundEnabledRef.current, 2);
        }, 220)
      );
      timers.push(
        window.setTimeout(() => {
          setRevealStep(3);
          playPodiumStepSound(soundEnabledRef.current, 1);
        }, 950)
      );
    } else {
      timers.push(
        window.setTimeout(() => {
          setRevealStep(3);
          playPodiumStepSound(soundEnabledRef.current, 1);
        }, 220)
      );
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [hasSecond, hasThird, prefersReducedMotion, replayCount]);

  const winners = rankedTurns.filter((t) => t.rank === 1);
  const isTie = winners.length > 1;
  const winningDistance = winners[0]?.distanceCm ?? 0;

  const formatWinnerNames = (names: string[]): string => {
    if (names.length === 1) return names[0];
    if (names.length === 2) return `${names[0]} e ${names[1]}`;
    return `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}`;
  };

  // Arrange podium left-to-right like Kahoot: 2nd (left), 1st (center), 3rd (right)
  const podiumSlots: PodiumSlotConfig[] = [];
  if (topThree[1]) {
    podiumSlots.push({
      turn: topThree[1],
      slotPosition: 'left',
      revealThreshold: 2,
      heightClass: 'h-28 sm:h-32',
      pedestalClass:
        'bg-[#2C4A78] border-[#162A4A] text-white',
      badgeClass: 'bg-[#E2E8F0] text-[#162A4A] border-[#94A3B8]',
    });
  }
  if (topThree[0]) {
    podiumSlots.push({
      turn: topThree[0],
      slotPosition: 'center',
      revealThreshold: 3,
      heightClass: 'h-38 sm:h-44',
      pedestalClass:
        'bg-[#D92626] border-[#7F1D1D] text-white',
      badgeClass: 'bg-[#FACC15] text-[#422006] border-[#CA8A04]',
    });
  }
  if (topThree[2]) {
    podiumSlots.push({
      turn: topThree[2],
      slotPosition: 'right',
      revealThreshold: 1,
      heightClass: 'h-22 sm:h-24',
      pedestalClass:
        'bg-[#9A5B25] border-[#5C320E] text-white',
      badgeClass: 'bg-[#FDBA74] text-[#431407] border-[#C2410C]',
    });
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Kahoot-style Animated Podium Section */}
      <section
        aria-label="Pódio dos três melhores resultados"
        className="relative mb-8 overflow-hidden rounded-3xl border-2 border-[#DFCA8E] bg-[#FFF8DF] px-4 pt-5 pb-0 shadow-sm sm:px-8 sm:pt-6"
      >
        {/* Subtle craft confetti shapes behind 1st place when revealed */}
        {revealStep >= 3 && (
          <svg
            viewBox="0 0 800 260"
            className="pointer-events-none absolute inset-x-0 top-0 h-56 w-full opacity-80"
            aria-hidden="true"
          >
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <circle cx="130" cy="52" r="6" fill="#D92626" />
              <circle cx="660" cy="48" r="6" fill="#246B3D" />
              <circle cx="230" cy="34" r="5" fill="#EAB308" />
              <circle cx="570" cy="32" r="5" fill="#162A4A" />
              <rect x="178" y="84" width="12" height="6" rx="2" transform="rotate(-24 178 84)" fill="#246B3D" />
              <rect x="615" y="86" width="12" height="6" rx="2" transform="rotate(28 615 86)" fill="#D92626" />
              <rect x="305" y="42" width="11" height="6" rx="2" transform="rotate(18 305 42)" fill="#EAB308" />
              <rect x="492" y="40" width="11" height="6" rx="2" transform="rotate(-18 492 40)" fill="#EAB308" />
              <polygon points="270,92 274,80 278,92 290,96 278,100 274,112 270,100 258,96" fill="#EAB308" />
              <polygon points="530,84 533,74 536,84 546,87 536,90 533,100 530,90 520,87" fill="#D92626" />
            </motion.g>
          </svg>
        )}

        {/* Header + Winner Announcement */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="flex w-full items-center justify-between gap-3">
            <div className="hidden w-28 sm:block" aria-hidden="true" />
            <div className="inline-flex items-center justify-center gap-2 text-[#B91C1C]">
              <Award className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="text-sm font-extrabold uppercase tracking-wider">
                {isTie ? 'Empate no pódio' : 'Pódio de Natal'}
              </span>
            </div>
            <div className="flex justify-end sm:w-28">
              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setReplayCount((c) => c + 1)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#D9CFA9] bg-white px-2.5 py-1 text-xs font-extrabold text-[#4A3E2D] transition-colors hover:bg-[#FFFDF4] focus-visible:outline-2 focus-visible:outline-[#162A4A] cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#D92626]" aria-hidden="true" />
                  <span>Repetir</span>
                </button>
              )}
            </div>
          </div>

          <motion.div
            key={`winner-title-${replayCount}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={
              revealStep >= 3
                ? { opacity: 1, y: 0 }
                : { opacity: 0.15, y: 6 }
            }
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="mt-1"
          >
            <h1 className="font-display text-3xl text-[#241D15] text-balance sm:text-4xl">
              {revealStep < 3
                ? 'A revelar o pódio…'
                : isTie
                  ? `Empate: ${formatWinnerNames(winners.map((w) => w.playerName))}!`
                  : `Venceu ${winners[0]?.playerName ?? ''}!`}
            </h1>

            <p className="mt-1 text-base font-bold text-[#4A3E2D] tabular-nums">
              {revealStep < 3
                ? 'Prepara os aplausos para os melhores narizes!'
                : `Melhor marca: ${formatDistancePt(winningDistance)} · ${getFeedbackMessage(winningDistance)}`}
            </p>
          </motion.div>
        </div>

        {/* 3-Column Animated Podium Pedestals */}
        <div
          key={`podium-stage-${replayCount}`}
          className="relative z-10 mx-auto mt-7 flex max-w-2xl items-end justify-center gap-2.5 sm:gap-5"
        >
          {podiumSlots.map((slot) => {
            const isRevealed = revealStep >= slot.revealThreshold;
            const isCenter = slot.slotPosition === 'center';
            const isHighlighted = highlightedOrder === slot.turn.orderNumber;

            return (
              <div
                key={`${slot.slotPosition}-${slot.turn.orderNumber}`}
                className={`flex flex-1 flex-col items-center ${
                  isCenter ? 'max-w-[210px]' : 'max-w-[180px]'
                }`}
              >
                {/* Floating Player Name + Score Card above pedestal */}
                <motion.button
                  type="button"
                  onMouseEnter={() => setHighlightedOrder(slot.turn.orderNumber)}
                  onMouseLeave={() => setHighlightedOrder(null)}
                  onClick={() =>
                    setHighlightedOrder(
                      isHighlighted ? null : slot.turn.orderNumber
                    )
                  }
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 24, scale: 0.85 }
                  }
                  animate={
                    isRevealed
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 24, scale: 0.85 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 340,
                    damping: 22,
                    delay: 0.14,
                  }}
                  className={`mb-2.5 w-full rounded-2xl border-2 bg-white px-2.5 py-2.5 text-center shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#162A4A] cursor-pointer sm:px-3 ${
                    isHighlighted
                      ? 'border-[#162A4A] bg-[#EEF4FC]'
                      : isCenter
                        ? 'border-[#EAB308]'
                        : 'border-[#DFCA8E]'
                  }`}
                >
                  {isCenter && (
                    <div className="mb-1 flex justify-center">
                      <Trophy
                        className="h-5 w-5 text-[#CA8A04]"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                  <p className="truncate text-sm font-extrabold text-[#241D15] sm:text-base">
                    {slot.turn.playerName}
                  </p>
                  <p className="mt-0.5 text-xs font-extrabold text-[#B91C1C] tabular-nums sm:text-sm">
                    {formatDistancePt(slot.turn.distanceCm)}
                  </p>
                </motion.button>

                {/* Rising Pedestal Column */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 90, scaleY: 0.65 }
                  }
                  animate={
                    isRevealed
                      ? { opacity: 1, y: 0, scaleY: 1 }
                      : { opacity: 0, y: 90, scaleY: 0.65 }
                  }
                  style={{ originY: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                  }}
                  onMouseEnter={() => setHighlightedOrder(slot.turn.orderNumber)}
                  onMouseLeave={() => setHighlightedOrder(null)}
                  className={`flex w-full flex-col items-center justify-start rounded-t-2xl border-2 border-b-0 pt-3 shadow-md ${slot.heightClass} ${slot.pedestalClass}`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-lg font-extrabold tabular-nums sm:h-11 sm:w-11 sm:text-xl ${slot.badgeClass}`}
                  >
                    {slot.turn.rank}
                  </span>
                  <span className="mt-1.5 text-xs font-bold opacity-90 sm:text-sm">
                    {slot.turn.rank}.º lugar
                  </span>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cardboard + Complete Table & Replay Buttons */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Cardboard showing all numbered noses on the centered reindeer */}
        <div className="flex flex-col items-center lg:col-span-6">
          <ReindeerCardboard
            mode="ranking"
            rankedTurns={rankedTurns}
            highlightedOrder={highlightedOrder}
            onSelectOrder={setHighlightedOrder}
            sizeClassName="w-full max-w-[330px] sm:max-w-[380px]"
          />
          <p className="mt-3 text-center text-sm font-semibold text-[#4B5D4E]">
            Os números nos narizes mostram a posição no pódio e na tabela.
          </p>
        </div>

        {/* Ranking list + replay controls */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-2xl border-2 border-[#D9CFA9] bg-[#FFFDF4] p-4 shadow-sm sm:p-5">
            <h2 className="mb-3 text-lg font-extrabold text-[#241D15]">
              Tabela completa
            </h2>

            <ol className="space-y-2" aria-label="Classificação dos jogadores">
              {rankedTurns.map((turn) => {
                const isWinner = turn.rank === 1;
                const isHighlighted = highlightedOrder === turn.orderNumber;

                return (
                  <li key={turn.orderNumber}>
                    <button
                      type="button"
                      onMouseEnter={() => setHighlightedOrder(turn.orderNumber)}
                      onMouseLeave={() => setHighlightedOrder(null)}
                      onClick={() =>
                        setHighlightedOrder(
                          isHighlighted ? null : turn.orderNumber
                        )
                      }
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#162A4A] cursor-pointer ${
                        isHighlighted
                          ? 'border-[#162A4A] bg-[#EEF4FC]'
                          : isWinner
                            ? 'border-[#E7B6B6] bg-[#FFF1F1]'
                            : 'border-[#E9DFC0] bg-[#FFF9E6] hover:bg-[#FFF3CC]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base font-extrabold text-white tabular-nums ${
                            isWinner ? 'bg-[#D92626]' : 'bg-[#6E5F47]'
                          }`}
                        >
                          {turn.rank}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-base font-extrabold text-[#241D15]">
                            {turn.playerName}
                          </p>
                          <p className="text-xs font-bold text-[#695B45]">
                            {getFeedbackMessage(turn.distanceCm)}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 text-lg font-extrabold text-[#241D15] tabular-nums">
                        {formatDistancePt(turn.distanceCm)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={onPlayAgain}
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border-b-4 border-[#8A1414] bg-[#D92626] px-5 py-3 text-lg font-extrabold text-white shadow-md transition-all hover:bg-[#C41E1E] active:translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#162A4A] whitespace-nowrap cursor-pointer"
            >
              <RotateCw className="h-5 w-5" aria-hidden="true" />
              <span>Jogar outra ronda</span>
            </button>

            <button
              type="button"
              onClick={onNewPlayers}
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border-2 border-[#B5CBB8] border-b-4 bg-white px-5 py-3 text-lg font-extrabold text-[#241D15] shadow-xs transition-all hover:bg-[#F3F9F4] active:translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#162A4A] whitespace-nowrap cursor-pointer"
            >
              <Users className="h-5 w-5 text-[#246B3D]" aria-hidden="true" />
              <span>Novos jogadores</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
