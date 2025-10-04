// loadingMixin.js
export const loadingMixin = {
    data() {
      return {
        isLoading: false,
        loadingProgress: 0,
        loadingType: 'classic'
      }
    },
    methods: {
      async startLoading(type = 'classic', text = 'Carregando...') {
        this.isLoading = true
        this.loadingType = type
        this.loadingText = text
        this.loadingProgress = 0
        
        // Simular progresso para o tipo 'progress'
        if (type === 'progress') {
          this.simulateProgress()
        }
      },
      
      stopLoading() {
        this.isLoading = false
        this.loadingProgress = 100
      },
      
      simulateProgress() {
        const interval = setInterval(() => {
          if (this.loadingProgress < 90) {
            this.loadingProgress += Math.random() * 15
          }
          
          if (!this.isLoading) {
            clearInterval(interval)
          }
        }, 200)
      },
      
      async withLoading(action, options = {}) {
        const {
          type = 'classic',
          text = 'Carregando...',
          delay = 0,
          minDuration = 500
        } = options
        
        const startTime = Date.now()
        
        try {
          this.startLoading(type, text)
          
          // Delay opcional antes de executar a ação
          if (delay > 0) {
            await new Promise(resolve => setTimeout(resolve, delay))
          }
          
          const result = await action()
          
          // Garantir duração mínima do loading
          const elapsed = Date.now() - startTime
          if (elapsed < minDuration) {
            await new Promise(resolve => setTimeout(resolve, minDuration - elapsed))
          }
          
          return result
        } finally {
          this.stopLoading()
        }
      }
    }
  }