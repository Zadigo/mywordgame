<template>
  <!-- Toolbar -->
  <screens-toolbar to="/game" />

  <!-- Content -->
  <ion-content class="ion-padding">
    <ion-grid>
      <ion-row>
        <ion-col v-for="player in players" :key="player.id" size="6">
          <game-player :player="player" @secret-word="handleSecretWord" />
        </ion-col>
      </ion-row>
    </ion-grid>

    <!-- Modals -->
     <ion-modal :is-open="showSecretWordModal">
      <ion-content v-if="returnedPlayer" class="ion-padding">
        <h2>Mot Secret</h2>
        <p>Le mot secret est: {{ returnedPlayer.secret_word }}</p>

        <ion-button expand="block" @click="showSecretWordModal = false">
          Fermer
        </ion-button>
      </ion-content>
     </ion-modal>
  </ion-content>
</template>


<script setup lang="ts">
const playersStore = usePlayerStore()
const { players } = storeToRefs(playersStore)

const returnedPlayer = ref<Player | null>(null)
const showSecretWordModal = ref<boolean>(false)

function handleSecretWord(player: Player) {
  console.log('Secret word for player:', player.name, 'is', player.secret_word)
  // Logic to display the secret word in a modal or alert
  returnedPlayer.value = player
  showSecretWordModal.value = true
}
</script>
