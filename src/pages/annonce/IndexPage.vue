<template>
  <q-page padding class="bg-grey-2">

    <!-- Header -->
    <div class="row justify-between items-center q-mb-lg">
      <div class="text-h5 font-bold text-primary">Gestion des Annonces</div>
      <q-btn color="primary" label="Ajouter une annonce" icon="add"
             unelevated @click="openAddAnnonceModal"/>
    </div>

    <!-- Recherche et filtres -->
    <div class="row q-gutter-sm q-mb-md">
      <q-input dense filled v-model="search" label="Rechercher..." prepend-inner-icon="search"
               @input="fetchAnnonces" class="col-12 col-md-4"/>
    </div>

    <!-- Tableau annonces -->
    <q-table
      title="Annonces"
      :rows="annonces"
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
        <q-btn dense flat icon="visibility" color="primary" @click="openViewAnnonceModal(props.row)" />
        <q-btn dense flat icon="edit" color="yellow" @click="openEditAnnonceModal(props.row)" />
        <q-btn dense flat icon="delete" color="negative" @click="openDeleteAnnonceModal(props.row)" />
      </template>
    </q-table>

    <!-- Modale Ajouter -->
    <q-dialog v-model="addAnnonceModal">
      <q-card style="min-width: 500px">
        <q-card-section>
          <div class="text-h6 font-bold">Ajouter une annonce</div>
        </q-card-section>
        <q-card-section>
          <q-input dense filled v-model="newAnnonce.entreprise" label="Entreprise" />
          <q-input dense filled v-model="newAnnonce.auteur" label="Auteur" class="q-mt-sm"/>
          <q-input dense filled v-model="newAnnonce.titre" label="Titre" class="q-mt-sm"/>
          <q-input dense filled v-model="newAnnonce.texte" label="Texte" type="textarea" class="q-mt-sm"/>
          <q-input dense filled v-model="newAnnonce.lien" label="Lien (URL)" class="q-mt-sm"/>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Annuler" v-close-popup />
          <q-btn color="primary" label="Ajouter" @click="saveAnnonce"/>
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Modale Voir -->
    <q-dialog v-model="viewAnnonceModal">
      <q-card style="min-width: 500px">
        <q-card-section>
          <div class="text-h6 font-bold">Détails de l'annonce</div>
        </q-card-section>
        <q-card-section>
          <div><strong>ID:</strong> {{ selectedAnnonce.id }}</div>
          <div><strong>Entreprise:</strong> {{ selectedAnnonce.entreprise }}</div>
          <div><strong>Auteur:</strong> {{ selectedAnnonce.auteur }}</div>
          <div><strong>Titre:</strong> {{ selectedAnnonce.titre }}</div>
          <div><strong>Texte:</strong> {{ selectedAnnonce.texte }}</div>
          <div><strong>Lien:</strong> 
            <a :href="selectedAnnonce.lien" target="_blank">{{ selectedAnnonce.lien }}</a>
          </div>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Fermer" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Modale Modifier -->
    <q-dialog v-model="editAnnonceModal">
      <q-card style="min-width: 500px">
        <q-card-section>
          <div class="text-h6 font-bold">Modifier annonce</div>
        </q-card-section>
        <q-card-section>
          <q-input dense filled v-model="selectedAnnonce.entreprise" label="Entreprise" />
          <q-input dense filled v-model="selectedAnnonce.auteur" label="Auteur" class="q-mt-sm"/>
          <q-input dense filled v-model="selectedAnnonce.titre" label="Titre" class="q-mt-sm"/>
          <q-input dense filled v-model="selectedAnnonce.texte" label="Texte" type="textarea" class="q-mt-sm"/>
          <q-input dense filled v-model="selectedAnnonce.lien" label="Lien (URL)" class="q-mt-sm"/>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Annuler" v-close-popup />
          <q-btn color="yellow" label="Modifier" @click="updateAnnonce"/>
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Modale Supprimer -->
    <q-dialog v-model="deleteAnnonceModal">
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6 font-bold text-negative">Supprimer Annonce</div>
        </q-card-section>
        <q-card-section>
          Êtes-vous sûr de vouloir supprimer <strong>{{ selectedAnnonce.titre }}</strong> ?
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Annuler" v-close-popup />
          <q-btn color="negative" label="Supprimer" @click="deleteAnnonce"/>
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Notify } from 'quasar'

const loading = ref(false)
const search = ref('')
const addAnnonceModal = ref(false)
const viewAnnonceModal = ref(false)
const editAnnonceModal = ref(false)
const deleteAnnonceModal = ref(false)

const annonces = ref([
  { id: 1, entreprise: 'BESA', auteur: 'Duc', titre: 'Nouvelle formation', texte: 'Formation Vue 3 disponible', lien: 'https://besa.com' },
  { id: 2, entreprise: 'GIC', auteur: 'Paul', titre: 'Stage', texte: 'Stage développeur', lien: 'https://gic.com' },
])

const columns = [
  { name: 'id', label: 'ID', field: 'id', sortable: true },
  { name: 'entreprise', label: 'Entreprise', field: 'entreprise', sortable: true },
  { name: 'auteur', label: 'Auteur', field: 'auteur', sortable: true },
  { name: 'titre', label: 'Titre', field: 'titre', sortable: true },
  { name: 'texte', label: 'Texte', field: 'texte', sortable: false },
  { name: 'lien', label: 'Lien', field: 'lien', sortable: false },
  { name: 'actions', label: 'Actions', field: 'actions', sortable: false },
]

const newAnnonce = reactive({ entreprise: '', auteur: '', titre: '', texte: '', lien: '' })
const selectedAnnonce = reactive({ id: null, entreprise: '', auteur: '', titre: '', texte: '', lien: '' })

// fetch simulation
const fetchAnnonces = () => { loading.value = true; setTimeout(() => loading.value = false, 500) }

// Ajouter
const openAddAnnonceModal = () => Object.assign(newAnnonce, { entreprise: '', auteur: '', titre: '', texte: '', lien: '' }) && (addAnnonceModal.value = true)
const saveAnnonce = () => {
  if (!newAnnonce.entreprise || !newAnnonce.auteur || !newAnnonce.titre) {
    Notify.create({ type: 'negative', message: 'Veuillez remplir les champs obligatoires' })
    return
  }
  annonces.value.push({ ...newAnnonce, id: Date.now() })
  Notify.create({ type: 'positive', message: 'Annonce ajoutée avec succès' })
  addAnnonceModal.value = false
}

// Voir
const openViewAnnonceModal = annonce => Object.assign(selectedAnnonce, annonce) && (viewAnnonceModal.value = true)

// Modifier
const openEditAnnonceModal = annonce => Object.assign(selectedAnnonce, annonce) && (editAnnonceModal.value = true)
const updateAnnonce = () => {
  const index = annonces.value.findIndex(a => a.id === selectedAnnonce.id)
  if (index !== -1) annonces.value[index] = { ...selectedAnnonce }
  Notify.create({ type: 'positive', message: 'Annonce modifiée avec succès' })
  editAnnonceModal.value = false
}

// Supprimer
const openDeleteAnnonceModal = annonce => Object.assign(selectedAnnonce, annonce) && (deleteAnnonceModal.value = true)
const deleteAnnonce = () => {
  annonces.value = annonces.value.filter(a => a.id !== selectedAnnonce.id)
  Notify.create({ type: 'positive', message: 'Annonce supprimée avec succès' })
  deleteAnnonceModal.value = false
}

// initial fetch
fetchAnnonces()
</script>

<style scoped>
.q-table thead { background-color: #1E3A8A; color: white; }
</style>