import Vue from 'vue'
import App from './App.vue'
import loja from './loja/raiz'

new Vue({
  el: '#app',
  //informa a aplicacao atual que usaremos essa loja (enviando como store para a raiz do vue)
  store: loja,
  render: h => h(App)
})
