import Vue from 'vue'
import App from './App.vue'

new Vue({
  //responsável por indicar um elemento html que sera a raiz do site 
  //objeto principal do nosso sistema
  el: '#app',
  //função que renderiza um bloco na tela (ele precisa saber o que comecara desenhando na tela)
  //usa uma tecnologia chamada virtualdom
  render: h => h(App)
})
