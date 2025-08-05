"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
// Importa a rota de upload
const upload_1 = __importDefault(require("../src/routes/upload"));
const ask_1 = __importDefault(require("../src/routes/ask"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use(express_1.default.json());
// Static para arquivos enviados e processados
app.use('/uploads', express_1.default.static(path_1.default.join(__dirname, '..', 'uploads')));
app.use('/context', express_1.default.static(path_1.default.join(__dirname, '..', 'context')));
app.use('/api/ask', ask_1.default);
// Usa a rota de upload em /api/upload
app.use('/api/upload', upload_1.default);
// Rota básica para teste
app.get('/', (req, res) => {
    res.send('Agente Instrutor rodando! 🚀');
});
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
