//exporta um objeto com um metodo chamado listaTarefas, que vai tirar uma cópia da nossa 
//lista com o método slice e entao retorná-la ao contratio, usando o metod reverse
export default {
    listaTarefas: estado => {
        let lista = estado.tarefas.slice()
        return lista.reverse()
    },
    buscaTarefas: estado => termo => {
        let resultado = []
        if(termo != ''){
            for (let i = 0; i < estado.tarefas.length; i++){
                if(estado.tarefas[i].indexOf(termo) > -1){
                    resultado.push(estado.tarefas[i])
                }
            }
        }
        return resultado
    }
}