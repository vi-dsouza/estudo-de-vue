<template>
    <div>
        <h1>Lendo {{ 'artigo X' | maiusculo }}</h1>
        .............................
    </div>
</template>

<script>
    import postagem  from '../../postagem';

    export default{
        name: 'LvLeitor',
        //tem o mesmo conceito de herança
        mixins: [postagem],
    }

</script>