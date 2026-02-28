<template>
  <q-page padding class="bg-grey-2">

    <!-- Header -->
    <div class="row justify-between items-center q-mb-lg">
      <div class="text-h5 font-bold text-primary">Tableau de bord</div>
      <q-btn color="primary" label="Actualiser" icon="refresh" unelevated @click="fetchDashboard"/>
    </div>

    <!-- Cards métriques -->
    <div class="row q-col-gutter-md q-row-gutter-md q-mb-lg">
      <div class="col-12 col-md-6 col-lg-3" v-for="card in cards" :key="card.label">
        <q-card class="q-pa-md shadow-2">
          <div class="row items-center">
            <q-avatar size="50px" class="bg-primary text-white q-mr-md">
              <q-icon :name="card.icon" />
            </q-avatar>
            <div>
              <div class="text-h6 font-bold">{{ card.value }}</div>
              <div class="text-caption text-grey">{{ card.label }}</div>
            </div>
          </div>
        </q-card>
      </div>
    </div>

    <!-- Graphiques -->
    <div class="row q-col-gutter-md q-row-gutter-md q-mb-lg">
      <div class="col-12 col-md-6">
        <q-card class="q-pa-md shadow-2">
          <div class="text-h6 font-bold q-mb-md">Évolution des utilisateurs</div>
          <!-- Ici un graphique simplifié (placeholder) -->
          <div class="bg-white text-center" style="height:200px; line-height:200px; border:1px dashed #ccc;">
            Graphique utilisateurs
          </div>
        </q-card>
      </div>

      <div class="col-12 col-md-6">
        <q-card class="q-pa-md shadow-2">
          <div class="text-h6 font-bold q-mb-md">Offres publiées</div>
          <div class="bg-white text-center" style="height:200px; line-height:200px; border:1px dashed #ccc;">
            Graphique offres
          </div>
        </q-card>
      </div>
    </div>

    <!-- Derniers utilisateurs -->
    <div class="q-mb-lg">
      <q-card flat bordered class="q-pa-md shadow-2">
        <div class="text-h6 font-bold q-mb-md">Derniers utilisateurs inscrits</div>
        <q-table
          :rows="latestUsers"
          :columns="userColumns"
          row-key="id"
          flat
          bordered
          dense
          square
          class="bg-white"
        >
          <template v-slot:body-cell-avatar="props">
            <q-avatar size="35px">
              <img :src="props.row.avatar || defaultAvatar"/>
            </q-avatar>
          </template>
          <template v-slot:body-cell-status="props">
            <q-badge :color="statusColor(props.row.status)" text-color="white">
              {{ props.row.status }}
            </q-badge>
          </template>
        </q-table>
      </q-card>
    </div>

    <!-- Dernières offres -->
    <div>
      <q-card flat bordered class="q-pa-md shadow-2">
        <div class="text-h6 font-bold q-mb-md">Dernières offres</div>
        <q-table
          :rows="latestOffres"
          :columns="offreColumns"
          row-key="id"
          flat
          bordered
          dense
          square
          class="bg-white"
        />
      </q-card>
    </div>

  </q-page>
</template>

<script setup>
import { ref } from 'vue'

// Placeholder avatars
const defaultAvatar = '~assets/avatar.png'

// Cards métriques
const cards = ref([
  { label: 'Utilisateurs', value: 124, icon: 'person' },
  { label: 'Offres', value: 58, icon: 'work' },
  { label: 'Annonces', value: 23, icon: 'campaign' },
  { label: 'Wallet total', value: '$12,400', icon: 'account_balance_wallet' },
])

// Derniers utilisateurs
const latestUsers = ref([
  { id: 1, name: 'Duc Besa', email: 'duc@example.com', status: 'Actif', avatar: '' },
  { id: 2, name: 'Paul Mwamba', email: 'paul@example.com', status: 'Inactif', avatar: '' },
  { id: 3, name: 'Sophie K.', email: 'sophie@example.com', status: 'Actif', avatar: '' },
])

const userColumns = [
  { name: 'avatar', label: '', field: 'avatar', sortable: false },
  { name: 'name', label: 'Nom', field: 'name', sortable: true },
  { name: 'email', label: 'Email', field: 'email', sortable: true },
  { name: 'status', label: 'Statut', field: 'status', sortable: true },
]

const statusColor = status => {
  if (status === 'Actif') return 'green'
  if (status === 'Inactif') return 'grey'
  return 'orange'
}

// Dernières offres
const latestOffres = ref([
  { id: 1, nomOffre: 'Offre 1', statutOffre: 'Disponible', datesOffre: '10 Avril', montant: '$100' },
  { id: 2, nomOffre: 'Offre 2', statutOffre: 'Disponible', datesOffre: '11 Avril', montant: '$150' },
])

const offreColumns = [
  { name: 'nomOffre', label: 'Nom Offre', field: 'nomOffre' },
  { name: 'statutOffre', label: 'Statut', field: 'statutOffre' },
  { name: 'datesOffre', label: 'Date', field: 'datesOffre' },
  { name: 'montant', label: 'Montant', field: 'montant' },
]

// Fetch dashboard (placeholder)
const fetchDashboard = () => {
  console.log('Actualiser le dashboard...')
}
</script>

<style scoped>
.q-card {
  border-radius: 12px;
}
</style>