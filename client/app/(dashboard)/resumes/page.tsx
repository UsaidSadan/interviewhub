"use client";

import { useCallback } from "react";
import { useResumes, useUploadResume, useDeleteResume } from "@/hooks/useResumes";
import { useDropzone } from "react-dropzone";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FileText, UploadCloud, Trash2, Download, Eye, Loader2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";

export default function ResumesPage() {
  const { data: resumes, isLoading } = useResumes();
  const { mutate: uploadResume, isPending: isUploading } = useUploadResume();
  const { mutate: deleteResume, isPending: isDeleting } = useDeleteResume();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      uploadResume(acceptedFiles[0]);
    }
  }, [uploadResume]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: false,
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Resume Manager</h1>
        <p className="text-muted-foreground mt-2">
          Upload and manage your resume versions for different interviews.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Upload Zone */}
        <Card className="md:col-span-1 shadow-sm">
          <CardHeader>
            <CardTitle>Upload Resume</CardTitle>
            <CardDescription>Upload a PDF or DOCX (Max 5MB).</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
                isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50"
              } ${isUploading ? "opacity-50 pointer-events-none" : ""}`}
            >
              <input {...getInputProps()} />
              {isUploading ? (
                <div className="flex flex-col items-center">
                  <Loader2 className="h-10 w-10 text-primary animate-spin mb-4" />
                  <p className="text-sm font-medium">Uploading...</p>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <UploadCloud className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-sm font-medium">
                    {isDragActive ? "Drop file here" : "Drag & drop file here"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">or click to browse</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* History Table */}
        <Card className="md:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Version History</CardTitle>
            <CardDescription>Your recently uploaded resumes.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-12 bg-muted animate-pulse rounded-md" />
                ))}
              </div>
            ) : !resumes || resumes.length === 0 ? (
              <div className="text-center py-12 border rounded-lg border-dashed">
                <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="text-sm font-medium">No resumes found</p>
                <p className="text-xs text-muted-foreground mt-1">Upload your first resume to see it here.</p>
              </div>
            ) : (
              <div className="border rounded-md overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>File Name</TableHead>
                      <TableHead>Version</TableHead>
                      <TableHead>Uploaded</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {resumes.map((resume, index) => (
                      <TableRow key={resume._id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-primary" />
                            <span className="line-clamp-1" title={resume.originalName}>
                              {resume.originalName}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={index === 0 ? "default" : "secondary"}>
                            v{resume.version}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {formatDistanceToNow(new Date(resume.uploadedAt), { addSuffix: true })}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            {/* @ts-ignore */}
                            <Button variant="ghost" size="icon" asChild>
                              <a href={resume.fileUrl} target="_blank" rel="noreferrer" title="Preview">
                                <Eye className="h-4 w-4 text-muted-foreground" />
                              </a>
                            </Button>
                            {/* @ts-ignore */}
                            <Button variant="ghost" size="icon" asChild>
                              <a href={resume.fileUrl} download title="Download">
                                <Download className="h-4 w-4 text-muted-foreground" />
                              </a>
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => {
                                if (confirm("Are you sure you want to delete this resume?")) {
                                  deleteResume(resume._id);
                                }
                              }}
                              disabled={isDeleting}
                            >
                              <Trash2 className="h-4 w-4 text-destructive opacity-70 hover:opacity-100" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
