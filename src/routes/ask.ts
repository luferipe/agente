import express from 'express';
import fs from 'fs';
import path from 'path';
import pdfParse from 'pdf-parse';
import dotenv from 'dotenv';
import OpenAI from 'openai';
dotenv.config();

const router = express.Router();

const openai = new OpenAI({
  apiKey: 'local-mode', // Não é usado no servidor local
  baseURL: 'http://localhost:8000/v1', // API do LLaMA local
});

// Função para dividir texto em blocos de palavras
function dividirTextoPorChunks(texto: string, tamanhoMax: number): string[] {
  const palavras = texto.split(/\s+/);
  const chunks: string[] = [];
  for (let i = 0; i < palavras.length; i += tamanhoMax) {
    chunks.push(palavras.slice(i, i + tamanhoMax).join(' '));
  }
  return chunks;
}

router.post('/', async (req, res) => {
  const { question } = req.body;

  try {
    // 1. Lê o PDF da pasta context
    const pdfPath = path.join(__dirname, '..', '..', 'context', 'Ervas-que-curam.pdf');
    const pdfBuffer = fs.readFileSync(pdfPath);
    const parsed = await pdfParse(pdfBuffer);

    // 2. Divide o conteúdo e limita o contexto (máx. ~1500 tokens)
    const chunks = dividirTextoPorChunks(parsed.text, 600); // Cada chunk ≈ 500–700 tokens
    const contexto = chunks.slice(0, 1).join('\n\n'); // Só o primeiro chunk

    // 3. Monta o prompt com instrução clara
    const prompt = `
      Você é um assistente instrutor 100% em português do Brasil, especializado em ervas medicinais. Sempre responda iniciando com "Caro cliente" e use linguagem natural, acessível, gentil e clara. Responda com base **apenas no contexto abaixo**, sem inventar nada que não esteja nele. Evite usar palavras em inglês. Seja detalhado e útil.

      Contexto:
      ${contexto}

      Pergunta:
      ${question}
      `;

    // 4. Chamada ao servidor local do modelo LLaMA (Mistral)
    const completion = await openai.chat.completions.create({
      model: 'mistral',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 512, // Resposta rica mas dentro do limite total (2048)
    });

    const answer = completion.choices[0]?.message?.content;
    res.json({ answer });
  } catch (error) {
    console.error('Erro ao processar a pergunta:', error);
    res.status(500).json({ error: 'Erro ao processar a pergunta' });
  }
});

export default router;
