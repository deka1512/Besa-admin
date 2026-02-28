<template>
  <q-page padding class="bg-grey-2">

    <!-- Header -->
    <div class="row justify-between items-center q-mb-lg">
      <div class="text-h5 font-bold text-primary">Gestion du Wallet</div>
      <div class="row q-gutter-sm">
        <q-btn color="green" label="Ajouter fonds" icon="add" unelevated @click="openAddFunds"/>
        <q-btn color="red" label="Retirer fonds" icon="remove" unelevated @click="openDebitFunds"/>
        <q-btn color="yellow" label="Faire un don" icon="favorite" unelevated @click="openDonate"/>
      </div>
    </div>

    <!-- Solde actuel -->
    <div class="q-pa-md q-mb-md bg-white shadow-2 rounded-borders text-center">
      <div class="text-h6 font-bold">Solde actuel</div>
      <div class="text-h4 text-green">{{ wallet.balance }} {{ wallet.currency }}</div>
    </div>

    <!-- Filtres -->
    <div class="row q-gutter-sm q-mb-md">
      <q-select dense filled v-model="filterType" label="Filtrer par type" :options="types" clearable class="col-12 col-md-3"/>
      <q-select dense filled v-model="filterStatus" label="Filtrer par statut" :options="statuses" clearable class="col-12 col-md-3"/>
      <q-input dense filled v-model="search" label="Rechercher..." prepend-inner-icon="search" class="col-12 col-md-4"/>
    </div>

    <!-- Tableau transactions -->
    <q-table
      :rows="filteredTransactions"
      :columns="columns"
      row-key="id"
      flat
      bordered
      dense
      :loading="loading"
      class="shadow-2 rounded-borders bg-white"
    >
      <template v-slot:body-cell-type="props">
        <q-badge :color="typeColor(props.row.type)" text-color="white">{{ props.row.type }}</q-badge>
      </template>
      <template v-slot:body-cell-status="props">
        <q-badge :color="statusColor(props.row.status)" text-color="white">{{ props.row.status }}</q-badge>
      </template>
      <template v-slot:body-cell-actions="props">
        <q-btn dense flat icon="edit" color="yellow" @click="editTransaction(props.row)"/>
        <q-btn dense flat icon="delete" color="negative" @click="confirmDelete(props.row)"/>
      </template>
    </q-table>

    <!-- Modales -->
    <q-dialog v-model="addFundsModal">
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6 font-bold">Ajouter des fonds</div>
        </q-card-section>
        <q-card-section>
          <q-input dense filled v-model.number="transactionAmount" label="Montant" type="number" />
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Annuler" v-close-popup/>
          <q-btn color="green" label="Valider" @click="saveTransaction('credit')"/>
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="debitFundsModal">
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6 font-bold">Retirer des fonds</div>
        </q-card-section>
        <q-card-section>
          <q-input dense filled v-model.number="transactionAmount" label="Montant" type="number" />
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Annuler" v-close-popup/>
          <q-btn color="red" label="Valider" @click="saveTransaction('debit')"/>
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="donateModal">
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6 font-bold">Faire un don</div>
        </q-card-section>
        <q-card-section>
          <q-input dense filled v-model.number="transactionAmount" label="Montant" type="number" />
          <q-input dense filled v-model="donateTo" label="À" placeholder="Nom partenaire ou utilisateur"/>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Annuler" v-close-popup/>
          <q-btn color="yellow" label="Valider" @click="saveTransaction('donation')"/>
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { Notify, Dialog } from 'quasar'

// État
const loading = ref(false)
const wallet = reactive({ balance: 1200, currency: 'USD' })
const transactions = ref([
  { id: 1, type: 'credit', amount: 200, status: 'completed', description: 'Recharge carte' },
  { id: 2, type: 'debit', amount: 50, status: 'completed', description: 'Retrait ATM' },
  { id: 3, type: 'donation', amount: 100, status: 'pending', description: 'Don à partenaire' },
])

const search = ref('')
const filterType = ref(null)
const filterStatus = ref(null)

const types = ['credit', 'debit', 'donation']
const statuses = ['pending', 'completed', 'failed']

const addFundsModal = ref(false)
const debitFundsModal = ref(false)
const donateModal = ref(false)

const transactionAmount = ref(0)
const donateTo = ref('')

// Colonnes du tableau
const columns = [
  { name: 'id', label: 'ID', field: 'id', sortable: true },
  { name: 'type', label: 'Type', field: 'type', sortable: true },
  { name: 'amount', label: 'Montant', field: 'amount', sortable: true },
  { name: 'status', label: 'Statut', field: 'status', sortable: true },
  { name: 'description', label: 'Description', field: 'description', sortable: false },
  { name: 'actions', label: 'Actions', field: 'actions', sortable: false },
]

// Computed pour filtrer
const filteredTransactions = computed(() => {
  return transactions.value.filter(t => {
    return (!filterType.value || t.type === filterType.value) &&
           (!filterStatus.value || t.status === filterStatus.value) &&
           (!search.value || t.description.toLowerCase().includes(search.value.toLowerCase()))
  })
})

// Couleurs badges
const typeColor = type => {
  if (type === 'credit') return 'green'
  if (type === 'debit') return 'red'
  return 'orange'
}
const statusColor = status => {
  if (status === 'completed') return 'green'
  if (status === 'pending') return 'orange'
  return 'red'
}

// Modales
const openAddFunds = () => { transactionAmount.value = 0; addFundsModal.value = true }
const openDebitFunds = () => { transactionAmount.value = 0; debitFundsModal.value = true }
const openDonate = () => { transactionAmount.value = 0; donateTo.value = ''; donateModal.value = true }

// Sauvegarde transaction
const saveTransaction = (type) => {
  if (!transactionAmount.value || (type === 'donation' && !donateTo.value)) {
    Notify.create({ type: 'negative', message: 'Veuillez remplir tous les champs' })
    return
  }

  const newTx = {
    id: Date.now(),
    type,
    amount: transactionAmount.value,
    status: 'pending',
    description: type === 'donation' ? `Don à ${donateTo.value}` : (type === 'credit' ? 'Recharge' : 'Retrait'),
  }

  transactions.value.push(newTx)
  Notify.create({ type: 'positive', message: `${type} ajouté avec succès` })

  addFundsModal.value = false
  debitFundsModal.value = false
  donateModal.value = false

  // Mise à jour du solde si crédit ou débit
  if (type === 'credit') wallet.balance += transactionAmount.value
  if (type === 'debit') wallet.balance -= transactionAmount.value
}

// Edit / Delete
const editTransaction = tx => Notify.create({ message: `Éditer transaction ${tx.id}` })
const confirmDelete = tx => {
  Dialog.create({
    title: 'Confirmer suppression',
    message: `Supprimer la transaction ${tx.id} ?`,
    cancel: true,
    persistent: true
  }).onOk(() => {
    transactions.value = transactions.value.filter(t => t.id !== tx.id)
    Notify.create({ type: 'positive', message: 'Transaction supprimée' })
  })
}

</script>

<style scoped>
.q-badge {
  font-weight: bold;
  text-transform: capitalize;
}
.q-table thead {
  background-color: #1E3A8A;
  color: white;
}
</style>