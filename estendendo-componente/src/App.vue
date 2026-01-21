<template>
  <div id="app">

    <LvLeitor></LvLeitor>
    <LvComentarios></LvComentarios>

  </div>
</template>

<script>
import LvComentarios from './assets/components/LvComentarios.vue';
import LvLeitor from './assets/components/LvLeitor.vue';


  export default {
    name: 'app',
    components: {LvLeitor, LvComentarios}
  }
  
</script>

<style>

</style>
