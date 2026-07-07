"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuestions } from "@/hooks/useQuestions";
import { useBookmarks, useToggleSolve, useToggleBookmark } from "@/hooks/useProgress";
import { useDebounce } from "@/hooks/useDebounce";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, Circle, Bookmark, Building2, Search, ExternalLink } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Question } from "@/types";

function QuestionsList() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Extract initial filters from URL
  const initialPage = parseInt(searchParams.get("page") || "1");
  const initialSearch = searchParams.get("search") || "";
  const initialDifficulty = searchParams.get("difficulty") || "all";
  const initialTopic = searchParams.get("topic") || "all";

  // State
  const [page, setPage] = useState(initialPage);
  const [search, setSearch] = useState(initialSearch);
  const [difficulty, setDifficulty] = useState(initialDifficulty);
  const [topic, setTopic] = useState(initialTopic);

  const debouncedSearch = useDebounce(search, 500);

  // Update URL when filters change
  const updateUrl = (updates: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value && value !== "all") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    router.push(`?${params.toString()}`);
  };

  // Queries
  const { data: questionsData, isLoading } = useQuestions({
    page,
    limit: 15,
    search: debouncedSearch,
    difficulty: difficulty !== "all" ? difficulty : undefined,
    topic: topic !== "all" ? topic : undefined,
  });

  const { data: bookmarks } = useBookmarks();
  
  // Mutations
  const { mutate: toggleSolve } = useToggleSolve();
  const { mutate: toggleBookmark } = useToggleBookmark();

  // Helpers
  const bookmarkedIds = new Set(bookmarks?.map((b) => typeof b.question === 'string' ? b.question : b.question._id));
  
  // Actually, we don't fetch all solved questions globally right now unless we fetch progress. 
  // For the sake of UI, we will rely on progress endpoints if we had them or optimistic UI.
  // Wait, our backend doesn't return user progress inside the /questions list.
  // A production app would join user progress in the list query.
  // For now, we will handle bookmarks from the global bookmarks list.

  const getDifficultyColor = (diff: string) => {
    switch (diff.toLowerCase()) {
      case "easy": return "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20";
      case "medium": return "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20";
      case "hard": return "bg-red-500/10 text-red-500 hover:bg-red-500/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setPage(1);
    updateUrl({ search: val, page: "1" });
  };

  const handleDifficultyChange = (val: string | null) => {
    const newVal = val || "all";
    setDifficulty(newVal);
    setPage(1);
    updateUrl({ difficulty: newVal, page: "1" });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Question Bank</h1>
        <p className="text-muted-foreground mt-2">
          Practice questions from top companies and track your progress.
        </p>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-background p-4 rounded-lg border shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search questions or topics..." 
            className="pl-9"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>

        <Select value={difficulty} onValueChange={handleDifficultyChange}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Difficulties</SelectItem>
            <SelectItem value="Easy">Easy</SelectItem>
            <SelectItem value="Medium">Medium</SelectItem>
            <SelectItem value="Hard">Hard</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Data Table */}
      <div className="border rounded-lg bg-background shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12 text-center">Status</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Difficulty</TableHead>
              <TableHead>Topic</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i} className="animate-pulse">
                  <TableCell><div className="h-4 w-4 bg-muted rounded-full mx-auto" /></TableCell>
                  <TableCell><div className="h-4 w-48 bg-muted rounded" /></TableCell>
                  <TableCell><div className="h-4 w-24 bg-muted rounded" /></TableCell>
                  <TableCell><div className="h-5 w-16 bg-muted rounded-full" /></TableCell>
                  <TableCell><div className="h-5 w-20 bg-muted rounded-full" /></TableCell>
                  <TableCell></TableCell>
                </TableRow>
              ))
            ) : questionsData?.data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-48 text-center bg-card/20 border-dashed border-b-0 backdrop-blur-sm">
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="w-12 h-12 bg-muted/50 rounded-xl flex items-center justify-center mb-4 border border-border/40">
                      <Search className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <span className="font-semibold text-[15px] tracking-tight text-foreground">No questions found</span>
                    <span className="text-sm text-muted-foreground mt-1">Try adjusting your filters to find what you're looking for.</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              questionsData?.data.map((q: Question) => {
                const isBookmarked = bookmarkedIds.has(q._id);
                const companyName = typeof q.company === "object" ? q.company.name : "Company";

                return (
                  <motion.tr 
                    key={q._id} 
                    className="group hover:bg-muted/50 border-b border-border/40 transition-colors"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 * (questionsData.data.indexOf(q) % 15) }}
                  >
                    <TableCell className="text-center">
                      <button 
                        onClick={() => toggleSolve({ questionId: q._id, solved: true })} // In real app, we track solved state properly
                        className="text-muted-foreground hover:text-emerald-500 transition-colors"
                      >
                        <Circle className="w-5 h-5 mx-auto" />
                      </button>
                    </TableCell>
                    <TableCell className="font-medium">
                      <Link href={`/questions/${q.slug}`} className="hover:underline flex items-center gap-2">
                        {q.title}
                        {q.externalLink && <ExternalLink className="w-3 h-3 text-muted-foreground" />}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <Building2 className="w-3.5 h-3.5" />
                        {companyName}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={`font-medium ${getDifficultyColor(q.difficulty)} border-0`}>
                        {q.difficulty}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-normal text-xs bg-background">
                        {q.topic}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <button 
                        onClick={() => toggleBookmark({ questionId: q._id, bookmarked: !isBookmarked })}
                        className={`transition-colors p-1.5 rounded-md hover:bg-muted ${
                          isBookmarked ? "text-yellow-500" : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <Bookmark className="w-4 h-4" fill={isBookmarked ? "currentColor" : "none"} />
                      </button>
                    </TableCell>
                  </motion.tr>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {questionsData && questionsData.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {(page - 1) * 15 + 1} to {Math.min(page * 15, questionsData.total)} of {questionsData.total} questions
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => {
                setPage(p => p - 1);
                updateUrl({ page: String(page - 1) });
              }}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= questionsData.totalPages}
              onClick={() => {
                setPage(p => p + 1);
                updateUrl({ page: String(page + 1) });
              }}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function QuestionsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-muted-foreground animate-pulse">Loading question bank...</div>}>
      <QuestionsList />
    </Suspense>
  );
}
