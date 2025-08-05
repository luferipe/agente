"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractXlsxText = extractXlsxText;
exports.saveTextContext = saveTextContext;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const xlsx_1 = __importDefault(require("xlsx"));
/**
 * Extrai texto legível de uma planilha XLSX/CSV
 * @param filePath Caminho para o arquivo
 * @returns Texto legível
 */
function extractXlsxText(filePath) {
    const workbook = xlsx_1.default.readFile(filePath);
    let allText = '';
    workbook.SheetNames.forEach(sheetName => {
        allText += `--- [Planilha: ${sheetName}] ---\n`;
        const worksheet = workbook.Sheets[sheetName];
        const data = xlsx_1.default.utils.sheet_to_json(worksheet, { header: 1 });
        data.forEach((row) => {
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
function saveTextContext(originalFilename, text) {
    const baseName = path_1.default.parse(originalFilename).name;
    const contextPath = path_1.default.join(__dirname, '../../context', `${baseName}.txt`);
    fs_1.default.writeFileSync(contextPath, text, 'utf8');
    return contextPath;
}
