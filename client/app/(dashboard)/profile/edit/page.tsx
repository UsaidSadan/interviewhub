"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/hooks/useAuth";
import { useUpdateProfile, useUploadAvatar } from "@/hooks/useUser";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, Loader2, Save } from "lucide-react";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  college: z.string().optional(),
  cgpa: z.string().optional(),
  bio: z.string().max(500).optional(),
  github: z.string().optional(),
  linkedin: z.string().optional(),
  portfolio: z.string().optional(),
  skills: z.string().optional(),
  targetCompanies: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function EditProfilePage() {
  const { data: user } = useCurrentUser();
  const router = useRouter();
  
  const { mutate: updateProfile, isPending: isUpdating } = useUpdateProfile();
  const { mutate: uploadAvatar, isPending: isUploadingAvatar } = useUploadAvatar();

  const form = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      college: "",
      cgpa: "",
      bio: "",
      github: "",
      linkedin: "",
      portfolio: "",
      skills: "",
      targetCompanies: "",
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        name: user.name || "",
        college: user.college || "",
        cgpa: user.cgpa?.toString() || "",
        bio: user.bio || "",
        github: user.github || "",
        linkedin: user.linkedin || "",
        portfolio: user.portfolio || "",
        skills: user.skills?.join(", ") || "",
        targetCompanies: user.targetCompanies?.join(", ") || "",
      });
    }
  }, [user, form]);

  const onSubmit = (data: any) => {
    const formattedData = {
      ...data,
      cgpa: data.cgpa === "" || !data.cgpa ? undefined : Number(data.cgpa),
      skills: data.skills ? data.skills.split(",").map((s: string) => s.trim()).filter(Boolean) : [],
      targetCompanies: data.targetCompanies ? data.targetCompanies.split(",").map((c: string) => c.trim()).filter(Boolean) : [],
      github: data.github === "" ? undefined : data.github,
      linkedin: data.linkedin === "" ? undefined : data.linkedin,
      portfolio: data.portfolio === "" ? undefined : data.portfolio,
    };
    
    updateProfile(formattedData);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      uploadAvatar(e.target.files[0]);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Edit Profile</h1>
        <p className="text-muted-foreground mt-2">
          Update your public profile and personal information.
        </p>
      </div>

      {/* Avatar Section */}
      <Card>
        <CardHeader>
          <CardTitle>Profile Picture</CardTitle>
          <CardDescription>Upload a professional photo for your profile.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-6">
          <Avatar className="h-24 w-24 border">
            <AvatarImage src={user.avatar} alt={user.name} className="object-cover" />
            <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="space-y-2">
            <div className="relative">
              <Button variant="outline" disabled={isUploadingAvatar}>
                {isUploadingAvatar ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Camera className="w-4 h-4 mr-2" />
                )}
                Change Picture
              </Button>
              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed"
                onChange={handleAvatarChange}
                disabled={isUploadingAvatar}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              JPG, GIF or PNG. Max size of 2MB.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Profile Form */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>These details will be displayed on your public profile.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" {...form.register("name")} />
                {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="college">College / University</Label>
                <Input id="college" {...form.register("college")} placeholder="e.g. Stanford University" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="cgpa">CGPA (out of 10)</Label>
                <Input id="cgpa" type="number" step="0.01" {...form.register("cgpa")} placeholder="e.g. 8.5" />
                {form.formState.errors.cgpa && <p className="text-sm text-destructive">{form.formState.errors.cgpa.message}</p>}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="skills">Skills (comma separated)</Label>
                <Input id="skills" {...form.register("skills")} placeholder="e.g. React, Node.js, Python" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetCompanies">Target Companies (comma separated)</Label>
              <Input id="targetCompanies" {...form.register("targetCompanies")} placeholder="e.g. Google, Microsoft, Amazon" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea 
                id="bio"
                {...form.register("bio")} 
                placeholder="Tell us a little bit about yourself..."
                className="resize-none h-24"
              />
              {form.formState.errors.bio && <p className="text-sm text-destructive">{form.formState.errors.bio.message}</p>}
            </div>

            <div className="space-y-4 pt-4 border-t">
              <h3 className="font-medium">Social Links</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="github">GitHub URL</Label>
                  <Input id="github" {...form.register("github")} placeholder="https://github.com/..." />
                  {form.formState.errors.github && <p className="text-sm text-destructive">{form.formState.errors.github.message}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="linkedin">LinkedIn URL</Label>
                  <Input id="linkedin" {...form.register("linkedin")} placeholder="https://linkedin.com/in/..." />
                  {form.formState.errors.linkedin && <p className="text-sm text-destructive">{form.formState.errors.linkedin.message}</p>}
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="portfolio">Portfolio URL</Label>
                <Input id="portfolio" {...form.register("portfolio")} placeholder="https://yourwebsite.com" />
                {form.formState.errors.portfolio && <p className="text-sm text-destructive">{form.formState.errors.portfolio.message}</p>}
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button 
                type="button" 
                variant="outline"
                onClick={() => router.push(`/profile/${user._id}`)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isUpdating}>
                {isUpdating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                Save Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
