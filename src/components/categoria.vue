<template>
    <section class="categories-section">
        <div class="container">
            <h2 class="section-title">Explore nossas principais categorias</h2>

            <div class="categories-grid">
                <div class="category-card" v-for="(category, index) in categories" :key="index">
                    <div class="card-image">
                        <img :src="category.image" :alt="category.name">
                        <div class="image-overlay"></div>
                        <div class="photo-credit">{{ category.count }}</div>
                    </div>
                    <div class="card-content">
                        <h3 class="category-name">{{ category.name }}</h3>
                        <RouterLink :to="category.route" class="explore-link">
                            Ver produtos →
                        </RouterLink>
                    </div>
                    <RouterLink :to="category.route" class="card-link"></RouterLink>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: "Categoria",
    data() {
        return {
            categories: [
                {
                    name: "Eletrônicos",
                    count: "Foto de Edilson Carlos",
                    image: "/img/headphone.jpg",
                    route: "/categoria/eletronicos"
                },
                {
                    name: "Moda",
                    count: "Foto de Edilson Carlos",
                    image: "/img/headphone.jpg",
                    route: "/categoria/moda"
                },
                {
                    name: "Casa e Decoração",
                    count: "Foto de Edilson Carlos",
                    image: "/img/headphone.jpg",
                    route: "/categoria/casa"
                },
                {
                    name: "Beleza",
                    count: "Foto de Edilson Carlos",
                    image: "/img/headphone.jpg",
                    route: "/categoria/beleza"
                },
                {
                    name: "Esportes",
                    count: "Foto de Edilson Carlos",
                    image: "/img/headphone.jpg",
                    route: "/categoria/esportes"
                }
            ]
        }
    }
}
</script>

<style scoped>
.categories-section {
    padding: 60px 0;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 20px;
}

.section-title {
    text-align: center;
    font-size: 2.8rem;
    font-weight: 800;
    color: #2c3e50;
    margin-bottom: 4rem;
    position: relative;
    padding-bottom: 20px;
}

.section-title::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 5px;
    background: linear-gradient(90deg, #ec6f08, #23ec08);
    border-radius: 3px;
}

.categories-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 25px;
    margin-bottom: 40px;
}

.category-card {
    background: white;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    position: relative;
    height: 320px;
}

.category-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
}

.card-image {
    position: relative;
    height: 200px;
    overflow: hidden;
}

.card-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.category-card:hover .card-image img {
    transform: scale(1.1);
}

.image-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to bottom, transparent 30%, rgba(0, 0, 0, 0.85) 100%);
    opacity: 0.85;
}

.photo-credit {
    position: absolute;
    bottom: 10px;
    right: 15px;
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.7rem;
    z-index: 2;
}

.card-content {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 20px;
    z-index: 2;
    color: black;
}

.category-name {
    font-size: 1.4rem;
    font-weight: 700;
    margin: 0 0 12px 0;
    text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.6);
    line-height: 1.2;
}

.explore-link {
    color: rgba(255, 255, 255, 0.9);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    transition: all 0.3s ease;
    opacity: 0.9;
}

.explore-link:hover {
    color: #ffd166;
    opacity: 1;
    transform: translateX(5px);
}

.card-link {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 3;
}

/* Responsividade para 5 cards */
@media (max-width: 1200px) {
    .categories-grid {
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
    }
    
    .container {
        max-width: 1000px;
    }
}

@media (max-width: 900px) {
    .categories-grid {
        grid-template-columns: repeat(2, 1fr);
    }
    
    .category-card {
        height: 300px;
    }
    
    .section-title {
        font-size: 2.4rem;
    }
}

@media (max-width: 768px) {
    .categories-section {
        padding: 50px 0;
    }
    
    .section-title {
        font-size: 2.2rem;
        margin-bottom: 3rem;
    }
    
    .categories-grid {
        grid-template-columns: 1fr;
        max-width: 500px;
        margin: 0 auto;
    }
    
    .category-card {
        height: 280px;
    }
    
    .card-image {
        height: 180px;
    }
}

@media (max-width: 576px) {
    .container {
        padding: 0 15px;
    }
    
    .section-title {
        font-size: 2rem;
        padding-bottom: 15px;
    }
    
    .section-title::after {
        width: 80px;
        height: 4px;
    }
    
    .category-card {
        height: 250px;
    }
    
    .card-image {
        height: 160px;
    }
    
    .card-content {
        padding: 15px;
    }
    
    .category-name {
        font-size: 1.3rem;
    }
}

/* Animações de entrada */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.category-card {
    animation: fadeInUp 0.6s ease-out;
}

.category-card:nth-child(1) { animation-delay: 0.1s; }
.category-card:nth-child(2) { animation-delay: 0.2s; }
.category-card:nth-child(3) { animation-delay: 0.3s; }
.category-card:nth-child(4) { animation-delay: 0.4s; }
.category-card:nth-child(5) { animation-delay: 0.5s; }

/* Efeito de brilho no hover */
.category-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 50%;
    height: 100%;
    background: linear-gradient(
        to right,
        transparent 0%,
        rgba(255, 255, 255, 0.3) 50%,
        transparent 100%
    );
    transition: left 0.7s ease;
    z-index: 1;
}

.category-card:hover::before {
    left: 100%;
}
</style>

<!-- <template>
   <div>
    <h2>Explore nossas principais categorias</h2>

    <div class="content-card">
        <RouterView>
            <div class="card">
                <p>bnbnb</p>
                <h3>bghgh</h3>
            </div>
        </RouterView>
    </div>
   </div> 
</template>

<script>
export default {
    name:"Categoria"
}
</script>

<style scoped>
h2{
    text-align: center;
    margin-top: 2.7rem;
}
h3{
    margin-top: 180px;
}
.content-card{
    display: flex;
    gap: 20px;
    padding: 0px 150px;
    margin-top: 40px;
}

.card{
    background-image: url("/img/headphone.jpg");
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    opacity: 0.7;
    border: 1px solid red;
    width: 13%;
    height: 230px;
    padding: 0px 5px;
}
</style> -->