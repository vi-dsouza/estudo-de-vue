<template>
    <div>
        <PainelConfirmacao
            titulo="Confirmação"
            @fechado="painelFechado = true"
        >
            <p><strong>Tem certeza que deseja continuar?</strong></p>
        </PainelConfirmacao>

        <p v-if="painelFechado"> 
            {{ mensagemInvertida }}
        </p>

    </div>
</template>

<script>
import PainelConfirmacao from './assets/components/PainelConfirmacao.vue';

    export default{
        name: 'exr4', 
        components: {PainelConfirmacao},
        data() {
            return {
                painelFechado: false,
                mensagem: 'O painel de confirmação foi fechado'
            }
        },
        computed: {
            mensagemInvertida() {
                return this.mensagem.split('').reverse().join('')
            }
        }
    }
</script>