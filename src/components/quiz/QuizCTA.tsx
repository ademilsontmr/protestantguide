import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface QuizCTAProps {
  title?: string;
  description?: string;
  buttonLabel?: string;
}

export function QuizCTA({
  title = "See where your own faith stands",
  description = "Thirty honest questions turn what you are reading into a personal picture of your walk with Christ—Scripture, prayer, church, and witness—and a growth guide written from your answers.",
  buttonLabel = "Start the faith quiz",
}: QuizCTAProps) {
  return (
    <aside aria-label="Faith quiz" className="my-12 p-8 bg-gradient-to-br from-accent/15 via-accent/5 to-primary/10 rounded-2xl border border-accent/20 shadow-sm relative overflow-hidden group">
      <SparkleDeco />
      <div className="relative z-10">
        <p className="font-display text-2xl font-bold text-text mb-3">{title}</p>
        <p className="text-text-muted mb-6 max-w-2xl">{description}</p>
        <Link to="/quiz/">
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8 shadow-lg shadow-accent/20 transition-all hover:scale-105"
          >
            {buttonLabel}
          </Button>
        </Link>
      </div>
    </aside>
  );
}

function SparkleDeco() {
  return (
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
      <Sparkles className="w-24 h-24 text-accent-ink" />
    </div>
  );
}
