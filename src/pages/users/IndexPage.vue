<template>
  <q-page padding class="bg-grey-2">

    <!-- Header -->
    <div class="row justify-between items-center q-mb-lg">
      <div class="text-h5 font-bold text-primary">Gestion des Utilisateurs</div>
      <q-btn color="primary" label="Ajouter un utilisateur" icon="person_add"
             unelevated @click="openAddUserModal"/>
    </div>

    <!-- Recherche et filtres -->
    <div class="row q-gutter-sm q-mb-md">
      <q-input dense filled v-model="search" label="Rechercher..." prepend-inner-icon="search"
               @input="fetchUsers" class="col-12 col-md-4"/>
      <q-select dense filled v-model="filterRole" label="Filtrer par rôle" :options="roles"
                clearable @update:model-value="fetchUsers" class="col-12 col-md-3"/>
      <q-select dense filled v-model="filterStatus" label="Filtrer par statut" :options="statuses"
                clearable @update:model-value="fetchUsers" class="col-12 col-md-3"/>
    </div>

    <!-- Tableau utilisateurs -->
    <q-table
      title="Utilisateurs"
      :rows="users"
      :columns="columns"
      row-key="id"
      flat
      bordered
      square
      dense
      :loading="loading"
      class="shadow-2 rounded-borders bg-white"
    >
      <!-- Avatar -->
      <template v-slot:body-cell-avatar="props">
        <q-avatar size="40px">
          <img :src="props.row.avatar || defaultAvatar" />
        </q-avatar>
      </template>

      <!-- Rôle -->
      <template v-slot:body-cell-role="props">
        <q-badge :color="roleColor(props.row.role)" text-color="white">
          {{ props.row.role }}
        </q-badge>
      </template>

      <!-- Statut -->
      <template v-slot:body-cell-status="props">
        <q-badge :color="statusColor(props.row.status)" text-color="white">
          {{ props.row.status }}
        </q-badge>
      </template>

      <!-- Actions -->
      <template v-slot:body-cell-actions="props">
        <q-btn dense flat icon="visibility" color="primary" @click="openViewUserModal(props.row)" />
        <q-btn dense flat icon="edit" color="yellow" @click="openEditUserModal(props.row)" />
        <q-btn dense flat icon="delete" color="negative" @click="openDeleteUserModal(props.row)" />
      </template>
    </q-table>

    <!-- Modale Ajouter -->
    <q-dialog v-model="addUserModal">
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6 font-bold">Ajouter un utilisateur</div>
        </q-card-section>
        <q-card-section>
          <q-input dense filled v-model="newUser.name" label="Nom complet" />
          <q-input dense filled v-model="newUser.email" label="Email" type="email" class="q-mt-sm"/>
          <q-select dense filled v-model="newUser.role" label="Rôle" :options="roles"/>
          <q-select dense filled v-model="newUser.status" label="Statut" :options="statuses" class="q-mt-sm"/>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Annuler" v-close-popup />
          <q-btn color="primary" label="Ajouter" @click="saveUser"/>
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Modale Voir -->
    <q-dialog v-model="viewUserModal">
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6 font-bold">Profil Utilisateur</div>
        </q-card-section>
        <q-card-section>
          <div><strong>Nom:</strong> {{ selectedUser.name }}</div>
          <div><strong>Email:</strong> {{ selectedUser.email }}</div>
          <div><strong>Rôle:</strong> {{ selectedUser.role }}</div>
          <div><strong>Statut:</strong> {{ selectedUser.status }}</div>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Fermer" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Modale Modifier -->
    <q-dialog v-model="editUserModal">
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6 font-bold">Modifier Utilisateur</div>
        </q-card-section>
        <q-card-section>
          <q-input dense filled v-model="selectedUser.name" label="Nom complet" />
          <q-input dense filled v-model="selectedUser.email" label="Email" type="email" class="q-mt-sm"/>
          <q-select dense filled v-model="selectedUser.role" label="Rôle" :options="roles"/>
          <q-select dense filled v-model="selectedUser.status" label="Statut" :options="statuses" class="q-mt-sm"/>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Annuler" v-close-popup />
          <q-btn color="yellow" label="Modifier" @click="updateUser"/>
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Modale Supprimer -->
    <q-dialog v-model="deleteUserModal">
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6 font-bold text-negative">Supprimer Utilisateur</div>
        </q-card-section>
        <q-card-section>
          Êtes-vous sûr de vouloir supprimer <strong>{{ selectedUser.name }}</strong> ? Cette action est irréversible.
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Annuler" v-close-popup />
          <q-btn color="negative" label="Supprimer" @click="deleteUser"/>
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
const filterRole = ref(null)
const filterStatus = ref(null)
const addUserModal = ref(false)
const viewUserModal = ref(false)
const editUserModal = ref(false)
const deleteUserModal = ref(false)
const defaultAvatar = '~assets/avatar.png'

