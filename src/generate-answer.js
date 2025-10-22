const { ChatOllama } = require('@langchain/ollama');

async function generateAnswer(query, retrievedChunks) {

  const llm = new ChatOllama({
    model: "llama3.2",
    format: "json",
    temperature: 0,
  });

  const context = retrievedChunks.join(' ');

  const systemMessage = `You are an AI that answers questions strictly based on the provided context. 
  If the context doesn't contain enough information, respond with "I do not have enough info to answer this question."`;

  const humanMessage = `Context: ${context}\n\nQuestion: ${query}`;

  const aiMsg = await llm.invoke([
    ["system", systemMessage],
    ["human", humanMessage],
  ]);

  const answer = aiMsg.content.trim();

  return answer;
}

module.exports = {
  generateAnswer
}