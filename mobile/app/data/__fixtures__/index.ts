import type { Player } from '~/types'

export const playersFixture: Player[] = [
  {
    id: "1",
    name: "Player 1",
    score: 0,
    position: 1
  },
  {
    id: "2",
    name: "Player 2",
    score: 0,
    position: 2
  },
  {
    id: "3",
    name: "Player 3",
    score: 0,
    position: 3
  }
]

export const playerFixture: Player | undefined = playersFixture[0]
