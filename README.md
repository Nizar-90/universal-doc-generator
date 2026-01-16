# Universal Doc Generator

Platform modern untuk mengotomatisasi pembuatan dokumen massal (SPK, Ijazah, Sertifikat, Invoice) dengan mudah. Menggabungkan template DOCX dengan data dari Excel/API.

![Dashboard Preview](public/dashboard-preview.png)

## 🚀 Fitur Utama

- **Document Generator**: Upload template DOCX dan data Excel, sistem akan menggabungkannya secara otomatis.
- **Real-time Preview**: Lihat hasil dokumen sebelum di-generate secara massal.
- **Batch Processing**: Generate ratusan dokumen dalam hitungan detik.
- **Management History**: Lacak dan download kembali dokumen yang pernah dibuat.
- **Modern UI**: Antarmuka yang bersih, responsif, dan mudah digunakan.

## 🛠️ Teknologi

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Shadcn UI
- **Backend**: Python (FastAPI), Python-docx, Docxtpl, Pandas
- **Database**: Supabase (PostgreSQL) - *Optional untuk versi MVP*
- **Processing**: Background Tasks untuk performa tinggi

## 📦 Cara Install & Menjalankan

### Prasyarat
- Node.js (v16+)
- Python (v3.10+)

### 1. Setup Backend
```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

pip install -r requirements.txt
python -m uvicorn main:app --reload
```
Backend akan berjalan di `http://localhost:8000`

### 2. Setup Frontend
Buka terminal baru:
```bash
npm install
npm run dev
```
Frontend akan berjalan di `http://localhost:5173`

## 📝 Cara Penggunaan

1. **Siapkan Template**: Buat file Word (.docx) dan gunakan format `{{ nama_variabel }}` untuk bagian yang ingin diubah.
   - Contoh: `Kepada Yth. {{ nama }}, Tagihan Anda sebesar {{ nominal }}`.
2. **Siapkan Data**: Buat file Excel (.xlsx) dengan header kolom yang sesuai dengan nama variabel di template.
   - Kolom A: `nama`, Kolom B: `nominal`.
3. **Upload**: Buka menu **Generator**, upload template DOCX Anda.
4. **Preview**: Upload file Excel, lalu klik tombol **Preview** untuk memastikan hasilnya sesuai.
5. **Generate**: Klik **Start Generation**. Tunggu proses selesai.
6. **Download**: Pergi ke menu **My Documents** untuk mendownload hasil dalam bentuk ZIP.

## 🤝 Kontribusi

Project ini bersifat open-source. Silakan buat Pull Request untuk fitur baru atau perbaikan bug.

## 📄 Lisensi

MIT License
