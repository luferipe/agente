import fs from 'fs';
import path from 'path';
// @ts-ignore
import pdfParse from 'pdf-parse';

/**
 * Extrai o texto de um arquivo PDF
 * @param filePath Caminho para o arquivo PDF
 * @returns Texto extraído
 */
export async function extractPdfText(filePath: string): Promise<string> {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  return data.text;
}

/**
 * Salva o texto extraído em um arquivo .txt na pasta /context
 * @param originalFilename Nome original do PDF
 * @param text Texto extraído
 * @returns Caminho do arquivo salvo
 */
export function saveTextContext(originalFilename: string, text: string): string {
  const baseName = path.parse(originalFilename).name;
  const contextPath = path.join(__dirname, '../../context', `${baseName}.txt`);
  fs.writeFileSync(contextPath, text, 'utf8');
  return contextPath;
}
