<template>
  <div id="app">
    <!--a mensagem do h1 nao vai mudar, mesmo depois de dois segundos-->
    <h1 v-once v-text="titulo"></h1>
    <h2>{{ subtitulo }}</h2>

    <!--input que sera o nosso subtitulo, o v-model tem que ser igual ao definido no data-->
    <!--v-bind:disabled ou :disable
      responsável	por	mapear	atributos	HTML,	assim
      você	pode	alterar	valores	de	atributos	dos	elementos	de	acordo
      com	alguma	condição	dada	no	seu	script.
    -->
    <input v-bind:disabled="tarefas.length == 0" v-model="subtitulo" type="text" placeholder="Descrição">

    <!--caso coloque uma mensagem no array, a mensagem mudara na tela-->
    <div v-if="tarefas.length <= 0">
      Não há tarefas
    </div>
    <div v-if="tarefas.length > 0">
      Existem {{ tarefas.length }} tarefas
      <!--para cada tarefa na minha lista, imprima as tarefas na tela-->
      <ul>
        <li v-for="tarefa in tarefas">{{ tarefa }}</li>
      </ul>
    </div>
    <!--v-on ou @click é um evento de escuta no html, como se fosse um evento do botão-->
    <button @click="tarefas = []">Limpar</button>

  </div>
</template>

<script>
export default {
  name: 'lv-tarefas',
  data () {
    return {
      titulo: 'Listagem de tarefas',
      subtitulo: 'Defina uma descrição',
      tarefas: [],
    }
  },
  mounted(){
    setTimeout( () => {
      this.titulo = "novo titulo"
      this.tarefas = ['tarefa 1', 'tarefa 2', 'tarefa 3', 'tarefa 4']
    }, 3000)
  }
}
</script>

<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: left;
  justify-content: center;
  color: #2c3e50;
  margin-top: 60px;
}

h1, h2 {
  font-weight: normal;
}

</style>
