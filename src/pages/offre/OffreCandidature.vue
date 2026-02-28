<template>
  <q-page padding class="bg-grey-2">

    <!-- Header Offre -->
    <div class="row justify-between items-center q-mb-lg">
      <div>
        <div class="text-h5 font-bold text-primary">{{ offre.nomOffre }}</div>
        <div class="text-caption text-grey-7">{{ offre.datesOffre }} | {{ offre.statutOffre }}</div>
      </div>
      <q-btn color="primary" label="Modifier Offre" icon="edit" unelevated @click="editOffre" />
    </div>

    <!-- Description Offre -->
    <q-card class="q-pa-md q-mb-lg shadow-2">
      <div class="text-body1">{{ offre.description }}</div>
      <div class="text-subtitle2 q-mt-sm">Montant : {{ offre.montant }}</div>
    </q-card>

    <!-- Candidatures -->
    <div class="row justify-between items-center q-mb-md">
      <div class="text-h6 font-bold text-primary">Candidatures</div>
      <q-btn dense flat icon="refresh" @click="fetchCandidatures" label="Rafraîchir" />
    </div>

    <q-table
      :rows="candidatures"
      :columns="columns"
      row-key="id"
      flat
      bordered
      square
      dense
      :loading="loading"
      class="shadow-2 rounded-borders bg-white"
    >
      <template v-slot:body-cell-avatar="props">
        <q-avatar size="40px">
          <img :src="props.row.avatar || defaultAvatar" />
        </q-avatar>
      </template>

      <template v-slot:body-cell-status="props">
        <q-select dense v-model="props.row.status" :options="statusOptions" @update:model-value="updateStatus(props.row)" />
      </template>

      <template v-slot:body-cell-ranking="props">
        <q-input dense type="number" v-model.number="props.row.ranking" min="0" max="100" @change="updateRanking(props.row)" />
      </template>

      <template v-slot:body-cell-actions="props">
        <q-btn dense flat icon="visibility" color="primary" @click="viewCandidate(props.row)" />
        <q-btn dense flat icon="edit" color="yellow" @click="editCandidate(props.row)" />
        <q-btn dense flat icon="delete" color="negative" @click="deleteCandidate(props.row)" />
      </template>
    </q-table>

  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Notify, Dialog } from 'quasar'

// Offre en cours
const offre = reactive({
  id: 1,
  nomOffre: 'Offre A',
  description: 'Description complète de l’offre A.',
  datesOffre: '1-10 Avril',
  montant: 100,
  statutOffre: 'Disponible'
})

// Candidatures
const loading = ref(false)
const defaultAvatar = '~assets/avatar.png'
const candidatures = ref([
  { id: 1, name: 'Duc Besa', email: 'duc@example.com', avatar: '', status: 'En attente', ranking: 0 },
  { id: 2, name: 'Paul Mwamba', email: 'paul@example.com', avatar: '', status: 'Accepté', ranking: 80 },
  { id: 3, name: 'Alice N.', email: 'alice@example.com', avatar: '', status: 'Rejeté', ranking: 50 },
])

const statusOptions = ['En attente', 'Accepté', 'Rejeté']

const columns = [
  { name: 'avatar', label: '', field: 'avatar', sortable: false },
  { name: 'name', label: 'Nom', field: 'name', sortable: true },
  { name: 'email', label: 'Email', field: 'email', sortable: true },
  { name: 'status', label: 'Statut', field: 'status', sortable: true },
  { name: 'ranking', label: 'Ranking', field: 'ranking', sortable: true },
  { name: 'actions', label: 'Actions', field: 'actions', sortable: false },
]

// Fonctions
const fetchCandidatures = () => {
  loading.value = true
  setTimeout(() => loading.value = false, 500) // simulation API
}

const updateStatus = candidate => {
  Notify.create({ type: 'positive', message: `Statut de ${candidate.name} mis à jour : ${candidate.status}` })
}

const updateRanking = candidate => {
  Notify.create({ type: 'positive', message: `Ranking de ${candidate.name} : ${candidate.ranking}` })
}

const viewCandidate = candidate => Notify.create({ message: `Profil de ${candidate.name}` })
const editCandidate = candidate => Notify.create({ message: `Éditer candidature de ${candidate.name}` })
const deleteCandidate = candidate => Dialog.create({
  title: 'Confirmer suppression',
  message: `Voulez-vous supprimer la candidature de ${candidate.name} ?`,
  cancel: true, persistent: true
}).onOk(() => {
  candidatures.value = candidatures.value.filter(c => c.id !== candidate.id)
  Notify.create({ type: 'positive', message: 'Candidature supprimée' })
})

const editOffre = () => Notify.create({ message: `Modifier l'offre : ${offre.nomOffre}` })

// initial load
fetchCandidatures()
</script>

<style scoped>
.q-table thead { background-color: #1E3A8A; color: white; }
</style>