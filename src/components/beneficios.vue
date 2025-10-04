<template>
    <div class="benefits-section">
        <h2>Por que escolher o Estáqui?</h2>

        <div class="benefits-container">
            <div class="benefit-card" v-for="(info, index) in inf" :key="index">
                <div class="benefit-content">
                    <div class="icon-wrapper">
                        <img :src="info.img" :alt="info.title">
                    </div>
                    <h3>{{ info.title }}</h3>
                    <p>{{ info.sub }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "Beneficio",
    data() {
        return {
            inf: [
                {
                    img: "/img/privacy.png",
                    title: "Pagamentos Seguros",
                    sub: "Suas transações estão seguras com nossa criptografia padrão do setor e gateways de pagamentos confiáveis."
                },
                {
                    img: "/img/delivery.png",
                    title: "Entrega rápida",
                    sub: "Fazemos parcerias com transportadoras locais confiáveis para entregar seus pedidos de forma rápida e eficiente."
                },
                {
                    img: "/img/support.png",
                    title: "Suporte local",
                    sub: "Nossa equipe de suporte ao cliente está localizada localmente e pronta para ajudar você com quaisquer dúvidas ou preocupações."
                }
            ]
        }
    }
}
</script>

<style scoped>
.benefits-section {
    padding: 40px 20px;
    background-color: #f8f9fa;
    margin-bottom: 70px;
}

h2 {
    text-align: center;
    margin-bottom: 50px;
    font-size: 2.2rem;
    color: #2c3e50;
    position: relative;
    padding-bottom: 15px;
}

h2::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: linear-gradient(90deg, #ec6f08, #ff9d45);
    border-radius: 2px;
}

.benefits-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 30px;
    max-width: 1200px;
    margin: 0 auto;
}

.benefit-card {
    flex: 1;
    min-width: 300px;
    max-width: 380px;
    transition: transform 0.3s ease;
}

.benefit-card:hover {
    transform: translateY(-5px);
}

.benefit-content {
    background: white;
    border-radius: 12px;
    padding: 30px 25px;
    text-align: center;
    height: 100%;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.benefit-card:hover .benefit-content {
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.icon-wrapper {
    width: 80px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(236, 111, 8, 0.1);
    border-radius: 50%;
    margin-bottom: 20px;
}

.icon-wrapper img {
    width: 40px;
    height: 40px;
    object-fit: contain;
}

h3 {
    font-size: 1.4rem;
    color: #2c3e50;
    margin-bottom: 15px;
    font-weight: 600;
}

p {
    color: #7f8c8d;
    line-height: 1.6;
    font-size: 1rem;
}

/* Responsividade */
@media (max-width: 992px) {
    .benefits-container {
        gap: 25px;
    }
    
    .benefit-card {
        min-width: 280px;
    }
}

@media (max-width: 768px) {
    .benefits-section {
        padding: 30px 15px;
    }
    
    h2 {
        font-size: 1.8rem;
        margin-bottom: 40px;
    }
    
    .benefits-container {
        gap: 20px;
    }
    
    .benefit-card {
        min-width: 100%;
        max-width: 450px;
    }
    
    .benefit-content {
        padding: 25px 20px;
    }
    
    .icon-wrapper {
        width: 70px;
        height: 70px;
    }
    
    .icon-wrapper img {
        width: 35px;
        height: 35px;
    }
    
    h3 {
        font-size: 1.3rem;
    }
}

@media (max-width: 576px) {
    h2 {
        font-size: 1.6rem;
        margin-bottom: 30px;
    }
    
    .benefit-content {
        padding: 20px 15px;
    }
    
    .icon-wrapper {
        width: 60px;
        height: 60px;
        margin-bottom: 15px;
    }
    
    .icon-wrapper img {
        width: 30px;
        height: 30px;
    }
    
    h3 {
        font-size: 1.2rem;
        margin-bottom: 12px;
    }
    
    p {
        font-size: 0.95rem;
    }
}
</style>