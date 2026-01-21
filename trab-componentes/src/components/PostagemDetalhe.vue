<!--responsavel apenas por exibir o conteudo
não sabe de lista, clique ou logica, só exibição-->
<template>
  <div v-if="postagem" class="detalhe">
    <h2>{{ postagem.titulo }}</h2>
    <p>{{ postagem.conteudo }}</p>
  </div>

  <p v-else>Selecione uma postagem para ler</p>
</template>

<script>
export default {
  name: 'PostagemDetalhe',
  props: {
    postagem: Object
  }
}
</script>