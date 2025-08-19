export interface AiAnswerProps {
  explicacao: string;
  valido: boolean;
}

export interface MockAiResponse {
  body: string;
}

// Simula o comportamento do Firebase Vertex AI
export const mockAiModel = {
  generateContent: async (params: {
    systemInstruction: string;
    contents: Array<{
      role: string;
      parts: Array<{ text: string }>;
    }>;
  }): Promise<{
    response: {
      text: () => Promise<string>;
    };
  }> => {
    // Simula delay de rede
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const { contents } = params;
    const userPrompt = contents.find(c => c.role === "user")?.parts[0]?.text || "";
    
    // Lógica simples de validação baseada em palavras-chave
    const isWeb3Related = /web3|blockchain|smart contract|solidity|ethereum|defi/i.test(userPrompt);
    const isCorrect = isWeb3Related && userPrompt.length > 10;
    
    const response: AiAnswerProps = {
      valido: isCorrect,
      explicacao: isCorrect 
        ? "Resposta correta! Você demonstrou compreensão adequada dos conceitos Web3."
        : "Resposta incorreta. Considere revisar os conceitos fundamentais de Web3 e blockchain."
    };
    
    const jsonResponse = JSON.stringify(response, null, 2);
    
    return {
      response: {
        text: async () => `\`\`\`json\n${jsonResponse}\n\`\`\``
      }
    };
  }
};

// Função para simular respostas mais inteligentes
export const generateMockAiResponse = async (
  question: string,
  prompt: string
): Promise<AiAnswerProps> => {
  // Simula delay de rede
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Lógica de validação baseada no contexto
  const web3Keywords = [
    "blockchain", "decentralização", "smart contract", "solidity", 
    "ethereum", "defi", "nft", "web3", "criptomoeda", "mineração"
  ];
  
  const hasWeb3Content = web3Keywords.some(keyword => 
    prompt.toLowerCase().includes(keyword)
  );
  
  const isDetailed = prompt.length > 20;
  const isCorrect = hasWeb3Content && isDetailed;
  
  return {
    valido: isCorrect,
    explicacao: isCorrect
      ? "Excelente resposta! Você demonstrou compreensão sólida dos conceitos Web3 e blockchain."
      : "Sua resposta precisa de mais detalhes sobre conceitos Web3. Considere incluir informações sobre blockchain, descentralização ou tecnologias relacionadas."
  };
};
