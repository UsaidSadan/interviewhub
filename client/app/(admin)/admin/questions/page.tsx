"use client";

import { useState } from "react";
import { useAdminQuestions, useDeleteQuestion } from "@/hooks/useAdmin";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Search, Plus, Trash2, Edit } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDebounce } from "@/hooks/useDebounce";

export default function AdminQuestionsPage() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  
  const { data, isLoading } = useAdminQuestions({ page: 1, limit: 50, search: debouncedSearch });
  const { mutate: deleteQuestion, isPending: isDeleting } = useDeleteQuestion();

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this question?")) {
      deleteQuestion(id);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Questions Management</h1>
          <p className="text-muted-foreground mt-2">Manage interview questions and their metadata.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> Add Question
        </Button>
      </div>

      <div className="flex items-center gap-4 bg-card/50 p-4 rounded-xl border border-border/40">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search questions..." 
            className="pl-9 bg-background"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-card/50 rounded-xl border border-border/40 overflow-hidden">
        {isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead>Title</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead>Topic</TableHead>
                <TableHead>Company</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.data.map((question) => (
                <TableRow key={question._id}>
                  <TableCell className="font-medium max-w-[300px] truncate">
                    {question.title}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                      question.difficulty === "Easy" ? "text-green-500 border-green-500/20 bg-green-500/10" :
                      question.difficulty === "Medium" ? "text-orange-500 border-orange-500/20 bg-orange-500/10" :
                      "text-red-500 border-red-500/20 bg-red-500/10"
                    }>
                      {question.difficulty}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {question.topic}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {(question.company as any)?.name || "General"}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" disabled>
                        <Edit className="w-4 h-4 text-muted-foreground" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDelete(question._id)}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {data?.data.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No questions found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
