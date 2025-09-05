export const specialRoles = [
  'Sorcerer'
] as const

export type SpecialRoles = (typeof specialRoles)[number]

/**
 * Represents a player in the game with various attributes
 * such as their role, score, and secret word.
 */
export interface Player {
  id: string
  name: string
  score: number
  position: number
  secret_word: string | null
  special_role: SpecialRoles | null
  is_voted_out: boolean
  is_citizen: boolean
  is_undercover: boolean
  is_mr_white: boolean
}
