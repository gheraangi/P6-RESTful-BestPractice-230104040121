# Praktikum 6 - RESTful API Best Practices (Express)

## 📘 Deskripsi
Menerapkan 7 Prinsip RESTful API menggunakan Express.js dengan fitur:
- CRUD lengkap (GET, POST, PUT, PATCH, DELETE)
- Validasi input dengan middleware
- Global Error Handler
- Logging (morgan)
- Health Check endpoint
- Struktur modular (routes, data, middleware, utils)

---

## 📍 Daftar Endpoint

| Method | Endpoint | Deskripsi | Status |
|--------|-----------|------------|--------|
| GET | `/api/products` | Ambil semua produk | 200 |
| GET | `/api/products/:id` | Ambil produk berdasarkan ID | 200 / 404 |
| POST | `/api/products` | Tambah produk baru | 201 / 400 |
| PUT | `/api/products/:id` | Update penuh produk | 200 / 400 / 404 |
| PATCH | `/api/products/:id` | Update sebagian produk | 200 / 404 |
| DELETE | `/api/products/:id` | Hapus produk | 200 / 404 |
| GET | `/api/products/crash/test` | Uji error handler | 500 |
| GET | `/api/health` | Health check API | 200 |

---

## ⚙️ 7 Prinsip RESTful yang Diterapkan
1. **Resource-Oriented URI** — `/api/products` (kata benda jamak)
2. **Proper HTTP Methods** — GET, POST, PUT, PATCH, DELETE
3. **Stateless Communication** — setiap request independen
4. **Consistent HTTP Status Codes** — 200, 201, 400, 404, 500
5. **Content Negotiation (JSON)** — semua response dalam format JSON
6. **Validation & Error Handling** — middleware validasi + global error handler
7. **Discoverability** — endpoint mudah ditebak + `/api/health` + dokumentasi

---

## 🧩 Kesimpulan
Praktikum ini memperlihatkan penerapan RESTful API dengan desain modular, validasi input, dan penanganan error yang baik. Server tetap stabil walaupun terjadi kesalahan karena adanya middleware `errorHandler`, serta mudah dipantau melalui `morgan`.
