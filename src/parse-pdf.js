const pdfParse = require('pdf-parse');
const fs = require('fs');

async function extractTextsFromPDF(filePath) {
  const dataBuffer = fs.readFileSync(filePath);
  const pdfData = await pdfParse(dataBuffer);
  return pdfData.text; // Contains the extracted text
}


module.exports = {
  extractTextsFromPDF
}