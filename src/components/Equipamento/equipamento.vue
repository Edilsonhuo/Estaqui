<template>
    <div class="product-page">
      <!-- Breadcrumb -->
      <nav class="breadcrumb">
        <span><router-link to="/">Home</router-link> > Eletrônicos > Áudio > Fones de Ouvido > Fones de ouvido Bluetooth premium</span>
      </nav>
  
      <div class="product-container">
        <!-- Galeria de Imagens -->
        <div class="product-gallery">
          <div class="main-image">
            <img :src="product.images[0]" :alt="product.name" />
          </div>
          <div class="image-thumbnails">
            <div 
              v-for="(image, index) in product.images" 
              :key="index"
              class="thumbnail"
              :class="{ active: currentImageIndex === index }"
              @click="currentImageIndex = index"
            >
              <img :src="image" :alt="'Thumbnail ' + (index + 1)" />
            </div>
          </div>
        </div>
  
        <!-- Informações do Produto -->
        <div class="product-info">
          <h1 class="product-title">{{ product.name }}</h1>
          
          <div class="product-rating-analogues">
            <div class="rating">
              <span class="stars">★★★★★</span>
              <span class="rating-text">4.5 (2.847 avaliações)</span>
            </div>
            <div class="analogues">
              <span class="analogues-count">45 (2847 análogos)</span>
              <a href="#" class="view-all">Ver todos os análogos</a>
            </div>
          </div>
  
          <div class="pricing">
            <div class="current-price">1599,99 Mts</div>
            <div class="original-price">1999,99 Mts</div>
            <div class="company">(Compania 1.0)</div>
          </div>
  
          <div class="shipping-info">
            <i class="fas fa-shipping-fast"></i>
            <span>Frete grátis para pedidos acima de US$ 50</span>
          </div>
  
          <div class="product-options">
            <div class="option-group">
              <label>Cor:</label>
              <div class="color-options">
                <div 
                  v-for="color in product.colors" 
                  :key="color"
                  class="color-option"
                  :class="{ active: selectedColor === color }"
                  :style="{ backgroundColor: color }"
                  @click="selectedColor = color"
                ></div>
              </div>
            </div>
  
            <div class="option-group">
              <label>Tipo:</label>
              <select v-model="selectedType" class="option-select">
                <option v-for="type in product.types" :key="type" :value="type">{{ type }}</option>
              </select>
            </div>
  
            <div class="option-group">
              <label>Quantidade:</label>
              <div class="quantity-selector">
                <button @click="decreaseQuantity" class="quantity-btn">-</button>
                <span class="quantity">{{ quantity }}</span>
                <button @click="increaseQuantity" class="quantity-btn">+</button>
              </div>
              <span class="stock-info">Em estoque (47 dispositivos)</span>
            </div>
          </div>
  
          <div class="action-buttons">
            <button class="add-to-cart-btn" @click="addToCart">
              <i class="fas fa-shopping-cart"></i> Adicionar ao carrinho
            </button>
            <div class="secondary-actions">
              <button class="save-btn" @click="saveProduct">
                <i class="far fa-heart"></i> Salvar
              </button>
              <button class="share-btn" @click="shareProduct">
                <i class="fas fa-share-alt"></i> Compartilhar
              </button>
            </div>
          </div>
  
          <!-- Características Principais -->
          <div class="key-features">
            <h3>Principais características</h3>
            <ul>
              <li v-for="feature in product.features" :key="feature">
                <i class="fas fa-check">*</i> {{ feature }}
              </li>
            </ul>
          </div>
  
          <!-- Navegação de Detalhes -->
          <div class="details-navigation">
            <button 
              v-for="tab in tabs" 
              :key="tab.id"
              :class="['tab-btn', { active: activeTab === tab.id }]"
              @click="activeTab = tab.id"
            >
              {{ tab.label }}
            </button>
          </div>
        </div>
      </div>
  
      <!-- Produtos Frequentemente Comprados Juntos -->
      <section class="frequently-bought">
        <h2>Frequentemente comprados juntos</h2>
        <div class="bundle-items">
          <div v-for="bundle in frequentlyBought" :key="bundle.id" class="bundle-item">
            <div class="bundle-image">
              <img :src="bundle.image" :alt="bundle.name" />
            </div>
            <div class="bundle-info">
              <h4>{{ bundle.name }}</h4>
              <div class="bundle-pricing">
                <span class="bundle-price">{{ bundle.price }}</span>
                <span class="bundle-original-price">{{ bundle.originalPrice }}</span>
                <span class="bundle-savings">Economiza {{ bundle.savings }}</span>
              </div>
              <button class="bundle-apply-btn">Aplicar promoção</button>
            </div>
          </div>
        </div>
      </section>
  
      <!-- Avaliações de Clientes -->
      <section class="customer-reviews">
        <div class="reviews-header">
          <div class="reviews-summary">
            <h2>Avaliações de clientes</h2>
            <div class="rating-overview">
              <div class="average-rating">4.5</div>
              <div class="rating-stars">★★★★★</div>
              <div class="rating-count">Com base em 2.847 avaliações</div>
            </div>
          </div>
          <div class="reviews-filter">
            <select v-model="reviewFilter" class="filter-select">
              <option value="recent">Mais recentes</option>
              <option value="positive">Mais positivas</option>
              <option value="critical">Mais críticas</option>
            </select>
          </div>
        </div>
  
        <div class="reviews-list">
          <div v-for="review in filteredReviews" :key="review.id" class="review-item">
            <div class="review-header">
              <div class="reviewer-info">
                <h4>{{ review.author }}</h4>
                <div class="review-meta">
                  <span class="review-date">{{ review.date }}</span>
                  <span class="review-rating">★★★★★</span>
                </div>
              </div>
            </div>
            <div class="review-content">
              <h5>{{ review.title }}</h5>
              <p>{{ review.content }}</p>
            </div>
          </div>
        </div>
  
        <button class="load-more-reviews" @click="loadMoreReviews">
          Carregar mais avaliações
        </button>
      </section>
  
      <!-- Produtos Recomendados -->
      <section class="recommended-products">
        <h2>Você também pode gostar</h2>
        <div class="products-grid">
          <div v-for="product in recommendedProducts" :key="product.id" class="recommended-product">
            <div class="product-image">
              <img :src="product.image" :alt="product.name" />
            </div>
            <div class="product-details">
              <h4>{{ product.name }}</h4>
              <div class="product-pricing">
                <span class="price">{{ product.price }}</span>
                <span v-if="product.originalPrice" class="original-price">{{ product.originalPrice }}</span>
              </div>
              <button class="view-details-btn">Ver detalhes</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  </template>
  
  <script>
  export default {
    name: 'EletronicoPage',
    data() {
      return {
        currentImageIndex: 0,
        selectedColor: '#000000',
        selectedType: 'Padrão',
        quantity: 1,
        activeTab: 'description',
        reviewFilter: 'recent',
        product: {
          name: 'Fones de ouvido Bluetooth premium',
          images: [
            '/img/headphone.jpg',
            '/img/headphone.jpg',
            '/img/headphone.jpg',
            '/img/headphone.jpg'
          ],
          colors: ['#000000', '#2c3e50', '#7f8c8d', '#c0392b'],
          types: ['Padrão', 'Com case', 'Com cabo extra'],
          features: [
            'Cancelamento de ruído ativo',
            'Bateria com duração de 30 horas',
            'Carga rápida: 5 min = 3 horas',
            'Almofadas em couro premium'
          ]
        },
        tabs: [
          { id: 'description', label: 'Descrição' },
          { id: 'specifications', label: 'Especificações' },
          { id: 'shipping', label: 'Envio e devoluções' }
        ],
        frequentlyBought: [
          {
            id: 1,
            name: 'Fones de ouvido + capa premium',
            image: '/img/headphone.jpg',
            price: '$189,98',
            originalPrice: '$219,96',
            savings: '$50'
          },
          {
            id: 2,
            name: 'Configuração de áudio completa',
            image: '/img/headphone.jpg',
            price: '$219,97',
            originalPrice: '$219,97',
            savings: '$40'
          },
          {
            id: 3,
            name: 'Fones de ouvido + kit de cuidados',
            image: '/img/headphone.jpg',
            price: '$174,99',
            originalPrice: '$199,99',
            savings: '$25'
          }
        ],
        reviews: [
          {
            id: 1,
            author: 'Michael Johnson',
            date: '2 dias atrás',
            title: 'Qualidade de som excepcional!',
            content: 'Estes fones de ouvido superaram minhas expectativas. O cancelamento de ruído é incrível e a duração da bateria é exatamente como anunciado. Perfeitos para voos longos e deslocamentos diários.',
            rating: 5
          },
          {
            id: 2,
            author: 'Sarah Kim',
            date: '1 semana atrás',
            title: 'Conforto para uso prolongado',
            content: 'Eu os uso por mais de 8 horas por dia para trabalho e música. O conforto é excelente e não causam incômodo. A qualidade do som é nítida e clara.',
            rating: 5
          },
          {
            id: 3,
            author: 'David Lee',
            date: '2 semanas atrás',
            title: 'Perfeito para audiophiles',
            content: 'Como alguém que se preocupa muito com a qualidade do áudio, estes fones de ouvido cumprem o que prometem. Os graves são potentes sem serem avassaladores, e os agudos são cristalinos. Vale cada centavo.',
            rating: 4
          }
        ],
        recommendedProducts: [
          {
            id: 1,
            name: 'Fones de ouvido sem fio premium',
            image: '/img/headphone.jpg',
            price: '$89,99',
            originalPrice: '$119,99'
          },
          {
            id: 2,
            name: 'Fone de ouvido profissional para jogos',
            image: '/img/headphone.jpg',
            price: '$129,99'
          },
          {
            id: 3,
            name: 'Alto-falante Bluetooth portátil',
            image: '/img/headphone.jpg',
            price: '$59,99',
            originalPrice: '$179,99'
          },
          {
            id: 4,
            name: 'Cabo de áudio premium',
            image: '/img/headphone.jpg',
            price: '$24,99'
          }
        ]
      }
    },
    computed: {
      filteredReviews() {
        return this.reviews; // Filtragem seria implementada baseada no reviewFilter
      }
    },
    methods: {
      decreaseQuantity() {
        if (this.quantity > 1) this.quantity--;
      },
      increaseQuantity() {
        this.quantity++;
      },
      addToCart() {
        alert('Produto adicionado ao carrinho!');
        // Implementar lógica do carrinho
      },
      saveProduct() {
        alert('Produto salvo para mais tarde!');
      },
      shareProduct() {
        alert('Compartilhar produto!');
      },
      loadMoreReviews() {
        // Implementar carregamento de mais avaliações
        alert('Carregando mais avaliações...');
      }
    }
  }
  </script>
  
  <style scoped>
  .product-page {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
  }
  
  .breadcrumb {
    font-size: 14px;
    color: #666;
    margin-bottom: 30px;
    padding-bottom: 10px;
    border-bottom: 1px solid #eee;
  }
  
  .product-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    margin-bottom: 50px;
  }
  
  /* Galeria de Imagens */
  .product-gallery {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  
  .main-image {
    width: 100%;
    height: 400px;
    background: #f8f9fa;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    overflow: hidden;
  }
  
  .main-image img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
  
  .image-thumbnails {
    display: flex;
    gap: 10px;
  }
  
  .thumbnail {
    width: 80px;
    height: 80px;
    border: 2px solid #ddd;
    border-radius: 4px;
    cursor: pointer;
    overflow: hidden;
    transition: border-color 0.3s;
  }
  
  .thumbnail.active {
    border-color: #23ec08;
  }
  
  .thumbnail img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  /* Informações do Produto */
  .product-info {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  
  .product-title {
    font-size: 28px;
    font-weight: 700;
    color: #2c3e50;
    line-height: 1.2;
  }
  
  .product-rating-analogues {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 0;
    border-bottom: 1px solid #eee;
  }
  
  .rating {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  
  .stars {
    color: #f39c12;
    font-size: 18px;
  }
  
  .rating-text {
    font-size: 14px;
    color: #666;
  }
  
  .analogues {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 5px;
  }
  
  .analogues-count {
    font-size: 14px;
    color: #666;
  }
  
  .view-all {
    font-size: 12px;
    color: #23ec08;
    text-decoration: none;
  }
  
  .pricing {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  
  .current-price {
    font-size: 32px;
    font-weight: 700;
    color: #23ec08;
  }
  
  .original-price {
    font-size: 18px;
    color: #999;
    text-decoration: line-through;
  }
  
  .company {
    font-size: 14px;
    color: #666;
  }
  
  .shipping-info {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    background: #e8f6ff;
    border-radius: 4px;
    font-size: 14px;
    color: #23ec08;
  }
  
  .product-options {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px 0;
    border-top: 1px solid #eee;
    border-bottom: 1px solid #eee;
  }
  
  .option-group {
    display: flex;
    align-items: center;
    gap: 15px;
  }
  
  .option-group label {
    font-weight: 600;
    min-width: 80px;
    color: #333;
  }
  
  .color-options {
    display: flex;
    gap: 10px;
  }
  
  .color-option {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    cursor: pointer;
    border: 2px solid #ddd;
    transition: transform 0.3s;
  }
  
  .color-option.active {
    border-color: #23ec08;
    transform: scale(1.1);
  }
  
  .option-select {
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 4px;
    background: white;
  }
  
  .quantity-selector {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  
  .quantity-btn {
    width: 30px;
    height: 30px;
    border: 1px solid #ddd;
    background: white;
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .quantity {
    min-width: 30px;
    text-align: center;
    font-weight: 600;
  }
  
  .stock-info {
    font-size: 12px;
    color: #27ae60;
    margin-left: 15px;
  }
  
  .action-buttons {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  
  .add-to-cart-btn {
    padding: 15px 30px;
    background: #23ec08;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.3s;
  }
  
  .add-to-cart-btn:hover {
    background: #c0392b;
  }
  
  .secondary-actions {
    display: flex;
    gap: 10px;
  }
  
  .save-btn, .share-btn {
    flex: 1;
    padding: 10px;
    border: 1px solid #ddd;
    background: white;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s;
  }
  
  .save-btn:hover, .share-btn:hover {
    background: #f8f9fa;
    border-color: #23ec08;
  }
  
  .key-features {
    padding: 20px 0;
    border-top: 1px solid #eee;
  }
  
  .key-features h3 {
    margin-bottom: 15px;
    color: #2c3e50;
  }
  
  .key-features ul {
    list-style: none;
    padding: 0;
  }
  
  .key-features li {
    padding: 8px 0;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  
  .key-features li i {
    color: #27ae60;
  }
  
  .details-navigation {
    display: flex;
    border-bottom: 1px solid #eee;
  }
  
  .tab-btn {
    padding: 15px 25px;
    background: none;
    border: none;
    border-bottom: 3px solid transparent;
    cursor: pointer;
    font-size: 14px;
    color: #666;
    transition: all 0.3s;
  }
  
  .tab-btn.active {
    color: #23ec08;
    border-bottom-color: #23ec08;
  }
  
  /* Seções Adicionais */
  .frequently-bought, .customer-reviews, .recommended-products {
    margin: 50px 0;
    padding: 30px 0;
    border-top: 2px solid #eee;
  }
  
  .frequently-bought h2, .customer-reviews h2, .recommended-products h2 {
    margin-bottom: 25px;
    color: #2c3e50;
  }
  
  .bundle-items {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  
  .bundle-item {
    display: flex;
    gap: 15px;
    padding: 15px;
    border: 1px solid #eee;
    border-radius: 8px;
  }
  
  .bundle-image {
    width: 80px;
    height: 80px;
    background: #f8f9fa;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .bundle-image img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
  
  .bundle-info {
    flex: 1;
  }
  
  .bundle-info h4 {
    margin-bottom: 10px;
    color: #2c3e50;
  }
  
  .bundle-pricing {
    display: flex;
    gap: 10px;
    align-items: center;
    margin-bottom: 10px;
    flex-wrap: wrap;
  }
  
  .bundle-price {
    font-weight: 700;
    color: #e74c3c;
  }
  
  .bundle-original-price {
    color: #999;
    text-decoration: line-through;
  }
  
  .bundle-savings {
    font-size: 12px;
    background: #27ae60;
    color: white;
    padding: 2px 6px;
    border-radius: 3px;
  }
  
  .bundle-apply-btn {
    padding: 8px 15px;
    background: #23ec08;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
  }
  
  /* Avaliações */
  .reviews-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 30px;
  }
  
  .rating-overview {
    text-align: center;
  }
  
  .average-rating {
    font-size: 48px;
    font-weight: 700;
    color: #2c3e50;
  }
  
  .rating-count {
    font-size: 14px;
    color: #666;
  }
  
  .filter-select {
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 4px;
    background: white;
  }
  
  .reviews-list {
    display: flex;
    flex-direction: column;
    gap: 25px;
    margin-bottom: 30px;
  }
  
  .review-item {
    padding: 20px;
    border: 1px solid #eee;
    border-radius: 8px;
  }
  
  .review-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 15px;
  }
  
  .reviewer-info h4 {
    margin-bottom: 5px;
    color: #2c3e50;
  }
  
  .review-meta {
    display: flex;
    gap: 15px;
    font-size: 12px;
    color: #666;
  }
  
  .review-content h5 {
    margin-bottom: 10px;
    color: #2c3e50;
  }
  
  .review-content p {
    line-height: 1.6;
    color: #555;
  }
  
  .load-more-reviews {
    width: 100%;
    padding: 12px;
    border: 1px solid #23ec08;
    background: white;
    color: #23ec08;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s;
  }
  
  .load-more-reviews:hover {
    background: #23ec08;
    color: white;
  }
  
  /* Produtos Recomendados */
  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
  }
  
  .recommended-product {
    border: 1px solid #eee;
    border-radius: 8px;
    overflow: hidden;
    transition: transform 0.3s;
  }
  
  .recommended-product:hover {
    transform: translateY(-5px);
  }
  
  .product-image {
    height: 150px;
    background: #f8f9fa;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 15px;
  }
  
  .product-image img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
  
  .product-details {
    padding: 15px;
  }
  
  .product-details h4 {
    margin-bottom: 10px;
    color: #2c3e50;
    font-size: 14px;
    height: 40px;
    overflow: hidden;
  }
  
  .product-pricing {
    display: flex;
    gap: 10px;
    align-items: center;
    margin-bottom: 15px;
    flex-wrap: wrap;
  }
  
  .product-details .price {
    font-weight: 700;
    color: #e74c3c;
  }
  
  .product-details .original-price {
    font-size: 12px;
    color: #999;
    text-decoration: line-through;
  }
  
  .view-details-btn {
    width: 100%;
    padding: 8px;
    border: 1px solid #23ec08;
    background: white;
    color: #23ec08;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
    transition: all 0.3s;
  }
  
  .view-details-btn:hover {
    background: #23ec08;
    color: white;
  }
  
  /* Responsividade */
  @media (max-width: 1024px) {
    .product-container {
      grid-template-columns: 1fr;
      gap: 30px;
    }
    
    .main-image {
      height: 350px;
    }
  }
  
  @media (max-width: 768px) {
    .product-page {
      padding: 15px;
    }
    
    .product-title {
      font-size: 24px;
    }
    
    .product-rating-analogues {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }
    
    .option-group {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }
    
    .reviews-header {
      flex-direction: column;
      gap: 20px;
    }
    
    .products-grid {
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    }
  }
  
  @media (max-width: 480px) {
    .current-price {
      font-size: 24px;
    }
    
    .action-buttons {
      gap: 10px;
    }
    
    .add-to-cart-btn {
      padding: 12px 20px;
      font-size: 14px;
    }
    
    .secondary-actions {
      flex-direction: column;
    }
    
    .details-navigation {
      flex-direction: column;
    }
    
    .tab-btn {
      text-align: left;
      border-bottom: 1px solid #eee;
      border-left: 3px solid transparent;
    }
    
    .tab-btn.active {
      border-left-color: #23ec08;
      border-bottom-color: #eee;
    }
    
    .bundle-item {
      flex-direction: column;
      text-align: center;
    }
    
    .bundle-image {
      align-self: center;
    }
  }
  </style>