import os
from docxtpl import DocxTemplate
from datetime import datetime
import re

class DocGenerator:
    def __init__(self, template_path, output_dir):
        self.template_path = template_path
        self.output_dir = output_dir
        
        if not os.path.exists(self.output_dir):
            os.makedirs(self.output_dir)

    def extract_placeholders(self):
        """Extract placeholders like {{ variable }} from the template"""
        try:
            doc = DocxTemplate(self.template_path)
            xml = doc.get_xml()
            # Simple regex to find {{ variable }} pattern
            # Note: This is a basic extraction, might not cover complex Jinja2 tags
            placeholders = set(re.findall(r'\{\{\s*(\w+)\s*\}\}', xml))
            return list(placeholders)
        except Exception as e:
            print(f"Error extracting placeholders: {e}")
            return []

    def process(self, context, filename_key='nama'):
        """
        context: Dictionary data (satu baris data)
        filename_key: Key dalam data yang akan dipakai jadi nama file
        """
        try:
            doc = DocxTemplate(self.template_path)
            
            # Inject Global Helper (misal tanggal cetak otomatis)
            context['tgl_cetak'] = datetime.now().strftime("%d %B %Y")
            
            # RENDER
            doc.render(context)
            
            # Tentukan nama file output
            # Menggunakan .get() agar tidak error jika key tidak ada
            nama_file_clean = str(context.get(filename_key, 'document')).replace('/', '_').strip()
            output_path = os.path.join(self.output_dir, f"{nama_file_clean}.docx")
            
            doc.save(output_path)
            return True, output_path
            
        except Exception as e:
            return False, str(e)

    def process_batch(self, data_list, filename_key='nama'):
        """Memproses banyak data sekaligus"""
        print(f"--- Memulai Generate {len(data_list)} Dokumen ---")
        success_count = 0
        
        for i, data in enumerate(data_list):
            status, result = self.process(data, filename_key)
            if status:
                print(f"[✓] ({i+1}/{len(data_list)}) Berhasil: {result}")
                success_count += 1
            else:
                print(f"[X] ({i+1}/{len(data_list)}) Gagal: {result}")
                
        print(f"--- Selesai. Sukses: {success_count}, Gagal: {len(data_list) - success_count} ---")