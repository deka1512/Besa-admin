<template>
  <q-page class="bg-grey-2 q-pa-md">

    <!-- Cover + Avatar -->
    <div class="relative-position">
      <div class="bg-primary" style="height: 200px; border-radius: 12px 12px 0 0;"></div>
      <q-avatar
        size="120px"
        class="absolute-bottom-left"
        style="left: 50%; transform: translateX(-50%) translateY(50%); border: 4px solid white;"
      >
        <q-img :src="user.avatar || defaultAvatar" />
      </q-avatar>
    </div>

    <!-- Card Infos -->
    <q-card flat bordered class="col-12 col-md-6 q-pa-lg q-mt-xl mx-auto">
      <div class="text-center q-mb-md">
        <div class="text-h5">{{ user.name }}</div>
        <div class="text-subtitle2 text-grey">{{ user.email }}</div>
      </div>

      <q-separator />

      <!-- Infos détaillées -->
      <div class="q-mt-md">
        <div class="row q-mb-sm">
          <div class="col-6 text-grey-7">Rôle :</div>
          <div class="col-6">{{ user.role }}</div>
        </div>
        <div class="row q-mb-sm">
          <div class="col-6 text-grey-7">Téléphone :</div>
          <div class="col-6">{{ user.phone }}</div>
        </div>
        <div class="row q-mb-sm">
          <div class="col-6 text-grey-7">Adresse :</div>
          <div class="col-6">{{ user.address }}</div>
        </div>
      </div>

      <q-separator class="q-my-md" />

      <!-- Actions -->
      <div class="row justify-end q-gutter-sm">
        <q-btn flat label="Modifier" color="primary" @click="editModal = true" />
        <q-btn flat label="Déconnexion" color="negative" @click="logout" />
      </div>
    </q-card>

    <!-- Modale Modification Profil -->
    <q-dialog v-model="editModal" persistent>
      <q-card style="min-width: 400px; max-width: 90%;">
        <q-card-section>
          <div class="text-h6">Modifier Profil</div>
        </q-card-section>

        <q-card-section>
          <q-form @submit.prevent="updateProfile">

            <!-- Avatar -->
            <div class="q-mb-md text-center">
              <q-avatar size="100px" class="q-mb-sm">
                <q-img :src="previewAvatar || user.avatar || defaultAvatar" />
              </q-avatar>
              <q-uploader
                label="Changer l'avatar"
                accept="image/*"
                @added="onAvatarSelected"
                max-files="1"
                hide-upload-btn
              />
            </div>

            <!-- Nom -->
            <q-input
              filled
              v-model="editUser.name"
              label="Nom"
              class="q-mb-md"
              required
            />

            <!-- Email -->
            <q-input
              filled
              v-model="editUser.email"
              label="Email"
              type="email"
              class="q-mb-md"
              required
            />

            <!-- Téléphone -->
            <q-input
              filled
              v-model="editUser.phone"
              label="Téléphone"
              class="q-mb-md"
            />

            <!-- Adresse -->
            <q-input
              filled
              v-model="editUser.address"
              label="Adresse"
              class="q-mb-md"
            />

          </q-form>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Annuler" color="grey" v-close-popup />
          <q-btn flat label="Enregistrer" color="primary" @click="updateProfile" />
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue'

const defaultAvatar = 'https://cdn.quasar.dev/img/avatar.png'

const user = reactive({
  name: 'Duc',
  email: 'duc@example.com',
  role: 'Administrateur',
  phone: '+243 123 456 789',
  address: 'Kinshasa, RDC',
  avatar: 'https://cdn.quasar.dev/img/boy-avatar.png'
})

const editModal = ref(false)
const previewAvatar = ref(null)

// Formulaire temporaire
const editUser = reactive({ ...user })

function onAvatarSelected(files) {
  if (files.length) {
    const reader = new FileReader()
    reader.onload = e => previewAvatar.value = e.target.result
    reader.readAsDataURL(files[0])
  }
}

function updateProfile() {
  // Appliquer les modifications
  user.name = editUser.name
  user.email = editUser.email
  user.phone = editUser.phone
  user.address = editUser.address
  if (previewAvatar.value) user.avatar = previewAvatar.value

  editModal.value = false
}

function logout() {
  console.log('Déconnexion...')
}
</script>