<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Mon jeu de mots</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-grid>
        <ion-row>
          <ion-col size="12">
            <ion-card>
              <ion-card-content>
                <ion-button router-link="/game">
                  <h1>Commencer une partie</h1>
                </ion-button>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>    
  </ion-page>
</template>

<script setup lang="ts">
const router = useRouter()

const authenticationStore = useAuthenticationStore()
const { isAuthenticated } = storeToRefs(authenticationStore)
</script>
