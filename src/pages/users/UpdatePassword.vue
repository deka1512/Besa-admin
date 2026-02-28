<template>
  <q-page class="bg-grey-2 flex flex-center">

    <q-card flat bordered class="q-pa-xl" style="width: 400px; border-radius: 12px;">
      <div class="text-h5 text-center q-mb-lg">Modifier le mot de passe</div>

      <q-form @submit.prevent="changePassword" class="q-gutter-md">

        <!-- Mot de passe actuel -->
        <q-input
          filled
          v-model="form.currentPassword"
          type="password"
          label="Mot de passe actuel"
          required
        />

        <!-- Nouveau mot de passe -->
        <q-input
          filled
          v-model="form.newPassword"
          type="password"
          label="Nouveau mot de passe"
          required
        />

        <!-- Confirmer nouveau mot de passe -->
        <q-input
          filled
          v-model="form.confirmPassword"
          type="password"
          label="Confirmer nouveau mot de passe"
          required
        />

        <!-- Feedback -->
        <div v-if="error" class="text-negative q-mb-sm text-caption">{{ error }}</div>
        <div v-if="success" class="text-positive q-mb-sm text-caption">{{ success }}</div>

        <!-- Actions -->
        <div class="row justify-end q-mt-md">
          <q-btn flat label="Annuler" color="grey" @click="resetForm" />
          <q-btn type="submit" label="Enregistrer" color="primary" />
        </div>

      </q-form>
    </q-card>

  </q-page>
</template>

<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const error = ref('')
const success = ref('')

function resetForm() {
  form.currentPassword = ''
  form.newPassword = ''
  form.confirmPassword = ''
  error.value = ''
  success.value = ''
}

function changePassword() {
  error.value = ''
  success.value = ''

  // Validation basique
  if (form.newPassword !== form.confirmPassword) {
    error.value = "Le nouveau mot de passe et sa confirmation ne correspondent pas."
    return
  }

  if (!form.currentPassword || !form.newPassword) {
    error.value = "Veuillez remplir tous les champs."
    return
  }

  // Simuler un appel API
  setTimeout(() => {
    success.value = "Mot de passe modifié avec succès !"
    resetForm()
  }, 800)
}
</script>