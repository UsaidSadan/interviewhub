"use client";

import { use } from "react";
import { useProfile } from "@/hooks/useUser";
import { useCurrentUser } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, GraduationCap, LinkIcon, Code, Briefcase, Building2, MapPin, Edit3 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PublicProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const resolvedParams = use(params);
  const { username } = resolvedParams; // Note: We are using user._id for this mock, typically this would be a real username string
  
  const { data: profile, isLoading, error } = useProfile(username);
  const { data: user } = useCurrentUser();
  const router = useRouter();

  const isOwnProfile = user?._id === username;

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Profile not found</h2>
        <p className="text-muted-foreground mt-2">The user you are looking for does not exist.</p>
        <Button className="mt-4" onClick={() => router.push("/dashboard")}>
          Go Home
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      
      {/* Profile Header Card */}
      <Card className="overflow-hidden border-none shadow-md bg-gradient-to-b from-primary/10 via-background to-background">
        <CardContent className="p-8 sm:p-12 relative flex flex-col items-center text-center">
          {isOwnProfile && (
            <Link href="/profile/edit" className="absolute top-4 right-4">
              <Button variant="outline" size="sm">
                <Edit3 className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </Link>
          )}

          <Avatar className="h-32 w-32 border-4 border-background shadow-lg mb-6">
            <AvatarImage src={profile.avatar} alt={profile.name} className="object-cover" />
            <AvatarFallback className="text-4xl bg-primary/20 text-primary">
              {profile.name.charAt(0)}
            </AvatarFallback>
          </Avatar>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">{profile.name}</h1>
          <p className="text-muted-foreground max-w-lg mb-6">
            {profile.bio || "Software Engineering Student"}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground mb-8">
            {profile.college && (
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                <span>{profile.college}</span>
              </div>
            )}
            {profile.cgpa && (
              <div className="flex items-center gap-1.5">
                <Badge variant="secondary">CGPA: {profile.cgpa}</Badge>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Button variant="outline" size="icon" className="rounded-full">
                  <Code className="w-4 h-4" />
                </Button>
              </a>
            )}
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Button variant="outline" size="icon" className="rounded-full">
                  <Briefcase className="w-4 h-4" />
                </Button>
              </a>
            )}
            {profile.portfolio && (
              <a href={profile.portfolio} target="_blank" rel="noreferrer">
                <Button variant="outline" size="icon" className="rounded-full">
                  <LinkIcon className="w-4 h-4" />
                </Button>
              </a>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Skills */}
        <Card className="shadow-sm">
          <CardHeader className="pb-3 border-b mb-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-2 text-primary"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
              Skills
            </h3>
          </CardHeader>
          <CardContent>
            {profile.skills && profile.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="px-3 py-1 font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                    {skill}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm italic">No skills added yet.</p>
            )}
          </CardContent>
        </Card>

        {/* Target Companies */}
        <Card className="shadow-sm">
          <CardHeader className="pb-3 border-b mb-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" />
              Target Companies
            </h3>
          </CardHeader>
          <CardContent>
            {profile.targetCompanies && profile.targetCompanies.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {profile.targetCompanies.map((company) => (
                  <Badge key={company} variant="outline" className="px-3 py-1 font-medium">
                    {company}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm italic">No target companies added yet.</p>
            )}
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
