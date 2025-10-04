<template>
    <main class="hero-section">
        <div class="hero-overlay">
            <div class="hero-content">
                <div class="text-content">
                    <h2 class="hero-title">Descubra o melhor de Moçambique, entregue na sua porta</h2>
                    <p class="hero-description">Explore uma grande variedade de produtos exclusivos de vendedores e artesãos
                        locais de Moçambique, tudo em um só lugar
                    </p>
                </div>

                <div class="cta-buttons">
                    <RouterLink to="/comprar">
                        <button class="btn btn-primary">Compre agora</button>
                    </RouterLink>
                    <RouterLink to="/vender">
                        <button class="btn btn-secondary">Venda seus produtos</button>
                    </RouterLink>
                </div>
            </div>
        </div>
    </main>
</template>

<script>
export default {
    name: "Main"
}
</script>

<style scoped>
.hero-section {
    background-image: url("/img/mercado.jpg");
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    height: 100vh;
    min-height: 550px;
    max-height: 800px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
}

.hero-overlay {
    background: rgba(0, 0, 0, 0.5);
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.hero-content {
    text-align: center;
    color: white;
    max-width: 800px;
    padding: 0 20px;
    animation: fadeInUp 1s ease-out;
}

.text-content {
    margin-bottom: 2.5rem;
}

.hero-title {
    font-size: 2.4rem;
    font-weight: 500;
    margin-bottom: 1.5rem;
    line-height: 1.2;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    padding: 10px 13px;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 7px;
}

.hero-description {
    font-size: 1.2rem;
    line-height: 1.6;
    margin-bottom: 0;
    max-width: 600px;
    margin: 0 auto;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
}

.cta-buttons {
    display: flex;
    gap: 1.2rem;
    justify-content: center;
    flex-wrap: wrap;
}

.btn {
    padding: 14px 32px;
    border: none;
    border-radius: 7px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    min-width: 180px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.btn-primary {
    background: #23ec08;
    color: white;
}

.btn-primary:hover {
    background: #1fd306;
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(35, 236, 8, 0.25);
}

.btn-secondary {
    background: #ec6f08;
    color: white;
}

.btn-secondary:hover {
    background: #d86207;
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(236, 111, 8, 0.25);
}

/* Animações */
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

/* Responsividade */
@media (max-width: 768px) {
    .hero-title {
        font-size: 2rem;
        margin-bottom: 1rem;
    }
    
    .hero-description {
        font-size: 1rem;
    }
    
    .cta-buttons {
        flex-direction: column;
        align-items: center;
    }
    
    .btn {
        width: 100%;
        max-width: 280px;
    }
    
    .hero-content {
        padding: 0 15px;
    }
}

@media (max-width: 480px) {
    .hero-title {
        font-size: 1.75rem;
    }
    
    .hero-description {
        font-size: 0.95rem;
    }
    
    .btn {
        padding: 12px 24px;
        min-width: 160px;
    }
    
    .hero-section {
        min-height: 500px;
    }
}

/* Melhorias para tablets na orientação retrato */
@media (min-width: 769px) and (max-width: 1024px) {
    .hero-title {
        font-size: 2.2rem;
    }
    
    .hero-content {
        max-width: 700px;
    }
}

/* Ajustes para telas muito grandes */
@media (min-width: 1600px) {
    .hero-section {
        max-height: 900px;
    }
    
    .hero-title {
        font-size: 3rem;
    }
    
    .hero-description {
        font-size: 1.4rem;
    }
    
    .btn {
        padding: 16px 36px;
        font-size: 1.1rem;
    }
}
</style>









<!-- <template>
    <div>
        <main>
            <div class="content">
                <div class="inf">
                    <h2>Descubra o melhor de Moçambique, entregue na sua porta</h2>
                </div>
                <p>Explore uma grande variedade de produtos exclusivos de vendedores e artesãos
                    locais de Moçambique, tudo em um só lugar
                </p>

                <div class="btn">
                    <RouterLink to="">
                        <button class="btn1">Compre agora</button>
                    </RouterLink>
                    <RouterLink to="">
                        <button class="btn2">Venda seus produtos</button>
                    </RouterLink>
                </div>
            </div>
        </main>
    </div>
</template>

<script>
export default {
    name: "Main"
}
</script>

<style>
    main{
        background-image: url("/img/mercado.jpg");
        object-fit: cover;
        background-position: center;
        background-size: cover;
        opacity: 1.0;
        border: 1px solid red;
        height: 550px;
        display: flex;
        justify-content: center;
    }

    .content{
        border: 1px solid yellow;
        width: 50%;
    }
    .inf{
        border: 1px solid pink;
        width: 30%;
        text-align: center;
        padding: 20px 35px;
    }
    .btn{
        display: flex;
        gap: 17px;
    }
    .btn1{
        padding: 8px 12px;
        border: none;
        background: #23ec08;
        color: white;
        border-radius: 5px;
    }
    .btn2{
        padding: 8px 12px;
        border: none;
        background: #ec6f08;
        color: white;
        border-radius: 5px;
    }
</style> -->