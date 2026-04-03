import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { UploadCloud, FileText, CheckCircle } from "lucide-react";

export default function JobUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl">
      <div>
        <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
          Create New Job
        </h1>
        <p className="text-muted-foreground mt-1">
          Define the job requirements to match candidates against.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Job Details</CardTitle>
              <CardDescription>Fill in the required information for the open position.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Job Title</label>
                    <Input placeholder="e.g. Senior Frontend Engineer" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Department</label>
                    <Input placeholder="e.g. Engineering" required />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Experience Required (Years)</label>
                    <Input type="number" min="0" placeholder="3" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Location</label>
                    <Input placeholder="Remote / New York" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Job Description</label>
                  <textarea 
                    className="flex min-h-[150px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    placeholder="Enter the full job description or paste it here..."
                  ></textarea>
                </div>

                <Button 
                  type="submit" 
                  disabled={isUploading || success}
                  className="w-full bg-gradient-to-r from-primary to-purple-600 shadow-lg shadow-primary/25"
                >
                  {isUploading ? "Saving..." : success ? "Job Created Successfully!" : "Save Job Description"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-base">Upload JD File</CardTitle>
              <CardDescription>Alternatively, upoad a PDF/DOCX of the JD.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud className="text-primary" />
                </div>
                <h3 className="font-medium mb-1">Click or drag file</h3>
                <p className="text-xs text-muted-foreground">PDF, DOCX up to 5MB</p>
              </div>
            </CardContent>
          </Card>

          {success && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-start gap-3 animate-in fade-in slide-in-from-bottom-4">
              <CheckCircle className="text-emerald-500 mt-0.5" size={20} />
              <div>
                <h4 className="font-medium text-emerald-500 text-sm">Job Saved to Database</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  You can now upload resumes for this specific role.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
