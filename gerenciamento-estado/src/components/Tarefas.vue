<template>
    <div>
        <ul>
            <li v-for="tarefa in tarefas">
                {{ tarefa }}
                <DelTarefa :tarefa="tarefa"></DelTarefa>

            </li>
        </ul>
    </div>
</template>

<script>
import DelTarefa from './DelTarefa.vue';
import { mapGetters } from 'vuex'

    export default {
        name: 'Tarefas',
        components: {DelTarefa},
        //computed: {
            //tarefas() {
            //    return this.$store.getters.listaTarefas
           // }
        //},
        computed: {
          ...mapGetters({
            tarefas: 'listaTarefas'
          })
        },
    }
</script>
