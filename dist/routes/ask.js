"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const contextService_1 = require("../services/contextService");
const openai_1 = __importDefault(require("openai"));
const router = express_1.default.Router();
const openai = new openai_1.default({
    apiKey: process.env.OPENAI_API_KEY,
});
router.post('/', async (req, res) => {
    const { question } = req.body;
    if (!question) {
        return res.status(400).json({ error: 'Envie uma pergunta no campo "question".' });
    }
    // Pega todo o contexto
    const context = (0, contextService_1.getAllContextText)();
    // Monta prompt (pode melhorar depois para selecionar trechos mais relevantes)
    const prompt = `
Você é um agente instrutor. Use apenas o contexto abaixo para responder a pergunta de forma clara e humanizada.
---
${context}
---
Pergunta: ${question}
Resposta:
  `;
    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo', // ou 'gpt-4o' se tiver
            messages: [
                { role: 'system', content: 'Responda como um instrutor humano, cite apenas informações do contexto.' },
                { role: 'user', content: prompt },
            ],
            max_tokens: 700,
            temperature: 0.2,
        });
        const answer = completion.choices[0]?.message?.content?.trim();
        res.json({ answer });
    }
    catch (err) {
        res.status(500).json({ error: 'Erro ao consultar o GPT', details: err.message });
    }
});
exports.default = router;
