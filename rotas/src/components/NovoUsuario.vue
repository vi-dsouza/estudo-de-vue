<template>
    <div>
        <h1>Novo Usuário</h1>
        <button @click="falhou">Falha</button>
        <button @click="beleza">Sucesso</button>
    </div>
</template>

<script>
    export default{
        name: 'lv-novoUsuario',
        methods: {
            falhou() {
                //outro metodo para trocar de rota (replace)
                this.$router.replace('/usuarios/erro')
            },
            beleza() {
                //outro metodo para trocar de rota (replace)
                this.$router.replace('/usuarios/leonardo')
            }
        }
    }
</script>