import React, { useEffect, useRef, useState } from 'react';
import {
  BASE_SNOUT_CM,
  CARD_HEIGHT_CM,
  CARD_WIDTH_CM,
  PointCm,
  RankedTurn,
} from '../types/game';
import { clampToCardboardCm } from '../utils/gameLogic';
import { ReindeerSvg, TapeCorner } from './ReindeerSvg';

export type CardboardMode =
  | 'preview'
  | 'memorize'
  | 'blindfold'
  | 'result'
  | 'ranking';

interface ReindeerCardboardProps {
  mode: CardboardMode;
  offsetCm?: PointCm;
  placedCm?: PointCm | null;
  canPlace?: boolean;
  countdown?: number;
  rankedTurns?: RankedTurn[];
  highlightedOrder?: number | null;
  onSelectOrder?: (orderNumber: number | null) => void;
  onPlaceNose?: (pointCm: PointCm) => void;
  sizeClassName?: string;
}

export const ReindeerCardboard: React.FC<ReindeerCardboardProps> = ({
  mode,
  offsetCm = { xCm: 0, yCm: 0 },
  placedCm = null,
  canPlace = false,
  countdown = 0,
  rankedTurns = [],
  highlightedOrder = null,
  onSelectOrder,
  onPlaceNose,
  sizeClassName = 'w-full max-w-[360px] sm:max-w-[400px]',
}) => {
  const boardRef = useRef<HTMLDivElement>(null);
  const prevModeRef = useRef<CardboardMode>(mode);
  const [cursorCm, setCursorCm] = useState<PointCm>({ xCm: 25, yCm: 35 });
  const [keyboardUsed, setKeyboardUsed] = useState(false);
  const [showLiftingBlindfold, setShowLiftingBlindfold] = useState(false);

  // Reset keyboard cursor when entering blindfold mode; animate blindfold lift when revealing result
  useEffect(() => {
    if (mode === 'blindfold') {
      setCursorCm({ xCm: 25, yCm: 35 });
      setKeyboardUsed(false);
      setShowLiftingBlindfold(false);
    } else if (prevModeRef.current === 'blindfold' && mode === 'result') {
      setShowLiftingBlindfold(true);
      const timer = window.setTimeout(() => {
        setShowLiftingBlindfold(false);
      }, 360);
      prevModeRef.current = mode;
      return () => window.clearTimeout(timer);
    }
    prevModeRef.current = mode;
  }, [mode]);

  // Global keyboard controls when blindfolded and ready to place nose
  useEffect(() => {
    if (mode !== 'blindfold' || !canPlace || !onPlaceNose) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')
      ) {
        return;
      }

      const step = event.shiftKey ? 0.6 : 1.8;

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setKeyboardUsed(true);
        setCursorCm((prev) =>
          clampToCardboardCm({ xCm: prev.xCm, yCm: prev.yCm - step })
        );
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setKeyboardUsed(true);
        setCursorCm((prev) =>
          clampToCardboardCm({ xCm: prev.xCm, yCm: prev.yCm + step })
        );
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setKeyboardUsed(true);
        setCursorCm((prev) =>
          clampToCardboardCm({ xCm: prev.xCm - step, yCm: prev.yCm })
        );
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setKeyboardUsed(true);
        setCursorCm((prev) =>
          clampToCardboardCm({ xCm: prev.xCm + step, yCm: prev.yCm })
        );
      } else if (event.key === 'Enter' || event.key === ' ') {
        // Avoid double-triggering if focus is on the sound button in header
        if (target && target.tagName === 'BUTTON' && target !== boardRef.current) {
          return;
        }
        event.preventDefault();
        onPlaceNose(cursorCm);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, canPlace, cursorCm, onPlaceNose]);

  const handlePointerPlace = (event: React.PointerEvent<HTMLDivElement>) => {
    if (mode !== 'blindfold' || !canPlace || !onPlaceNose) return;
    if (!boardRef.current) return;

    const rect = boardRef.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    const rawPoint = {
      xCm: relX * CARD_WIDTH_CM,
      yCm: relY * CARD_HEIGHT_CM,
    };

    onPlaceNose(clampToCardboardCm(rawPoint));
  };

  // Convert cm to SVG units (10 units = 1 cm in 500x700 viewBox)
  const offsetXUnits = offsetCm.xCm * 10;
  const offsetYUnits = offsetCm.yCm * 10;
  const targetUnits = {
    x: (BASE_SNOUT_CM.xCm + offsetCm.xCm) * 10,
    y: (BASE_SNOUT_CM.yCm + offsetCm.yCm) * 10,
  };

  const placedLeftPct = placedCm ? (placedCm.xCm / CARD_WIDTH_CM) * 100 : 0;
  const placedTopPct = placedCm ? (placedCm.yCm / CARD_HEIGHT_CM) * 100 : 0;

  return (
    <div className={`relative mx-auto select-none ${sizeClassName}`}>
      {/* Masking tape corners */}
      <TapeCorner className="absolute -top-3 -left-5 z-30 w-20 -rotate-12 sm:w-24" />
      <TapeCorner className="absolute -top-3 -right-5 z-30 w-20 rotate-12 sm:w-24" />
      <TapeCorner className="absolute -bottom-3 -left-4 z-30 hidden w-16 rotate-12 sm:block" />
      <TapeCorner className="absolute -bottom-3 -right-4 z-30 hidden w-16 -rotate-12 sm:block" />

      {/* 50 x 70 cm Cardboard Frame (5:7 aspect ratio) */}
      <div
        ref={boardRef}
        onPointerDown={handlePointerPlace}
        role={mode === 'blindfold' && canPlace ? 'button' : undefined}
        tabIndex={mode === 'blindfold' && canPlace ? 0 : undefined}
        aria-label={
          mode === 'blindfold'
            ? canPlace
              ? 'Cartolina tapada pela venda. Toca ou usa as setas e Enter para colar o nariz.'
              : 'Cartolina tapada pela venda durante a contagem das voltas.'
            : 'Cartolina amarelo-creme de 50 por 70 centímetros com uma rena desenhada'
        }
        className={`cardboard-surface relative aspect-[5/7] w-full overflow-hidden rounded-xl transition-transform ${
          mode === 'blindfold' && canPlace
            ? 'cursor-crosshair focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#162A4A]'
            : ''
        }`}
      >
        {/* Subtle cardboard dimensions corner label (quiet metadata, not a pill) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-2 z-10 text-[11px] font-semibold tracking-wide text-[#8E7C4F]/75 tabular-nums"
        >
          50 × 70 cm
        </span>

        {/* CRITICAL: Do NOT render the reindeer in the DOM while blindfold is on */}
        {mode !== 'blindfold' && (
          <svg
            viewBox="0 0 500 700"
            className="h-full w-full"
            role="img"
            aria-label="Rena desenhada numa cartolina"
          >
            {/* Subtle corner craft border */}
            <rect
              x="16"
              y="16"
              width="468"
              height="668"
              rx="10"
              fill="none"
              stroke="#DFCA8E"
              strokeWidth="2"
              strokeDasharray="8 8"
            />

            <ReindeerSvg
              offsetXUnits={mode === 'ranking' || mode === 'preview' ? 0 : offsetXUnits}
              offsetYUnits={mode === 'ranking' || mode === 'preview' ? 0 : offsetYUnits}
              showTargetRing={mode === 'memorize' || mode === 'result' || mode === 'ranking'}
              showFixedNose={mode === 'preview'}
            />

            {/* Dashed measurement line on Result screen */}
            {mode === 'result' && placedCm && (
              <line
                x1={targetUnits.x}
                y1={targetUnits.y}
                x2={placedCm.xCm * 10}
                y2={placedCm.yCm * 10}
                stroke="#162A4A"
                strokeWidth="3.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
            )}

            {/* All numbered noses on Ranking screen (relative to centered reindeer snout) */}
            {mode === 'ranking' &&
              rankedTurns.map((turn) => {
                const absX = Math.min(
                  472,
                  Math.max(28, (BASE_SNOUT_CM.xCm + turn.relativeCm.xCm) * 10)
                );
                const absY = Math.min(
                  672,
                  Math.max(28, (BASE_SNOUT_CM.yCm + turn.relativeCm.yCm) * 10)
                );
                const isHighlighted = highlightedOrder === turn.orderNumber;
                const isWinner = turn.rank === 1;
                const radius = isHighlighted ? 26 : isWinner ? 23 : 20;

                return (
                  <g
                    key={turn.orderNumber}
                    transform={`translate(${absX}, ${absY})`}
                    className="cursor-pointer transition-transform duration-150"
                    onMouseEnter={() => onSelectOrder?.(turn.orderNumber)}
                    onMouseLeave={() => onSelectOrder?.(null)}
                    onClick={() =>
                      onSelectOrder?.(
                        isHighlighted ? null : turn.orderNumber
                      )
                    }
                  >
                    {isHighlighted && (
                      <circle
                        cx="0"
                        cy="0"
                        r={radius + 7}
                        fill="none"
                        stroke="#162A4A"
                        strokeWidth="3"
                      />
                    )}
                    <circle
                      cx="0"
                      cy="0"
                      r={radius}
                      fill={isWinner ? '#D92626' : '#E03B3B'}
                      stroke={isHighlighted ? '#162A4A' : '#7F1D1D'}
                      strokeWidth={isHighlighted ? '4' : '3'}
                    />
                    <ellipse
                      cx={-radius * 0.34}
                      cy={-radius * 0.34}
                      rx={radius * 0.28}
                      ry={radius * 0.18}
                      transform="rotate(-25)"
                      fill="#FCA5A5"
                      opacity="0.65"
                    />
                    <text
                      x="0"
                      y="6"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize={isWinner ? '19' : '16'}
                      fontWeight="800"
                      style={{ fontVariantNumeric: 'tabular-nums' }}
                    >
                      {turn.rank}
                    </text>
                  </g>
                );
              })}
          </svg>
        )}

        {/* Placed red nose with bounce animation on Result screen */}
        {mode === 'result' && placedCm && (
          <div
            className="animate-nose-bounce pointer-events-none absolute z-20"
            style={{
              left: `${placedLeftPct}%`,
              top: `${placedTopPct}%`,
              width: '13.5%',
              aspectRatio: '64 / 52',
            }}
          >
            <svg viewBox="0 0 64 52" className="h-full w-full drop-shadow-md" aria-hidden="true">
              <ellipse
                cx="32"
                cy="26"
                rx="28"
                ry="21"
                fill="#E01111"
                stroke="#16110D"
                strokeWidth="4.5"
              />
              <path
                d="M 15 20 Q 22 12 32 13"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.88"
              />
            </svg>
          </div>
        )}

        {/* Lifting blindfold transition on entering Result screen */}
        {showLiftingBlindfold && mode === 'result' && (
          <div
            aria-hidden="true"
            className="animate-blindfold-lift pointer-events-none absolute inset-0 z-30 bg-[#162A4A]"
          />
        )}

        {/* Dark-blue Blindfold overlay during Blindfold screen */}
        {mode === 'blindfold' && (
          <div
            className="animate-blindfold-drop absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#162A4A] px-6 text-center text-white"
          >
            {/* Blindfold stitched fabric pattern & strap details */}
            <svg
              viewBox="0 0 500 700"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Elastic band silhouette */}
              <rect x="0" y="310" width="500" height="80" fill="#0F1F38" opacity="0.55" />
              {/* Soft stitched sleep-mask contour */}
              <rect
                x="22"
                y="22"
                width="456"
                height="656"
                rx="22"
                fill="none"
                stroke="#3A5B8C"
                strokeWidth="3"
                strokeDasharray="10 8"
              />
              {/* Subtle nose bridge curve motif in the center */}
              <path
                d="M 110 350 Q 185 315 250 358 Q 315 315 390 350"
                fill="none"
                stroke="#2B4875"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>

            {/* Keyboard aiming ring (only visible when player uses arrow keys) */}
            {canPlace && keyboardUsed && (
              <div
                className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-dashed border-white bg-[#D92626]/75 shadow-lg"
                style={{
                  left: `${(cursorCm.xCm / CARD_WIDTH_CM) * 100}%`,
                  top: `${(cursorCm.yCm / CARD_HEIGHT_CM) * 100}%`,
                  width: '12%',
                  aspectRatio: '1 / 1',
                }}
                aria-hidden="true"
              />
            )}

            <div className="relative z-10 max-w-xs space-y-3">
              {!canPlace ? (
                <>
                  <p className="font-display text-3xl tracking-wide text-[#FFE9A3] sm:text-4xl">
                    A dar voltas… {countdown}
                  </p>
                  <p className="text-base font-semibold text-slate-200">
                    Não espreites! Segura bem o nariz vermelho.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-display text-3xl tracking-wide text-white sm:text-4xl">
                    Toca para colar o nariz!
                  </p>
                  <p className="text-sm font-semibold text-slate-200">
                    Usa o dedo, o rato ou as setas do teclado e carrega em Enter.
                  </p>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
