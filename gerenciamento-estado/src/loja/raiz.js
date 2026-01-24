//nesse arquivo faremos a elaboração e exportação da nossa loja
import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

import estado from './estado'
import Tarefas from './modulos/tarefas/raizTarefa'

export default new Vuex.Store({
    state: estado,
    modules: {
        Tarefas
    }
})
