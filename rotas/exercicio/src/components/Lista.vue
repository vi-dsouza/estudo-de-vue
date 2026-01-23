<template>
  <div>
    <h2>Lista de Postagens</h2>
    <ul>
      <li v-for="id in [1, 2, 3]" :key="id">
        <router-link :to="`/postagens/${id}`">
          Postagem {{ id }}
        </router-link>
      </li>
    </ul>
    <router-view></router-view>
  </div>
</template>

<script>

</script>
