import {
  BASE_SNOUT_CM,
  CARD_HEIGHT_CM,
  CARD_WIDTH_CM,
  MAX_PLAYERS,
  PointCm,
  RankedTurn,
  TurnResult,
} from '../types/game';

const PLAYERS_STORAGE_KEY = 'nariz_da_rena_jogadores_v1';
const SOUND_STORAGE_KEY = 'nariz_da_rena_som_v1';

export function loadSavedPlayers(): string[] {
  try {
    const raw = window.localStorage.getItem(PLAYERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === 'string')
      .map((name) => name.trim())
      .filter((name) => name.length > 0)
      .slice(0, MAX_PLAYERS);
  } catch {
    return [];
  }
}

export function savePlayers(players: string[]): void {
  try {
    window.localStorage.setItem(
      PLAYERS_STORAGE_KEY,
      JSON.stringify(players.slice(0, MAX_PLAYERS))
    );
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function loadSoundPreference(): boolean {
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (raw === null) return true;
    return raw === 'true';
  } catch {
    return true;
  }
}

export function saveSoundPreference(enabled: boolean): void {
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
  } catch {
    // Ignore storage errors
  }
}

export function generateReindeerOffset(previousOffset?: PointCm): PointCm {
  const maxDx = 6.5;
  const maxDy = 8.0;

  for (let attempt = 0; attempt < 20; attempt++) {
    const xCm = Number(((Math.random() * 2 - 1) * maxDx).toFixed(2));
    const yCm = Number(((Math.random() * 2 - 1) * maxDy).toFixed(2));
    if (!previousOffset) {
      return { xCm, yCm };
    }
    const delta = Math.hypot(xCm - previousOffset.xCm, yCm - previousOffset.yCm);
    if (delta >= 3.0) {
      return { xCm, yCm };
    }
  }

  return {
    xCm: previousOffset && previousOffset.xCm > 0 ? -4.5 : 4.5,
    yCm: previousOffset && previousOffset.yCm > 0 ? -5.0 : 5.0,
  };
}

export function getTargetSnoutCm(offsetCm: PointCm): PointCm {
  return {
    xCm: BASE_SNOUT_CM.xCm + offsetCm.xCm,
    yCm: BASE_SNOUT_CM.yCm + offsetCm.yCm,
  };
}

export function clampToCardboardCm(point: PointCm): PointCm {
  const margin = 1.2;
  return {
    xCm: Math.min(CARD_WIDTH_CM - margin, Math.max(margin, point.xCm)),
    yCm: Math.min(CARD_HEIGHT_CM - margin, Math.max(margin, point.yCm)),
  };
}

export function calculateDistanceCm(a: PointCm, b: PointCm): {
  distanceCm: number;
  rawDistanceCm: number;
} {
  const rawDistanceCm = Math.hypot(a.xCm - b.xCm, a.yCm - b.yCm);
  const distanceCm = Math.round(rawDistanceCm * 10) / 10;
  return { distanceCm, rawDistanceCm };
}

export function formatDistancePt(distanceCm: number): string {
  return `${distanceCm.toFixed(1).replace('.', ',')} cm`;
}

export function getFeedbackMessage(distanceCm: number): string {
  if (distanceCm < 1.5) return 'Em cheio!';
  if (distanceCm < 4.5) return 'Quase!';
  if (distanceCm < 10.0) return 'Muito perto!';
  if (distanceCm < 20.0) return 'Por um triz!';
  return 'Ai, a rena!';
}

export function computeRanking(results: TurnResult[]): RankedTurn[] {
  const indexed = results.map((result, idx) => ({
    ...result,
    orderNumber: idx + 1,
  }));

  indexed.sort((a, b) => {
    if (a.distanceCm !== b.distanceCm) {
      return a.distanceCm - b.distanceCm;
    }
    if (Math.abs(a.rawDistanceCm - b.rawDistanceCm) > 0.001) {
      return a.rawDistanceCm - b.rawDistanceCm;
    }
    return a.orderNumber - b.orderNumber;
  });

  const ranked: RankedTurn[] = [];
  for (let i = 0; i < indexed.length; i++) {
    const current = indexed[i];
    const prev = ranked[i - 1];
    const rank =
      prev && prev.distanceCm === current.distanceCm ? prev.rank : i + 1;
    ranked.push({
      ...current,
      rank,
    });
  }

  return ranked;
}
