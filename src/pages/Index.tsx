import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <section className="flex flex-col items-center justify-center px-s4 pt-s5 pb-s5 min-h-[70vh] text-center">
      <h1 className="font-serif text-5xl md:text-6xl font-semibold text-foreground leading-tight max-w-2xl">
        Stop Missing The Right Jobs.
      </h1>
      <p className="mt-s3 text-lg text-muted-foreground prose-width">
        Precision-matched job discovery delivered daily at 9AM.
      </p>
      <Button asChild size="lg" className="mt-s4">
        <Link to="/jobs/settings">Start Tracking</Link>
      </Button>
    </section>
  );
};

export default Index;
