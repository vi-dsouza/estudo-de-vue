<template>
    <div id="ex1">
        <h1 v-text="nome"></h1>
        <input v-model="nome" type="text" placeholder="Editar o nome"></input>
        <br></br>
        <small v-once v-text="nome" v-if="mostrarTag"></small>
        <div>
            <button @click="alterarTag" :disabled="!botaoHabilitado">
                {{ mostrarTag ? 'Apagar tag small': 'Mostrar tag small' }}
            </button>
            <h2>Cadeiras disponíveis</h2>
            <ul>
                <li v-for="cadeira in cadeiras">{{cadeira}}</li>
            </ul>
        </div>
    </div>
    
</template>

<script>
    export default{
        name: 'exercicio-1',
        data(){
            return {
                nome: 'Mané Garrincha',
                mostrarTag: true,
                botaoHabilitado: false, 
                cadeiras: ['30.000 brancas', '30.000 cinzas', '10.000 vips']
            } 
        },
        mounted(){
            setTimeout(() => {
                this.nome = 'Mineirão',
                this.botaoHabilitado = true
            }, 4000)
        },
        methods: {
            alterarTag(){
                this.mostrarTag = !this.mostrarTag
            }
        }
    }
</script>