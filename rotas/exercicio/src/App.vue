<template>
  <div id="app">
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/postagens">Postagens</router-link>
    </nav>
    <router-view></router-view>
  </div>
</template>

<script>
import Home from './components/Home.vue';

export default {
  name: 'app',
  components: {Home},
  data () {
    return {
      msg: 'Welcome to Your Vue.js App'
    }
  }
}
</script>

<style>

</style>
