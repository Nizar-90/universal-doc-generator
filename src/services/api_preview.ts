export interface PreviewResponse {
  html: string;
  messages: string[];
}

// Add to api object
  previewDocument: async (templateFilename: string, data: Record<string, any>): Promise<PreviewResponse> => {
    const formData = new FormData();
    formData.append("template_filename", templateFilename);
    formData.append("data", JSON.stringify(data));
    
    const response = await fetch(`${API_URL}/documents/preview`, {
      method: "POST",
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error("Failed to generate preview");
    }
    
    return response.json();
  },
