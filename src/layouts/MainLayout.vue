<template>
  <q-layout view="lHh Lpr fFf">

    <!-- HEADER -->
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>

        <!-- Hamburger menu -->
        <q-btn
          dense
          flat
          round
          icon="menu"
          @click="leftDrawer = !leftDrawer"
          aria-label="Menu"
        />

        <!-- Titre App -->
        <q-toolbar-title>
          BESA Admin 1.0
        </q-toolbar-title>

        <!-- Avatar + dropdown -->
        <q-btn dense flat round class="q-ml-md" v-close-popup>
          <q-avatar>
            <img src="https://i.pravatar.cc/40" alt="User" />
          </q-avatar>
          <q-menu auto-close cover transition-show="scale" transition-hide="scale">
            <q-list padding>
              <q-item clickable @click="goProfile">
                <q-item-section avatar>
                  <q-icon name="person" />
                </q-item-section>
                <q-item-section>Profil</q-item-section>
              </q-item>
              <q-item clickable @click="goChangePassword">
                <q-item-section avatar>
                  <q-icon name="lock" />
                </q-item-section>
                <q-item-section>Changer mot de passe</q-item-section>
              </q-item>
              <q-separator />
              <q-item clickable @click="logout">
                <q-item-section avatar>
                  <q-icon name="logout" />
                </q-item-section>
                <q-item-section>Se déconnecter</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>

      </q-toolbar>
    </q-header>

    <!-- DRAWER GAUCHE -->
    <q-drawer v-model="leftDrawer" show-if-above bordered>

      <q-scroll-area class="fit">
        <q-list padding>

          <q-item 
            clickable 
            v-for="item in menuItems" 
            :key="item.label" 
            @click="goRoute(item.route)"
          >
            <q-item-section avatar>
              <q-icon :name="item.icon" />
            </q-item-section>
            <q-item-section>{{ item.label }}</q-item-section>
          </q-item>

        </q-list>
      </q-scroll-area>

    </q-drawer>

    <!-- CONTENU PRINCIPAL -->
    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const leftDrawer = ref(false)

// Menu gauche pro
const menuItems = [
  { label: 'Dashboard', icon: 'dashboard', route: '/app/dashboard' },
  { label: 'Utilisateurs', icon: 'group', route: '/app/users' },
   { label: 'Offres', icon: 'local_offer', route: '/app/offres' },
  { label: 'Annonces', icon: 'campaign', route: '/app/annonces' },
  { label: 'Shop', icon: 'shopping_cart', route: '/app/shop' }, 
  { label: 'Wallet', icon: 'account_balance_wallet', route: '/app/wallet' },
 
  { label: 'Paramètres', icon: 'settings', route: '/app/settings' },

] 

// Fonctions navigation
const goRoute = (path) => {
  router.push(path)
}

const goProfile = () => {
  router.push('/app/profile')
}

const goChangePassword = () => {
  router.push('/app/update-password')
}

const logout = () => {
  console.log('Déconnexion...')
  // Ici tu peux supprimer le token et rediriger
  router.push('/auth/login')
}
</script>