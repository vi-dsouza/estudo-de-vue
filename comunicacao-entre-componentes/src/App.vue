<template>
  <div id="app">

    <LvUsuario nome="Filomena" @novaMsg="escrever"></LvUsuario>
    <LvUsuario nome="Amarildo" @novaMsg="escrever"></LvUsuario>
    <!--todas as mensagens enviadas pelo componente serao exibidas separadas por uma linha-->
    <br>
    <div v-html="chat"></div>

  </div>
</template>

<script>
import LvUsuario from './assets/components/LvUsuario.vue';

export default {
  name: 'app',
  components: {LvUsuario},
  data() {
    return {
      chat: ''
    }
  },
  methods: {
    //recebe um parametro, que sera a mensagem enviada pela notificação novaMsg emitida pelo componente
    //vamos pegar essa mensagem e concatená-la com uma nova variavel chat, que armazenará todas as mensagens enviadas pelos usuarios declarados
    escrever(mensagem){
      this.chat = mensagem + '<hr>' + this.chat
    }
  }
}
</script>

<style>

</style>
