"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllContextText = getAllContextText;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
/**
 * Lê todos os arquivos .txt na pasta /context e retorna o texto concatenado.
 */
function getAllContextText() {
    const contextDir = path_1.default.join(__dirname, '../../context');
    const files = fs_1.default.readdirSync(contextDir).filter(f => f.endsWith('.txt'));
    let allText = '';
    files.forEach(file => {
        const filePath = path_1.default.join(contextDir, file);
        allText += fs_1.default.readFileSync(filePath, 'utf8') + '\n';
    });
    return allText;
}
