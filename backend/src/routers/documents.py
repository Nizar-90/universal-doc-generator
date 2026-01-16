from fastapi import APIRouter, UploadFile, File, Form, HTTPException, BackgroundTasks
from typing import List, Optional
import shutil
import os
import uuid
import glob
from datetime import datetime
from src.engine import DocGenerator
from src.data_loader import DataLoader

router = APIRouter(
    prefix="/api/documents",
    tags=["documents"]
)

TEMPLATE_DIR = "backend/templates"
OUTPUT_BASE_DIR = "backend/output"
UPLOAD_DATA_DIR = "backend/data"

for d in [OUTPUT_BASE_DIR, UPLOAD_DATA_DIR]:
    if not os.path.exists(d):
        os.makedirs(d)

def process_documents_task(job_id: str, template_path: str, data: List[dict], output_dir: str):
    """Background task to process documents"""
    generator = DocGenerator(template_path, output_dir)
    results = []
    
    # Simple filename key detection (first key that has 'nama' or 'name', or just first key)
    filename_key = 'nama'
    if data and data[0]:
        keys = data[0].keys()
        for k in keys:
            if 'nama' in k.lower() or 'name' in k.lower():
                filename_key = k
                break
        else:
            filename_key = list(keys)[0]

    for i, item in enumerate(data):
        success, result_path = generator.process(item, filename_key)
        results.append({
            "index": i,
            "success": success,
            "result": result_path if success else str(result_path)
        })
    
    # In a real app, we would update the job status in DB here
    print(f"Job {job_id} completed. Generated {len(results)} documents.")

@router.post("/generate")
async def generate_document(
    template_filename: str = Form(...), # expecting the filename saved on server
    data_file: UploadFile = File(...),
    background_tasks: BackgroundTasks = None
):
    """
    Generate documents from a template and data source.
    """
    # 1. Verify Template
    template_path = os.path.join(TEMPLATE_DIR, template_filename)
    if not os.path.exists(template_path):
        raise HTTPException(status_code=404, detail="Template not found")
        
    # 2. Save Data File
    job_id = str(uuid.uuid4())
    data_filename = f"{job_id}_{data_file.filename}"
    data_path = os.path.join(UPLOAD_DATA_DIR, data_filename)
    
    with open(data_path, "wb") as buffer:
        content = await data_file.read()
        buffer.write(content)
        
    # 3. Load Data
    data = []
    if data_filename.endswith('.xlsx') or data_filename.endswith('.xls'):
        data = DataLoader.from_excel(data_path)
    elif data_filename.endswith('.json'):
        data = DataLoader.from_json_file(data_path)
    else:
         raise HTTPException(status_code=400, detail="Unsupported data format")
         
    if not data:
        raise HTTPException(status_code=400, detail="No data found in file")

    # 4. Start Processing
    job_output_dir = os.path.join(OUTPUT_BASE_DIR, job_id)
    background_tasks.add_task(process_documents_task, job_id, template_path, data, job_output_dir)
    
    return {
        "job_id": job_id,
        "status": "queued",
        "message": f"Started generating {len(data)} documents",
        "output_dir": job_output_dir
    }

@router.post("/preview")
async def preview_document(
    template_filename: str = Form(...),
    data: str = Form(...) # JSON string
):
    """
    Generate a single preview document (HTML or PDF)
    """
    import json
    import mammoth
    
    try:
        context = json.loads(data)
    except:
        raise HTTPException(status_code=400, detail="Invalid JSON data")
        
    template_path = os.path.join(TEMPLATE_DIR, template_filename)
    if not os.path.exists(template_path):
        raise HTTPException(status_code=404, detail="Template not found")
        
    # Generate temporary DOCX
    temp_preview_dir = os.path.join(OUTPUT_BASE_DIR, "previews")
    if not os.path.exists(temp_preview_dir):
        os.makedirs(temp_preview_dir)
        
    generator = DocGenerator(template_path, temp_preview_dir)
    success, docx_path = generator.process(context, "preview")
    
    if not success:
        raise HTTPException(status_code=500, detail=str(docx_path))
        
    # Convert DOCX to HTML for web preview using Mammoth
    with open(docx_path, "rb") as docx_file:
        result = mammoth.convert_to_html(docx_file)
        html = result.value
        messages = result.messages
        
    # Cleanup temp file
    try:
        os.remove(docx_path)
    except:
        pass
        
    return {
        "html": html,
        "messages": [m.message for m in messages]
    }

@router.get("/jobs")
async def list_jobs():
    """List all processing jobs and their results"""
    jobs = []
    if os.path.exists(OUTPUT_BASE_DIR):
        # Get all subdirectories in output folder
        job_dirs = [d for d in os.listdir(OUTPUT_BASE_DIR) 
                   if os.path.isdir(os.path.join(OUTPUT_BASE_DIR, d)) and d != "previews"]
        
        for job_id in job_dirs:
            job_path = os.path.join(OUTPUT_BASE_DIR, job_id)
            # Count files
            files = glob.glob(os.path.join(job_path, "*.docx"))
            jobs.append({
                "job_id": job_id,
                "status": "completed", # Simplify for now
                "document_count": len(files),
                "created_at": datetime.fromtimestamp(os.path.getctime(job_path)).isoformat()
            })
            
    # Sort by date desc
    jobs.sort(key=lambda x: x['created_at'], reverse=True)
    return jobs

@router.get("/jobs/{job_id}/download")
async def download_job_result(job_id: str):
    """Download all documents in a job as ZIP"""
    job_dir = os.path.join(OUTPUT_BASE_DIR, job_id)
    if not os.path.exists(job_dir):
        raise HTTPException(status_code=404, detail="Job not found")
        
    # Create ZIP
    zip_filename = f"job_{job_id}"
    shutil.make_archive(os.path.join(OUTPUT_BASE_DIR, zip_filename), 'zip', job_dir)
    
    zip_path = os.path.join(OUTPUT_BASE_DIR, f"{zip_filename}.zip")
    
    from fastapi.responses import FileResponse
    return FileResponse(
        path=zip_path, 
        filename=f"documents_{job_id[:8]}.zip",
        media_type='application/zip'
    )
