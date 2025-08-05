"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const pdfService_1 = require("../services/pdfService");
const xlsxService_1 = require("../services/xlsxService");
const router = express_1.default.Router();
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path_1.default.join(__dirname, '../../uploads'));
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path_1.default.extname(file.originalname);
        cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
});
const upload = (0, multer_1.default)({ storage });
router.post('/', upload.single('file'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'Nenhum arquivo enviado' });
    }
    let contextFile = null;
    let extractedText = null;
    // PDF
    if (req.file.mimetype === 'application/pdf') {
        try {
            extractedText = await (0, pdfService_1.extractPdfText)(req.file.path);
            contextFile = (0, pdfService_1.saveTextContext)(req.file.originalname, extractedText); // <-- aqui está certo!
        }
        catch (err) {
            return res.status(500).json({ error: 'Erro ao processar PDF', details: err });
        }
    }
    // XLSX
    else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
        req.file.mimetype === 'application/vnd.ms-excel') {
        try {
            extractedText = (0, xlsxService_1.extractXlsxText)(req.file.path);
            contextFile = (0, xlsxService_1.saveTextContext)(req.file.originalname, extractedText);
        }
        catch (err) {
            return res.status(500).json({ error: 'Erro ao processar XLSX', details: err });
        }
    }
    // CSV
    else if (req.file.mimetype === 'text/csv') {
        try {
            extractedText = (0, xlsxService_1.extractXlsxText)(req.file.path);
            contextFile = (0, xlsxService_1.saveTextContext)(req.file.originalname, extractedText);
        }
        catch (err) {
            return res.status(500).json({ error: 'Erro ao processar CSV', details: err });
        }
    }
    res.json({
        message: 'Arquivo enviado com sucesso!',
        file: req.file.filename,
        path: `/uploads/${req.file.filename}`,
        context: contextFile ? `/context/${path_1.default.basename(contextFile)}` : null
    });
});
exports.default = router;
