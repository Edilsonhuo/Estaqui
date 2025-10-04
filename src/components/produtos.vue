<template>
    <section class="products-section">
        <div class="container">
            <h2 class="section-title">Produtos em alta</h2>

            <div class="products-slider">
                <button class="slider-nav slider-prev" @click="prevSlide" aria-label="Produto anterior"
                    :disabled="currentSlide === 0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                        <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                    </svg>
                </button>

                <div class="slider-container">
                    <div class="slider-track" :style="{ transform: `translateX(-${currentSlide * cardWidth}px)` }">
                        <div class="slider-slide" v-for="(product, index) in products" :key="index"
                            :style="{ width: cardWidth + 'px' }">
                            <div class="product-card">
                                <div class="product-image">
                                    <img :src="product.image" :alt="product.name">
                                    <div class="product-overlay">
                                        <p class="vendor">feito por {{ product.vendor }}</p>
                                    </div>
                                </div>
                                
                                <div class="product-content">
                                    <h3 class="product-name">{{ product.name }}</h3>
                                    
                                    <div class="rating">
                                        <div class="stars">
                                            <img :src="product.star" alt="⭐" v-for="(star, i) in 5" :key="i">
                                        </div>
                                        <span class="rating-count">({{ product.rating }})</span>
                                    </div>

                                    <div class="product-footer">
                                        <div class="price-container">
                                            <p class="product-price">{{ formatPrice(product.price) }}</p>
                                        </div>
                                        <button class="add-cart-btn" @click="addToCart(product)" aria-label="Adicionar ao carrinho">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                                                <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l1.313 7h8.17l1.313-7H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <button class="slider-nav slider-next" @click="nextSlide" aria-label="Próximo produto"
                    :disabled="currentSlide >= products.length - visibleCards">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                        <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                    </svg>
                </button>
            </div>

            <div class="slider-dots" v-if="products.length > visibleCards">
                <button 
                    v-for="(dot, index) in totalDots" 
                    :key="index" 
                    :class="['dot', { active: currentDot === index }]"
                    @click="goToSlide(index)"
                ></button>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: "Produtos",
    data() {
        return {
            currentSlide: 0,
            cardWidth: 300,
            cardGap: 20,
            visibleCards: 4,
            products: [
                {
                    name: "Fones de Ouvido Premium",
                    price: 299.99,
                    rating: 4.8,
                    vendor: "AudioTech",
                    image: "/img/headphone.jpg",
                    star: "/img/star.png"
                },
                {
                    name: "Smartwatch Series 5",
                    price: 499.99,
                    rating: 4.6,
                    vendor: "TechWear",
                    image: "/img/headphone.jpg",
                    star: "/img/star.png"
                },
                {
                    name: "Camera DSLR Profissional",
                    price: 1299.99,
                    rating: 4.9,
                    vendor: "PhotoPro",
                    image: "/img/headphone.jpg",
                    star: "/img/star.png"
                },
                {
                    name: "Teclado Mecânico RGB",
                    price: 199.99,
                    rating: 4.5,
                    vendor: "GamerTech",
                    image: "/img/headphone.jpg",
                    star: "/img/star.png"
                },
                {
                    name: "Mouse Sem Fio",
                    price: 89.99,
                    rating: 4.3,
                    vendor: "ConnectTech",
                    image: "/img/headphone.jpg",
                    star: "/img/star.png"
                },
                {
                    name: "Monitor 4K 27\"",
                    price: 799.99,
                    rating: 4.7,
                    vendor: "DisplayPro",
                    image: "/img/headphone.jpg",
                    star: "/img/star.png"
                },
                {
                    name: "Caixa de Som Bluetooth",
                    price: 159.99,
                    rating: 4.4,
                    vendor: "SoundMax",
                    image: "/img/headphone.jpg",
                    star: "/img/star.png"
                },
                {
                    name: "Tablet Android",
                    price: 399.99,
                    rating: 4.2,
                    vendor: "TabTech",
                    image: "/img/headphone.jpg",
                    star: "/img/star.png"
                }
            ]
        }
    },
    computed: {
        totalDots() {
            return Math.ceil(this.products.length / this.visibleCards);
        },
        currentDot() {
            return Math.floor(this.currentSlide / this.visibleCards);
        },
        maxSlide() {
            return Math.max(0, this.products.length - this.visibleCards);
        }
    },
    methods: {
        nextSlide() {
            if (this.currentSlide < this.maxSlide) {
                this.currentSlide++;
            } else {
                this.currentSlide = 0; // Volta ao início
            }
        },
        prevSlide() {
            if (this.currentSlide > 0) {
                this.currentSlide--;
            } else {
                this.currentSlide = this.maxSlide; // Vai para o final
            }
        },
        goToSlide(index) {
            this.currentSlide = index * this.visibleCards;
        },
        formatPrice(price) {
            return new Intl.NumberFormat('pt-MZ', {
                style: 'currency',
                currency: 'MZN'
            }).format(price);
        },
        addToCart(product) {
            console.log('Produto adicionado ao carrinho:', product);
        },
        updateCardSize() {
            // Ajusta o tamanho do card baseado na largura da tela
            if (window.innerWidth < 640) {
                this.cardWidth = 260;
                this.visibleCards = 1;
            } else if (window.innerWidth < 768) {
                this.cardWidth = 280;
                this.visibleCards = 2;
            } else if (window.innerWidth < 1024) {
                this.cardWidth = 290;
                this.visibleCards = 3;
            } else {
                this.cardWidth = 300;
                this.visibleCards = 4;
            }
        }
    },
    mounted() {
        this.updateCardSize();
        window.addEventListener('resize', this.updateCardSize);
    },
    beforeUnmount() {
        window.removeEventListener('resize', this.updateCardSize);
    }
}
</script>

