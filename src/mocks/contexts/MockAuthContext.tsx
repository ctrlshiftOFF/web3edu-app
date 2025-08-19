"use client";

import React, { createContext, useContext, ReactNode, useState, useEffect } from "react";
import { getMockUser, createMockUser, MockUser } from "../data/users";

interface MockWeb3AuthContextProps {
  login: () => Promise<void>;
  logout: () => Promise<void>;
  WalletUi: () => Promise<void>;
  userInfo: Partial<any> | null;
  userDbInfo: MockUser | null;
  fetchUserDbData: (uid: string) => void;
  setUserDbInfo: React.Dispatch<React.SetStateAction<MockUser | null>>;
  userAccount: string[];
  googleUserInfo: any | null;
}

const MockWeb3AuthContext = createContext<MockWeb3AuthContextProps | undefined>(
  undefined
);

export const MockWeb3AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userInfo, setUserInfo] = useState<any>(null);
  const [userDbInfo, setUserDbInfo] = useState<MockUser | null>(null);
  const [userAccount, setUserAccount] = useState<string[]>([]);
  const [googleUserInfo, setGoogleUserInfo] = useState<any>(null);

  // Simula login com usuário mockado
  const login = async () => {
    try {
      // Simula delay de autenticação
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Cria usuário mockado padrão
      const mockUser = {
        uid: "mock-user-1",
        email: "dev@web3edu.com",
        displayName: "Desenvolvedor Web3",
        photoURL: "https://placekitten.com/100/100"
      };
      
      // Simula carteira Ethereum (Sepolia testnet)
      const mockWallet = "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6";
      
      setGoogleUserInfo(mockUser);
      setUserInfo(mockUser);
      setUserAccount([mockWallet]);
      
      // Busca dados do usuário
      fetchUserDbData(mockUser.uid);
      
      // Simula localStorage
      localStorage.setItem("googleUserInfo", JSON.stringify(mockUser));
      
    } catch (error) {
      console.error("Erro no login mockado:", error);
    }
  };

  const logout = async () => {
    try {
      // Simula delay de logout
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setUserInfo(null);
      setUserDbInfo(null);
      setUserAccount([]);
      setGoogleUserInfo(null);
      
      // Limpa localStorage
      localStorage.removeItem("googleUserInfo");
      
    } catch (error) {
      console.error("Erro no logout mockado:", error);
    }
  };

  const WalletUi = async () => {
    // Simula interface de carteira
    console.log("Mock Wallet UI - Funcionalidade não implementada");
  };

  const fetchUserDbData = async (uid: string) => {
    try {
      // Simula delay de busca
      await new Promise(resolve => setTimeout(resolve, 300));
      
      let user = getMockUser(uid);
      
      // Se usuário não existe, cria um novo
      if (!user) {
        user = createMockUser({
          uid,
          email: googleUserInfo?.email || "user@example.com",
          displayName: googleUserInfo?.displayName || "Usuário",
          tutorialDone: false
        });
      }
      
      setUserDbInfo(user);
      
    } catch (error) {
      console.error("Erro ao buscar dados do usuário:", error);
    }
  };

  // Simula verificação de autenticação ao carregar
  useEffect(() => {
    const storedUser = localStorage.getItem("googleUserInfo");
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setGoogleUserInfo(user);
        setUserInfo(user);
        setUserAccount(["0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6"]);
        fetchUserDbData(user.uid);
      } catch (error) {
        console.error("Erro ao restaurar sessão:", error);
        localStorage.removeItem("googleUserInfo");
      }
    }
  }, []);

  return (
    <MockWeb3AuthContext.Provider
      value={{
        login,
        logout,
        WalletUi,
        userInfo,
        userDbInfo,
        fetchUserDbData,
        setUserDbInfo,
        userAccount,
        googleUserInfo,
      }}
    >
      {children}
    </MockWeb3AuthContext.Provider>
  );
};

export const useMockWeb3AuthContext = () => {
  const context = useContext(MockWeb3AuthContext);
  if (context === undefined) {
    throw new Error(
      "useMockWeb3AuthContext must be used within a MockWeb3AuthProvider"
    );
  }
  return context;
};
