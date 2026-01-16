const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export interface TemplateResponse {
  id: string;
  name: string;
  filename: string;
  path: string;
  placeholders: string[];
}

export interface GenerateResponse {
  job_id: string;
  status: string;
  message: string;
  output_dir: string;
}

export interface PreviewResponse {
  html: string;
  messages: string[];
}

export interface JobResponse {
  job_id: string;
  status: string;
  document_count: number;
  created_at: string;
}

export const api = {
  uploadTemplate: async (file: File, name: string): Promise<TemplateResponse> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("name", name);
    
    const response = await fetch(`${API_URL}/templates/`, {
      method: "POST",
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error("Failed to upload template");
    }
    
    return response.json();
  },

  generateDocuments: async (templateFilename: string, dataFile: File): Promise<GenerateResponse> => {
    const formData = new FormData();
    formData.append("template_filename", templateFilename);
    formData.append("data_file", dataFile);
    
    const response = await fetch(`${API_URL}/documents/generate`, {
      method: "POST",
      body: formData,
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Failed to generate documents");
    }
    
    return response.json();
  },

  previewDocument: async (templateFilename: string, data: Record<string, any>): Promise<PreviewResponse> => {
    const formData = new FormData();
    formData.append("template_filename", templateFilename);
    formData.append("data", JSON.stringify(data));
    
    const response = await fetch(`${API_URL}/documents/preview`, {
      method: "POST",
      body: formData,
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Failed to generate preview");
    }
    
    return response.json();
  },

  listJobs: async (): Promise<JobResponse[]> => {
    const response = await fetch(`${API_URL}/documents/jobs`);
    if (!response.ok) {
        throw new Error("Failed to fetch jobs");
    }
    return response.json();
  },

  getDownloadUrl: (jobId: string) => {
      return `${API_URL}/documents/jobs/${jobId}/download`;
  }
};
