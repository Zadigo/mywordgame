<template>
  <ion-page>
    <!-- Toolbar -->
    <ion-header>
      <ion-toolbar>
        <!-- <ion-buttons slot="start">
          <ion-back-button text="Previous" @click="router.back()">
            Back
          </ion-back-button>
        </ion-buttons> -->

        <ion-title>Settings</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content class="ion-padding">
      <ion-grid>
        <ion-row>
          <ion-col size="12">
            <ion-card>
              <ion-card-content>
                <ion-list>
                  <ion-item>
                    <ion-avatar slot="start">
                      <ion-img src="/avatar1.png" />
                    </ion-avatar>
                    
                    <ion-button id="login-modal">
                      Se connecter
                    </ion-button>
                  </ion-item>
                </ion-list>
              </ion-card-content>
            </ion-card>
          </ion-col>
        
          <ion-col size="12">
            <ion-card>
              <ion-card-content>
                <ion-list>
                  <ion-item>
                    <ion-label>Jouer avec des roles</ion-label>
                    <ion-toggle slot="end" v-model="currentSettings.uses_roles" />
                  </ion-item>

                  <ion-item>
                    <ion-label>Music</ion-label>
                    <ion-toggle slot="end" v-model="currentSettings.music" />
                  </ion-item>
                </ion-list>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>

      <!-- Modals -->
      <settings-modals-login />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
const settingsStore = useSettingsStore()
const { currentSettings } = storeToRefs(settingsStore)
</script>
