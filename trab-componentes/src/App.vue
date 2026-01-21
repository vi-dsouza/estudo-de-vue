<template>
  <div id="app">
      <!--importa o componente-->
      <LVBusca></LVBusca>
      <hr>
      <LVPerfil></LVPerfil>
  </div>
</template>

<script>
//importa o componente
import LVBusca from './LVBusca.vue';
import LVPerfil from './LVPerfil.vue';

export default {
  name: 'app',
  //define quais componentes serão importados para o atual
  components: {LVBusca, LVPerfil}
}
</script>

<style>

</style>
