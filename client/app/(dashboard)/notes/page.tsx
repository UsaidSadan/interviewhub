"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useNotes, useCreateNote, useUpdateNote, useDeleteNote } from "@/hooks/useNotes";
import { useDebounce } from "@/hooks/useDebounce";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Plus, FileText, Pin, PinOff, Clock, Trash2 } from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";

export default function NotesPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const { data, isLoading } = useNotes({ page: 1, limit: 20, search: debouncedSearch });
  const { mutate: createNote, isPending: isCreating } = useCreateNote();
  const { mutate: updateNote } = useUpdateNote();
  const { mutate: deleteNote } = useDeleteNote();

  const handleCreateNew = () => {
    createNote({ title: "Untitled Note" }, {
      onSuccess: (newNote) => {
        router.push(`/notes/${newNote._id}`);
      }
    });
  };

  const togglePin = (e: React.MouseEvent, id: string, currentlyPinned: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    updateNote({ id, data: { pinned: !currentlyPinned } });
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this note?")) {
      deleteNote(id);
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } as any }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Personal Notes</h1>
          <p className="text-muted-foreground mt-2">
            Keep track of interview insights, study materials, and company research.
          </p>
        </div>
        
        <Button onClick={handleCreateNew} disabled={isCreating}>
          <Plus className="w-4 h-4 mr-2" />
          New Note
        </Button>
      </div>

      <div className="relative w-full md:w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search notes or tags..." 
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-8">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-40 rounded-xl" />
          ))}
        </div>
      ) : data?.data.length === 0 ? (
        <div className="text-center py-24 border border-dashed border-border/50 rounded-2xl bg-card/20 flex flex-col items-center justify-center mt-8 backdrop-blur-sm">
          <div className="w-12 h-12 bg-muted/50 rounded-xl flex items-center justify-center mb-5 border border-border/40">
            <FileText className="w-6 h-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold tracking-tight">No notes found</h3>
          <p className="text-muted-foreground mt-1 max-w-sm mx-auto">
            {search ? "No notes match your search criteria." : "Create your first note to start organizing your thoughts."}
          </p>
          {!search && (
            <Button onClick={handleCreateNew} disabled={isCreating} className="mt-6">
              Create Note
            </Button>
          )}
        </div>
      ) : (
        <motion.div variants={container} initial="hidden" animate="show" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-8">
          {data?.data.map((note) => (
            <motion.div variants={item} key={note._id}>
            <Link href={`/notes/${note._id}`}>
              <Card className="h-full border-border/40 bg-card/40 backdrop-blur-sm hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col group relative">
                <CardHeader className="pb-3 flex-1">
                  <div className="flex justify-between items-start gap-2">
                    <CardTitle className="text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                      {note.title}
                    </CardTitle>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={(e) => togglePin(e, note._id, note.pinned)}
                        className={`p-1.5 rounded-md hover:bg-muted transition-colors ${note.pinned ? "text-primary" : "text-muted-foreground opacity-0 group-hover:opacity-100"}`}
                        title={note.pinned ? "Unpin" : "Pin"}
                      >
                        {note.pinned ? <Pin className="w-4 h-4 fill-primary" /> : <Pin className="w-4 h-4" />}
                      </button>
                      <button 
                        onClick={(e) => handleDelete(e, note._id)}
                        className="p-1.5 rounded-md hover:bg-destructive/10 hover:text-destructive text-muted-foreground opacity-0 group-hover:opacity-100 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <CardDescription className="flex items-center gap-1.5 mt-2 text-xs">
                    <Clock className="w-3 h-3" />
                    Edited {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                    {note.content || "Empty note"}
                  </p>
                  
                  {note.tags && note.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {note.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-[10px] font-normal px-1.5 py-0">
                          {tag}
                        </Badge>
                      ))}
                      {note.tags.length > 3 && (
                        <Badge variant="secondary" className="text-[10px] font-normal px-1.5 py-0">
                          +{note.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
