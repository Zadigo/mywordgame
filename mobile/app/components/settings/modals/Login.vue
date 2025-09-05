<template>
  <ion-modal ref="modalEl" trigger="login-modal" @will-dissmiss="onWillDismiss">
    <ion-header>
      <ion-toolbar>
        <ion-title>Modal</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="close">
            Close
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <!-- Nav -->
      <ion-nav :root="Login" />

      <ion-card>
        <ion-card-content>
          <ion-nav-link router-direction="forward" :component="Account">
            <div>
              Pas encore de compte ?
            </div>
          </ion-nav-link>
        </ion-card-content>
      </ion-card>

    </ion-content>
  </ion-modal>

</template>

<script setup lang="ts">
import Login from '~/components/settings/modals/Login.vue'
import Account from '~/components/settings/Account.vue'

const modalEl = useTemplateRef('modalEl')

function onWillDismiss() {}

function close() {
  if (modalEl.value) {
    modalEl.value.$el.dismiss(null, 'cancel')
  }
}
</script>
