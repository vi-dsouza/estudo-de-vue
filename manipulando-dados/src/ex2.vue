<template>
    <div id="app">
        <input v-model="nome" type="text">
        <br>
        <small v-text="status"></small>
        <br>
        <button @click="salvar">Salvar</button>
    </div>
</template>

<script>
    export default{
        name: 'exercicio2',
        data(){
            return{
                nome: '', 
                status: 'Digite seu nome acima'
            }
        }, 
        methods:{
            salvar(){
                const nomeFormatado = this.nome.toUpperCase()
                const caracteres = this.nome.length
                alert('Olá ' + nomeFormatado + "\n" + "Seu nome tem: " + caracteres + " caracteres.")
            },
            recolheResposta(){
                let valor = this.nome
                setTimeout(() => {
                    if(valor == this.nome){
                        this.status = ''
                    }
                }, 500)
            }
        },
        watch: {
            nome: function(novoValor, valorAntigo){
                this.status = 'Recebendo seu nome ...'
                this.recolheResposta()
            }
        },
    }
</script>