import express from 'express';
import dotenv from 'dotenv';
import path from 'path';

// Importa a rota de upload
import uploadRouter from '../src/routes/upload';
import askRouter from '../src/routes/ask';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Static para arquivos enviados e processados
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));
app.use('/context', express.static(path.join(__dirname, '..', 'context')));
app.use('/api/ask', askRouter);

// Usa a rota de upload em /api/upload
app.use('/api/upload', uploadRouter);

// Rota básica para teste
app.get('/', (req, res) => {
  res.send('Agente Instrutor rodando! 🚀');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
