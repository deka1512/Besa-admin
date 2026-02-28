<template>
  <q-page padding class="bg-grey-2">

    <!-- Header -->
    <div class="row justify-between items-center q-mb-lg">
      <div class="text-h5 font-bold text-primary">Gestion des Offres</div>
      <q-btn color="primary" label="Ajouter une offre" icon="add" unelevated @click="openAddOffreModal" />
    </div>

    <!-- Recherche -->
    <div class="row q-gutter-sm q-mb-md">
      <q-input dense filled v-model="search" label="Rechercher..." prepend-inner-icon="search"
               @input="fetchOffres" class="col-12 col-md-4"/>
      <q-select dense filled v-model="filterStatut" label="Filtrer par statut" :options="statuses"
                clearable @update:model-value="fetchOffres" class="col-12 col-md-3"/>
    </div>

    <!-- Tableau Offres -->
    <q-table
      title="Offres"
      :rows="offres"
      :columns="columns"
      row-key="id"
      flat
      bordered
      square
      dense
      :loading="loading"
      class="shadow-2 rounded-borders bg-white"
    >
      <template v-slot:body-cell-actions="props">
        <q-btn dense flat icon="visibility" color="primary" @click="viewOffre(props.row)" />
        <q-btn dense flat icon="edit" color="yellow" @click="editOffre(props.row)" />
        <q-btn dense flat icon="delete" color="negative" @click="deleteOffre(props.row)" />
        <q-btn dense flat icon="settings" color="teal" label="Gérer" @click="manageOffre(props.row)" />
      </template>
    </q-table>

    <!-- Modale Ajouter / Modifier -->
    <q-dialog v-model="addOffreModal">
      <q-card style="min-width: 500px">
        <q-card-section>
          <div class="text-h6 font-bold">{{ editMode ? 'Modifier l\'offre' : 'Ajouter une offre' }}</div>
        </q-card-section>
        <q-card-section>
          <q-input dense filled v-model="selectedOffre.nomOffre" label="Titre de l'offre" />
          <q-input dense filled v-model="selectedOffre.description" label="Description" type="textarea" class="q-mt-sm"/>
          <q-input dense filled v-model="selectedOffre.datesOffre" label="Dates" class="q-mt-sm"/>
          <q-input dense filled v-model="selectedOffre.montant" label="Montant" type="number" class="q-mt-sm"/>
          <q-select dense filled v-model="selectedOffre.statutOffre" label="Statut" :options="statuses" class="q-mt-sm"/>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Annuler" v-close-popup />
          <q-btn color="primary" :label="editMode ? 'Modifier' : 'Ajouter'" @click="saveOffre"/>
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Notify, Dialog } from 'quasar'

// État
const loading = ref(false)
const search = ref('')
const filterStatut = ref(null)
const addOffreModal = ref(false)
const editMode = ref(false)
const statuses = ['Disponible','Clôturée']

// Offres
const offres = ref([
  { id: 1, nomOffre: 'Offre A', description: 'Description A', datesOffre: '1-5 Avril', montant: 100, statutOffre: 'Disponible' },
  { id: 2, nomOffre: 'Offre B', description: 'Description B', datesOffre: '10-15 Avril', montant: 200, statutOffre: 'Clôturée' },
])

// Modale
const selectedOffre = reactive({ id: null, nomOffre: '', description: '', datesOffre: '', montant: 0, statutOffre: 'Disponible' })

// Colonnes du tableau
const columns = [
  { name: 'nomOffre', label: 'Titre', field: 'nomOffre', sortable: true },
  { name: 'description', label: 'Description', field: 'description', sortable: true },
  { name: 'datesOffre', label: 'Dates', field: 'datesOffre', sortable: true },
  { name: 'montant', label: 'Montant', field: 'montant', sortable: true },
  { name: 'statutOffre', label: 'Statut', field: 'statutOffre', sortable: true },
  { name: 'ranking', label: 'Classement', field: 'ranking', sortable: true },
  { name: 'actions', label: 'Actions', field: 'actions', sortable: false },
]

// Fonctions
const fetchOffres = () => { loading.value = true; setTimeout(() => loading.value = false, 300) }

const openAddOffreModal = () => {
  editMode.value = false
  Object.assign(selectedOffre, { id: null, nomOffre: '', description: '', datesOffre: '', montant: 0, statutOffre: 'Disponible', ranking: 0 })
  addOffreModal.value = true
}

const saveOffre = () => {
  if (!selectedOffre.nomOffre) return Notify.create({ type:'negative', message:'Le titre est obligatoire' })
  if (editMode.value) {
    const index = offres.value.findIndex(o => o.id === selectedOffre.id)
    if (index !== -1) offres.value[index] = { ...selectedOffre }
    Notify.create({ type:'positive', message:'Offre modifiée' })
  } else {
    offres.value.push({ ...selectedOffre, id: Date.now() })
    Notify.create({ type:'positive', message:'Offre ajoutée' })
  }
  addOffreModal.value = false
}

const editOffre = offre => { editMode.value = true; Object.assign(selectedOffre, offre); addOffreModal.value = true }
const deleteOffre = offre => Dialog.create({
  title: 'Confirmer suppression',
  message: `Voulez-vous supprimer ${offre.nomOffre} ?`,
  cancel: true, persistent: true
}).onOk(() => { offres.value = offres.value.filter(o => o.id !== offre.id); Notify.create({type:'positive',message:'Offre supprimée'}) })

const viewOffre = offre => Notify.create({ message: `Détails de ${offre.nomOffre}` })
const manageOffre = offre => Notify.create({ message: `Gérer l'offre: ${offre.nomOffre}` })
</script>

<style scoped>
.q-table thead { background-color: #1E3A8A; color: white; }
</style>