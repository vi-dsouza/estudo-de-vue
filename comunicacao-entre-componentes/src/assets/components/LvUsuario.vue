<template>
    <div>
        <!--informar o nome do usuario que teremos no chat-->
        <small>{{ nome }}:</small>
        <!--representa nossa variavel mesnsagem-->
        <input type="text" v-model="mensagem">
        <!--botao que executa o metodo enviar para mandala aos outros componentes-->
        <button @click="enviar">Enviar</button>
    </div>
</template>

<script>
    export default {
        name: 'LvUsuario',
        data() {
            return {
                mensagem: ''
            }
        },
        props: ['nome'],
        methods: {
            //envia uma notificacao com a mensagem que o usuario acabou de digitar
            //depois limpara o campo para a proxima mensagem
            enviar() {
                //a mensagem e transmitida pelo $emit
                //$emit tem o objetivo de lançar notificações de alterações de estado do componente, 
                //assim a partir do componente pai, podemos captar mudanças que ocorreram no filho.
                this.$emit('novaMsg', this.nome + ': ' + this.mensagem)
                this.mensagem = ''
            }
        }
    }
</script>

