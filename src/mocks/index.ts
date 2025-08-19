// Exporta todos os mocks de forma organizada

// Dados mockados
export * from "./data/users";
export * from "./data/trails";
export * from "./data/programs";
export * from "./data/ai";

// Contextos mockados
export * from "./contexts/MockContentContext";
export * from "./contexts/MockAuthContext";

// Providers mockados
export * from "./providers/MockProviders";

// Configuração
export * from "./config";

// Hooks utilitários
export { useMockContent } from "./contexts/MockContentContext";
export { useMockWeb3AuthContext } from "./contexts/MockAuthContext";
export { useMockMode } from "./providers/MockProviders";
