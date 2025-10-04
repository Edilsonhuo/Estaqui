<template>
    <div class="">
        <EletronicoPage/>
        <Descricao/>
    </div>
    </template>
    
    <script>
    import EletronicoPage from "../components/Equipamento/equipamento.vue"
    import Descricao from "../components/descricao.vue"
    export default {
        name: "search",
        components: {
            EletronicoPage,
            Descricao
        }
    }
    </script>
    
    <style>
    
    </style>