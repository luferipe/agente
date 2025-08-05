import fs from 'fs';
import path from 'path';

/**
 * Lê todos os arquivos .txt na pasta /context e retorna o texto concatenado.
 */
export function getAllContextText(): string {
  const contextDir = path.join(__dirname, '../../context');
  const files = fs.readdirSync(contextDir).filter(f => f.endsWith('.txt'));

  let allText = '';
  files.forEach(file => {
    const filePath = path.join(contextDir, file);
    allText += fs.readFileSync(filePath, 'utf8') + '\n';
  });

  return allText;
}
