<template>
  <div id="app">
    <AddTarefa></AddTarefa>
    <Tarefas></Tarefas>
    <Busca></Busca>

  </div>
</template>

<script>

import AddTarefa from './components/AddTarefa.vue';
import Busca from './components/Busca.vue';
import Tarefas from './components/Tarefas.vue';
import {mapState} from  'vuex'

  export default {
    name: 'app',
    components: {AddTarefa, Tarefas, Busca},
    computed: {
      //... spread operator
      ...mapState(['nome'])
    }
  }

</script>

<style>

</style>
