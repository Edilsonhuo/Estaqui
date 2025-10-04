<template>
<div>
  <NavBar/>


  <router-view/>
</div>
</template>

<script>
import NavBar from './components/NavBar.vue';
// import Descricao from './components/descricao.vue';
// import Footer from './components/Footer.vue';

export default {
  components: {
    NavBar,
  }
}
</script>

<style>

</style>
