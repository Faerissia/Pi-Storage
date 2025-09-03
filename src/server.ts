import express, { Request, Response } from 'express';
import multer from 'multer';
import cors from 'cors';
import path from 'path';
import fs from 'fs';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const UPLOAD_DIR = path.join(__dirname, '../uploads');

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const now = new Date();
    const timestamp = Math.floor(now.getTime() / 1000); // วินาทีนับตั้งแต่ 1 Jan 1970
    const ext = path.extname(file.originalname);
    const nameWithoutExt = path.basename(file.originalname, ext);
    cb(null, `${nameWithoutExt}_${timestamp}${ext}`);
  }
});

const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedMimeTypes = [
    'image/jpeg',
    'image/png', 
    'image/gif',
    'image/webp',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'text/plain'
  ];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('ประเภทไฟล์ไม่ได้รับอนุญาต'));
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

app.use('/uploads', express.static(UPLOAD_DIR));

app.post('/upload', upload.single('file'), (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'ไม่พบไฟล์ที่อัพโหลด'
      });
    }

    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const fullPath = `${baseUrl}/uploads/${req.file.filename}`;

    const response = {
      full_path: fullPath,
      mimetype: req.file.mimetype,
      name: req.file.filename,
      original_name: req.file.originalname,
      path: `/uploads/${req.file.filename}`,
      size: req.file.size
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'เกิดข้อผิดพลาดในการอัพโหลดไฟล์',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

app.post('/upload-multiple', upload.array('files', 10), (req: Request, res: Response) => {
  try {
    const files = req.files as Express.Multer.File[];
    
    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'ไม่พบไฟล์ที่อัพโหลด'
      });
    }

    const baseUrl = `${req.protocol}://${req.get('host')}`;
    
    const fileData = files.map(file => ({
      full_path: `${baseUrl}/uploads/${file.filename}`,
      mimetype: file.mimetype,
      name: file.filename,
      original_name: file.originalname,
      path: `/uploads/${file.filename}`,
      size: file.size
    }));

    const response = fileData;

    res.json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'เกิดข้อผิดพลาดในการอัพโหลดไฟล์',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Pi Storage API',
    endpoints: {
      'POST /upload': 'อัพโหลดไฟล์เดี่ยว (field: file)',
      'POST /upload-multiple': 'อัพโหลดหลายไฟล์ (field: files)',
      'GET /uploads/:filename': 'ดูไฟล์ที่อัพโหลด'
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📁 Upload directory: ${UPLOAD_DIR}`);
});