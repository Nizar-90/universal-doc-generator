export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  role: 'user' | 'admin';
}

export interface Template {
  id: string;
  name: string;
  description?: string;
  file_path: string;
  category: string;
  created_at: string;
  is_public: boolean;
}

export interface Document {
  id: string;
  name: string;
  status: 'draft' | 'processing' | 'completed' | 'failed';
  created_at: string;
  template_id?: string;
  output_format: 'pdf' | 'docx' | 'xlsx';
  result_url?: string;
}
