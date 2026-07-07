"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Bot, Code2, BrainCircuit, Users, CheckCircle2, BarChart3, FileText, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98],
      } as any,
    }),
  };

  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-primary/20">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/60 backdrop-blur-xl">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-[8px] bg-foreground flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              <BrainCircuit className="w-4 h-4 text-background" />
            </div>
            <span className="text-[17px] font-semibold tracking-tight">InterviewHub</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="#pricing" className="text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
              Log in
            </Link>
            <Link 
              href="/signup" 
              className={cn(buttonVariants({ size: "sm" }), "rounded-full h-8 px-4 text-[13px] bg-foreground text-background hover:bg-foreground/90 transition-all")}
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-30 blur-[120px]"></div>
          
          <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
            <motion.div custom={0} initial="hidden" animate="visible" variants={fadeUpVariants}>
              <Badge variant="outline" className="mb-8 rounded-full px-4 py-1.5 text-[13px] font-medium border-border/50 bg-background/50 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 mr-2 text-primary" />
                Your AI Interview Coach
              </Badge>
            </motion.div>
            
            <motion.h1 custom={1} initial="hidden" animate="visible" variants={fadeUpVariants} className="text-5xl md:text-7xl lg:text-[84px] font-bold tracking-tighter mb-8 leading-[1.05] max-w-4xl mx-auto">
              Master the interview. <br className="hidden md:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground">Land the job.</span>
            </motion.h1>
            
            <motion.p custom={2} initial="hidden" animate="visible" variants={fadeUpVariants} className="mx-auto max-w-2xl text-[17px] text-muted-foreground mb-10 leading-relaxed font-normal">
              Practice coding problems, run mock system design interviews, and perfect your resume with real-time AI feedback. Built for modern engineers.
            </motion.p>
            
            <motion.div custom={3} initial="hidden" animate="visible" variants={fadeUpVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/signup"
                className={cn(buttonVariants({ size: "lg" }), "rounded-full h-12 px-8 text-[15px] shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] transition-all")}
              >
                Start Practicing Free <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
            
            <motion.div custom={4} initial="hidden" animate="visible" variants={fadeUpVariants} className="mt-16 text-[13px] text-muted-foreground flex items-center justify-center gap-8 opacity-60">
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> No credit card required</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Open source</div>
            </motion.div>
          </div>
        </section>

        {/* Bento Grid Features Section */}
        <section id="features" className="py-24 relative">
          <div className="absolute inset-0 bg-muted/20 border-y border-border/40"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Everything you need to succeed</h2>
              <p className="text-[17px] text-muted-foreground">The ultimate toolkit to help you prepare for technical interviews at top tech companies.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <BentoCard 
                className="md:col-span-2"
                icon={<Code2 className="w-5 h-5 text-foreground" />}
                title="Curated Question Bank"
                description="Practice hundreds of algorithmic questions tailored to specific companies and difficulty levels."
              />
              <BentoCard 
                className="md:col-span-1"
                icon={<BrainCircuit className="w-5 h-5 text-foreground" />}
                title="Mock Simulator"
                description="Schedule and track mock interviews with peer or AI feedback."
              />
              <BentoCard 
                className="md:col-span-1"
                icon={<Bot className="w-5 h-5 text-foreground" />}
                title="AI Assistant"
                description="Instant feedback on your code, architecture, and behavioral answers."
              />
              <BentoCard 
                className="md:col-span-2"
                icon={<BarChart3 className="w-5 h-5 text-foreground" />}
                title="Progress Analytics"
                description="Visualize your learning journey with heatmaps, topic breakdowns, and completion tracking to ensure you are ready for the big day."
              />
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 text-[13px] text-muted-foreground bg-background">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <BrainCircuit className="w-4 h-4 text-foreground" />
            <span className="font-semibold text-foreground">InterviewHub</span>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground transition-colors">Twitter</Link>
            <Link href="#" className="hover:text-foreground transition-colors">GitHub</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function BentoCard({ icon, title, description, className }: { icon: React.ReactNode, title: string, description: string, className?: string }) {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className={cn("bg-card/50 backdrop-blur-sm p-8 rounded-2xl border border-border/40 shadow-sm flex flex-col", className)}
    >
      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2 text-foreground tracking-tight">{title}</h3>
      <p className="text-[15px] text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}
