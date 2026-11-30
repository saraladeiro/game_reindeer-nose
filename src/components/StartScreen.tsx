import React, { useRef, useState } from 'react';
import { Plus, Trash2, Play, Users } from 'lucide-react';
import { MAX_PLAYERS } from '../types/game';
import { ReindeerCardboard } from './ReindeerCardboard';

interface StartScreenProps {
  players: string[];
  onAddPlayer: (name: string) => boolean;
  onRemovePlayer: (index: number) => void;
  onClearPlayers: () => void;
  onStartGame: (pendingName?: string) => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  players,
  onAddPlayer,
  onRemovePlayer,
  onClearPlayers,
  onStartGame,
}) => {
  const [nameInput, setNameInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = (event?: React.FormEvent) => {
    event?.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setErrorMsg('Escreve um nome antes de juntar.');
      inputRef.current?.focus();
      return;
    }
    if (players.length >= MAX_PLAYERS) {
      setErrorMsg(`Já atingiste o limite de ${MAX_PLAYERS} jogadores.`);
      return;
    }
    const added = onAddPlayer(trimmed);
    if (added) {
      setNameInput('');
      setErrorMsg(null);
      inputRef.current?.focus();
    }
  };

  const handleStartClick = () => {
    const trimmed = nameInput.trim();
    if (players.length === 0 && !trimmed) {
      setErrorMsg('Junta pelo menos 1 jogador para começar.');
      inputRef.current?.focus();
      return;
    }
    setErrorMsg(null);
    if (trimmed && players.length < MAX_PLAYERS) {
      setNameInput('');
      onStartGame(trimmed);
      return;
    }
    onStartGame();
  };

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Title, 2-sentence rules, player list & Start CTA */}
        <section className="order-1 space-y-6 lg:col-span-7">
          <div className="space-y-3">
            <h1 className="font-display text-4xl leading-tight text-[#241D15] text-balance sm:text-5xl lg:text-6xl">
              Nariz da Rena
            </h1>
            <p className="max-w-xl text-lg leading-relaxed font-semibold text-[#3C3226]">
              Memoriza onde fica o focinho da rena e põe a venda. Depois das
              voltas, cola o nariz vermelho o mais perto possível!
            </p>
          </div>

          {/* Craft card for adding players */}
          <div className="rounded-2xl border-2 border-[#D9CFA9] bg-[#FFFDF4] p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#246B3D]" aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-[#241D15]">
                  Jogadores
                </h2>
              </div>
              <span className="text-sm font-bold text-[#5E5240] tabular-nums">
                {players.length} / {MAX_PLAYERS}
              </span>
            </div>

            <form onSubmit={handleAdd} className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="player-name-input" className="sr-only">
                Nome do jogador
              </label>
              <input
                ref={inputRef}
                id="player-name-input"
                type="text"
                maxLength={24}
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Escreve um nome (ex.: Inês)"
                disabled={players.length >= MAX_PLAYERS}
                className="min-h-[48px] w-full flex-1 rounded-xl border-2 border-[#D6C99E] bg-white px-4 text-base font-bold text-[#241D15] placeholder:font-semibold placeholder:text-[#8A7B64] focus:border-[#162A4A] focus:outline-none disabled:bg-[#F4EFE0]"
              />
              <button
                type="submit"
                disabled={players.length >= MAX_PLAYERS}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#1B5731] bg-[#246B3D] px-5 py-2.5 text-base font-extrabold text-white transition-colors hover:bg-[#1D5832] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#162A4A] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="h-5 w-5" aria-hidden="true" />
                <span>Juntar</span>
              </button>
            </form>

            {errorMsg && (
              <p
                role="alert"
                className="mt-2.5 text-sm font-bold text-[#B91C1C]"
              >
                {errorMsg}
              </p>
            )}

            {/* Player list */}
            {players.length > 0 ? (
              <div className="mt-5 space-y-2.5">
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2" aria-label="Lista de jogadores">
                  {players.map((player, index) => (
                    <li
                      key={`${player}-${index}`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#E6D9B3] bg-[#FFF8DF] px-3.5 py-2"
                    >
                      <span className="truncate text-base font-bold text-[#241D15]">
                        <span className="mr-2 text-[#7A6949] tabular-nums">
                          {index + 1}.
                        </span>
                        {player}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemovePlayer(index)}
                        aria-label={`Remover ${player}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#7A3535] transition-colors hover:bg-[#FDE2E2] hover:text-[#B91C1C] focus-visible:outline-2 focus-visible:outline-[#162A4A] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>

                {players.length > 1 && (
                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={onClearPlayers}
                      className="text-sm font-bold text-[#6E5F47] underline-offset-4 hover:text-[#241D15] hover:underline focus-visible:outline-2 focus-visible:outline-[#162A4A] cursor-pointer"
                    >
                      Limpar jogadores
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <p className="mt-4 text-sm font-semibold text-[#695B45]">
                Junta entre 1 e 10 jogadores. Os nomes ficam guardados para a
                próxima visita.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleStartClick}
            className="inline-flex min-h-[58px] w-full items-center justify-center gap-3 rounded-2xl border-b-4 border-[#8A1414] bg-[#D92626] px-8 py-3.5 text-xl font-extrabold text-white shadow-md transition-all hover:bg-[#C41E1E] active:translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#162A4A] sm:w-auto sm:min-w-[260px] cursor-pointer"
          >
            <Play className="h-6 w-6 fill-current" aria-hidden="true" />
            <span>Começar</span>
          </button>
        </section>

        {/* Right column: Preview cardboard with reindeer */}
        <aside className="order-2 flex justify-center lg:col-span-5">
          <ReindeerCardboard
            mode="preview"
            sizeClassName="w-full max-w-[270px] sm:max-w-[320px] lg:max-w-[350px]"
          />
        </aside>
      </div>
    </main>
  );
};