<style scoped>
.products-section {
    padding: 40px 0;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 20px;
}

.section-title {
    text-align: center;
    font-size: 2.5rem;
    font-weight: 700;
    color: #2c3e50;
    margin-bottom: 2rem;
    background: linear-gradient(135deg, #2c3e50 0%, #2c3e50 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.products-slider {
    position: relative;
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 20px;
}

.slider-container {
    overflow: hidden;
    width: 100%;
    margin: 0 auto;
}

.slider-track {
    display: flex;
    gap: v-bind(cardGap + 'px');
    transition: transform 0.4s ease-in-out;
    padding: 10px 5px;
}

.slider-slide {
    flex-shrink: 0;
}

.product-card {
    background: white;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    height: 380px;
    display: flex;
    flex-direction: column;
    margin: 0 auto;
    max-width: 300px;
}

.product-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
}

.product-image {
    position: relative;
    height: 200px;
    overflow: hidden;
}

.product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
    transform: scale(1.05);
}

.product-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.7) 100%);
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 15px;
}

.vendor {
    color: white;
    font-size: 0.75rem;
    margin: 0;
    opacity: 0.9;
    font-weight: 500;
}

.product-content {
    padding: 20px;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
}

.product-name {
    font-size: 1.1rem;
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 12px;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.rating {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 15px;
}

.stars {
    display: flex;
    gap: 2px;
}

.stars img {
    width: 16px;
    height: 16px;
}

.rating-count {
    font-size: 0.8rem;
    color: #7f8c8d;
    font-weight: 500;
}

.product-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
}

.price-container {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.product-price {
    font-size: 1.25rem;
    font-weight: 700;
    color: #23ec08;
    margin: 0;
}

.add-cart-btn {
    background: #23ec08;
    color: white;
    border: none;
    border-radius: 12px;
    width: 45px;
    height: 45px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    flex-shrink: 0;
}

.add-cart-btn:hover {
    background: #1ece06;
    transform: scale(1.1);
    box-shadow: 0 4px 12px rgba(35, 236, 8, 0.3);
}

.slider-nav {
    background: white;
    border: none;
    border-radius: 50%;
    width: 45px;
    height: 45px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
    flex-shrink: 0;
    z-index: 2;
}

.slider-nav:hover:not(:disabled) {
    background: #23ec08;
    color: white;
    transform: scale(1.1);
}

.slider-nav:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    transform: scale(0.9);
}

.slider-dots {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 25px;
}

.dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: none;
    background: #ddd;
    cursor: pointer;
    transition: all 0.3s ease;
}

.dot.active {
    background: #23ec08;
    transform: scale(1.3);
}

.dot:hover {
    background: #1ece06;
}

/* Responsividade */
@media (max-width: 1024px) {
    .section-title {
        font-size: 2.2rem;
    }
    
    .product-card {
        height: 360px;
    }
    
    .product-image {
        height: 180px;
    }
}

@media (max-width: 768px) {
    .products-section {
        padding: 30px 0;
    }
    
    .section-title {
        font-size: 2rem;
        margin-bottom: 1.5rem;
    }
    
    .products-slider {
        gap: 10px;
    }
    
    .slider-nav {
        width: 40px;
        height: 40px;
    }
    
    .product-content {
        padding: 15px;
    }
    
    .product-name {
        font-size: 1rem;
    }
}

@media (max-width: 640px) {
    .container {
        padding: 0 15px;
    }
    
    .section-title {
        font-size: 1.8rem;
    }
    
    .slider-nav {
        width: 35px;
        height: 35px;
        position: absolute;
        background: rgba(255, 255, 255, 0.95);
    }
    
    .slider-prev {
        left: 5px;
    }
    
    .slider-next {
        right: 5px;
    }
    
    .product-card {
        height: 340px;
        max-width: 280px;
    }
    
    .product-image {
        height: 160px;
    }
    
    .product-price {
        font-size: 1.1rem;
    }
    
    .add-cart-btn {
        width: 40px;
        height: 40px;
    }
}

@media (max-width: 480px) {
    .section-title {
        font-size: 1.6rem;
    }
    
    .product-card {
        height: 320px;
        max-width: 260px;
    }
    
    .product-image {
        height: 150px;
    }
}

/* Animações suaves */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.slider-slide {
    animation: fadeIn 0.5s ease-out;
}
</style>