import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Upload, FileType, Check, ArrowRight, Loader2, Files, FileText } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { api, TemplateResponse } from "@/services/api";

export default function DocumentGenerator() {
  const [step, setStep] = useState(1);
  const { toast } = useToast();
  
  // State
  const [isLoading, setIsLoading] = useState(false);
  const [template, setTemplate] = useState<TemplateResponse | null>(null);
  const [dataFile, setDataFile] = useState<File | null>(null);
  
  const handleTemplateUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setIsLoading(true);
      try {
        const response = await api.uploadTemplate(file, file.name);
        setTemplate(response);
        toast({
          title: "Template Uploaded",
          description: `Successfully uploaded ${file.name}`,
        });
        setStep(2);
      } catch (error: any) {
        toast({
          title: "Upload Failed",
          description: error.message,
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleDataUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setDataFile(e.target.files[0]);
      setStep(3);
    }
  };

  const handleGenerate = async () => {
    if (!template || !dataFile) return;
    
    setIsLoading(true);
    try {
      const response = await api.generateDocuments(template.filename, dataFile);
      toast({
        title: "Generation Started",
        description: response.message,
      });
      // Here you could redirect to a status page or show a success message
    } catch (error: any) {
      toast({
        title: "Generation Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  
  const handlePreview = async () => {
    if (!template) return;
    
    setIsLoading(true);
    try {
        // Mock data for preview (should come from manual entry or first row of excel)
        const mockData = template.placeholders.reduce((acc, curr) => {
            acc[curr] = `[${curr}]`;
            return acc;
        }, {} as Record<string, any>);
        
        const response = await api.previewDocument(template.filename, mockData);
        setPreviewHtml(response.html);
    } catch (error: any) {
        toast({
            title: "Preview Failed",
            description: error.message,
            variant: "destructive",
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Document Generator</h1>
          <p className="text-muted-foreground">Create new documents from templates.</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 
              ${step >= s ? 'bg-primary border-primary text-white' : 'border-gray-300 text-gray-400'}`}>
              {step > s ? <Check className="w-4 h-4" /> : s}
            </div>
            {s < 3 && <div className={`w-12 h-1 mx-2 ${step > s ? 'bg-primary' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      <div className="grid gap-6">
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Select Template</CardTitle>
              <CardDescription>Upload a DOCX template to start.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
                {isLoading ? (
                   <div className="flex flex-col items-center">
                     <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                     <p>Uploading template...</p>
                   </div>
                ) : (
                  <>
                    <input 
                      type="file" 
                      accept=".docx" 
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={handleTemplateUpload}
                    />
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">Drop your template here</h3>
                    <p className="text-sm text-gray-500 mt-2">or click to browse (DOCX only)</p>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {step === 2 && template && (
          <Card>
            <CardHeader>
              <CardTitle>Configure Data Source</CardTitle>
              <CardDescription>Input data manually or upload an Excel file.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="bg-blue-50 p-4 rounded-lg flex items-start gap-3">
                  <FileType className="w-6 h-6 text-blue-600 mt-1" />
                  <div className="flex-1">
                    <p className="font-medium text-blue-900">Selected Template: {template.name}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {template.placeholders.map((p) => (
                            <Badge key={p} variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                                {`{{${p}}}`}
                            </Badge>
                        ))}
                        {template.placeholders.length === 0 && (
                            <span className="text-sm text-blue-700">No placeholders detected</span>
                        )}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setStep(1)}>Change</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer relative">
                    <input 
                      type="file" 
                      accept=".xlsx, .xls" 
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      onChange={handleDataUpload}
                    />
                    <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                      <Files className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="font-medium text-lg">Upload Excel/CSV</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Upload an Excel file containing columns matching the placeholders above.
                    </p>
                  </div>
                  
                  <div className="border rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer opacity-50">
                    <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                      <FileText className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="font-medium text-lg">Manual Entry</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Coming soon...
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 3 && template && dataFile && (
          <Card>
            <CardHeader>
              <CardTitle>Review & Generate</CardTitle>
              <CardDescription>Preview your documents before generation.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border rounded-lg p-4 bg-gray-50">
                  <h4 className="font-medium mb-2">Summary</h4>
                  <ul className="text-sm space-y-2">
                    <li className="flex justify-between">
                      <span className="text-muted-foreground">Template:</span>
                      <span className="font-medium">{template.name}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-muted-foreground">Data Source:</span>
                      <span className="font-medium">{dataFile.name}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-muted-foreground">Size:</span>
                      <span className="font-medium">{(dataFile.size / 1024).toFixed(2)} KB</span>
                    </li>
                  </ul>
                </div>
                
                <div className="flex justify-end gap-3 mt-6">
                  <Button variant="outline" onClick={() => setStep(2)} disabled={isLoading}>Back</Button>
                  <Button variant="secondary" onClick={handlePreview} disabled={isLoading}>
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Preview"}
                  </Button>
                  <Button className="gap-2" onClick={handleGenerate} disabled={isLoading}>
                    {isLoading ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                        </>
                    ) : (
                        <>
                            Start Generation <ArrowRight className="w-4 h-4" />
                        </>
                    )}
                  </Button>
                </div>
                
                {previewHtml && (
                    <div className="mt-8 border rounded-lg p-8 bg-white shadow-sm">
                        <h3 className="text-lg font-medium mb-4">Document Preview</h3>
                        <div 
                            className="prose max-w-none"
                            dangerouslySetInnerHTML={{ __html: previewHtml }} 
                        />
                    </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
