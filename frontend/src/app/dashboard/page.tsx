import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Briefcase, Code, BrainCircuit } from "lucide-react";

export default function DashboardHome() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Dashboard</h1>
        <p className="text-white/60">Overview of your academic and career progress.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric Cards */}
        <Card className="glass-panel border-white/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-white/70">Tasks Due Soon</CardTitle>
            <BookOpen className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">4</div>
            <p className="text-xs text-white/40 mt-1">2 assignments, 2 quizzes</p>
          </CardContent>
        </Card>
        
        <Card className="glass-panel border-white/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-white/70">Active Applications</CardTitle>
            <Briefcase className="w-4 h-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">12</div>
            <p className="text-xs text-white/40 mt-1">3 interviews scheduled</p>
          </CardContent>
        </Card>
        
        <Card className="glass-panel border-white/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-white/70">Upcoming Hackathons</CardTitle>
            <Code className="w-4 h-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">1</div>
            <p className="text-xs text-white/40 mt-1">Starts in 5 days</p>
          </CardContent>
        </Card>
        
        <Card className="glass-panel border-white/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-white/70">Study Streak</CardTitle>
            <BrainCircuit className="w-4 h-4 text-orange-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">7 Days</div>
            <p className="text-xs text-white/40 mt-1">Keep it up!</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Agent Quick Access */}
        <Card className="glass-panel border-white/5 col-span-1">
          <CardHeader>
            <CardTitle>AI Co-Pilots</CardTitle>
            <CardDescription className="text-white/50">Jump back into your recent conversations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-start gap-4 hover:bg-white/10 transition-colors cursor-pointer">
              <div className="p-2 bg-primary/20 rounded-lg text-primary"><BookOpen className="w-5 h-5" /></div>
              <div>
                <h4 className="font-medium text-sm text-white/90">Academic Agent</h4>
                <p className="text-xs text-white/50 mt-1">"Summarize chapter 4 of Operating Systems..."</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-start gap-4 hover:bg-white/10 transition-colors cursor-pointer">
              <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400"><Briefcase className="w-5 h-5" /></div>
              <div>
                <h4 className="font-medium text-sm text-white/90">Internship Agent</h4>
                <p className="text-xs text-white/50 mt-1">"Generate a cover letter for Google SWE..."</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card className="glass-panel border-white/5 col-span-1">
          <CardHeader>
            <CardTitle>Smart Schedule</CardTitle>
            <CardDescription className="text-white/50">Your AI-prioritized task list.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { task: "Finish OS Assignment", due: "Today, 11:59 PM", priority: "High" },
              { task: "Review React for Interview", due: "Tomorrow", priority: "High" },
              { task: "Apply to Stripe Internship", due: "In 2 days", priority: "Medium" },
            ].map((t, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full border-2 border-white/20" />
                  <div>
                    <p className="text-sm font-medium text-white/90">{t.task}</p>
                    <p className="text-xs text-white/40">{t.due}</p>
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-md ${t.priority === 'High' ? 'bg-destructive/20 text-destructive-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                  {t.priority}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
