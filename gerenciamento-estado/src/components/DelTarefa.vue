<template>
    <div>
        <button @click="apagar(tarefa)">D</button>
    </div>
</template>

<script>
  import { mapActions } from 'vuex'

    export default {
        name: 'DelTarefa',
        //recebe a propriedade chamada tarefa, que dira qual deve ser apagada.
        props: {
            tarefa: {
                required: true,
                type: String
            }
        },
        methods: {
            //metodo que sera executado quando o botao for clicado.
            //apenas fara um commit na mutacao criada, passando o parametro a tarefa recebida na pripriedade
            //apagar() {
                //this.$store.commit('DEL_TAREFA', this.tarefa)
               //this.$store.dispatch('removerTarefa', this.tarefa)
            //}
            ...mapActions({
              apagar: 'removerTarefa'
            })
        },
    }
</script>
