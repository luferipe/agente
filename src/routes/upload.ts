import express from 'express';
import multer from 'multer';
import path from 'path';
import { extractPdfText, saveTextContext as savePdfContext } from '../services/pdfService';
import { extractXlsxText, saveTextContext as saveXlsxContext } from '../services/xlsxService';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({ storage });

router.post('/', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Nenhum arquivo enviado' });
  }

  let contextFile = null;
  let extractedText = null;

  // PDF
  if (req.file.mimetype === 'application/pdf') {
    try {
      extractedText = await extractPdfText(req.file.path);
      contextFile = savePdfContext(req.file.originalname, extractedText); // <-- aqui está certo!
    } catch (err) {
      return res.status(500).json({ error: 'Erro ao processar PDF', details: err });
    }
  }
  // XLSX
  else if (
    req.file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
    req.file.mimetype === 'application/vnd.ms-excel'
  ) {
    try {
      extractedText = extractXlsxText(req.file.path);
      contextFile = saveXlsxContext(req.file.originalname, extractedText);
    } catch (err) {
      return res.status(500).json({ error: 'Erro ao processar XLSX', details: err });
    }
  }
  // CSV
  else if (req.file.mimetype === 'text/csv') {
    try {
      extractedText = extractXlsxText(req.file.path);
      contextFile = saveXlsxContext(req.file.originalname, extractedText);
    } catch (err) {
      return res.status(500).json({ error: 'Erro ao processar CSV', details: err });
    }
  }

  res.json({
    message: 'Arquivo enviado com sucesso!',
    file: req.file.filename,
    path: `/uploads/${req.file.filename}`,
    context: contextFile ? `/context/${path.basename(contextFile)}` : null
  });
});

export default router;