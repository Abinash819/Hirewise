import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { UploadCloud, File, X, CheckCircle, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ResumeUpload() {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => Object.assign(file, {
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36).substring(7)
    }));
    setFiles(prev => [...prev, ...newFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    }
  });

  const removeFile = (id) => {
    setFiles(files.filter(f => f.id !== id));
  };

  const handleUpload = () => {
    setUploading(true);
    // Simulate API call
    setTimeout(() => {
      setUploading(false);
      navigate("/analysis");
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl">
      <div>
        <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
          Upload Resumes
        </h1>
        <p className="text-muted-foreground mt-1">
          Bulk upload candidate resumes for automated NLP analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 h-full">
          <Card className={`border-2 border-dashed transition-all duration-300 h-full min-h-[400px] flex flex-col items-center justify-center ${
            isDragActive ? "border-primary bg-primary/5 scale-[1.02]" : "border-white/10 hover:border-primary/50"
          }`} {...getRootProps()}>
            <input {...getInputProps()} />
            <div className="text-center p-8 space-y-4">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 animate-bounce-slow">
                <UploadCloud size={40} className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold">Drag & Drop Resumes here</h3>
              <p className="text-muted-foreground max-w-sm mx-auto">
                Support for PDF, DOCX files. You can drop multiple files at once.
              </p>
              <Button size="lg" className="mt-4 pointer-events-none">
                Browse Files
              </Button>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="h-full max-h-[600px] flex flex-col">
            <CardHeader className="pb-4">
              <CardTitle className="flex justify-between items-center">
                <span>Selected Files</span>
                <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-full">
                  {files.length}
                </span>
              </CardTitle>
              <CardDescription>Review the list before uploading to the engine.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto space-y-3 hide-scrollbar">
              {files.length === 0 ? (
                <div className="text-center py-10 text-muted-foreground flex flex-col items-center">
                  <File size={32} className="opacity-20 mb-2" />
                  <p className="text-sm">No files selected</p>
                </div>
              ) : (
                files.map((file) => (
                  <div key={file.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 group hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="p-2 bg-blue-500/10 text-blue-500 rounded text-sm">
                        {file.name.split('.').pop().toUpperCase()}
                      </div>
                      <div className="truncate text-sm font-medium">
                        {file.name}
                      </div>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(file.id);
                      }}
                      className="text-muted-foreground hover:text-destructive p-1 rounded transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))
              )}
            </CardContent>
            {files.length > 0 && (
              <div className="p-4 border-t border-border mt-auto bg-black/20">
                <Button 
                  className="w-full bg-gradient-to-r from-primary to-purple-600 shadow-lg shadow-primary/25 group" 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUpload();
                  }}
                  disabled={uploading}
                >
                  {uploading ? (
                    <><Loader2 className="mr-2 animate-spin" size={18} /> Processing...</>
                  ) : (
                    <>Upload {files.length} Resumes <CheckCircle size={16} className="ml-2 group-hover:scale-110 transition-transform" /></>
                  )}
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
