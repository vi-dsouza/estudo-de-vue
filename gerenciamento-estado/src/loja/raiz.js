//nesse arquivo faremos a elaboração e exportação da nossa loja
import Vue from 'vue'
import Vuex from 'vuex'
//temos que importar o objeto criado
import estado from './estado'
//temos que importar o objeto criado 
import mutacoes from './mutacoes'
//importando os getters
import getters from './getters'

Vue.use(Vuex)

export default new Vuex.Store({
    //passando como o atributo state da instancia da loja
    state: estado,
    //e passá-lo para instancia do store como um atributo chamado mutations
    mutations: mutacoes,
    //passando como atributo da instancia store
    getters: getters,
})
