import pandas as pd
import requests
import json

class DataLoader:
    @staticmethod
    def from_excel(file_path):
        """Membaca Excel dan return list of dict"""
        try:
            df = pd.read_excel(file_path)
            # Mengisi nilai NaN/kosong dengan string kosong agar tidak error di template
            df = df.fillna('') 
            return df.to_dict(orient='records')
        except Exception as e:
            print(f"[Error] Gagal baca Excel: {e}")
            return []

    @staticmethod
    def from_api(url, payload=None):
        """Membaca API dan return list of dict"""
        try:
            # Bisa disesuaikan method POST/GET nya
            if payload:
                response = requests.post(url, json=payload)
            else:
                response = requests.get(url)
            
            if response.status_code == 200:
                data = response.json()
                # Handle jika data dibungkus key tertentu, misal { "data": [...] }
                if isinstance(data, dict) and 'data' in data:
                    return data['data']
                return data if isinstance(data, list) else [data]
            else:
                print(f"[Error] API Status: {response.status_code}")
                return []
        except Exception as e:
            print(f"[Error] Gagal fetch API: {e}")
            return []
            
    @staticmethod
    def from_json_file(file_path):
        """Membaca file JSON lokal"""
        try:
            with open(file_path, 'r') as f:
                return json.load(f)
        except Exception as e:
            print(f"[Error] Gagal baca JSON file: {e}")
            return []