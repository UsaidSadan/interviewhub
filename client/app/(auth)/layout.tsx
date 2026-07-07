import { Sparkles } from "lucide-react";

/**
 * Auth layout — split-screen design.
 * Left: branded panel with gradient. Right: auth form.
 * Auth pages like login/signup render inside {children}.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Left Panel — Branding */}
      <div className="relative hidden w-1/2 lg:flex lg:flex-col lg:justify-between overflow-hidden bg-gradient-to-br from-primary/20 via-background to-chart-4/10 border-r border-border/30 p-12">
        {/* Background decorations */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/3 left-1/4 h-64 w-64 rounded-full bg-primary/10 blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/3 h-48 w-48 rounded-full bg-chart-4/10 blur-[80px]" />
        </div>

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold tracking-tight">InterviewHub</span>
        </div>

        {/* Center content */}
        <div className="max-w-md">
          <h1 className="text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
            Prepare smarter.
            <br />
            <span className="text-gradient">Land your dream role.</span>
          </h1>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Join thousands of software engineering students who are acing their
            interviews with InterviewHub&apos;s all-in-one preparation platform.
          </p>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-3 gap-6">
            {[
              { value: "500+", label: "Questions" },
              { value: "50+", label: "Companies" },
              { value: "1k+", label: "Students" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="rounded-xl border border-border/30 bg-card/40 backdrop-blur-sm p-6">
          <p className="text-sm text-muted-foreground italic leading-relaxed">
            &ldquo;InterviewHub helped me stay organized and track my progress
            across 5 companies. Got offers from 3 of them!&rdquo;
          </p>
          <div className="mt-3 text-sm font-medium">
            — Priya S., SDE at Google
          </div>
        </div>
      </div>

      {/* Right Panel — Auth Form */}
      <div className="flex w-full items-center justify-center p-6 lg:w-1/2 lg:p-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
