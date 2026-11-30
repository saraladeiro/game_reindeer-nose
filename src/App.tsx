import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HeaderBar } from './components/HeaderBar';
import { PlayStage } from './components/PlayStage';
import { RankingScreen } from './components/RankingScreen';
import { StartScreen } from './components/StartScreen';
import {
  GameScreen,
  MAX_PLAYERS,
  PointCm,
  TurnResult,
} from './types/game';
import {
  calculateDistanceCm,
  computeRanking,
  generateReindeerOffset,
  getTargetSnoutCm,
  loadSavedPlayers,
  loadSoundPreference,
  savePlayers,
  saveSoundPreference,
} from './utils/gameLogic';
import { playNoseStickSound, playSpinTickSound } from './utils/sound';

export default function App() {
  const [players, setPlayers] = useState<string[]>(() => loadSavedPlayers());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() =>
    loadSoundPreference()
  );

  const [screen, setScreen] = useState<GameScreen>('start');
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [currentOffsetCm, setCurrentOffsetCm] = useState<PointCm>(() =>
    generateReindeerOffset()
  );
  const [countdown, setCountdown] = useState(3);
  const [canPlace, setCanPlace] = useState(false);
  const [results, setResults] = useState<TurnResult[]>([]);
  const [lastResult, setLastResult] = useState<TurnResult | null>(null);

  const prevOffsetRef = useRef<PointCm | undefined>(undefined);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  // Persist players whenever list changes
  useEffect(() => {
    savePlayers(players);
  }, [players]);

  // Persist sound preference
  useEffect(() => {
    saveSoundPreference(soundEnabled);
  }, [soundEnabled]);

  // 3-second spin countdown during Blindfold screen
  useEffect(() => {
    if (screen !== 'blindfold') return;

    setCountdown(3);
    setCanPlace(false);
    playSpinTickSound(soundEnabledRef.current);

    const t1 = window.setTimeout(() => {
      setCountdown(2);
      playSpinTickSound(soundEnabledRef.current);
    }, 950);

    const t2 = window.setTimeout(() => {
      setCountdown(1);
      playSpinTickSound(soundEnabledRef.current);
    }, 1900);

    const t3 = window.setTimeout(() => {
      setCountdown(0);
      setCanPlace(true);
    }, 2850);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [screen, currentPlayerIndex]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const handleAddPlayer = useCallback(
    (rawName: string): boolean => {
      const trimmed = rawName.trim();
      if (!trimmed || players.length >= MAX_PLAYERS) return false;
      setPlayers((prev) => [...prev, trimmed]);
      return true;
    },
    [players.length]
  );

  const handleRemovePlayer = useCallback((index: number) => {
    setPlayers((prev) => prev.filter((_, idx) => idx !== index));
  }, []);

  const handleClearPlayers = useCallback(() => {
    setPlayers([]);
  }, []);

  const startRoundWithPlayers = useCallback((roundPlayers: string[]) => {
    if (roundPlayers.length === 0) return;
    const firstOffset = generateReindeerOffset(prevOffsetRef.current);
    prevOffsetRef.current = firstOffset;

    setResults([]);
    setLastResult(null);
    setCurrentPlayerIndex(0);
    setCurrentOffsetCm(firstOffset);
    setScreen('memorize');
  }, []);

  const handleStartGame = useCallback(
    (pendingName?: string) => {
      let nextPlayers = players;
      if (pendingName && pendingName.trim() && players.length < MAX_PLAYERS) {
        nextPlayers = [...players, pendingName.trim()];
        setPlayers(nextPlayers);
      }
      if (nextPlayers.length === 0) return;
      startRoundWithPlayers(nextPlayers);
    },
    [players, startRoundWithPlayers]
  );

  const handlePutBlindfold = useCallback(() => {
    setScreen('blindfold');
  }, []);

  const handlePlaceNose = useCallback(
    (placedCm: PointCm) => {
      if (screen !== 'blindfold' || !canPlace) return;

      const targetCm = getTargetSnoutCm(currentOffsetCm);
      const { distanceCm, rawDistanceCm } = calculateDistanceCm(
        placedCm,
        targetCm
      );

      const relativeCm: PointCm = {
        xCm: placedCm.xCm - targetCm.xCm,
        yCm: placedCm.yCm - targetCm.yCm,
      };

      const turnResult: TurnResult = {
        playerIndex: currentPlayerIndex,
        playerName: players[currentPlayerIndex] ?? `Jogador ${currentPlayerIndex + 1}`,
        targetCm,
        placedCm,
        relativeCm,
        distanceCm,
        rawDistanceCm,
      };

      playNoseStickSound(soundEnabled, distanceCm < 1.5);
      setLastResult(turnResult);
      setResults((prev) => [...prev, turnResult]);
      setScreen('result');
    },
    [screen, canPlace, currentOffsetCm, currentPlayerIndex, players, soundEnabled]
  );

  const handleNextPlayer = useCallback(() => {
    const nextIdx = currentPlayerIndex + 1;
    if (nextIdx >= players.length) {
      setScreen('ranking');
      return;
    }

    const nextOffset = generateReindeerOffset(prevOffsetRef.current);
    prevOffsetRef.current = nextOffset;

    setCurrentPlayerIndex(nextIdx);
    setCurrentOffsetCm(nextOffset);
    setLastResult(null);
    setScreen('memorize');
  }, [currentPlayerIndex, players.length]);

  const handlePlayAgain = useCallback(() => {
    startRoundWithPlayers(players);
  }, [players, startRoundWithPlayers]);

  const handleReturnToStart = useCallback(() => {
    setScreen('start');
    setLastResult(null);
  }, []);

  const rankedTurns = useMemo(() => computeRanking(results), [results]);

  return (
    <div className="craft-bg flex min-h-screen flex-col text-[#241D15]">
      <HeaderBar
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        showResetButton={screen !== 'start'}
        onResetToStart={handleReturnToStart}
      />

      <div className="flex-1">
        {screen === 'start' && (
          <StartScreen
            players={players}
            onAddPlayer={handleAddPlayer}
            onRemovePlayer={handleRemovePlayer}
            onClearPlayers={handleClearPlayers}
            onStartGame={handleStartGame}
          />
        )}

        {(screen === 'memorize' ||
          screen === 'blindfold' ||
          screen === 'result') && (
          <PlayStage
            phase={screen}
            playerName={
              players[currentPlayerIndex] ??
              `Jogador ${currentPlayerIndex + 1}`
            }
            playerIndex={currentPlayerIndex}
            totalPlayers={players.length}
            offsetCm={currentOffsetCm}
            countdown={countdown}
            canPlace={canPlace}
            lastResult={lastResult}
            onPutBlindfold={handlePutBlindfold}
            onPlaceNose={handlePlaceNose}
            onNextPlayer={handleNextPlayer}
          />
        )}

        {screen === 'ranking' && (
          <RankingScreen
            rankedTurns={rankedTurns}
            soundEnabled={soundEnabled}
            onPlayAgain={handlePlayAgain}
            onNewPlayers={handleReturnToStart}
          />
        )}
      </div>
    </div>
  );
}
