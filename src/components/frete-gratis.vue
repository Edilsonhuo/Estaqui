<template>
    <div class="frete-container">
        <div class="container">
            <div class="frete-content">
                <h2>Frete grátis para pedidos acima de 5000Mts!</h2>
                <p>Aproveite nossa oferta especial. Reabasteça seus itens favoritos ou descubra algo novo em nossa coleção.</p>
                <router-link to="/loja" class="cta-button">
                    Venda na loja
                </router-link>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "Frete"
}
</script>

<style scoped>
.frete-container {
    width: 100%;
}

.container {
    background-image: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("/img/stock.jpg");
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    height: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.frete-content {
    text-align: center;
    background: rgba(0, 0, 0, 0.7);
    padding: 2.5rem;
    border-radius: 12px;
    max-width: 1500px;
    width: 100%;
    backdrop-filter: blur(5px);
    border: 1px solid rgba(255, 255, 255, 0.1);
}

h2 {
    font-size: 2.5rem;
    color: white;
    margin-bottom: 1rem;
    font-weight: 700;
    line-height: 1.2;
    text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
}

p {
    font-size: 1.2rem;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 2rem;
    line-height: 1.6;
}

.cta-button {
    display: inline-block;
    margin-top: 1rem;
    border: none;
    padding: 14px 32px;
    font-size: 1.1rem;
    font-weight: 600;
    background: #ec6f08;
    color: white;
    border-radius: 8px;
    text-decoration: none;
    transition: all 0.3s ease;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
}

.cta-button:hover {
    background: #ff8c2f;
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
}

.cta-button:active {
    transform: translateY(0);
}

/* Responsividade */
@media (max-width: 992px) {
    h2 {
        font-size: 2.2rem;
    }
    
    p {
        font-size: 1.1rem;
    }
}

@media (max-width: 768px) {
    .container {
        height: 400px;
    }
    
    .frete-content {
        padding: 2rem 1.5rem;
    }
    
    h2 {
        font-size: 1.9rem;
    }
    
    p {
        font-size: 1rem;
    }
    
    .cta-button {
        padding: 12px 24px;
        font-size: 1rem;
    }
}

@media (max-width: 576px) {
    .container {
        height: 350px;
        padding: 15px;
    }
    
    .frete-content {
        padding: 1.5rem 1rem;
    }
    
    h2 {
        font-size: 1.6rem;
    }
    
    p {
        font-size: 0.95rem;
    }
}
</style>