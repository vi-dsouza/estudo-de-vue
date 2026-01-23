<template>
  <div>
    <h3>Postagem {{ $route.params.id }}</h3>
    <router-link to="/postagens/comentarios">
      Ver comentários
    </router-link>
  </div>
</template>
