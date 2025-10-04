<template>
  <div class="navbar-container">
    <nav class="navbar">
      <div class="navbar-brand">
        <RouterLink to="/" class="brand-link">
          <div class="logo-wrapper">
            <img src="/img/0ce2.jpg" alt="Logo Estaqui">
          </div>
          <div class="brand-text">
            <h4>Estáqui</h4>
            <p>Mercado de Moçambique</p>
          </div>
        </RouterLink>
      </div>

      <div class="navbar-search">
        <div class="search-container">
          <input type="search" placeholder="Pesquisar produtos..." class="search-input">
          <button class="search-button">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
            </svg>
          </button>
        </div>
      </div>

      <button class="navbar-toggle" @click="toggleMenu">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div class="navbar-links" :class="{ 'active': menuOpen }">
        <RouterLink to="/equipamento" class="nav-link">Lar</RouterLink>
        
        <div class="dropdown">
          <button class="dropdown-toggle">
            Categoria
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
            </svg>
          </button>
          <div class="dropdown-menu">
            <RouterLink to="/category/primeira" class="dropdown-item">Primeira</RouterLink>
            <RouterLink to="/category/segunda" class="dropdown-item">Segunda</RouterLink>
          </div>
        </div>
        
        <RouterLink to="/about" class="nav-link">Sobre</RouterLink>
        <div class="dropdown">
          <button class="dropdown-toggle">
            Lan
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
            </svg>
          </button>
          <div class="dropdown-menu">
            <RouterLink to="/category/primeira" class="dropdown-item">Portugues</RouterLink>
            <RouterLink to="/category/segunda" class="dropdown-item">Ingles</RouterLink>
          </div>
        </div>
        <RouterLink to="/about" class="nav-link"><img src="/img/cart.png" alt=""></RouterLink>
        
        <div class="auth-buttons">
          <RouterLink to="/login">
            <button class="btn btn-outline">Entrar</button>
          </RouterLink>
          <RouterLink to="/search">
            <button class="btn btn-primary">Inscreva-se</button>
          </RouterLink>
        </div>
      </div>
    </nav>
  </div>
</template>

<script>
export default {
  name: "NavBar",
  data() {
    return {
      menuOpen: false
    }
  },
  methods: {
    toggleMenu() {
      this.menuOpen = !this.menuOpen;
    }
  }
}
</script>

<style scoped>
.navbar-container {
  background-color: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 0.5rem 1rem;
  position: sticky;
  top: 0;
  z-index: 1000;
 
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1800px;
  margin: 0 auto;
  padding: 0 1rem;
}

.navbar-brand {
  flex-shrink: 0;
  width: 30%;
}

.brand-link {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: inherit;
}

.logo-wrapper img {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 12px;
}

.brand-text h4 {
  margin: 0;
  font-size: 1.2rem;
  color: #23ec08;
  font-weight: 700;
}

.brand-text p {
  margin: 0;
  font-size: 0.8rem;
  color: #7f8c8d;
}

.navbar-search {
  flex: 1;
  max-width: 400px;
  margin: 0 2rem;
}

.search-container {
  display: flex;
  position: relative;
}

.search-input {
  width: 100%;
  padding: 0.6rem 1rem;
  padding-right: 2.5rem;
  border: 1px solid #ddd;
  border-radius: 10px;
  font-size: 0.9rem;
  transition: all 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #23ec08;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.search-button {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #23ec08;
  cursor: pointer;
  padding: 0.2rem;
}

.navbar-toggle {
  display: none;
  flex-direction: column;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
}

.navbar-toggle span {
  width: 25px;
  height: 3px;
  background-color: #2c3e50;
  margin: 2px 0;
  transition: 0.3s;
}

.navbar-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-link {
  text-decoration: none;
  color: #2c3e50;
  font-weight: 500;
  transition: color 0.3s;
  white-space: nowrap;
}
.nav-link img {
  width: 30px;
  height: 30px;
}

.nav-link:hover {
  color: #23ec08;
}

.dropdown {
  position: relative;
}

.dropdown-toggle {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  background: none;
  border: none;
  color: #2c3e50;
  font-weight: 500;
  font-size: 1rem;
  cursor: pointer;
  padding: 0;
  transition: color 0.3s;
}

