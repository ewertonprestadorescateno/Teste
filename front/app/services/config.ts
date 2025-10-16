// Configuração centralizada das URLs do backend
export const API_CONFIG = {
  // URL base do backend
  BASE_URL: process.env.NODE_ENV === 'production' 
    ? 'http://catia-fraude.cateno.com.br:3001' 
    : 'http://localhost:3001', // Usando a URL do servidor mesmo em desenvolvimento
  
  // Endpoints específicos
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/auth/login',
      PROFILE: '/auth/profile',
    },
    SCORES: {
      SYSTEMS: '/scoresystems/systems',
      PAGINATION: '/scoresystems/pagination',
      CITIES: '/scoresystems/cities',
      UF: '/scoresystems/uf',
      DISTRICTS: '/scoresystems/districts',
      STATECITY: '/scoresystems/statecity',
      GEOLOCATION: '/scoresystems/geolocation',
      UPDATE_GET_SCORE: '/scoresystems/updategetscore',
      UPDATE: '/scoresystems',
      DELETE: '/scoresystems/delete',
      TESTE: '/scoresystems/teste',
    }
  }
}

// Função helper para construir URLs completas
export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
}
