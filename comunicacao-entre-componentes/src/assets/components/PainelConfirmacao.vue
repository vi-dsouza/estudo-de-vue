<template>
    <div class="painel">
        <h2>{{ tituloInvertido }}</h2>

        <div class="conteudo">
            <!--para receber conteudo html personalizado-->
            <slot></slot>
        </div>

        <button @click="fecharPainel">
            Fechar
        </button>
    </div>
</template>

<script>
    export default{
        name: 'PainelConfirmacao',
        //para receber o titulo do painel
        props: {
            titulo: {
                type: String,
                required: true
            }
        },
        //para inverter os textos 
        computed: {
            tituloInvertido() {
                return this.titulo.split('').reverse().join('')
            }
        },
        methods: {
            fecharPainel() {
                //$emit para avisar que o botao foi clicado
                this.$emit('fechado')
            }
        }
    }
</script>

<style scoped>
    .painel{
        border: 1px solid #ccc;
        padding: 16px;
    }
</style>