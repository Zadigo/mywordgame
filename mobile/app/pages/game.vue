<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Réglages</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content class="ion-padding">
      <ion-grid>
        <ion-col size="12">
          <ion-card>
            <ion-card-content>
              <ion-button>{{ numberOfCitizens }} civils</ion-button>
              <ion-button>{{ maxNumberOfUnderCoverPlayers }} undercover</ion-button>
              <ion-button>{{ maxNumberOfMrWhitePlayers }} Mr White</ion-button>
            </ion-card-content>

          </ion-card>
        </ion-col>
      
        <ion-col size="12">
          {{ numberOfPlayers }} joueurs
          <ion-range v-model="numberOfPlayers" :min="minNumberOfPlayers" :max="maxNumberOfPlayers" />
        </ion-col>

        <ion-col size="12">
          <ion-button router-link="/game-start">
            Commencer
          </ion-button>
        </ion-col>

        <ion-button @click="() => { toggleRolesModal() }">
          <ion-icon :icon="settings" />
        </ion-button>
      </ion-grid>

      <!-- Modals -->
      <ion-modal :is-open="rolesModal">
        <ion-header>
          <ion-toolbar>
            <ion-buttons slot="end">
              <ion-button @click="() => { toggleRolesModal() }">
                <ion-icon :icon="close" />
              </ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>

        <ion-grid>
          <ion-row>
            <ion-col v-for="i in 6" :key="i" size="12">
              <ion-card>
                <ion-card-content>
                  <ion-checkbox value="start" label-placement="end">
                    Role n°{{ i }}
                  </ion-checkbox>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>
       </ion-modal>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { close, settings } from 'ionicons/icons'

const playerStore = usePlayerStore()
const { players } = storeToRefs(playerStore)

const settingsStore = useSettingsStore()
const { numberOfCitizens, minNumberOfPlayers, maxNumberOfPlayers, numberOfPlayers, maxNumberOfMrWhitePlayers, maxNumberOfUnderCoverPlayers } = storeToRefs(settingsStore)

/**
 * Component to manage player roles in the game
 */
function useRolesModal() {
  const [rolesModal, toggleRolesModal] = useToggle(false)
  return { toggleRolesModal, rolesModal }
}

const { rolesModal, toggleRolesModal } = useRolesModal()
</script>
