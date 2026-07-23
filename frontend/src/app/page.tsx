import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, BookOpen, Briefcase, Code, BrainCircuit, Rocket } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] -z-10" />
      
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/20">
              <Bot className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
              CampusPilot AI
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#agents" className="hover:text-white transition-colors">AI Agents</Link>
            <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
          </nav>
          
          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              Log in
            </Link>
            <Button className="bg-white text-black hover:bg-white/90 rounded-full px-6">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 pt-32 pb-20">
        <section className="container mx-auto px-6 pt-20 pb-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-primary mb-8 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-medium">CampusPilot v2.0 is now live</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 max-w-4xl mx-auto leading-tight">
            The Autonomous AI Agent for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Ambitious Students</span>
          </h1>
          
          <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
            Manage your academics, crush your internships, win hackathons, and build a stellar career trajectory with your personal AI co-pilot.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="rounded-full px-8 h-14 text-base bg-gradient-to-r from-primary to-purple-600 hover:opacity-90 transition-opacity w-full sm:w-auto shadow-lg shadow-primary/25 border-0">
              Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base glass-panel hover:bg-white/5 border-white/10 w-full sm:w-auto">
              View Demo
            </Button>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="container mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Supercharge your college journey</h2>
            <p className="text-white/60">Everything you need to succeed, powered by advanced AI models.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Academic Assistant", icon: BookOpen, desc: "Upload PDFs, generate summaries, and ace exams with your personalized tutor." },
              { title: "Internship Matcher", icon: Briefcase, desc: "AI-driven resume optimization and automated cover letter generation." },
              { title: "Hackathon Planner", icon: Code, desc: "Generate ideas, system architectures, and READMEs in seconds." },
              { title: "Smart Planner", icon: BrainCircuit, desc: "Auto-schedule study sessions and track assignment deadlines effortlessly." },
              { title: "Career Roadmap", icon: Rocket, desc: "Step-by-step guidance on skills required for your dream role." },
              { title: "AI Memory", icon: Bot, desc: "An agent that remembers your goals, skills, and past projects for hyper-personalized help." },
            ].map((feature, i) => (
              <div key={i} className="glass-panel p-8 rounded-3xl hover:bg-white/[0.04] transition-colors group">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-white/10 glass">
        <div className="container mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Bot className="text-primary w-5 h-5" />
            <span className="font-semibold text-white/80">CampusPilot AI</span>
          </div>
          <p className="text-sm text-white/50">© 2026 CampusPilot AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
