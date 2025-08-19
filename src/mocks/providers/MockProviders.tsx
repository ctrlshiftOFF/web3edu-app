"use client";

import React, { ReactNode } from "react";
import { MockContentProvider } from "../contexts/MockContentContext";
import { MockWeb3AuthProvider } from "../contexts/MockAuthContext";
import { LoadingProvider } from "@/lib/loading-context";

interface MockProvidersProps {
  children: ReactNode;
}

export const MockProviders = ({ children }: MockProvidersProps) => {
  return (
    <LoadingProvider>
      <MockWeb3AuthProvider>
        <MockContentProvider>
          {children}
        </MockContentProvider>
      </MockWeb3AuthProvider>
    </LoadingProvider>
  );
};

// Hook para alternar entre providers reais e mockados
export const useMockMode = () => {
  // Por padrão, usa modo mock para desenvolvimento local
  const isMockMode = process.env.NODE_ENV === "development" && 
    process.env.NEXT_PUBLIC_USE_MOCKS === "true";
  
  return isMockMode;
};
