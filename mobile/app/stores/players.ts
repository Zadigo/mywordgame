import { playersFixture } from '~/data/__fixtures__'
import type { Player } from "~/types"

export const usePlayerStore = defineStore('players', () => {
  const players = ref<Player[]>(playersFixture)
  const isStarted = ref<boolean>(false)

  const currentRandomization = ref<Player[]>([])
  const { history } = useRefHistory(currentRandomization)

  /**
   * This is the main functon that randomizes the different
   * attributes of each player. For instance, it chooses who are the
   * citizens, undercovers, mr.white, and special roles. It also
   * assigns secret words to each player based on their role.
   * 
   * It should be called when the game starts.
   */
  function randomize() {
    // Randomly assign roles and secret words to players
  }

  return {
    /**
     * Randomizes the players' roles and secret words.
     * Should be called when the game starts.
     */
    randomize,
    /**
     * The list of players in the game.
     */
    players,
    /**
     * Whether the game has started.
     * @default false
     */
    isStarted,
    /**
     * This holds the current randomization for the state of
     * each players in the current game.
     * It is updated each time the `randomize` function
     * is called.
     */
    currentRandomization,
    /**
     * History of all previous randomizations
     */
    randomizationHistory: history,
  }
})
