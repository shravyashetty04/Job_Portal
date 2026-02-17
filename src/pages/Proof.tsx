import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

const features = [
  "60 curated jobs with realistic data",
  "Match scoring algorithm (100-point scale)",
  "localStorage persistence for preferences and saved jobs",
  "Responsive filtering and sorting",
  "Job detail modal with apply links",
  "Saved jobs management",
  "Daily 9AM Digest engine with persistence",
  "Copy to clipboard and email draft",
  "Clean email-newsletter style digest UI",
];

const Proof = () => {
  return (
    <section className="px-s4 pt-s5 pb-s4 max-w-2xl mx-auto">
      <h1 className="font-serif text-4xl font-semibold text-foreground">Proof of Work</h1>
      <p className="mt-s1 text-base text-muted-foreground prose-width">
        Feature checklist and implementation proof.
      </p>

      <Card className="mt-s4">
        <CardHeader>
          <CardTitle className="font-serif text-xl">Implemented Features</CardTitle>
        </CardHeader>
        <CardContent className="space-y-s2">
          {features.map((feature, i) => (
            <div key={i} className="flex items-center gap-s2">
              <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
              <span className="text-sm text-foreground">{feature}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="mt-s3">
        <CardHeader>
          <CardTitle className="font-serif text-xl">Tech Stack</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {["React 18", "TypeScript", "Tailwind CSS", "shadcn/ui", "Vite", "localStorage"].map((tech) => (
            <Badge key={tech} variant="secondary">{tech}</Badge>
          ))}
        </CardContent>
      </Card>
    </section>
  );
};

export default Proof;
