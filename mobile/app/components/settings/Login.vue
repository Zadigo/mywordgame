<template>
  <ion-content class="ion-padding">
    <ion-grid>
      <ion-row>
        <ion-col size="12">
          <ion-nav-link router-direction="back" :component="Account">
            <div>
              Back to account
            </div>
          </ion-nav-link>
        </ion-col>
      </ion-row>
    </ion-grid>
  </ion-content>
</template>

<script setup lang="ts">
import Account from '~/components/settings/Account.vue'
</script>
