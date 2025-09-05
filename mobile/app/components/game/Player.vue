<template>
  <ion-col size="6">
    <ion-card @click="editPlayerName = true">
      <ion-card-content v-if="editPlayerName">
        <ion-input v-model="player.name" fill="solid" placeholder="Nom du joueur" />
        <ion-button expand="block" @click="setSecretWord">
          Mot secret
        </ion-button>
      </ion-card-content>

      <ion-card-content v-else>
        <ion-avatar>
          <img src="/avatar1.png" />
        </ion-avatar>
        
        {{ player.name }}
      </ion-card-content>
    </ion-card>
  </ion-col>
</template>

<script setup lang="ts">
import type { Player } from '~/types'

const props = defineProps<{ player: Player }>()
const emit = defineEmits<{ 'secret-word': [player: Player] }>()

/**
 * Composable to manage player state and actions
 */
function usePlayerComposable(player: MaybeRef<Player>) {
  const editPlayerName = ref<boolean>(false)
  const playerRef = toRef(player)

  const hasSpecialRole = computed(() => isDefined(playerRef.value.special_role))
  const hasSecretWord = computed(() => isDefined(playerRef.value.secret_word) && playerRef.value.secret_word !== null)

  // function discoverSecretWord() {
  //   editPlayerName.value = false
  //   emit('secret-word', props.player.id)
  // }

  const playersStore = usePlayerStore()
  const { players } = storeToRefs(playersStore)

  async function setSecretWord() {
    // Logic to set the secret word for a player
    console.log('setSecretWord', player)
    editPlayerName.value = false
    emit('secret-word', playerRef.value)
  }

  watchDebounced(() => playerRef.value.secret_word, (newWord) => {
    if (!newWord) return
    emit('secret-word', playerRef.value)
  }, {
    immediate: false,
    debounce: 300
  })

  return {
    /**
     * Assigns a secret word to the player
     */
    setSecretWord,
    /**
     * Whether the player's name is currently being edited
     * @default false
     */
    editPlayerName,
    /**
     * Whether the player has been assigned a
     * secret word for the current game round
     */
    hasSecretWord,
    /**
     * Whether the player has a special role in the
     * game which gives them unique abilities or
     * responsibilities
     */
    hasSpecialRole
  }
}

const { hasSecretWord, hasSpecialRole, editPlayerName, setSecretWord  } = usePlayerComposable(props.player)
</script>

<style scoped>
  ion-thumbnail {
    --size: 240px;
    --border-radius: 14px;
  }
</style>
