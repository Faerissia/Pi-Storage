# Pi Storage API

File upload API สำหรับ Raspberry Pi storage พัฒนาด้วย Node.js, TypeScript และ Express

## ฟีเจอร์

- ✅ อัพโหลดไฟล์เดี่ยวและหลายไฟล์
- ✅ ป้องกันชื่อไฟล์ซ้ำด้วย timestamp
- ✅ กรองประเภทไฟล์ที่อนุญาต
- ✅ จำกัดขนาดไฟล์ (10MB)
- ✅ CORS support
- ✅ Docker support

## ประเภทไฟล์ที่รองรับ

- รูปภาพ: JPEG, PNG, GIF, WebP
- เอกสาร: PDF, DOC, DOCX, XLS, XLSX, TXT

## การติดตั้งและใช้งาน

### วิธีที่ 1: รันด้วย Node.js

```bash
# ติดตั้ง dependencies
npm install

# พัฒนา (development)
npm run dev

# Build และรัน (production)
npm run build
npm start
```

### วิธีที่ 2: รันด้วย Docker

```bash
# ใช้ Docker Compose (แนะนำ)
docker-compose up --build

# หรือใช้ Docker โดยตรง
docker build -t pi-storage .
docker run -p 3000:3000 -v ./uploads:/app/uploads pi-storage
```

## API Endpoints

### GET /
ดูข้อมูล API และ endpoints ที่มี

### POST /upload
อัพโหลดไฟล์เดี่ยว

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Field: `file`

**Response:**
```json
{
  "full_path": "http://localhost:3000/uploads/photo_1725379200.jpg",
  "mimetype": "image/jpeg",
  "name": "photo_1725379200.jpg",
  "original_name": "photo.jpg",
  "path": "/uploads/photo_1725379200.jpg",
  "size": 1024000
}
```

### POST /upload-multiple
อัพโหลดหลายไฟล์ (สูงสุด 10 ไฟล์)

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Field: `files` (multiple)

**Response:**
```json
[
  {
    "full_path": "http://localhost:3000/uploads/photo1_1725379200.jpg",
    "mimetype": "image/jpeg",
    "name": "photo1_1725379200.jpg",
    "original_name": "photo1.jpg",
    "path": "/uploads/photo1_1725379200.jpg",
    "size": 1024000
  },
  ...
]
```

### GET /uploads/:filename
เข้าถึงไฟล์ที่อัพโหลดแล้ว

## การตั้งชื่อไฟล์

ระบบจะตั้งชื่อไฟล์ใหม่ในรูปแบบ: `ชื่อเดิม_timestamp.นามสกุล`

ตัวอย่าง:
- `photo.jpg` → `photo_1725379200.jpg`
- `document.pdf` → `document_1725379201.pdf`

## โครงสร้างโปรเจค

```
pi-storage/
├── src/
│   └── server.ts          # Main server file
├── uploads/               # อัพโหลดไฟล์ (สร้างอัตโนมัติ)
├── dist/                  # Compiled JavaScript
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── package.json
├── tsconfig.json
└── README.md
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | พอร์ตที่เซิร์ฟเวอร์จะรัน |
| `NODE_ENV` | | สภาพแวดล้อม (development/production) |

## การพัฒนา

```bash
# ติดตั้ง dependencies
npm install

# รันในโหมดพัฒนา (watch mode)
npm run dev

# หรือ
npm run watch

# Build TypeScript
npm run build
```

## ข้อกำหนด

- Node.js 18+
- npm หรือ yarn
- Docker (ถ้าต้องการใช้ Docker)

## License

ISC