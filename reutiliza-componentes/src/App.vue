<template>
  <div id="app">
    <h4>Lista um</h4>
    
    <LvLista
      :lista="['feijão', 'arroz', 'carne']"
    />
    <br>
    <LvLista
      :lista="['feijão', 'arroz', 'carne']"
      ordena
    />
    <br>

    <h4>Lista dois</h4>
    <LvLista
      :lista="['leite', 'biscoito', 'bombom', 'aveia']"
      ordena
    />
    <br>
    <LvLista
      :lista="['leite', 'biscoito', 'bombom', 'aveia']"
    />

  </div>
</template>

<script>
import LvLista from './components/LvLista.vue';

export default {
  name: 'app',
  components: {LvLista}
}

</script>

<style>

</style>
