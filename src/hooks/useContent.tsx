// Hook universal que funciona tanto com mocks quanto com providers reais
"use client";

import { useContent as useRealContent } from "@/providers/content-context";
import { useMockContent } from "@/mocks/contexts/MockContentContext";

// Função para verificar se deve usar mocks
const shouldUseMocks = (): boolean => {
  return process.env.NEXT_PUBLIC_USE_MOCKS === "true";
};

// Hook universal que alterna entre real e mock
export const useContent = () => {
  const useMocks = shouldUseMocks();
  
  try {
    if (useMocks) {
      return useMockContent();
    } else {
      return useRealContent();
    }
  } catch (error) {
    // Fallback: se der erro no provider real, tenta usar o mock
    console.warn("Erro no provider de conteúdo, usando fallback:", error);
    return useMockContent();
  }
};
