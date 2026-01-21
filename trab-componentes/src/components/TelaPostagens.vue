<!--componente principal, responsavel pelo estado e comunicacao entre componentes-->
<template>
  <div class="tela">
    <ListaPostagens 
      :postagens="postagens"
      @selecionar="postSelecionado = $event"
    />

    <PostagemDetalhe 
      :postagem="postSelecionado"
    />
  </div>
</template>

<script>
import ListaPostagens from './ListaPostagens.vue'
import PostagemDetalhe from './PostagemDetalhe.vue'

export default {
  name: 'TelaPostagens',
  components: {
    ListaPostagens,
    PostagemDetalhe
  },
  data() {
    return {
      postSelecionado: null,
      postagens: [
        {
          id: 1,
          titulo: 'Viagem para Marte',
          conteudo: 'Relato fictício sobre a primeira colônia humana em Marte.'
        },
        {
          id: 2,
          titulo: 'IA no cotidiano',
          conteudo: 'Como a inteligência artificial mudou tarefas simples do dia a dia.'
        },
        {
          id: 3,
          titulo: 'O futuro da programação',
          conteudo: 'Reflexões sobre o papel dos desenvolvedores nos próximos anos.'
        }
      ]
    }
  }
}
</script>

<style scoped>
.tela {
  display: flex;
  gap: 40px;
}
</style>