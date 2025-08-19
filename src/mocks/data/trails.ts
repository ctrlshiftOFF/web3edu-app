export interface MockTrail {
  id: string;
  name: string;
  description: string;
  resumedDescription: string;
  banner: string;
  categories: string[];
  estimatedTime: number;
  introVideo: string;
  topics: string[];
  createdAt: { seconds: number; nanoseconds: number };
}

export interface MockTrailSection {
  id: string;
  title: string;
  type: "text" | "quiz" | "question" | "video";
  content?: string;
  question?: string;
  options?: string[];
  correctAnswer?: string;
  videoUrl?: string;
  order: number;
}

export const mockTrails: MockTrail[] = [
  {
    id: "IntroducaoWeb3",
    name: "Introdução ao Web3",
    description: "Aprenda os fundamentos do Web3, blockchain e tecnologias descentralizadas",
    resumedDescription: "Fundamentos do Web3 e blockchain para iniciantes",
    banner: "https://placekitten.com/800/400",
    categories: ["blockchain", "web3", "fundamentos"],
    estimatedTime: 3,
    introVideo: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    topics: ["blockchain", "smart contracts", "decentralização"],
    createdAt: { seconds: 1734652800, nanoseconds: 0 }
  },
  {
    id: "SmartContracts",
    name: "Smart Contracts com Solidity",
    description: "Desenvolva smart contracts inteligentes usando a linguagem Solidity",
    resumedDescription: "Desenvolvimento de smart contracts em Solidity",
    banner: "https://placekitten.com/800/401",
    categories: ["solidity", "smart contracts", "desenvolvimento"],
    estimatedTime: 5,
    introVideo: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    topics: ["solidity", "ethereum", "dapps"],
    createdAt: { seconds: 1734652800, nanoseconds: 0 }
  }
];

export const mockTrailSections: Record<string, MockTrailSection[]> = {
  "IntroducaoWeb3": [
    {
      id: "1",
      title: "O que é Web3?",
      type: "text",
      content: "# O que é Web3?\n\nWeb3 é a próxima evolução da internet, baseada em tecnologias blockchain e descentralização...",
      order: 1
    },
    {
      id: "2",
      title: "Blockchain: O que é?",
      type: "text",
      content: "# Blockchain\n\nBlockchain é uma tecnologia de registro distribuído que mantém uma lista crescente de registros...",
      order: 2
    },
    {
      id: "3",
      title: "Quiz: Conceitos Básicos",
      type: "quiz",
      question: "Qual é a principal característica do Web3?",
      options: [
        "Centralização",
        "Descentralização", 
        "Velocidade",
        "Baixo custo"
      ],
      correctAnswer: "Descentralização",
      order: 3
    },
    {
      id: "4",
      title: "Smart Contracts",
      type: "text",
      content: "# Smart Contracts\n\nSmart contracts são programas auto-executáveis que rodam na blockchain...",
      order: 4
    },
    {
      id: "5",
      title: "Questionário Final",
      type: "question",
      question: "Explique em suas palavras o que você entendeu sobre Web3 e blockchain.",
      order: 5
    }
  ],
  "SmartContracts": [
    {
      id: "1",
      title: "Introdução ao Solidity",
      type: "text",
      content: "# Solidity\n\nSolidity é uma linguagem de programação orientada a objetos para smart contracts...",
      order: 1
    },
    {
      id: "2",
      title: "Primeiro Smart Contract",
      type: "text",
      content: "# Hello World\n\nVamos criar nosso primeiro smart contract em Solidity...",
      order: 2
    }
  ]
};

export const getMockTrail = (trailId: string): MockTrail | null => {
  return mockTrails.find(trail => trail.id === trailId) || null;
};

export const getMockTrailSections = (trailId: string): MockTrailSection[] => {
  return mockTrailSections[trailId] || [];
};

export const getMockTrailSection = (trailId: string, sectionId: string): MockTrailSection | null => {
  const sections = mockTrailSections[trailId] || [];
  return sections.find(section => section.id === sectionId) || null;
};
