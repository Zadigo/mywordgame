<template>
  <ion-header>
    <ion-toolbar>
      <ion-buttons>
        <ion-button v-if="to" :router-link="to" slot="start">
          <ion-icon :icon="arrowBack" />
        </ion-button>
        
        <ion-nav-link v-else router-direction="back">
          <ion-icon :icon="arrowBack" />
        </ion-nav-link>
      </ion-buttons>

      <ion-title v-if="title">
        {{ title }}
      </ion-title>
    </ion-toolbar>
  </ion-header>
</template>

<script setup lang="ts">
import { arrowBack } from 'ionicons/icons'
defineProps<{ title?: string, to?: string }>()
</script>