.dropdown-toggle:hover {
  color: #23ec08;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  background: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  padding: 0.5rem 0;
  min-width: 150px;
  z-index: 1000;
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: all 0.3s;
}

.dropdown:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-item {
  display: block;
  padding: 0.5rem 1rem;
  text-decoration: none;
  color: #2c3e50;
  transition: background-color 0.3s;
}

.dropdown-item:hover {
  background-color: #f8f9fa;
}

.auth-buttons {
  display: flex;
  gap: 0.8rem;
}

.btn {
  padding: 0.5rem 1rem;
  border-radius: 7px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  text-decoration: none;
  display: inline-block;
  font-size: 0.9rem;
  border: 2px solid transparent;
}

.btn-outline {
  background: transparent;
  border-color: white;
  color: #2c3e50;
}

.btn-outline:hover {
  background: #23ec08;
  color: white;
}

.btn-primary {
  background: #23ec08;
  color: white;
  border-color: #23ec08;
}

.btn-primary:hover {
  background: #23ec08;
  border-color: #23ec08;
}

/* Responsividade */
@media (max-width: 992px) {
  .navbar {
    flex-wrap: wrap;
  }
  
  .navbar-search {
    order: 3;
    max-width: 100%;
    margin: 1rem 0;
    width: 100%;
    display: none;
  }
  
  .navbar-search.active {
    display: block;
  }
}

@media (max-width: 768px) {
  .navbar-toggle {
    display: flex;
  }
  
  .navbar-links {
    position: fixed;
    top: 70px;
    left: 0;
    width: 100%;
    background: white;
    flex-direction: column;
    padding: 1rem;
    box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
    gap: 1rem;
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s;
  }
  
  .navbar-links.active {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }
  
  .dropdown-menu {
    position: static;
    opacity: 1;
    visibility: visible;
    transform: none;
    box-shadow: none;
    display: none;
    margin-top: 0.5rem;
  }
  
  .dropdown.active .dropdown-menu {
    display: block;
  }
  
  .auth-buttons {
    flex-direction: column;
    width: 100%;
    gap: 0.5rem;
  }
  
  .btn {
    width: 100%;
    text-align: center;
  }
}

@media (min-width: 769px) {
  .navbar-links {
    display: flex !important;
  }
}
</style>





<!-- <template>
    
      <div class="container">
        <nav>
        <div class="logo">
          <div class="logos">
            <RouterLink to="/">
              <img src="/img/0ce2.jpg" alt="">
            </RouterLink>
          </div>
          <div>
            <h4>Estaqui</h4>
            <p>Mercado de Mocambique</p>
          </div>
          
        </div>
          <div class="search">
            <input type="search">
          </div>
          
          <div class="links">
            <div>
              <RouterLink to="/about">Lar</RouterLink>
            </div>
            
            <div>
              <select name="" id="">
                <option value="" selected>Categoria</option>
                <option value="">Primeira</option>
              </select>
            </div>
            
            <div>
              <RouterLink to="/about">Sobre</RouterLink>
            </div>
            <div>
              <RouterLink to="/about"></RouterLink>
            </div>
            <div>
              <RouterLink to="/about">
                <button class="btn1">Entrar</button>
              </RouterLink>
            </div>
            
            <div>
              <RouterLink to="/about">
                <button class="btn2">Inscreva-se</button>
              </RouterLink>
            </div>
          </div>

        </nav>
      </div>
</template>

<script>
export default {
    name: "NavBar"
}
</script>

<style scoped>

nav{
  display: flex;
  width: 100%;
  gap: 7%;
  
}
a{
  color: black;

}

.container{
  display: inline-block;
  width: 99.9%;
  border: 1px solid red;
  padding: 10px 0px;
}

.logo{
  border: 1px solid pink;
  display: flex;
  width: 40%;
  gap: 17px;
}
.logos img{
  width: 50px;
  height: 50px;
}

.search{
  border: 1px solid yellow;
  width: 10%;
}

.links{
  border: 1px solid red;
  display: flex;
  width: 45%;
  gap: 75px;
  justify-content: end;
  padding: 10px 8px;
}
.btn1{
  padding: 10px 10px;
  border-radius: 9px;
  border: none;
  background: none;
  cursor: pointer;
}
.btn2{
  padding: 10px 10px;
  border-radius: 9px;
  cursor: pointer;
}

</style> -->