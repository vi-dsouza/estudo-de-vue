import Vue from 'vue'
import App from './App.vue'
import VueRouter from 'vue-router'
import Home from './components/Home.vue'
import Lista from './components/Lista.vue'
import Comentarios from './components/Comentarios.vue'
import Postagem from './components/Postagem.vue'

Vue.use(VueRouter)

const router = new VueRouter({
  mode: 'history',
  routes: [
    {path: '/', component: Home},
    {path: '/postagens',
      component: Lista,
      children: [
        {path: '/postagens/comentarios', component: Comentarios},
        {path: '/postagens/:id', component: Postagem}
      ]
    },

  ]
})

new Vue({
  el: '#app',
  router,
  render: h => h(App)
})
