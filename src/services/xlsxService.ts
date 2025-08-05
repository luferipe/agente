import fs from 'fs';
import path from 'path';
import XLSX from 'xlsx';

/**
 * Extrai texto legível de uma planilha XLSX/CSV
 * @param filePath Caminho para o arquivo
 * @returns Texto legível
 */
export function extractXlsxText(filePath: string): string {
  const workbook = XLSX.readFile(filePath);
  let allText = '';

  workbook.SheetNames.forEach(sheetName => {
    allText += `--- [Planilha: ${sheetName}] ---\n`;
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    data.forEach((row: any) => {
      allText += row.join(' | ') + '\n';
    });
    allText += '\n';
  });

  return allText.trim();
}

/**
 * Salva o texto extraído em um arquivo .txt na pasta /context
 * @param originalFilename Nome original da planilha
 * @param text Texto extraído
 * @returns Caminho do arquivo salvo
 */
export function saveTextContext(originalFilename: string, text: string): string {
  const baseName = path.parse(originalFilename).name;
  const contextPath = path.join(__dirname, '../../context', `${baseName}.txt`);
  fs.writeFileSync(contextPath, text, 'utf8');
  return contextPath;
}
