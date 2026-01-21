<template>
    <ul>
        <li v-for="item in lista">{{ item }}</li>
    </ul>
</template>

<script>
    export default{
        name: 'LvLista',
        props: {
            ordena: null,
            lista: {
                required: true,
                    type: Array,
                    default: []
            }
        },
        //metodo que verifica se foi passado ou nao o argumento ordena
        //caso tenha passado a lista sera organizada em ordem alfabetica
        created(){
            if(typeof this.ordena != 'undefined'){
                this.lista.sort()
            }
        }
    }
</script>
