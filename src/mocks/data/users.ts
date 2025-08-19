export interface MockUser {
  uid: string;
  email: string;
  displayName: string;
  tutorialDone: boolean;
  createdAt: string;
  trails?: MockUserTrail[];
  interests?: {
    crypto: boolean;
    blockchain: boolean;
    rwa: boolean;
    smartcontracts: boolean;
    defi: boolean;
  };
  level?: string;
}

export interface MockUserTrail {
  trailId: string;
  percentage: number;
  completedSections: string[];
  lastAccessed?: string;
}

export const mockUsers: MockUser[] = [
  {
    uid: "mock-user-1",
    email: "dev@web3edu.com",
    displayName: "Desenvolvedor Web3",
    tutorialDone: true,
    createdAt: "2025-08-19T10:00:00.000Z",
    trails: [
      {
        trailId: "IntroducaoWeb3",
        percentage: 75,
        completedSections: ["1", "2", "3", "4", "5"],
        lastAccessed: "2025-08-19T10:30:00.000Z"
      }
    ],
    interests: {
      crypto: true,
      blockchain: true,
      rwa: false,
      smartcontracts: true,
      defi: false
    },
    level: "intermediario"
  },
  {
    uid: "mock-user-2",
    email: "student@web3edu.com",
    displayName: "Estudante Web3",
    tutorialDone: false,
    createdAt: "2025-08-19T09:00:00.000Z",
    trails: [],
    interests: {
      crypto: false,
      blockchain: false,
      rwa: false,
      smartcontracts: false,
      defi: false
    },
    level: "iniciante"
  }
];

export const getMockUser = (uid: string): MockUser | null => {
  return mockUsers.find(user => user.uid === uid) || null;
};

export const createMockUser = (userData: Partial<MockUser>): MockUser => {
  const newUser: MockUser = {
    uid: userData.uid || `mock-user-${Date.now()}`,
    email: userData.email || "",
    displayName: userData.displayName || "",
    tutorialDone: userData.tutorialDone || false,
    createdAt: new Date().toLocaleString("pt-BR", {
      timeZone: "America/Sao_Paulo",
    }),
    trails: userData.trails || [],
    interests: userData.interests || {
      crypto: false,
      blockchain: false,
      rwa: false,
      smartcontracts: false,
      defi: false
    },
    level: userData.level || "iniciante"
  };
  
  mockUsers.push(newUser);
  return newUser;
};
