// Configuração para alternar entre modo real e mock
export const MOCK_CONFIG = {
  // Ativa modo mock para desenvolvimento local
  ENABLE_MOCKS: process.env.NODE_ENV === "development" && 
    process.env.NEXT_PUBLIC_USE_MOCKS === "true",
  
  // Configurações de delay para simular rede
  NETWORK_DELAYS: {
    FAST: 200,      // 200ms - operações rápidas
    NORMAL: 500,    // 500ms - operações normais
    SLOW: 1000,     // 1s - operações lentas
    VERY_SLOW: 2000 // 2s - operações muito lentas
  },
  
  // Usuário padrão para desenvolvimento
  DEFAULT_USER: {
    uid: "mock-user-1",
    email: "dev@web3edu.com",
    displayName: "Desenvolvedor Web3",
    walletAddress: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6"
  },
  
  // Trilhas disponíveis para teste
  AVAILABLE_TRAILS: [
    "IntroducaoWeb3",
    "SmartContracts"
  ],
  
  // Configurações de NFT mock
  NFT_CONFIG: {
    contractAddress: "0x8984b78F102f85222E7fa9c43d37d84E087B1Be8",
    network: "sepolia",
    openseaBaseUrl: "https://testnets.opensea.io/assets/sepolia"
  }
};

// Função para verificar se deve usar mocks
export const shouldUseMocks = (): boolean => {
  return MOCK_CONFIG.ENABLE_MOCKS;
};

// Função para obter delay baseado no tipo de operação
export const getNetworkDelay = (type: keyof typeof MOCK_CONFIG.NETWORK_DELAYS): number => {
  return MOCK_CONFIG.NETWORK_DELAYS[type];
};

// Função para simular delay de rede
export const simulateNetworkDelay = async (type: keyof typeof MOCK_CONFIG.NETWORK_DELAYS = "NORMAL"): Promise<void> => {
  const delay = getNetworkDelay(type);
  await new Promise(resolve => setTimeout(resolve, delay));
};
