<template>
  <q-layout view="lHh Lpr fFf" class="no-scroll">

    <div class="row full-height">

      <!-- COLONNE IMAGE -->
      <div class="col-12 col-md-5 bg-primary flex flex-center">

        <q-img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          spinner-color="white"
          style="height:100vh"
          fit="cover"
        />

      </div>



      <!-- COLONNE CONTENU -->
      <div class="col-12 col-md-7 flex flex-center bg-grey-1">

   
  

            <router-view />

    

      </div>

    </div>

  </q-layout>
</template>

<script>
import { ref } from 'vue'

export default {
  setup () {
    const leftDrawerOpen = ref(false)

    return {
      leftDrawerOpen,
      toggleLeftDrawer () {
        leftDrawerOpen.value = !leftDrawerOpen.value
      }
    }
  }
}
</script>