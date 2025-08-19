// Hook universal que funciona tanto com mocks quanto com providers reais
"use client";

import { useWeb3AuthContext } from "@/lib/web3auth/Web3AuthProvider";
import { useMockWeb3AuthContext } from "@/mocks/contexts/MockAuthContext";

// Função para verificar se deve usar mocks
const shouldUseMocks = (): boolean => {
  return process.env.NEXT_PUBLIC_USE_MOCKS === "true";
};

// Hook universal que alterna entre real e mock
export const useAuth = () => {
  const useMocks = shouldUseMocks();
  
  try {
    if (useMocks) {
      return useMockWeb3AuthContext();
    } else {
      return useWeb3AuthContext();
    }
  } catch (error) {
    // Fallback: se der erro no provider real, tenta usar o mock
    console.warn("Erro no provider de autenticação, usando fallback:", error);
    return useMockWeb3AuthContext();
  }
};

// Export para manter compatibilidade
export { useAuth as useWeb3AuthContext };