const users = ref([
  { id: 1, name: 'Duc Besa', email: 'duc@example.com', role: 'Admin', status: 'Actif', avatar: '' },
  { id: 2, name: 'Paul Mwamba', email: 'paul@example.com', role: 'Client', status: 'Inactif', avatar: '' },
])

const columns = [
  { name: 'avatar', label: '', field: 'avatar', sortable: false },
  { name: 'name', label: 'Nom complet', field: 'name', sortable: true },
  { name: 'email', label: 'Email', field: 'email', sortable: true },
  { name: 'role', label: 'Rôle', field: 'role', sortable: true },
  { name: 'status', label: 'Statut', field: 'status', sortable: true },
  { name: 'actions', label: 'Actions', field: 'actions', sortable: false },
]

const roles = ['Admin', 'Client', 'Modérateur']
const statuses = ['Actif', 'Inactif', 'Suspendu']

const newUser = reactive({ name: '', email: '', role: '', status: '' })
const selectedUser = reactive({ id: null, name: '', email: '', role: '', status: '', avatar: '' })

const fetchUsers = () => {
  loading.value = true
  setTimeout(() => { loading.value = false }, 500)
}

const roleColor = role => role === 'Admin' ? 'red' : role === 'Modérateur' ? 'orange' : 'blue'
const statusColor = status => status === 'Actif' ? 'green' : status === 'Inactif' ? 'grey' : 'orange'

// Ajouter
const openAddUserModal = () => {
  Object.assign(newUser, { name: '', email: '', role: '', status: '' })
  addUserModal.value = true
}
const saveUser = () => {
  if (!newUser.name || !newUser.email || !newUser.role || !newUser.status) {
    Notify.create({ type: 'negative', message: 'Veuillez remplir tous les champs' })
    return
  }
  users.value.push({ ...newUser, id: Date.now(), avatar: '' })
  Notify.create({ type: 'positive', message: 'Utilisateur ajouté avec succès' })
  addUserModal.value = false
}

// Voir
const openViewUserModal = user => Object.assign(selectedUser, user) && (viewUserModal.value = true)

// Modifier
const openEditUserModal = user => Object.assign(selectedUser, user) && (editUserModal.value = true)
const updateUser = () => {
  const index = users.value.findIndex(u => u.id === selectedUser.id)
  if (index !== -1) users.value[index] = { ...selectedUser }
  Notify.create({ type: 'positive', message: 'Utilisateur modifié avec succès' })
  editUserModal.value = false
}

// Supprimer
const openDeleteUserModal = user => Object.assign(selectedUser, user) && (deleteUserModal.value = true)
const deleteUser = () => {
  users.value = users.value.filter(u => u.id !== selectedUser.id)
  Notify.create({ type: 'positive', message: 'Utilisateur supprimé avec succès' })
  deleteUserModal.value = false
}

// initial fetch
fetchUsers()
</script>

<style scoped>
.q-table thead {
  background-color: #1E3A8A;
  color: white;
}
.q-badge {
  font-weight: bold;
}
</style>