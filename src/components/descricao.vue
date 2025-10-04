<template>
    <div class="footer-container">
        <div class="container">
            <div class="brand-section">
                <div class="brand-info">
                    <img src="/img/0ce2.jpg" alt="Estáqui Logo">
                    <h2>Estáqui</h2>
                </div>
                <h4>Conectando Moçambique ao mundo</h4>
                <h4>por meio de soluções inovadoras de comércio eletrônico.</h4>
                <p class="founding-text">Conectando empresas locais desde 2024.</p>
            </div>

            <div class="links-container">
                <div class="link-section atendimento">
                    <h3>ATENDIMENTO AO CLIENTE</h3>
                    <div class="link-list">
                        <div><router-link to="/contact">Contacte-nos</router-link></div>
                        <div><router-link to="/faq">Perguntas frequentes</router-link></div>
                        <div><router-link to="/shipping">Informações de envio</router-link></div>
                        <div><router-link to="/returns">Devoluções e trocas</router-link></div>
                        <div><router-link to="/tracking">Rastreamento de pedidos</router-link></div>
                    </div>
                </div>

                <div class="link-section compras">
                    <h3>Compras</h3>
                    <div class="link-list">
                        <div><router-link to="/register">Criar uma conta</router-link></div>
                        <div><router-link to="/login">Entrar</router-link></div>
                        <div><router-link to="/cart">Carrinho de compras</router-link></div>
                        <div><router-link to="/become-seller">Torne-se um vendedor</router-link></div>
                        <div><router-link to="/gift-cards">Cartões-presente</router-link></div>
                    </div>
                </div>

                <div class="link-section empresa">
                    <h3>Empresa</h3>
                    <div class="link-list">
                        <div><router-link to="/about">Sobre o MozMarket</router-link></div>
                        <div><router-link to="/careers">Carreiras</router-link></div>
                        <div><router-link to="/press">Centro de Imprensa</router-link></div>
                        <div><router-link to="/investors">Relações com Investidores</router-link></div>
                        <div><router-link to="/sustainability">Sustentabilidade</router-link></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "Descricao"
}
</script>

<style scoped>
.footer-container {
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    padding: 50px 0;
    border-top: 1px solid #dee2e6;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    flex-wrap: wrap;
    gap: 40px;
}

.brand-section {
    flex: 1;
    min-width: 300px;
}

.brand-info {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
}

.brand-info img {
    width: 60px;
    height: 60px;
    border-radius: 10px;
    object-fit: cover;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    margin-right: 15px;
}

.brand-info h2 {
    color: #23ec08;
    font-size: 2rem;
    font-weight: 700;
    margin: 0;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

.brand-section h4 {
    font-size: 1.1rem;
    color: #495057;
    margin: 8px 0;
    font-weight: 500;
}

.founding-text {
    color: #6c757d;
    font-style: italic;
    margin-top: 15px;
    font-size: 0.95rem;
}

.links-container {
    flex: 2;
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
}

.link-section {
    flex: 1;
    min-width: 200px;
}

.link-section h3 {
    color: #7f8c8d;
    font-size: 1.2rem;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 2px solid #7f8c8d;
    font-weight: 600;
}

.link-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.link-list div {
    transition: transform 0.2s ease;
}

.link-list div:hover {
    transform: translateX(5px);
}

.link-list router-link {
    color: #495057;
    text-decoration: none;
    font-size: 0.95rem;
    transition: color 0.3s ease;
    display: block;
    padding: 5px 0;
}

.link-list router-link:hover {
    color: #23ec08;
}

/* Responsividade */
@media (max-width: 992px) {
    .container {
        gap: 30px;
    }
    
    .links-container {
        gap: 25px;
    }
}

@media (max-width: 768px) {
    .footer-container {
        padding: 40px 0;
    }
    
    .container {
        flex-direction: column;
        gap: 30px;
    }
    
    .brand-info {
        justify-content: center;
        text-align: center;
        flex-direction: column;
    }
    
    .brand-info img {
        margin-right: 0;
        margin-bottom: 15px;
    }
    
    .brand-section {
        text-align: center;
    }
    
    .links-container {
        justify-content: space-between;
    }
    
    .link-section {
        min-width: 180px;
    }
}

@media (max-width: 576px) {
    .container {
        padding: 0 15px;
    }
    
    .links-container {
        flex-direction: column;
        gap: 25px;
    }
    
    .link-section {
        min-width: 100%;
        text-align: center;
    }
    
    .brand-info h2 {
        font-size: 1.8rem;
    }
    
    .brand-section h4 {
        font-size: 1rem;
    }
    
    .link-section h3 {
        font-size: 1.1rem;
    }
    
    .link-list router-link {
        font-size: 0.9rem;
    }
}
</style>