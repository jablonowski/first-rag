const { OllamaEmbeddings } = require('@langchain/ollama');


async function embedTexts(textChunks) {
  const embedder = new OllamaEmbeddings({
    model: "mxbai-embed-large", // Default value
    baseUrl: "http://localhost:11434", // Default value
  });
  const embeddingsDataArr = []; //[{embedding: [], chunk: '}]

  for (const chunk of textChunks) {
    console.log('Embedding chunk', chunk);
    const embedding = await embedder.embedQuery(chunk);
    embeddingsDataArr.push({
      embedding,
      chunk
    });
    console.log('Embedding value', embedding)
  }

  return embeddingsDataArr;
}

module.exports = {
  embedTexts
}