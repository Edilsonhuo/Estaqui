<template>
    <div>
      <Main/>
      <RouterView />
      <Categoria/>
      <produtos/>
      <Frete/>
      <Beneficio/>
      <Descricao/>
      <Footer/>
    </div>
    </template>
    
    <script>
    import Main from '../components/main.vue'
    import Footer from '../components/Footer.vue';
    import Categoria from '../components/categoria.vue';
    import Produtos from '../components/produtos.vue';
    import Frete from '../components/frete-gratis.vue';
    import Beneficio from '../components/beneficios.vue';
    import Descricao from '../components/descricao.vue';
    export default {
      components: {
        Main,
        Categoria,
        Produtos,
        Frete,
        Beneficio,
        Descricao,
        Footer
      }
    }
    </script>
    
    <style>
      *{
        padding: 0;
        margin: 0;
        text-decoration: none;
      }
      a{
        cursor: pointer;
      }
    </style>
