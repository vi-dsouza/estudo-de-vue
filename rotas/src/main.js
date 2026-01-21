import Vue from 'vue'
import App from './App.vue'
import VueRouter from 'vue-router'
import Inicial from './components/Inicial.vue'
import Usuarios from './components/Usuarios.vue'
import NovoUsuario from './components/NovoUsuario.vue'
import Notificacao from './components/Notificacao.vue'

Vue.use( VueRouter )

const router = new VueRouter({
  //elimina o hash padrão da rota do vue, deixando a url amigavel
  mode: 'history',
  routes: [
    {path: '/', component: Inicial},
    {
      path: '/usuarios', 
      component: Usuarios,
      //indica um array de sub-rotas daquela rota 
      children: [
        {path: 'novo', component: NovoUsuario},
        //props - indica que o parametro da rota se tornara uma propriedade do componente
        //Notificacao, assim podemos pegar seu valor sem nenhum trabalho.
        {path: ':msg', component: Notificacao, props: true},
      ]
    },

  ]
})

new Vue({
  el: '#app',
  router,
  render: h => h(App)
})
