"use client";

import React, { createContext, useState, useContext } from "react";
import { toast } from "react-toastify";
import { 
  getMockTrail, 
  getMockTrailSections, 
  getMockTrailSection,
  mockTrails 
} from "../data/trails";
import { getMockPrograms } from "../data/programs";
import { generateMockAiResponse } from "../data/ai";
import { getMockUser, createMockUser } from "../data/users";

interface ContentState {
  trailsList: any;
  programsList: any;
  trail: any;
  trailSections: any[];
  achievedNfts: any[];
  fetchAchievedNfts: (uid: string) => void;
  fetchTrailsList: (uid: string) => void;
  fetchProgramsList: () => void;
  fetchTrail: (trailIdRt: string) => any;
  fetchTrailSections: (trailIdRt: string, uid: string) => Object;
  fetchTrailAirDrop: (
    trailIcon: string,
    uid: string,
    userName: string,
    walletAddress: string,
    trailId: string,
    trailName: string
  ) => Object;
  rewardContainerVisibility: any;
  handleRewardContainer: () => void;
  fetchAiAnswerCheck: (
    question: string,
    prompt: string
  ) => Promise<{ explicacao: string; valido: boolean }>;
  fetchSectionContent: (
    trailId: string,
    sectionId: string,
    uid: string
  ) => Object;
}

const MockContentContext = createContext<ContentState>({
  trail: {},
  trailsList: [],
  programsList: [],
  trailSections: [],
  achievedNfts: [],
  fetchTrailsList: () => {},
  fetchAchievedNfts: () => {},
  fetchProgramsList: () => {},
  fetchTrail: () => ({}),
  fetchTrailSections: () => ({}),
  fetchTrailAirDrop: () => ({}),
  fetchAiAnswerCheck: () => Promise.resolve({ explicacao: "", valido: false }),
  fetchSectionContent: () => ({}),
  handleRewardContainer: () => {},
  rewardContainerVisibility: {},
});

export const MockContentProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [trailsList, setTrailsList] = useState<any>([]);
  const [programsList, setProgramsList] = useState<any>([]);
  const [trailSections, setTrailSections] = useState<any[]>([]);
  const [achievedNfts, setAchievedNfts] = useState<any[]>([]);
  const [rewardContainerVisibility, setRewardContainerVisibility] = useState(false);
  const [trail, setTrail] = useState<any>({});

  const handleRewardContainer = async () => {
    setRewardContainerVisibility(!rewardContainerVisibility);
  };

  const fetchAchievedNfts = async (walletAddress: string) => {
    // Mock de NFTs conquistados
    const mockNfts = [
      {
        walletAddress,
        trailId: "IntroducaoWeb3",
        ipfs: "https://placekitten.com/200/200",
        createdAt: new Date(),
        openseaUrl: "https://testnets.opensea.io/assets/sepolia/0x123/1"
      }
    ];
    
    setAchievedNfts(mockNfts);
  };

  const fetchTrailsList = async (uid: string) => {
    try {
      // Simula delay de rede
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const user = getMockUser(uid);
      const userTrails = user?.trails || [];
      
      const trailsWithProgress = mockTrails.map(trail => {
        const userTrail = userTrails.find((ut: any) => ut.trailId === trail.id);
        return {
          id: trail.id,
          banner: trail.banner,
          categories: trail.categories,
          estimatedTime: trail.estimatedTime,
          name: trail.name,
          resumedDescription: trail.resumedDescription,
          percentage: userTrail?.percentage || 0,
        };
      });
      
      setTrailsList(trailsWithProgress);
    } catch (error: any) {
      console.log("Erro ao buscar trilhas:", error);
    }
  };

  const fetchProgramsList = async () => {
    try {
      // Simula delay de rede
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const programs = getMockPrograms();
      setProgramsList(programs);
    } catch (error: any) {
      console.log("Erro ao buscar programas:", error);
    }
  };

  const fetchTrail = async (trailIdRt: string) => {
    try {
      // Simula delay de rede
      await new Promise(resolve => setTimeout(resolve, 400));
      
      const trailData = getMockTrail(trailIdRt);
      if (!trailData) {
        throw new Error("Trilha não encontrada");
      }
      
      setTrail(trailData);
      return trailData;
    } catch (error: any) {
      console.error("Erro na requisição fetchTrail:", error);
      throw error;
    }
  };

  const fetchTrailSections = async (trailIdRt: string, uid: string) => {
    try {
      // Simula delay de rede
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const sections = getMockTrailSections(trailIdRt);
      const sortedSections = sections.sort((a, b) => a.order - b.order);
      
      setTrailSections(sortedSections);
      return sortedSections;
    } catch (error: any) {
      console.error("Erro na requisição fetchTrailSections:", error);
      throw error;
    }
  };

  const fetchSectionContent = async (
    trailId: string,
    sectionId: string,
    uid: string
  ) => {
    try {
      // Simula delay de rede
      await new Promise(resolve => setTimeout(resolve, 200));
      
      const section = getMockTrailSection(trailId, sectionId);
      if (!section) {
        throw new Error("Seção não encontrada");
      }
      
      return section;
    } catch (error: any) {
      console.error("Erro na requisição fetchSectionContent:", error);
      throw error;
    }
  };

  const fetchAiAnswerCheck = async (
    question: string,
    prompt: string
  ): Promise<{ explicacao: string; valido: boolean }> => {
    try {
      const response = await generateMockAiResponse(question, prompt);
      return response;
    } catch (error: any) {
      console.error("Erro na verificação AI:", error);
      throw error;
    }
  };

  const fetchTrailAirDrop = async (
    trailIcon: string,
    uid: string,
    userName: string,
    walletAddress: string,
    trailId: string,
    trailName: string
  ) => {
    try {
      // Simula verificação de elegibilidade
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success("Usuário elegível para receber o NFT");
      
      // Simula upload para IPFS
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success("Certificado enviado para o IPFS com sucesso");
      
      // Simula registro no backend
      await new Promise(resolve => setTimeout(resolve, 800));
      toast.success("NFT registrado com sucesso no backend");
      
      // Simula salvamento no Firestore
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("NFT salvo no Firestore com sucesso");
      
      // Adiciona NFT aos conquistados
      const newNft = {
        walletAddress,
        trailId,
        ipfs: trailIcon,
        createdAt: new Date(),
        openseaUrl: `https://testnets.opensea.io/assets/sepolia/0x123/${Date.now()}`
      };
      
      setAchievedNfts(prev => [...prev, newNft]);
      
    } catch (error: any) {
      toast.error(`Erro na requisição: ${error.message}`);
      console.error("Erro na requisição fetchTrailAirDrop:", error);
    }
  };

  return (
    <MockContentContext.Provider
      value={{
        trail,
        fetchTrailsList,
        handleRewardContainer,
        rewardContainerVisibility,
        trailsList,
        programsList,
        achievedNfts,
        fetchAchievedNfts,
        fetchProgramsList,
        fetchTrail,
        fetchTrailAirDrop,
        fetchTrailSections,
        fetchAiAnswerCheck,
        fetchSectionContent,
        trailSections,
      }}
    >
      {children}
    </MockContentContext.Provider>
  );
};

export const useMockContent = () => useContext(MockContentContext);
