//o papel de cada um sera apenas executar o commit na mutação correspondente

export default {
    //recebe a store e o valor
    adicionarTarefa(contexto, valor) {
        contexto.commit('ADD_TAREFA', valor)
    },
    removerTarefa(contexto, valor) {
        contexto.commit('DEL_TAREFA', valor)
    },
}