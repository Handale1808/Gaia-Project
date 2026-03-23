"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

interface PlayerWithFaction {
  player_id: string
  name: string
  factions: {
    name: string
  } | null
}

export default function GamePage() {
  const { game_id } = useParams<{ game_id: string }>()
  const supabase = createClient()

  const [players, setPlayers] = useState<PlayerWithFaction[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPlayers = async () => {
      const { data, error } = await supabase
        .from("players")
        .select("player_id, name, factions(name)")
        .eq("game", game_id)

      if (error) {
        setError("Failed to load game data. Please refresh and try again.")
      } else {
        setPlayers((data as PlayerWithFaction[]) ?? [])
      }

      setLoading(false)
    }

    if (game_id) fetchPlayers()
  }, [game_id])

  if (loading) return <p>Loading game...</p>
  if (error) return <p role="alert">{error}</p>

  return (
    <main>
      <h1>Game</h1>
      <ul>
        {players.map((player) => (
          <li key={player.player_id}>
            {player.name} — {player.factions?.name ?? "No faction"}
          </li>
        ))}
      </ul>
    </main>
  )
}