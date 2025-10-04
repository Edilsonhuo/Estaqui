<template>
    <div>
        <Formulario/>
        <Descricao/>
    </div>
</template>

<script>
import Formulario from '../components/login/formulario.vue'
import Descricao from '../components/descricao.vue'
export default {
    name: "login",
    components: {
        Formulario,
        Descricao
    }
}
</script>

<style scoped>

</style>