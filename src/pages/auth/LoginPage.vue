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
          Connexion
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

        <!-- Password avec toggle show/hide -->
        <q-input
          filled
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          label="Mot de passe"
          dense
          class="q-mb-md"
          :error="passwordError"
          :error-message="'Le mot de passe est requis'"
        >
          <template v-slot:append>
            <q-icon
              :name="showPassword ? 'visibility_off' : 'visibility'"
              class="cursor-pointer"
              @click="togglePassword"
            />
          </template>
        </q-input>

        <!-- Bouton -->
        <q-btn
          label="Se connecter"
          color="primary"
          icon="login"
          unelevated
          class="full-width q-mt-sm"
          :loading="loading"
          :disable="loading"
          @click="login"
        >
          <template v-slot:append>
            <q-spinner v-if="loading" size="20px" color="white" />
          </template>
        </q-btn>

        <!-- Liens -->
        <div class="row justify-between q-mt-md text-caption">
          <router-link to="/forgot-password" class="text-primary">
            Mot de passe oublié ?
          </router-link>

          <router-link to="/register" class="text-primary">
            S’inscrire
          </router-link>
        </div>

      </q-card>

    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const emailError = ref(false)
const passwordError = ref(false)
const loading = ref(false)

const router = useRouter() // <-- ça c'est la clé

const login = async () => {
  // reset erreurs
  emailError.value = false
  passwordError.value = false

  if (!email.value.includes('@')) {
    emailError.value = true
    return
  }

  if (!password.value) {
    passwordError.value = true
    return
  }

  loading.value = true

  try {
    // simulation API
    await new Promise(resolve => setTimeout(resolve, 1500))
    console.log('Login réussi:', email.value, password.value)

    // redirection vers le dashboard / app
    router.push('/app') // <-- ici c'est router, pas route
  } catch (err) {
    console.error('Erreur login', err)
  } finally {
    loading.value = false
  }
}


const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const showPassword = ref(false)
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