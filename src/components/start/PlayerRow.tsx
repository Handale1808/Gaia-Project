// src/components/start/PlayerRow.tsx

"use client"

import { FC } from "react"

interface Faction {
  faction_id: string
  name: string
}

interface PlayerRowProps {
  index: number
  name: string
  factionId: string
  factions: Faction[]
  factionsLoading: boolean
  onChange: (field: "name" | "factionId", value: string) => void
}

const PlayerRow: FC<PlayerRowProps> = ({
  index,
  name,
  factionId,
  factions,
  factionsLoading,
  onChange,
}) => {
  return (
    <div>
      <label htmlFor={`player-name-${index}`}>Player {index + 1} Name</label>
      <input
        id={`player-name-${index}`}
        type="text"
        value={name}
        required
        onChange={(e) => onChange("name", e.target.value)}
      />

      <label htmlFor={`player-faction-${index}`}>Player {index + 1} Faction</label>
      <select
        id={`player-faction-${index}`}
        value={factionId}
        required
        disabled={factionsLoading}
        onChange={(e) => onChange("factionId", e.target.value)}
      >
        {factionsLoading ? (
          <option value="" disabled>Loading factions...</option>
        ) : (
          <option value="" disabled>Select a faction</option>
        )}
        {factions.map((faction) => (
          <option key={faction.faction_id} value={faction.faction_id}>
            {faction.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default PlayerRow