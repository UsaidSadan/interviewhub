"use client";

import { useState, useEffect, useRef, use } from "react";
import { useRouter } from "next/navigation";
import { useNote, useUpdateNote } from "@/hooks/useNotes";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Save, Eye, Edit3, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css"; // A standard highlight theme
import { useDebounce } from "@/hooks/useDebounce";

export default function NoteEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;
  const router = useRouter();
  
  const { data: note, isLoading } = useNote(id);
  const { mutate: updateNote, isPending: isUpdating } = useUpdateNote();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPreview, setIsPreview] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Initial load
  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setHasUnsavedChanges(false);
    }
  }, [note]);

  const debouncedContent = useDebounce(content, 1500);
  const debouncedTitle = useDebounce(title, 1500);
  const isInitialMount = useRef(true);

  // Autosave effect
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    
    if (note && hasUnsavedChanges) {
      if (debouncedTitle !== note.title || debouncedContent !== note.content) {
        handleSave(false);
      }
    }
  }, [debouncedContent, debouncedTitle]);

  const handleContentChange = (val: string) => {
    setContent(val);
    setHasUnsavedChanges(true);
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    setHasUnsavedChanges(true);
  };

  const handleSave = (manual = true) => {
    if (!hasUnsavedChanges) return;
    
    updateNote(
      { id, data: { title, content } },
      {
        onSuccess: () => {
          setHasUnsavedChanges(false);
        }
      }
    );
  };

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!note) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Note not found</h2>
        <Button className="mt-4" onClick={() => router.push("/notes")}>
          Back to Notes
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Editor Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-2 border-b">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.push("/notes")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <Input 
            value={title} 
            onChange={(e) => handleTitleChange(e.target.value)}
            className="text-2xl font-bold border-none shadow-none focus-visible:ring-0 px-2 min-w-[200px] bg-transparent"
            placeholder="Note Title"
          />
        </div>
        
        <div className="flex items-center gap-3">
          {hasUnsavedChanges && !isUpdating && (
            <span className="text-xs text-muted-foreground mr-2">Unsaved changes</span>
          )}
          {isUpdating && (
            <span className="flex items-center text-xs text-muted-foreground mr-2">
              <Loader2 className="w-3 h-3 mr-1 animate-spin" /> Saving...
            </span>
          )}
          
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setIsPreview(!isPreview)}
          >
            {isPreview ? <Edit3 className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
            {isPreview ? "Edit" : "Preview"}
          </Button>
          
          <Button size="sm" onClick={() => handleSave(true)} disabled={!hasUnsavedChanges || isUpdating}>
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
        </div>
      </div>

      {/* Editor / Preview Area */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {isPreview ? (
          <Card className="flex-1 border-none shadow-none bg-transparent overflow-y-auto">
            <CardContent className="prose prose-sm md:prose-base dark:prose-invert max-w-4xl mx-auto py-8">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
              >
                {content || "*Empty note*"}
              </ReactMarkdown>
            </CardContent>
          </Card>
        ) : (
          <Textarea 
            value={content}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleContentChange(e.target.value)}
            placeholder="Write your note here using Markdown..."
            className="flex-1 resize-none border-none shadow-none focus-visible:ring-0 p-4 font-mono text-sm bg-transparent"
          />
        )}
      </div>
    </div>
  );
}
