from src.data_loader import DataLoader
from src.engine import DocGenerator
import os

def run_generator_spk():
    print("\n=== MODE: GENERATOR SPK ===")
    # 1. Tentukan Template & Output
    tpl = 'templates/template_spk.docx'
    out = 'output/spk_kredit'
    
    choice = input("Gunakan data dari (1) Excel lokal atau (2) API atau (3) JSON file? (1/2/3): ")
    # 2. Ambil Data
    if choice == '1':
        data = DataLoader.from_excel('data/data.xlsx')
    elif choice == '2':
        data = DataLoader.from_api('https://api.bank.com/nasabah')
    elif choice == '3':
        data = {
            "nomor_kontrak": "SPK/2025/001",
            "tanggal_hari_ini": "23 Desember 2025",
            "nama_koperasi": "KSP Maju Bersama",
            "alamat_koperasi": "Jl. Sudirman No. 45, Jakarta",
            "nama_nasabah": "Budi Santoso",
            "nik_nasabah": "3201123456780001",
            "pekerjaan": "Programmer",
            "alamat_nasabah": "Jl. Kebon Jeruk No. 12",
            "nominal_pinjaman": "50.000.000",
            "terbilang_rupiah": "Lima Puluh Juta Rupiah",
            "tenor": "24",
            "nominal_angsuran": "2.500.000",
            "tanggal_jatuh_tempo": "10",
            "kota_pembuatan": "Jakarta",
            "tanggal_cetak": "23 Desember 2025",
            "pimpinan_cabang": "Drs. Hartono"
        }
    else:
        print("Pilihan tidak valid.")
        return

    # 3. Eksekusi
    engine = DocGenerator(tpl, out)
    if isinstance(data, list):
        engine.process_batch(data, filename_key='nama_nasabah')
    else:
        engine.process(data, filename_key='nama_nasabah')

def run_generator_ijazah():
    print("\n=== MODE: GENERATOR IJAZAH ===")
    # 1. Tentukan Template & Output
    tpl = 'templates/template_ijazah.docx'
    out = 'output/ijazah_2025'
    
    # 2. Ambil Data
    # Contoh data API (Mocking)
    # data = DataLoader.from_api('https://api.sekolah.id/lulusan')
    
    choice = input("Gunakan data dari (1) Excel lokal atau (2) API atau (3) JSON file? (1/2/3): ")
    # 2. Ambil Data
    if choice == '1':
        data = DataLoader.from_excel('data/data.xlsx')
    elif choice == '2':
        data = DataLoader.from_api('https://api.bank.com/nasabah')
    elif choice == '3':
        data = DataLoader.from_json_file('data/data.json')
    else:
        print("Pilihan tidak valid.")
        return
    
    # 3. Eksekusi
    engine = DocGenerator(tpl, out)
    engine.process_batch(data, filename_key='nama')

if __name__ == "__main__":
    print("Universal Document Generator")
    print("1. Surat Perjanjian Kredit")
    print("2. Ijazah / Sertifikat")
    
    choice = input("Pilih template (1/2): ")
    
    if choice == '1':
        # Pastikan file template dan excel dummy ada sebelum run
        if os.path.exists('templates/template_spk.docx'):
            run_generator_spk()
        else:
            print("Error: template/template_spk.docx belum ada.")
            
    elif choice == '2':
        run_generator_ijazah()
    else:
        print("Pilihan tidak tersedia.")