# SPK Generator (Credit Agreement Builder)

Aplikasi berbasis Python untuk membuat dokumen Surat Perjanjian Kredit (SPK) secara massal dan otomatis. Aplikasi ini mengisi template Microsoft Word (`.docx`) menggunakan data yang bersumber dari file Excel atau API Endpoint.

## Fitur

* **Multi-Source:** Mendukung input data dari file Excel (`.xlsx`) atau JSON API.
* **Docx Templating:** Menggunakan `docxtpl` (Jinja2 syntax) sehingga template surat mudah diedit langsung di Microsoft Word tanpa coding.
* **Auto Formatting:** Otomatis mengubah angka menjadi format mata uang (opsional dalam kode).
* **Batch Processing:** Dapat memproses ratusan data nasabah dalam sekali jalan.

## Struktur Project

```text
spk-generator/
├── main.py                # Script utama aplikasi
├── template_kredit.docx   # File master template Word
├── data_nasabah.xlsx      # (Opsional) Sumber data Excel
├── requirements.txt       # Daftar library yang dibutuhkan
├── hasil_generate/        # Folder output dokumen (Otomatis dibuat)
└── README.md              # Dokumentasi ini