<template>
  <div class="full-height flex flex-center bg-grey-1">

    <div style="width: 400px; max-width: 90%;">

      <!-- Logo -->
      <div class="text-center q-mb-md">
        <q-img
          src="~assets/besa301.png"
          style="width: 120px; height: auto;"
          fit="contain"
          class="animate__animated animate__fadeInDown"
        />
      </div>

      <!-- Card -->
      <q-card class="q-pa-xl shadow-2 animate__animated animate__fadeInUp">

        <!-- Titre -->
        <div class="text-h5 text-center q-mb-lg text-primary">
          Mot de passe oublié
        </div>

        <!-- Instruction -->
        <div class="text-caption text-center q-mb-lg">
          Entrez votre email pour recevoir un lien de réinitialisation.
        </div>

        <!-- Email -->
        <q-input
          filled
          v-model="email"
          label="Email"
          type="email"
          dense
          autofocus
          class="q-mb-md"
          :error="emailError"
          :error-message="'Veuillez entrer un email valide'"
        />

        <!-- Bouton -->
        <q-btn
          label="Envoyer le lien"
          color="primary"
          unelevated
          icon="send"
          class="full-width q-mt-sm"
          :loading="loading"
          :disable="loading"
          @click="sendResetLink"
        >
          <template v-slot:append>
            <q-spinner v-if="loading" size="20px" color="white" />
          </template>
        </q-btn>

        <!-- Liens -->
        <div class="row justify-center q-mt-md text-caption">
          <router-link to="/login" class="text-primary">
            Retour à la connexion
          </router-link>
        </div>

      </q-card>

    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const loading = ref(false)
const emailError = ref(false)

const sendResetLink = async () => {
  // reset erreurs
  emailError.value = false

  if (!email.value.includes('@')) {
    emailError.value = true
    return
  }

  // simulate API call
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1500)) // simulation API
    console.log('Lien de réinitialisation envoyé à :', email.value)
    // ici toast ou modal "Lien envoyé"
  } catch (err) {
    console.error('Erreur envoi lien', err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
@import "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css";

.full-height {
  min-height: 100vh;
}

.q-card {
  transition: all 0.3s ease;
}

.q-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}
</style>