import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid 
} from "recharts";

const scoreDistribution = [
  { range: "90-100%", count: 12 },
  { range: "80-89%", count: 28 },
  { range: "70-79%", count: 45 },
  { range: "60-69%", count: 32 },
  { range: "< 60%", count: 15 },
];

const experienceData = [
  { name: "0-2 years", value: 35 },
  { name: "3-5 years", value: 50 },
  { name: "5-8 years", value: 25 },
  { name: "8+ years", value: 12 },
];
const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'];

const hiringTrends = [
  { month: "Jan", applied: 45, shortlisted: 12 },
  { month: "Feb", applied: 52, shortlisted: 15 },
  { month: "Mar", applied: 85, shortlisted: 28 },
  { month: "Apr", applied: 65, shortlisted: 19 },
  { month: "May", applied: 90, shortlisted: 31 },
  { month: "Jun", applied: 132, shortlisted: 42 },
];

export default function Analytics() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
          Recruitment Analytics
        </h1>
        <p className="text-muted-foreground mt-1">
          Deep insights into your candidate pool and hiring efficiency.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="hover:border-primary/30 transition-colors">
          <CardHeader>
            <CardTitle>Candidate Score Distribution</CardTitle>
            <CardDescription>Number of candidates grouped by AI match score.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scoreDistribution} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{fill: '#888888'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#888888'}} />
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {scoreDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={
                        index === 0 ? '#10b981' : 
                        index <= 2 ? '#3b82f6' : 
                        index === 3 ? '#f59e0b' : '#ef4444'
                      } />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:border-purple-500/30 transition-colors">
          <CardHeader>
            <CardTitle>Experience Breakdown</CardTitle>
            <CardDescription>Demographics of applicants by years of experience.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={experienceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {experienceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold">122</span>
                <span className="text-xs text-muted-foreground">Total</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 hover:border-blue-500/30 transition-colors">
          <CardHeader>
            <CardTitle>Hiring Funnel Trends</CardTitle>
            <CardDescription>Applications vs Shortlisted candidates over time.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hiringTrends} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#888888'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#888888'}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  />
                  <Line type="smooth" dataKey="applied" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                  <Line type="smooth" dataKey="shortlisted" stroke="#10b981" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:border-emerald-500/30 transition-colors">
          <CardHeader>
            <CardTitle>Top Extracted Skills</CardTitle>
            <CardDescription>Most common skills found in resumes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mt-2">
              {[
                { skill: "React", count: 85, weight: "text-2xl text-blue-400" },
                { skill: "JavaScript", count: 72, weight: "text-xl text-yellow-400" },
                { skill: "TypeScript", count: 68, weight: "text-xl text-blue-500" },
                { skill: "Node.js", count: 54, weight: "text-lg text-green-500" },
                { skill: "Python", count: 42, weight: "text-lg text-yellow-500" },
                { skill: "CSS", count: 39, weight: "text-base text-blue-300" },
                { skill: "HTML", count: 35, weight: "text-base text-orange-400" },
                { skill: "AWS", count: 28, weight: "text-sm text-orange-500" },
                { skill: "Docker", count: 25, weight: "text-sm text-blue-600" },
                { skill: "GraphQL", count: 18, weight: "text-xs text-pink-500" },
                { skill: "Redux", count: 15, weight: "text-xs text-purple-500" },
              ].map((s, i) => (
                <div key={i} className={`inline-block px-2 py-1 bg-white/5 rounded-lg border border-white/5 hover:bg-white/10 transition-colors cursor-default ${s.weight} font-semibold flex-grow text-center`}>
                  {s.skill}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
