"use client";

import { useBookmarks, useToggleBookmark } from "@/hooks/useProgress";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookmarkMinus, Building2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/types";

export default function BookmarksPage() {
  const { data: bookmarks, isLoading } = useBookmarks();
  const { mutate: toggleBookmark } = useToggleBookmark();

  const getDifficultyColor = (diff: string) => {
    switch (diff.toLowerCase()) {
      case "easy": return "bg-emerald-500/10 text-emerald-500";
      case "medium": return "bg-orange-500/10 text-orange-500";
      case "hard": return "bg-red-500/10 text-red-500";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Saved Bookmarks</h1>
        <p className="text-muted-foreground mt-2">
          Review questions you've saved for later practice.
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-8">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse h-32" />
          ))}
        </div>
      ) : bookmarks?.length === 0 ? (
        <div className="text-center py-20 border rounded-xl bg-muted/20 border-dashed">
          <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <BookmarkMinus className="w-6 h-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium">No bookmarks yet</h3>
          <p className="text-muted-foreground mt-1 max-w-sm mx-auto">
            You haven't saved any questions. Browse the question bank and bookmark questions you want to revisit.
          </p>
          {/* @ts-ignore */}
          <Button asChild className="mt-6">
            <Link href="/questions">Browse Questions</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-8">
          {bookmarks?.map((bookmark: Progress) => {
            const q = typeof bookmark.question === "object" ? bookmark.question : null;
            if (!q) return null;

            const companyName = typeof q.company === "object" ? q.company.name : "Company";

            return (
              <Card key={bookmark._id} className="group relative overflow-hidden flex flex-col">
                <CardHeader className="pb-3 flex-1">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <CardTitle className="text-base leading-tight group-hover:text-primary transition-colors">
                        <Link href={`/questions/${q.slug}`} className="hover:underline flex items-center gap-1.5">
                          {q.title}
                          <ExternalLink className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-1.5 mt-2 text-xs">
                        <Building2 className="w-3.5 h-3.5" />
                        {companyName}
                      </CardDescription>
                    </div>
                    <button
                      onClick={() => toggleBookmark({ questionId: q._id, bookmarked: false })}
                      className="text-muted-foreground hover:text-destructive transition-colors p-1"
                      title="Remove bookmark"
                    >
                      <BookmarkMinus className="w-4 h-4" />
                    </button>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center gap-2 mt-4">
                    <Badge variant="secondary" className={`font-medium ${getDifficultyColor(q.difficulty)} border-0 text-xs`}>
                      {q.difficulty}
                    </Badge>
                    <Badge variant="outline" className="font-normal text-[10px] bg-background">
                      {q.topic}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
