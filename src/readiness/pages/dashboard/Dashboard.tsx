import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { createAnalysisEntry } from "../../lib/jdAnalyzer";
import { saveEntry } from "../../lib/history";

const radarData = [
  { skill: "DSA", value: 75 },
  { skill: "System Design", value: 60 },
  { skill: "Communication", value: 80 },
  { skill: "Resume", value: 85 },
  { skill: "Aptitude", value: 70 },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const activeDays = new Set(["Mon", "Tue", "Thu", "Sat"]);

export default function Dashboard() {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");
  const readinessScore = 72;
  const readinessCircumference = 2 * Math.PI * 54;
  const targetOffset =
    readinessCircumference - (readinessScore / 100) * readinessCircumference;
  const [readinessOffset, setReadinessOffset] = useState(readinessCircumference);

  useEffect(() => {
    setReadinessOffset(targetOffset);
  }, [targetOffset]);

  const handleQuickAnalysis = () => {
    const defaultJD = "Looking for a software engineer with skills in data structures, algorithms, system design, OOP concepts, database management, REST APIs, problem solving and communication. The candidate should be proficient in at least one programming language and have strong analytical thinking ability. Experience with web development frameworks is a plus.";
    const entry = createAnalysisEntry(
      defaultJD,
      companyName.trim(),
      ""
    );
    saveEntry(entry);
    navigate(`/results?id=${entry.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="lg:col-span-1 flex flex-col">
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
            <CardDescription>Your current placement readiness score.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <div className="relative w-40 h-40">
                <svg viewBox="0 0 120 120" className="w-full h-full">
                  <circle cx="60" cy="60" r="54" className="stroke-muted" strokeWidth="8" fill="none" />
                  <circle cx="60" cy="60" r="54" className="stroke-primary" strokeWidth="8" fill="none"
                    strokeDasharray={readinessCircumference} strokeDashoffset={readinessOffset}
                    strokeLinecap="round" transform="rotate(-90 60 60)"
                    style={{ transition: "stroke-dashoffset 0.8s ease-in-out" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-semibold text-foreground">{readinessScore}</span>
                  <span className="text-xs text-muted-foreground mt-1">Readiness Score</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1 flex flex-col">
          <CardHeader>
            <CardTitle>Skill Breakdown</CardTitle>
            <CardDescription>Strength across core placement dimensions.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Radar name="Skills" dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Analysis</CardTitle>
            <CardDescription>Run a placement readiness check now.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Get an instant assessment with round mapping and a personalized 7-day plan.
              For a deeper analysis, use the JD form on the Home page.
            </p>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Target Company <span className="text-muted-foreground font-normal">(optional)</span>
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Amazon, Razorpay, or your startup"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                maxLength={100}
              />
            </div>
          </CardContent>
          <CardFooter>
            <button
              onClick={handleQuickAnalysis}
              className="ml-auto inline-flex items-center px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-hover transition-colors"
            >
              Start Analysis
            </button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Goals</CardTitle>
            <CardDescription>Stay on track with your targets.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>Problems Solved</span>
                  <span>12 / 20</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${(12 / 20) * 100}%` }} />
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                {days.map((day) => (
                  <div key={day} className="flex flex-col items-center gap-1">
                    <div className={`w-6 h-6 rounded-full border ${
                      activeDays.has(day)
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-muted-foreground border-border"
                    } flex items-center justify-center text-[10px]`}>
                      {day[0]}
                    </div>
                    <span>{day}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Assessments</CardTitle>
          <CardDescription>Your next scheduled checks.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center justify-between">
              <div>
                <div className="font-medium text-foreground">DSA Mock Test</div>
                <div className="text-muted-foreground text-xs">Tomorrow, 10:00 AM</div>
              </div>
            </li>
            <li className="flex items-center justify-between">
              <div>
                <div className="font-medium text-foreground">System Design Review</div>
                <div className="text-muted-foreground text-xs">Wed, 2:00 PM</div>
              </div>
            </li>
            <li className="flex items-center justify-between">
              <div>
                <div className="font-medium text-foreground">HR Interview Prep</div>
                <div className="text-muted-foreground text-xs">Friday, 11:00 AM</div>
              </div>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
