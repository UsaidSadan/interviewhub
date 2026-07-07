"use client";

import { useState } from "react";
import { useMyInterviews, useCreateInterview, useUpdateInterview, useDeleteInterview } from "@/hooks/useInterviews";
import { format, isPast } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, Plus, Trash2, Building2, BrainCircuit, CheckCircle2, XCircle } from "lucide-react";

export default function InterviewsPage() {
  const { data: interviews, isLoading } = useMyInterviews();
  const { mutate: createInterview, isPending: isCreating } = useCreateInterview();
  const { mutate: updateInterview, isPending: isUpdating } = useUpdateInterview();
  const { mutate: deleteInterview, isPending: isDeleting } = useDeleteInterview();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    company: "",
    type: "DSA",
    date: "",
    time: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date || !formData.time) return;

    const dateTime = new Date(`${formData.date}T${formData.time}`);

    createInterview({
      company: formData.company,
      type: formData.type as any,
      date: dateTime.toISOString(),
      status: "scheduled",
    }, {
      onSuccess: () => {
        setIsModalOpen(false);
        setFormData({ company: "", type: "DSA", date: "", time: "" });
      }
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "scheduled": return <Clock className="w-4 h-4 text-blue-500" />;
      case "completed": return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case "cancelled": return <XCircle className="w-4 h-4 text-red-500" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mock Interviews</h1>
          <p className="text-muted-foreground mt-2">
            Schedule and track your mock interview sessions.
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Schedule Interview
        </Button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-md shadow-lg animate-in zoom-in-95">
            <CardHeader>
              <CardTitle>Schedule Interview</CardTitle>
              <CardDescription>Set up a new mock interview session.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="company">Target Company (Optional)</Label>
                  <Input 
                    id="company" 
                    value={formData.company} 
                    onChange={e => setFormData({...formData, company: e.target.value})} 
                    placeholder="e.g. Google, Meta"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="type">Interview Type</Label>
                  <select 
                    id="type"
                    className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value})}
                  >
                    <option value="DSA">Data Structures & Algorithms</option>
                    <option value="System Design">System Design</option>
                    <option value="Behavioral">Behavioral</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Fullstack">Fullstack</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input 
                      id="date" 
                      type="date" 
                      required
                      value={formData.date} 
                      onChange={e => setFormData({...formData, date: e.target.value})} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input 
                      id="time" 
                      type="time" 
                      required
                      value={formData.time} 
                      onChange={e => setFormData({...formData, time: e.target.value})} 
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t">
                  <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isCreating}>
                    {isCreating ? "Scheduling..." : "Schedule"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <Card key={i} className="h-48 bg-muted animate-pulse border-none" />
          ))}
        </div>
      ) : !interviews || interviews.length === 0 ? (
        <div className="text-center py-20 border rounded-xl border-dashed">
          <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-medium">No interviews scheduled</h3>
          <p className="text-muted-foreground mt-2 mb-6">Schedule your first mock interview to get started.</p>
          <Button onClick={() => setIsModalOpen(true)} variant="outline">
            Schedule Now
          </Button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {interviews.map(interview => (
            <Card key={interview._id} className={`shadow-sm transition-all hover:shadow-md ${interview.status === 'completed' ? 'opacity-80 bg-muted/30' : ''}`}>
              <CardHeader className="pb-3 border-b bg-muted/10">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BrainCircuit className="w-5 h-5 text-primary" />
                      {interview.type}
                    </CardTitle>
                    {interview.company && (
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <Building2 className="w-3.5 h-3.5" />
                        {interview.company}
                      </CardDescription>
                    )}
                  </div>
                  <Badge variant={
                    interview.status === 'scheduled' ? 'default' : 
                    interview.status === 'completed' ? 'secondary' : 'destructive'
                  } className="capitalize flex items-center gap-1">
                    {getStatusIcon(interview.status)}
                    <span className="hidden sm:inline">{interview.status}</span>
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-sm mb-6">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium text-foreground">
                    {format(new Date(interview.date), "MMMM d, yyyy")}
                  </span>
                  <span className="text-muted-foreground">at</span>
                  <span className="font-medium text-foreground">
                    {format(new Date(interview.date), "h:mm a")}
                  </span>
                </div>

                <div className="flex gap-2">
                  {interview.status === 'scheduled' && (
                    <Button 
                      variant="outline" 
                      className="flex-1 text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200"
                      onClick={() => updateInterview({ id: interview._id, data: { status: "completed" } })}
                      disabled={isUpdating}
                    >
                      Mark Done
                    </Button>
                  )}
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-destructive hover:bg-destructive/10"
                    onClick={() => {
                      if(confirm("Are you sure you want to delete this?")) {
                        deleteInterview(interview._id);
                      }
                    }}
                    disabled={isDeleting}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
