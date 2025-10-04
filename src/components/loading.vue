<template>
    <div v-if="loading" class="loading-overlay">
      <div class="loading-content">
        <!-- Spinner 1: Clássico -->
        <div v-if="spinnerType === 'classic'" class="spinner classic"></div>
        
        <!-- Spinner 2: Pulsante -->
        <div v-if="spinnerType === 'pulse'" class="spinner pulse">
          <div class="pulse-dot"></div>
          <div class="pulse-dot"></div>
          <div class="pulse-dot"></div>
        </div>
        
        <!-- Spinner 3: Barra de Progresso -->
        <div v-if="spinnerType === 'progress'" class="spinner progress">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: progress + '%' }"></div>
          </div>
        </div>
        
        <!-- Spinner 4: Logo da Empresa -->
        <div v-if="spinnerType === 'logo'" class="spinner logo">
          <img src="/img/0ce2.jpg" alt="Estáqui" class="logo-spinner">
          <div class="logo-glow"></div>
        </div>
        
        <p class="loading-text">{{ loadingText }}</p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'LoadingSpinner',
    props: {
      loading: {
        type: Boolean,
        default: false
      },
      spinnerType: {
        type: String,
        default: 'classic', // classic, pulse, progress, logo
        validator: (value) => ['classic', 'pulse', 'progress', 'logo'].includes(value)
      },
      loadingText: {
        type: String,
        default: 'Carregando...'
      },
      progress: {
        type: Number,
        default: 0
      }
    }
  }
  </script>
  
  <style scoped>
  .loading-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(5px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    animation: fadeIn 0.3s ease;
  }
  
  .loading-content {
    text-align: center;
    padding: 40px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
    min-width: 200px;
  }
  
  /* Spinner Clássico */
  .spinner.classic {
    width: 50px;
    height: 50px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #23ec08;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 20px;
  }
  
  /* Spinner Pulsante */
  .spinner.pulse {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin: 0 auto 20px;
  }
  
  .pulse-dot {
    width: 12px;
    height: 12px;
    background: #23ec08;
    border-radius: 50%;
    animation: pulse 1.4s ease-in-out infinite both;
  }
  
  .pulse-dot:nth-child(1) { animation-delay: -0.32s; }
  .pulse-dot:nth-child(2) { animation-delay: -0.16s; }
  
  /* Spinner Barra de Progresso */
  .spinner.progress {
    width: 200px;
    margin: 0 auto 20px;
  }
  
  .progress-bar {
    width: 100%;
    height: 6px;
    background: #f0f0f0;
    border-radius: 3px;
    overflow: hidden;
  }
  
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #23ec08, #1ec006);
    border-radius: 3px;
    transition: width 0.3s ease;
  }
  
  /* Spinner com Logo */
  .spinner.logo {
    position: relative;
    width: 60px;
    height: 60px;
    margin: 0 auto 20px;
  }
  
  .logo-spinner {
    width: 100%;
    height: 100%;
    border-radius: 12px;
    animation: logoSpin 2s linear infinite;
  }
  
  .logo-glow {
    position: absolute;
    top: -5px;
    left: -5px;
    right: -5px;
    bottom: -5px;
    background: rgba(35, 236, 8, 0.1);
    border-radius: 16px;
    animation: logoGlow 2s ease-in-out infinite;
  }
  
  .loading-text {
    color: #2c3e50;
    font-size: 1.1rem;
    font-weight: 600;
    margin: 0;
  }
  
  /* Animações */
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  @keyframes pulse {
    0%, 80%, 100% {
      transform: scale(0.8);
      opacity: 0.5;
    }
    40% {
      transform: scale(1);
      opacity: 1;
    }
  }
  
  @keyframes logoSpin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  @keyframes logoGlow {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 0.6; }
  }
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  /* Responsividade */
  @media (max-width: 768px) {
    .loading-content {
      padding: 30px 20px;
      min-width: 180px;
    }
    
    .spinner.classic {
      width: 40px;
      height: 40px;
    }
    
    .spinner.logo {
      width: 50px;
      height: 50px;
    }
    
    .loading-text {
      font-size: 1rem;
    }
  }
  </style>