import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Users, FileText, CheckCircle, TrendingUp, ArrowRight, Activity, Briefcase } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const scoreData = [
  { name: ">90%", users: 12 },
  { name: "80-90%", users: 25 },
  { name: "70-80%", users: 18 },
  { name: "<70%", users: 5 },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            Overview
          </h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, Jane. Here's what's happening today.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10" onClick={() => navigate("/resume-upload")}>
            Upload Resumes
          </Button>
          <Button className="bg-gradient-to-r from-primary to-purple-500 shadow-lg shadow-primary/20" onClick={() => navigate("/job-upload")}>
            Create New Job
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:border-primary/50 transition-colors group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Resumes</CardTitle>
            <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileText size={16} className="text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1,248</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <span className="text-emerald-500 flex items-center"><TrendingUp size={12} className="mr-1"/> +12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="hover:border-purple-500/50 transition-colors group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
            <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Briefcase size={16} className="text-purple-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">15</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              3 closing this week
            </p>
          </CardContent>
        </Card>

        <Card className="hover:border-emerald-500/50 transition-colors group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Match Score</CardTitle>
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <CheckCircle size={16} className="text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">78%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Across all processed profiles
            </p>
          </CardContent>
        </Card>

        <Card className="hover:border-orange-500/50 transition-colors group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Analyses Run</CardTitle>
            <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Activity size={16} className="text-orange-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">42</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <span className="text-emerald-500 flex items-center"><TrendingUp size={12} className="mr-1"/> +4</span> today
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Score Distribution (Frontend Developer)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scoreData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888888', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#888888', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  />
                  <Bar dataKey="users" radius={[4, 4, 0, 0]} className="fill-primary" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Top Matches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6 mt-2">
              {[
                { name: "Rahul Sharma", role: "React Developer", score: 92 },
                { name: "Aman Gupta", role: "Frontend Dev", score: 88 },
                { name: "Priya Patel", role: "UI Engineer", score: 85 },
                { name: "John Doe", role: "Fullstack", score: 81 },
              ].map((candidate, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-sm font-medium border border-white/5 group-hover:border-primary/50 transition-colors">
                      {candidate.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-none">{candidate.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{candidate.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={candidate.score >= 90 ? "success" : "default"}>
                      {candidate.score}%
                    </Badge>
                    <ArrowRight size={14} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-6 text-xs text-muted-foreground hover:text-foreground">
              View All Candidates
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
