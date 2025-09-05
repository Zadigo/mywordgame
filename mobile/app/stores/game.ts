export const useGameStore = defineStore('game', () => {
  return {

  }
})

export interface GameSettings {
  difficulty: 'Easy' | 'Medium' | 'Hard'
  sound: boolean
  music: boolean
  uses_roles: boolean
}

/**
 * Store to manage game settings such as difficulty,
 * sound, music, and whether special roles are used.
 */
export const useSettingsStore = defineStore('settings', () => {
  const currentSettings: GameSettings = reactive({
    difficulty: 'Easy',
    sound: true,
    music: true,
    uses_roles: false
  })
  
  const minNumberOfPlayers = ref<number>(5)
  const maxNumberOfPlayers = ref<number>(15)
  const numberOfPlayers = ref<number>(5)

  const maxNumberOfUnderCoverPlayers = computed(() => {
    if (numberOfPlayers.value < 7) return 1
    if (numberOfPlayers.value < 10) return 2
    if (numberOfPlayers.value < 13) return 3
    return 4
  })

  const maxNumberOfMrWhitePlayers = computed(() => {
    if (numberOfPlayers.value < 10) return 0
    if (numberOfPlayers.value < 14) return 1
    return 2
  })

  const numberOfCitizens = computed(() => numberOfPlayers.value - maxNumberOfUnderCoverPlayers.value - maxNumberOfMrWhitePlayers.value)

  return {
    numberOfCitizens,
    /**
     * The maximum number of undercover players allowed
     * based on the current number of players.
     * @default 1
     */
    maxNumberOfUnderCoverPlayers,
    /**
     * The maximum number of Mr. White players allowed
     * based on the current number of players.
     * @default 2
     */
    maxNumberOfMrWhitePlayers,
    /**
     * The minimum number of players required to start a game.
     * @default 5
     */
    minNumberOfPlayers,
    /**
     * The maximum number of players allowed in a game.
     * @default 15
     */
    maxNumberOfPlayers,
    /**
     * The current number of players set for the game.
     * Must be between `minNumberOfPlayers` and `maxNumberOfPlayers`.
     * @default 5
     */
    numberOfPlayers,
    /**
     * The current game settings.
     */
    currentSettings
  }
})
