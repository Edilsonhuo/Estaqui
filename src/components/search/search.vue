<template>
    <div class="search-results">
      <!-- Breadcrumb -->
      <div class="breadcrumb">
        <span><router-link to="/">Inicio</router-link> > Resultados da pesquisa</span>
      </div>
  
      <!-- Header dos Resultados -->
      <div class="results-header">
        <h1>Search results for: "Wireless Earphones"</h1>
        <p class="results-count">{{ filteredProducts.length }} Produtos encontrados</p>
      </div>
  
      <div class="main-content">
        <!-- Filtros -->
        <aside class="filters-sidebar">
          <div class="filter-group">
            <h3>Filters</h3>
            <div class="filter-section">
              <h4>Over All</h4>
            </div>
          </div>
  
          <div class="filter-group">
            <h4>Categories</h4>
            <ul class="filter-list">
              <li v-for="category in categories" :key="category.name" class="filter-item">
                <label class="filter-label">
                  <input 
                    type="checkbox" 
                    :value="category.name"
                    v-model="selectedCategories"
                    @change="applyFilters"
                  >
                  <span class="filter-text">{{ category.name }} <span class="count">({{ category.count }})</span></span>
                </label>
              </li>
            </ul>
          </div>
  
          <div class="filter-group">
            <h4>Price Range</h4>
            <div class="price-range">
              <input 
                type="range" 
                min="0" 
                max="5000" 
                v-model="priceRange" 
                class="price-slider"
                @input="applyFilters"
              >
              <div class="price-labels">
                <span>MZN 0</span>
                <span>MZN {{ priceRange }}</span>
              </div>
            </div>
          </div>
  
          <button class="apply-filters-btn" @click="applyFilters">Apply Filters</button>
        </aside>
  
        <!-- Conteúdo Principal -->
        <main class="products-main">
          <div class="sorting-options">
            <div class="sort-group">
              <label>Sort by:</label>
              <select v-model="sortBy" @change="applySorting" class="sort-select">
                <option value="recent">Most Recent</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
            
            <div class="sort-group">
              <label>Show:</label>
              <select v-model="itemsPerPage" @change="applyFilters" class="sort-select">
                <option value="6">6</option>
                <option value="12">12</option>
                <option value="24">24</option>
                <option value="48">48</option>
                <option value="all">All</option>
              </select>
            </div>
          </div>
  
          <!-- Grade de Produtos -->
          <div class="products-grid">
            <div 
              v-for="product in paginatedProducts" 
              :key="product.id" 
              class="product-card"
            >
              <div class="product-image">
                <img :src="product.image" :alt="product.title" />
              </div>
              <div class="product-info">
                <h3 class="product-title">{{ product.title }}</h3>
                <div class="product-reviews">({{ product.reviews }})</div>
                <div class="product-pricing">
                  <span class="current-price">MZN {{ product.currentPrice }}</span>
                  <span v-if="product.originalPrice" class="original-price">MZN {{ product.originalPrice }}</span>
                  <span v-if="product.discount" class="discount">{{ product.discount }}% OFF</span>
                </div>
                <button class="add-to-cart-btn" @click="addToCart(product)">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
  
          <!-- Paginação -->
          <div class="pagination">
            <button 
              class="pagination-btn" 
              @click="previousPage" 
              :disabled="currentPage === 1"
            >
              Previous
            </button>
            
            <button 
              v-for="page in totalPages" 
              :key="page" 
              @click="goToPage(page)"
              :class="['pagination-btn', { active: page === currentPage }]"
            >
              {{ page }}
            </button>
            
            <button 
              class="pagination-btn" 
              @click="nextPage" 
              :disabled="currentPage === totalPages"
            >
              Next
            </button>
          </div>
        </main>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'SearchResults',
    data() {
      return {
        searchQuery: "Wireless Earphones",
        sortBy: "recent",
        itemsPerPage: 6,
        currentPage: 1,
        priceRange: 5000,
        selectedCategories: [],
        categories: [
          { name: "Electronics", count: 48 },
          { name: "Audio & Headphones", count: 32 },
          { name: "Mobile Accessories", count: 28 }
        ],
        products: [
          {
            id: 1,
            title: "Premium Wireless Bluetooth Earphones",
            image: "/img/headphone.jpg",
            reviews: 126,
            currentPrice: 2450,
            originalPrice: 3200,
            discount: 23,
            category: "Audio & Headphones"
          },
          {
            id: 2,
            title: "Waterproof Sports Wireless Earbuds",
            image: "/img/headphone.jpg",
            reviews: 39,
            currentPrice: 1850,
            originalPrice: null,
            discount: null,
            category: "Audio & Headphones"
          },
          {
            id: 3,
            title: "Professional Gaming Wireless Headset",
            image: "/img/headphone.jpg",
            reviews: 67,
            currentPrice: 3200,
            originalPrice: 4500,
            discount: 29,
            category: "Electronics"
          },
          {
            id: 4,
            title: "Professional Gaming Wireless Earbuds",
            image: "/img/headphone.jpg",
            reviews: 67,
            currentPrice: 3200,
            originalPrice: null,
            discount: null,
            category: "Audio & Headphones"
          },
          {
            id: 5,
            title: "Portable Bluetooth Speaker with Bass",
            image: "/img/headphone.jpg",
            reviews: 45,
            currentPrice: 1200,
            originalPrice: 1500,
            discount: 20,
            category: "Audio & Headphones"
          },
          {
            id: 6,
            title: "Noise Cancelling Wireless Headphones",
            image: "/img/headphone.jpg",
            reviews: 89,
            currentPrice: 2800,
            originalPrice: 3500,
            discount: 20,
            category: "Audio & Headphones"
          },
          {
            id: 7,
            title: "Wireless Earbuds with Charging Case",
            image: "/img/headphone.jpg",
            reviews: 102,
            currentPrice: 1950,
            originalPrice: 2400,
            discount: 19,
            category: "Audio & Headphones"
          },
          {
            id: 8,
            title: "Bluetooth Headphones Over-Ear",
            image: "/img/headphone.jpg",
            reviews: 56,
            currentPrice: 2750,
            originalPrice: 3200,
            discount: 14,
            category: "Audio & Headphones"
          },
          {
            id: 9,
            title: "Wireless Sports Earphones with Mic",
            image: "/img/headphone.jpg",
            reviews: 78,
            currentPrice: 1650,
            originalPrice: 2200,
            discount: 25,
            category: "Audio & Headphones"
          },
          {
            id: 10,
            title: "Premium Sound Wireless Earbuds",
            image: "/img/headphone.jpg",
            reviews: 94,
            currentPrice: 2950,
            originalPrice: 3700,
            discount: 20,
            category: "Audio & Headphones"
          },
          {
            id: 11,
            title: "Wireless Neckband Earphones",
            image: "/img/headphone.jpg",
            reviews: 63,
            currentPrice: 1350,
            originalPrice: 1800,
            discount: 25,
            category: "Audio & Headphones"
          },
          {
            id: 12,
            title: "True Wireless Stereo Earbuds",
            image: "/img/headphone.jpg",
            reviews: 112,
            currentPrice: 2250,
            originalPrice: 2800,
            discount: 20,
            category: "Audio & Headphones"
          }
        ]
      }
    },
    computed: {
      filteredProducts() {
        let filtered = this.products.filter(product => {
          // Filtro por preço
          if (product.currentPrice > this.priceRange) return false;
          
          // Filtro por categoria se alguma estiver selecionada
          if (this.selectedCategories.length > 0 && 
              !this.selectedCategories.includes(product.category)) {
            return false;
          }
          
          return true;
        });
        
        // Ordenação dos produtos
        return this.applySortingToProducts(filtered);
      },
      totalPages() {
        if (this.itemsPerPage === 'all') return 1;
        return Math.ceil(this.filteredProducts.length / parseInt(this.itemsPerPage));
      },
      paginatedProducts() {
        if (this.itemsPerPage === 'all') return this.filteredProducts;
        
        const start = (this.currentPage - 1) * parseInt(this.itemsPerPage);
        const end = start + parseInt(this.itemsPerPage);
        return this.filteredProducts.slice(start, end);
      }
    },
    methods: {
      applyFilters() {
        this.currentPage = 1;
      },
      applySorting() {
        // A ordenação é aplicada no computed property filteredProducts
      },
      applySortingToProducts(products) {
        const sorted = [...products];
        
        switch (this.sortBy) {
          case 'price-low':
            return sorted.sort((a, b) => a.currentPrice - b.currentPrice);
          case 'price-high':
            return sorted.sort((a, b) => b.currentPrice - a.currentPrice);
          case 'rating':
            return sorted.sort((a, b) => b.reviews - a.reviews);
          default: // 'recent'
            return sorted;
        }
      },
      addToCart(product) {
        alert(`Added ${product.title} to cart!`);
        // Em uma aplicação real, isso atualizaria o estado do carrinho
      },
      previousPage() {
        if (this.currentPage > 1) {
          this.currentPage--;
        }
      },
      nextPage() {
        if (this.currentPage < this.totalPages) {
          this.currentPage++;
        }
      },
      goToPage(page) {
        this.currentPage = page;
      }
    }
  }
  </script>
  
  <style scoped>
  .search-results {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
  }
  
  .breadcrumb {
    font-size: 14px;
    color: #666;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid #eee;
  }
  
  .results-header h1 {
    font-size: 24px;
    color: #333;
    margin-bottom: 5px;
  }
  
  .results-count {
    color: #666;
    font-size: 14px;
  }
  
  .main-content {
    display: flex;
    gap: 30px;
    margin-top: 20px;
  }
  
  /* Filtros */
  .filters-sidebar {
    width: 250px;
    flex-shrink: 0;
  }
  
  .filter-group {
    margin-bottom: 25px;
    padding: 15px;
    background: #f9f9f9;
    border-radius: 8px;
  }
  
  .filter-group h3 {
    font-size: 18px;
    color: #333;
    margin-bottom: 10px;
  }
  
  .filter-group h4 {
    font-size: 16px;
    color: #444;
    margin-bottom: 10px;
  }
  
  .filter-list {
    list-style: none;
    padding: 0;
  }
  
  .filter-item {
    margin-bottom: 8px;
  }
  
  .filter-label {
    display: flex;
    align-items: center;
    cursor: pointer;
    font-size: 14px;
  }
  
  .filter-label input {
    margin-right: 8px;
  }
  
  .filter-text {
    display: flex;
    justify-content: space-between;
    width: 100%;
  }
  
  .count {
    color: #666;
  }
  
  .price-range {
    margin-top: 15px;
  }
  
  .price-slider {
    width: 100%;
    margin-bottom: 10px;
  }
  
  .price-labels {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: #666;
  }
  
  .apply-filters-btn {
    width: 100%;
    padding: 12px;
    background: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 16px;
    margin-top: 10px;
  }
  
  .apply-filters-btn:hover {
    background: #45a049;
  }
  
  /* Conteúdo Principal */
  .products-main {
    flex: 1;
  }
  
  .sorting-options {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
    padding: 15px;
    background: #f9f9f9;
    border-radius: 8px;
  }
  
  .sort-group {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  
  .sort-group label {
    font-size: 14px;
    color: #333;
  }
  
  .sort-select {
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 4px;
    background: white;
  }
  
  /* Grade de Produtos */
  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 30px;
  }
  
  .product-card {
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    transition: transform 0.3s ease;
  }
  
  .product-card:hover {
    transform: translateY(-5px);
  }
  
  .product-image {
    height: 180px;
    background: #f5f5f5;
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
  
  .product-info {
    padding: 15px;
  }
  
  .product-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 5px;
    color: #333;
    line-height: 1.3;
    height: 42px;
    overflow: hidden;
  }
  
  .product-reviews {
    font-size: 12px;
    color: #666;
    margin-bottom: 10px;
  }
  
  .product-pricing {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 15px;
    flex-wrap: wrap;
  }
  
  .current-price {
    font-size: 18px;
    font-weight: 700;
    color: #e74c3c;
  }
  
  .original-price {
    font-size: 14px;
    color: #999;
    text-decoration: line-through;
  }
  
  .discount {
    font-size: 12px;
    background: #e74c3c;
    color: white;
    padding: 2px 6px;
    border-radius: 3px;
  }
  
  .add-to-cart-btn {
    width: 100%;
    padding: 10px;
    background: #23ec08;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    transition: background 0.3s;
  }
  
  .add-to-cart-btn:hover {
    background: #23ec08;
  }
  
  /* Paginação */
  .pagination {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-top: 30px;
  }
  
  .pagination-btn {
    padding: 8px 16px;
    border: 1px solid #ddd;
    background: white;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s;
  }
  
  .pagination-btn:hover:not(:disabled) {
    background: #f5f5f5;
  }
  
  .pagination-btn.active {
    background: #23ec08;
    color: white;
    border-color: #23ec08;
  }
  
  .pagination-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  /* Responsividade */
  @media (max-width: 1024px) {
    .main-content {
      flex-direction: column;
    }
    
    .filters-sidebar {
      width: 100%;
    }
    
    .products-grid {
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    }
  }
  
  @media (max-width: 768px) {
    .search-results {
      padding: 15px;
    }
    
    .sorting-options {
      flex-direction: column;
      gap: 10px;
    }
    
    .products-grid {
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 15px;
    }
    
    .product-image {
      height: 140px;
    }
  }
  
  @media (max-width: 480px) {
    .products-grid {
      grid-template-columns: 1fr;
    }
    
    .pagination {
      flex-wrap: wrap;
    }
  }
  </style>