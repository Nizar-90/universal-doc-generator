from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import List
import os
import uuid

from src.engine import DocGenerator

router = APIRouter(
    prefix="/api/templates",
    tags=["templates"]
)

UPLOAD_DIR = "backend/templates"
TEMP_OUTPUT_DIR = "backend/output/temp" # Dummy for init

if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

@router.post("/")
async def upload_template(
    file: UploadFile = File(...),
    name: str = Form(...),
    description: str = Form(None)
):
    """
    Upload a new DOCX template.
    """
    if not file.filename.endswith('.docx'):
        raise HTTPException(status_code=400, detail="Only .docx files are allowed")
    
    file_id = str(uuid.uuid4())
    filename = f"{file_id}_{file.filename}"
    file_path = os.path.join(UPLOAD_DIR, filename)
    
    with open(file_path, "wb") as buffer:
        content = await file.read()
        buffer.write(content)
    
    # Extract placeholders
    engine = DocGenerator(file_path, TEMP_OUTPUT_DIR)
    placeholders = engine.extract_placeholders()
        
    return {
        "id": file_id,
        "name": name,
        "filename": file.filename,
        "path": file_path,
        "placeholders": placeholders
    }

@router.get("/")
async def list_templates():
    # In real app, query database
    return []
