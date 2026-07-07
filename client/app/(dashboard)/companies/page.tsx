"use client";

import { useCompanies } from "@/hooks/useCompanies";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Building2, Search, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce"; // Need to create this

export default function CompaniesPage() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const { data, isLoading } = useCompanies({ page: 1, limit: 50, search: debouncedSearch });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Companies</h1>
          <p className="text-muted-foreground mt-2">
            Explore questions asked by top tech companies.
          </p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search companies..." 
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 mt-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="animate-pulse h-48" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 mt-8">
          {data?.data.map((company) => (
            <Link key={company._id} href={`/companies/${company.slug}`}>
              <Card className="h-full hover:shadow-md hover:border-primary/50 transition-all group">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                    {company.logo ? (
                      <img src={company.logo} alt={company.name} className="h-8 w-8 object-contain" />
                    ) : (
                      <Building2 className="h-6 w-6" />
                    )}
                  </div>
                  <div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {company.name}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <Badge variant="secondary" className="font-normal text-xs">
                        {company.totalQuestions} Questions
                      </Badge>
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                    {company.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {company.tags?.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-[10px] uppercase">
                        {tag}
                      </Badge>
                    ))}
                    {(company.tags?.length || 0) > 3 && (
                      <Badge variant="outline" className="text-[10px]">
                        +{(company.tags?.length || 0) - 3}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center text-sm font-medium text-primary mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    View Questions <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
          {data?.data.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground border rounded-xl border-dashed">
              No companies found matching your search.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
