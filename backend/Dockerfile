# Gunakan image full (bukan slim) untuk menghindari perlu install build-essential manual
# Ini membantu menghindari error AppArmor pada 'apt-get' di environment LXC/Proxmox
FROM python:3.11

WORKDIR /app

# Copy requirements first
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the application
COPY . .

# Create necessary directories explicitly
RUN mkdir -p backend/templates backend/output backend/data

# Expose port
EXPOSE 8000

# Run application
CMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
