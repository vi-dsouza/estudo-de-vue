<template>
  <div id="app">

    <LvCartao titulo="Preço">
      Aqui você encontra preços <strong>baixos</strong>

      <div slot="rodape">
        Meu conteúdo do rodapé
      </div>
    </LvCartao>

    <br>
    
    <LvCartao titulo="Qualidade">
      Aqui você encontra produtos de qualidade
    </LvCartao>

  </div>
</template>

<script>
import LvCartao from './components/LvCartao.vue';

export default {
  name: 'app',
  components: {LvCartao}
}
</script>

<style>

</style>
