import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Logo />
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-primary/20 rounded-full filter blur-3xl opacity-50 animate-blob"></div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent/20 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
            <div className="relative z-10">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-headline tracking-tighter text-foreground">
                Master Any Subject with AI-Powered Exams
              </h1>
              <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
                CBT Self-Assessor generates personalized exams on any topic to help you identify your strengths and weaknesses. Sharpen your knowledge and boost your confidence.
              </p>
              <div className="mt-8 flex justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/dashboard">
                    Get Started For Free
                    <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} CBT Self-Assessor. All rights reserved.</p>
      </footer>
    </div>
  );
}
