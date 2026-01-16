from docx import Document
import pandas as pd
import os

def create_samples():
    # Create Template
    doc = Document()
    doc.add_heading('Surat Perjanjian', 0)
    doc.add_paragraph('Nama: {{ nama }}')
    doc.add_paragraph('Tanggal: {{ tanggal }}')
    doc.add_paragraph('Nominal: {{ nominal }}')
    doc.save('sample_template.docx')
    print("Created sample_template.docx")

    # Create Excel Data
    data = [
        {'nama': 'Budi Santoso', 'tanggal': '15 Januari 2025', 'nominal': 'Rp 5.000.000'},
        {'nama': 'Siti Aminah', 'tanggal': '16 Januari 2025', 'nominal': 'Rp 7.500.000'},
        {'nama': 'Andi Wijaya', 'tanggal': '17 Januari 2025', 'nominal': 'Rp 10.000.000'}
    ]
    df = pd.DataFrame(data)
    df.to_excel('sample_data.xlsx', index=False)
    print("Created sample_data.xlsx")

if __name__ == "__main__":
    create_samples()
