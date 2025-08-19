export interface MockProgram {
  id: string;
  title: string;
  description: string;
  banner: string;
  estimatedTime: number;
  requirements: string[];
  level: "iniciante" | "intermediario" | "avancado";
  category: string;
  price: number;
  instructor: string;
}

export const mockPrograms: MockProgram[] = [
  {
    id: "web3-fundamentals",
    title: "Fundamentos do Web3",
    description: "Programa completo para iniciantes no mundo Web3, cobrindo blockchain, criptomoedas e descentralização",
    banner: "https://placekitten.com/800/402",
    estimatedTime: 20,
    requirements: ["Conhecimento básico de internet", "Interesse em tecnologia"],
    level: "iniciante",
    category: "fundamentos",
    price: 0,
    instructor: "Equipe Web3EduBrasil"
  },
  {
    id: "solidity-master",
    title: "Mestre em Solidity",
    description: "Programa avançado de desenvolvimento de smart contracts usando Solidity e Ethereum",
    banner: "https://placekitten.com/800/403",
    estimatedTime: 40,
    requirements: ["Conhecimento de programação", "Fundamentos de blockchain"],
    level: "avancado",
    category: "desenvolvimento",
    price: 99.99,
    instructor: "Especialista Solidity"
  },
  {
    id: "defi-strategies",
    title: "Estratégias DeFi",
    description: "Aprenda estratégias avançadas de DeFi, yield farming e liquidez",
    banner: "https://placekitten.com/800/404",
    estimatedTime: 30,
    requirements: ["Conhecimento de criptomoedas", "Experiência com DeFi"],
    level: "intermediario",
    category: "defi",
    price: 49.99,
    instructor: "Analista DeFi"
  }
];

export const getMockPrograms = (): MockProgram[] => {
  return mockPrograms;
};

export const getMockProgram = (programId: string): MockProgram | null => {
  return mockPrograms.find(program => program.id === programId) || null;
};
