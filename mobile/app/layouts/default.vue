<template>
  <!-- <ion-app>
    <ion-router-outlet />
  </ion-app> -->

  <ion-tabs>
    <!-- Router -->
    <ion-router-outlet />

    <!-- Tabs -->
    <ion-tab-bar slot="bottom">
      <ion-tab-button tab="home" href="/">
        <ion-icon :icon="home" />
      </ion-tab-button>

      <ion-tab-button tab="settings" href="/settings">
        <ion-icon :icon="settings" />
      </ion-tab-button>

      <ion-tab-button tab="about" href="/about">
        <ion-icon :icon="informationCircle" />
      </ion-tab-button>
    </ion-tab-bar>
  </ion-tabs>
</template>

<script setup lang="ts">
import { home, settings, informationCircle } from 'ionicons/icons'
</script>

