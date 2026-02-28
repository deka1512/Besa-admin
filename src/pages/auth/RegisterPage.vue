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
          Inscription
        </div>

        <!-- Inputs -->
        <q-input
          filled
          v-model="name"
          label="Nom complet"
          dense
          class="q-mb-md"
          :error="nameError"
          :error-message="'Nom requis'"
        />

        <q-input
          filled
          v-model="email"
          label="Email"
          type="email"
          dense
          class="q-mb-md"
          :error="emailError"
          :error-message="'Email invalide'"
        />

        <q-input
          filled
          v-model="password"
          label="Mot de passe"
          type="password"
          dense
          class="q-mb-md"
          :error="passwordError"
          :error-message="'Mot de passe requis'"
        />

        <q-input
          filled
          v-model="confirmPassword"
          label="Confirmer mot de passe"
          type="password"
          dense
          class="q-mb-md"
          :error="confirmError"
          :error-message="'Les mots de passe ne correspondent pas'"
        />

        <!-- Select Role 
        <q-select
          filled
          v-model="role"
          label="Choisir un rôle"
          :options="roles"
          dense
          class="q-mb-md"
          :error="roleError"
          :error-message="'Veuillez choisir un rôle'"
        />-->

        <!-- Bouton submit -->
        <q-btn
          label="S’inscrire"
          color="primary"
          icon="person_add" 
          unelevated
          class="full-width q-mt-sm"
          :loading="loading"
          :disable="loading"
          @click="register"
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

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const role = ref('')
const loading = ref(false)

// Validation
const nameError = ref(false)
const emailError = ref(false)
const passwordError = ref(false)
const confirmError = ref(false)
const roleError = ref(false)

/*/ Options roles
const roles = [
  { label: 'Utilisateur', value: 'user' },
  { label: 'Admin', value: 'admin' },
  { label: 'Fournisseur', value: 'provider' }
]*/ 

const register = async () => {
  // Reset erreurs
  nameError.value = !name.value
  emailError.value = !email.value.includes('@')
  passwordError.value = !password.value
  confirmError.value = password.value !== confirmPassword.value
  roleError.value = !role.value

  if (nameError.value || emailError.value || passwordError.value || confirmError.value || roleError.value) {
    return
  }

  loading.value = true
  try {
    // Simuler appel API
    await new Promise(resolve => setTimeout(resolve, 1500))
    console.log('Utilisateur enregistré :', { name: name.value, email: email.value, role: role.value })

    // Reset formulaire
    name.value = ''
    email.value = ''
    password.value = ''
    confirmPassword.value = ''
    role.value = ''
    // ici toast "Inscription réussie"
  } catch (err) {
    console.error('Erreur inscription', err)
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