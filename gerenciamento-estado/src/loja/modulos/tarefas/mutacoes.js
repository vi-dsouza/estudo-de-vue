//aqui declaramos um metodo que tem a unica responsabilidade de alterar dados do 
//state e, por convencao, o nome das mutacoes deve estar em maiusculas.
export default {
    //vamos pegar o valor passado e adicionar no final da nossa lista de tarefas.
    ADD_TAREFA: (estado, valor) => {
        estado.tarefas.push(valor)
    },
    //mutacao para deletar tarefa
    DEL_TAREFA: (estado, valor) => {
        let posicao = estado.tarefas.indexOf(valor)

        if(posicao > -1){
            //apaga a tarefa usando o splice
            estado.tarefas.splice(posicao, 1)
        }
    },
}