"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractPdfText = extractPdfText;
exports.saveTextContext = saveTextContext;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
// @ts-ignore
const pdf_parse_1 = __importDefault(require("pdf-parse"));
/**
 * Extrai o texto de um arquivo PDF
 * @param filePath Caminho para o arquivo PDF
 * @returns Texto extraído
 */
async function extractPdfText(filePath) {
    const dataBuffer = fs_1.default.readFileSync(filePath);
    const data = await (0, pdf_parse_1.default)(dataBuffer);
    return data.text;
}
/**
 * Salva o texto extraído em um arquivo .txt na pasta /context
 * @param originalFilename Nome original do PDF
 * @param text Texto extraído
 * @returns Caminho do arquivo salvo
 */
function saveTextContext(originalFilename, text) {
    const baseName = path_1.default.parse(originalFilename).name;
    const contextPath = path_1.default.join(__dirname, '../../context', `${baseName}.txt`);
    fs_1.default.writeFileSync(contextPath, text, 'utf8');
    return contextPath;
}
