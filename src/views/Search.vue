<template>
<div class="">
    <Search/>
    <Descricao/>
</div>
</template>

<script>
import Search from "../components/search/search.vue"
import Descricao from "../components/descricao.vue"
export default {
    name: "search",
    components: {
        Search,
        Descricao
    }
}
</script>

<style>

</style>