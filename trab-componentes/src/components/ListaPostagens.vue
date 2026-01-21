<!--responsavel apenas por listar e emitir o evento de clique
Alta coesão, só lista e notifica o pai-->
<template>
  <div class="lista">
    <h2>Postagens</h2>
    <ul>
      <li 
        v-for="post in postagens" 
        :key="post.id"
        @click="$emit('selecionar', post)"
      >
        {{ post.titulo }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'ListaPostagens',
  props: {
    postagens: Array
  }
}
</script>

<style scoped>
li {
  cursor: pointer;
  margin: 8px 0;
}
li:hover {
  text-decoration: underline;
}
</style>