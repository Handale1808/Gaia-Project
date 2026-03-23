// src/app/start/page.tsx

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import PlayerRow from "@/components/start/PlayerRow";

interface Faction {
  faction_id: string;
  name: string;
}

interface PlayerEntry {
  name: string;
  factionId: string;
}

export default function StartPage() {
  const router = useRouter();
  const supabase = createClient();

  const [playerCount, setPlayerCount] = useState<number>(2);
  const [players, setPlayers] = useState<PlayerEntry[]>([
    { name: "", factionId: "" },
    { name: "", factionId: "" },
  ]);
  const [factions, setFactions] = useState<Faction[]>([]);
  const [factionsLoading, setFactionsLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFactions = async () => {
      const { data, error } = await supabase
        .from("factions")
        .select("faction_id, name");

      if (error) {
        setError(`Supabase error: ${error.message}`);
      } else {
        setFactions(data ?? []);
      }

      setFactionsLoading(false);
    };

    fetchFactions();
    console.log("Factions loaded", factions);
  }, []);

  const handlePlayerCountChange = (newCount: number) => {
    const clamped = Math.min(4, Math.max(1, newCount));
    const updated =
      clamped > players.length
        ? [
            ...players,
            ...Array.from({ length: clamped - players.length }, () => ({
              name: "",
              factionId: "",
            })),
          ]
        : players.slice(0, clamped);

    setPlayerCount(clamped);
    setPlayers(updated);
  };

  const handlePlayerChange = (
    index: number,
    field: "name" | "factionId",
    value: string,
  ) => {
    const updated = players.map((player, i) =>
      i === index ? { ...player, [field]: value } : player,
    );
    setPlayers(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (submitting) return;

    setSubmitting(true);
    setError(null);

    const { data: gameData, error: gameError } = await supabase
      .from("games")
      .insert({ status: "active", round: 1 })
      .select("game_id")
      .single();

    if (gameError || !gameData) {
      setError("Failed to create game. Please try again.");
      setSubmitting(false);
      return;
    }

    const gameId = gameData.game_id;

    const playerInserts = players.map((player) => ({
      name: player.name,
      faction: player.factionId,
      game: gameId,
    }));

    const { error: playersError } = await supabase
      .from("players")
      .insert(playerInserts);

    if (playersError) {
      setError("Failed to save players. Please try again.");
      setSubmitting(false);
      return;
    }

    router.push(`/game/${gameId}`);
  };

  return (
    <main>
      <h1>Start a New Game</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="player-count">Number of Players</label>
        <input
          id="player-count"
          type="number"
          min={1}
          max={4}
          value={playerCount}
          onChange={(e) => handlePlayerCountChange(Number(e.target.value))}
        />

        {players.map((player, index) => (
          <PlayerRow
            key={index}
            index={index}
            name={player.name}
            factionId={player.factionId}
            factions={factions}
            factionsLoading={factionsLoading}
            onChange={(field, value) => handlePlayerChange(index, field, value)}
          />
        ))}

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? "Starting..." : "Start Game"}
        </button>
      </form>
    </main>
  );
}
