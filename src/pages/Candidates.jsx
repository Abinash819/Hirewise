import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Search, Filter, Eye, UserCheck, XCircle, Download } from "lucide-react";

const candidates = [
  { id: 1, name: "Rahul Sharma", role: "React Developer", experience: "3 yrs", score: 92, skills: ["React", "Node", "TypeScript"], status: "shortlisted" },
  { id: 2, name: "Aman Gupta", role: "Frontend ML", experience: "2 yrs", score: 88, skills: ["Python", "JavaScript", "React"], status: "pending" },
  { id: 3, name: "Priya Patel", role: "UI Engineer", experience: "4 yrs", score: 85, skills: ["React", "CSS", "Figma"], status: "pending" },
  { id: 4, name: "John Doe", role: "Fullstack", experience: "5 yrs", score: 81, skills: ["Java", "React", "SQL"], status: "pending" },
  { id: 5, name: "Suresh Kumar", role: "Backend Dev", experience: "3 yrs", score: 72, skills: ["Node", "Express", "MongoDB"], status: "rejected" },
  { id: 6, name: "Neha Singh", role: "Frontend Developer", experience: "1 yr", score: 65, skills: ["HTML", "CSS", "JS"], status: "pending" },
];

export default function Candidates() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCandidates = candidates.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            Ranked Candidates
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Analysis complete for "Senior Frontend Engineer". 42 resumes processed.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-white/10">
            <Filter size={16} className="mr-2" /> Filter
          </Button>
          <Button variant="outline" className="border-white/10 text-emerald-500 hover:text-emerald-400">
            <Download size={16} className="mr-2" /> Export Shortlist
          </Button>
        </div>
      </div>

      <Card className="border-white/10 bg-black/20 overflow-hidden">
        <div className="p-4 border-b border-white/5 flex gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <Input 
              placeholder="Search by name or skill..." 
              className="pl-9 bg-black/30 border-white/10 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-white/5 border-b border-white/5">
              <tr>
                <th className="px-6 py-4 font-medium">Rank</th>
                <th className="px-6 py-4 font-medium">Candidate</th>
                <th className="px-6 py-4 font-medium">Skills Map</th>
                <th className="px-6 py-4 font-medium">Experience</th>
                <th className="px-6 py-4 font-medium">Match Score</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredCandidates.map((candidate, index) => (
                <tr key={candidate.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 font-medium">
                    #{index + 1}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 border border-white/10 flex items-center justify-center font-bold text-xs">
                        {candidate.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{candidate.name}</div>
                        <div className="text-xs text-muted-foreground">{candidate.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {candidate.skills.map(skill => (
                        <span key={skill} className="px-2 py-1 text-[10px] rounded-full bg-white/10 text-muted-foreground border border-white/5">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {candidate.experience}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={
                      candidate.score >= 80 ? "success" : 
                      candidate.score >= 60 ? "warning" : "destructive"
                    }>
                      {candidate.score}% Match
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground hover:text-primary">
                        <Eye size={16} />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground hover:text-emerald-500">
                        <UserCheck size={16} />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground hover:text-destructive">
                        <XCircle size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      {filteredCandidates.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No candidates found matching your search.
        </div>
      )}
    </div>
  );
}
