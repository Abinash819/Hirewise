import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { 
  ArrowLeft, CheckCircle, XCircle, FileText, 
  MapPin, Briefcase, Mail, Phone, Calendar, Download
} from "lucide-react";

export default function CandidateDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data for Candidate Rahul Sharma
  const candidate = {
    name: "Rahul Sharma",
    role: "Senior React Developer",
    email: "rahul.sharma@example.com",
    phone: "+91 98765 43210",
    location: "Bangalore, India",
    experience: "5 Years",
    score: 92,
    matchedSkills: ["React", "TypeScript", "Node.js", "Redux", "Tailwind CSS", "Jest"],
    missingSkills: ["GraphQL", "AWS Lambda"],
    experienceTimeline: [
      { role: "Frontend Engineer", company: "TechCorp Inc.", period: "2021 - Present", desc: "Led the migration of legacy Angular app to React. Improved performance by 40%." },
      { role: "Web Developer", company: "StartupSoft", period: "2019 - 2021", desc: "Developed responsive UI components and integrated RESTful APIs." }
    ]
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-6xl mx-auto pb-10">
      <div className="flex items-center gap-4 mb-2">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="rounded-full hover:bg-white/10">
          <ArrowLeft size={20} />
        </Button>
        <div className="flex-1 flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80">
              {candidate.name}
            </h1>
            <p className="text-primary mt-1 font-medium flex items-center gap-2">
              {candidate.role} 
              <Badge variant="success" className="ml-2 font-bold px-3 py-1 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                {candidate.score}% Match
              </Badge>
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-destructive/50 text-destructive hover:bg-destructive/10">
              <XCircle size={16} className="mr-2" /> Reject
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-500/20 text-white">
              <CheckCircle size={16} className="mr-2" /> Shortlist
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6 lg:col-span-1">
          <Card className="bg-black/40 border-white/10">
            <CardHeader className="pb-4 border-b border-white/5">
              <CardTitle className="text-lg">Contact Info</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="flex items-center gap-3 text-muted-foreground text-sm">
                <Mail size={16} className="text-primary" />
                <span>{candidate.email}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground text-sm">
                <Phone size={16} className="text-primary" />
                <span>{candidate.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground text-sm">
                <MapPin size={16} className="text-primary" />
                <span>{candidate.location}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground text-sm">
                <Briefcase size={16} className="text-primary" />
                <span>{candidate.experience} Experience</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-900/10 to-purple-900/10 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex justify-between items-center">
                Skills Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="text-sm font-medium text-emerald-400 mb-3 flex items-center">
                  <CheckCircle size={14} className="mr-2" /> Matched Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {candidate.matchedSkills.map(skill => (
                    <Badge key={skill} variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-destructive/80 mb-3 flex items-center">
                  <XCircle size={14} className="mr-2" /> Missing Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {candidate.missingSkills.map(skill => (
                    <Badge key={skill} variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive/80">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10">
            <CardHeader>
              <CardTitle className="text-lg">Experience Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                {candidate.experienceTimeline.map((item, index) => (
                  <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-primary bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-primary/30" />
                    <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm group-hover:bg-white/10 group-hover:border-primary/30 transition-all">
                      <div className="flex flex-col mb-1.5">
                        <span className="text-xs text-primary font-bold tracking-wide uppercase">{item.company}</span>
                        <div className="font-semibold text-sm">{item.role}</div>
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center mb-3">
                        <Calendar size={12} className="mr-1" /> {item.period}
                      </div>
                      <div className="text-xs text-foreground/80 leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 h-full min-h-[600px]">
          <Card className="h-full border-white/10 flex flex-col bg-black/40">
            <CardHeader className="border-b border-white/5 flex flex-row items-center justify-between py-4">
              <div className="flex items-center gap-2 text-primary">
                <FileText size={18} />
                <CardTitle className="text-lg">Resume Preview</CardTitle>
              </div>
              <Button variant="ghost" size="sm" className="h-8 hover:bg-white/10">
                <Download size={16} className="mr-2" /> Download Original
              </Button>
            </CardHeader>
            <CardContent className="flex-1 p-0 relative bg-white/5 rounded-b-xl overflow-hidden flex items-center justify-center min-h-[500px]">
              {/* Dummy PDF viewer placeholder */}
              <div className="absolute inset-0 p-8 overflow-y-auto w-full hide-scrollbar">
                <div className="bg-white text-black p-8 rounded shadow-lg max-w-2xl mx-auto min-h-[800px] border border-gray-200 pointer-events-none opacity-90 transition-opacity hover:opacity-100">
                  <div className="border-b-2 border-primary pb-4 mb-6">
                    <h1 className="text-3xl font-bold uppercase">{candidate.name}</h1>
                    <p className="text-gray-600 mt-2">{candidate.role} | {candidate.email} | {candidate.phone}</p>
                  </div>
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-primary mb-2">Summary</h2>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Passionate Senior React Developer with 5 years of experience building scalable web applications. 
                      Expertise in React, Redux, and modern JavaScript. Proven track record of improving application 
                      performance and leading technical migrations.
                    </p>
                  </div>
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-primary mb-2">Experience</h2>
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-1">
                        <h3 className="font-bold text-gray-800">TechCorp Inc. - Frontend Engineer</h3>
                        <span className="text-sm text-gray-500">2021 - Present</span>
                      </div>
                      <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                        <li>Led the migration of a monolithic AngularJS application to a modern React architecture.</li>
                        <li>Implemented Redux for state management, reducing data inconsistency bugs by 80%.</li>
                        <li>Mentored junior developers and established code review guidelines.</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-primary mb-2">Skills</h2>
                    <p className="text-sm text-gray-700">
                      <strong>Languages:</strong> JavaScript (ES6+), TypeScript, HTML5, CSS3/SASS<br/>
                      <strong>Frameworks:</strong> React.js, Next.js, Express.js<br/>
                      <strong>Tools:</strong> Git, Webpack, Jest, Tailwind CSS, Vercel
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded text-xs text-white z-10 font-mono">
                Page 1 of 1
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
