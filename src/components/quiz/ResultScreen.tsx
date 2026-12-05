import { resultLevels, type ResultLevel } from "@/data/quizQuestions";
import {
  getAreaScores,
  getDiagnostico,
  getPersonalizedVerse,
  getRecomendacoes,
  getReformerMentor,
  getReformerQuote,
  getSevenDayPlan,
  getSuggestedPractices,
  getVirtues,
  type AreaKey,
} from "@/data/quizResultContent";
import { Button } from "@/components/ui/button";
import {
  Download,
  Share2,
  RotateCcw,
  Trophy,
  Target,
  BookOpen,
  Cross,
  Heart,
  Star,
  Church,
  HandHeart,
  Sparkles,
  Calendar,
  Quote,
  Users,
  Flame,
  Crown,
  Shield,
  Scroll,
} from "lucide-react";
import { toast } from "sonner";
import { generateProtestantGuidePDF } from "@/utils/generateCatholicGuidePDF";
import type { AreaKey } from "@/data/quizResultContent";
import { Link } from "react-router-dom";

interface ResultScreenProps {
  score: number;
  level: ResultLevel;
  userName: string;
  answers: number[];
  onRestart: () => void;
}

export function ResultScreen({ score, level, userName, answers, onRestart }: ResultScreenProps) {
  const firstName = userName.split(" ")[0];
  const areaScores = getAreaScores(answers);
  const recomendacoes = getRecomendacoes(areaScores);
  const practices = getSuggestedPractices(score);
  const reformerQuote = getReformerQuote(score);
  const verse = getPersonalizedVerse(areaScores);
  const sevenDayPlan = getSevenDayPlan(areaScores);
  const mentor = getReformerMentor(areaScores);
  const virtues = getVirtues(score, areaScores);

  const diagnoses = {
    worship: getDiagnostico("worship", areaScores.worship, userName),
    prayer: getDiagnostico("prayer", areaScores.prayer, userName),
    doctrine: getDiagnostico("doctrine", areaScores.doctrine, userName),
    habits: getDiagnostico("habits", areaScores.habits, userName),
    witness: getDiagnostico("witness", areaScores.witness, userName),
  } satisfies Record<AreaKey, string>;

  const handleDownloadGuide = () => {
    try {
      generateProtestantGuidePDF({
        userName,
        score,
        levelTitle: level.title,
        levelDescription: level.description,
        areaScores,
        diagnoses,
        verse,
        mentor,
        sevenDayPlan,
        virtues,
        recommendations: recomendacoes,
        practices,
        quote: reformerQuote,
      });
      toast.success("Your growth guide was saved. Check your downloads.");
    } catch (error) {
      console.error(error);
      toast.error("Could not generate PDF. Try again.");
    }
  };

  const handleShare = async () => {
    const text = `I took the Protestant Guide Christian walk quiz and scored ${score}% — ${level.title}. Try it!`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Protestant Guide Quiz", text, url: window.location.origin + "/quiz" });
      } catch {
        /* cancelled */
      }
    } else {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard.");
    }
  };

  const getScoreColor = () => {
    if (score >= 75) return "text-green-600";
    if (score >= 50) return "text-accent-ink";
    return "text-primary";
  };

  const getAreaColor = (percent: number) => {
    if (percent >= 70) return "bg-green-500";
    if (percent >= 40) return "bg-accent";
    return "bg-primary";
  };

  const areas: { key: AreaKey; label: string; icon: typeof Church; score: number }[] = [
    { key: "worship", label: "Worship & Church", icon: Church, score: areaScores.worship },
    { key: "prayer", label: "Prayer Life", icon: HandHeart, score: areaScores.prayer },
    { key: "doctrine", label: "Doctrine & Bible", icon: BookOpen, score: areaScores.doctrine },
    { key: "habits", label: "Christian Habits", icon: Heart, score: areaScores.habits },
    { key: "witness", label: "Witness", icon: Star, score: areaScores.witness },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 animate-slide-up">
      <div className="bg-card rounded-2xl shadow-sacred p-6 md:p-8 border border-border/50 mb-6">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{level.emoji}</div>
          <h2 className="font-display text-xl text-muted-foreground mb-2">Well done, {firstName}!</h2>
          <h3 className="font-display text-2xl md:text-3xl text-primary mb-4">{level.title}</h3>

          <div className="relative w-36 h-36 mx-auto mb-6">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="72" cy="72" r="64" stroke="currentColor" strokeWidth="12" fill="none" className="text-secondary" />
              <circle
                cx="72"
                cy="72"
                r="64"
                stroke="url(#goldGradient)"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${(score / 100) * 402} 402`}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(43 82% 46%)" />
                  <stop offset="100%" stopColor="hsl(38 90% 55%)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-4xl font-bold ${getScoreColor()}`}>{score}%</span>
              <span className="text-sm text-muted-foreground">score</span>
            </div>
          </div>

          <p className="text-foreground text-lg leading-relaxed max-w-2xl mx-auto">{level.description}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-secondary/50 rounded-xl p-4 text-center">
            <Trophy className="w-6 h-6 text-accent-ink mx-auto mb-2" />
            <span className="text-sm text-muted-foreground">Level</span>
            <p className="font-semibold text-foreground text-sm">{level.title}</p>
          </div>
          <div className="bg-secondary/50 rounded-xl p-4 text-center">
            <Target className="w-6 h-6 text-primary mx-auto mb-2" />
            <span className="text-sm text-muted-foreground">Questions</span>
            <p className="font-semibold text-foreground">30/30</p>
          </div>
          <div className="bg-secondary/50 rounded-xl p-4 text-center">
            <BookOpen className="w-6 h-6 text-accent-ink mx-auto mb-2" />
            <span className="text-sm text-muted-foreground">Points</span>
            <p className="font-semibold text-foreground">{Math.round(score * 0.9)}/90</p>
          </div>
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-accent/40 bg-card p-5 shadow-sacred md:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">Included with your results</p>
        <h3 className="mt-2 font-display text-xl text-primary md:text-2xl">
          Your Protestant growth guide is waiting at the end of this page
        </h3>
        <p className="mt-3 leading-relaxed text-foreground/85">
          {firstName}, keep reading your scores below. When you reach the bottom, download a personal PDF of at
          least 15 pages, written from this {score}% result as a {level.title}. It opens the gospel, the Five
          Solas, Scripture, the church, prayer, holiness, and witness, then gives you a plan for the pillar that
          needs the most care.
        </p>
        <a
          href="#download-guide"
          className="mt-4 inline-flex text-sm font-semibold text-primary underline underline-offset-4"
        >
          Go to the PDF download
        </a>
      </div>

      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 rounded-2xl p-6 md:p-8 border border-primary/20 mb-6 relative overflow-hidden">
        <Quote className="absolute top-4 right-4 w-16 h-16 text-primary/10" />
        <div className="relative z-10">
          <SectionHeading icon={Crown} title="Word from church history" subtitle={reformerQuote.santo} />
          <blockquote className="text-xl italic text-foreground mb-4 leading-relaxed">"{reformerQuote.citacao}"</blockquote>
          <p className="text-muted-foreground text-sm bg-background/50 rounded-lg p-3">💡 {reformerQuote.reflexao}</p>
        </div>
      </div>

      <div className="bg-card rounded-2xl shadow-sacred p-6 md:p-8 border border-border/50 mb-6">
        <SectionHeading icon={Target} title="Full diagnosis" subtitle="Your Protestant Christian walk" />
        <div className="space-y-4 mb-8">
          {areas.map((area) => (
            <div key={area.key}>
              <AreaBar area={area} getAreaColor={getAreaColor} />
            </div>
          ))}
        </div>
        <div className="space-y-4">
          {areas.map((area) => (
            <div key={area.key} className="bg-secondary/30 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <area.icon className="w-5 h-5 text-accent-ink" />
                <h4 className="font-semibold text-foreground">{area.label}</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {getDiagnostico(area.key, area.score, userName)}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-2xl shadow-sacred p-6 md:p-8 border border-border/50 mb-6">
        <SectionHeading icon={Shield} title="Reformer to learn from" subtitle="Model for your weakest area" />
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-6 text-center mb-4">
          <Users className="w-10 h-10 text-accent-ink mx-auto mb-4" />
          <h4 className="font-display text-2xl text-primary mb-1">{mentor.nome}</h4>
          <p className="text-accent-ink font-medium">{mentor.titulo}</p>
        </div>
        <div className="bg-secondary/30 rounded-xl p-4">
          <h5 className="font-semibold text-foreground mb-2 flex items-center gap-2">
            <Cross className="w-4 h-4 text-primary" />
            Prayer
          </h5>
          <p className="text-muted-foreground italic leading-relaxed">{mentor.oracao}</p>
        </div>
      </div>

      <div className="bg-card rounded-2xl shadow-sacred p-6 md:p-8 border border-border/50 mb-6">
        <SectionHeading icon={Flame} title="Virtues to grow" subtitle="Focus for spiritual growth" />
        <VirtueGrid virtues={virtues} />
      </div>

      <div className="bg-card rounded-2xl shadow-sacred p-6 md:p-8 border border-border/50 mb-6">
        <SectionHeading
          icon={Calendar}
          title={`7-day plan for ${firstName}`}
          subtitle="Personal challenge rooted in Scripture"
        />
        <div className="space-y-3">
          {sevenDayPlan.map((day, index) => (
            <div key={index} className="flex items-center gap-4 bg-secondary/30 rounded-xl p-4">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex flex-col items-center justify-center shrink-0">
                <span className="text-xs text-muted-foreground uppercase">Day</span>
                <span className="text-2xl font-bold text-primary">{index + 1}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-foreground">{day.dia}</span>
                  <span className="text-xs bg-accent/20 text-accent-ink px-2 py-0.5 rounded-full">{day.tempo}</span>
                </div>
                <p className="text-sm text-muted-foreground">{day.acao}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <VerseBlock verse={verse} />

      <div className="bg-card rounded-2xl shadow-sacred p-6 md:p-8 border border-border/50 mb-6">
        <SectionHeading icon={Star} title="Your level" subtitle="Where you are on the journey" />
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-6 mb-6 text-center">
          <span className="text-5xl mb-3 block">{level.emoji}</span>
          <h4 className="font-display text-2xl text-primary mb-2">{level.title}</h4>
          <p className="text-muted-foreground">{firstName}, your current level:</p>
        </div>
        <div className="space-y-2 mb-6">
          {resultLevels.map((lvl) => (
            <div
              key={lvl.title}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                level.title === lvl.title ? "bg-gold-gradient text-accent-foreground" : "bg-secondary/30 text-muted-foreground"
              }`}
            >
              <span className="text-xl">{lvl.emoji}</span>
              <span className={`flex-1 ${level.title === lvl.title ? "font-semibold" : ""}`}>{lvl.title}</span>
              <span className="text-sm">{lvl.minScore}%+</span>
            </div>
          ))}
        </div>
      </div>

      <GuideSection recomendacoes={recomendacoes} practices={practices} firstName={firstName} />

      <div
        id="download-guide"
        className="scroll-mt-6 bg-gradient-to-br from-primary via-primary to-accent rounded-2xl p-6 md:p-8 mb-6 text-primary-foreground relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="text-center">
            <Download className="w-8 h-8 mx-auto mb-4" />
            <h4 className="font-display text-2xl mb-2">Your Protestant growth guide (PDF)</h4>
            <p className="text-primary-foreground/85 mb-6 max-w-xl mx-auto">
              At least 15 pages, written for {firstName} from this quiz: the gospel, the Five Solas, and a plan
              aimed at the pillar that needs the most care.
            </p>
          </div>
          <ul className="mx-auto mb-6 grid max-w-xl gap-2 text-sm text-primary-foreground/90 sm:grid-cols-2">
            <li>Your five pillar scores, explained</li>
            <li>Justification, grace, and faith</li>
            <li>How Protestants read the Bible</li>
            <li>Church, baptism, and the Supper</li>
            <li>Prayer, holiness, and witness</li>
            <li>Your reformer, plus 7 and 30 days</li>
          </ul>
          <div className="text-center">
            <Button
              onClick={handleDownloadGuide}
              className="h-12 px-10 bg-white text-primary hover:bg-white/90 font-semibold"
            >
              <Download className="w-5 h-5 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <Button onClick={handleShare} variant="outline" className="flex-1 h-12">
          <Share2 className="w-4 h-4 mr-2" />
          Share result
        </Button>
        <Button onClick={onRestart} variant="outline" className="flex-1 h-12">
          <RotateCcw className="w-4 h-4 mr-2" />
          Retake quiz
        </Button>
      </div>

      <div className="bg-primary text-primary-foreground rounded-2xl p-6 text-center">
        <h4 className="font-display text-xl mb-2">Keep growing, {firstName}</h4>
        <p className="text-primary-foreground/80 text-sm mb-4">
          Explore Bible study, prayers, and devotionals on Protestant Guide.
        </p>
        <Button asChild variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Link to="/bible/">Explore Holy Bible</Link>
        </Button>
      </div>
    </div>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: typeof Target;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <div>
        <h3 className="font-display text-xl text-primary">{title}</h3>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}

function AreaBar({
  area,
  getAreaColor,
}: {
  area: { icon: typeof Church; label: string; score: number };
  getAreaColor: (n: number) => string;
}) {
  const Icon = area.icon;
  return (
    <>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">{area.label}</span>
        </div>
        <span className="text-sm font-bold text-foreground">{area.score}%</span>
      </div>
      <div className="h-3 bg-secondary rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${getAreaColor(area.score)}`}
          style={{ width: `${area.score}%` }}
        />
      </div>
    </>
  );
}

function VirtueGrid({ virtues }: { virtues: { nome: string; descricao: string }[] }) {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {virtues.map((v) => (
        <div key={v.nome} className="bg-secondary/30 rounded-xl p-4 text-center">
          <Star className="w-6 h-6 text-accent-ink mx-auto mb-3" />
          <h4 className="font-semibold text-foreground mb-1">{v.nome}</h4>
          <p className="text-sm text-muted-foreground">{v.descricao}</p>
        </div>
      ))}
    </div>
  );
}

function VerseBlock({ verse }: { verse: { texto: string; referencia: string } }) {
  return (
    <div className="bg-gradient-to-r from-accent/20 to-primary/20 rounded-2xl p-6 md:p-8 border border-accent/30 mb-6">
      <SectionHeading icon={Scroll} title="God's Word for you" subtitle="Meditate this week" />
      <div className="bg-background/50 rounded-xl p-6 text-center">
        <Cross className="w-10 h-10 text-primary mx-auto mb-4" />
        <blockquote className="text-xl italic text-foreground mb-3 leading-relaxed">"{verse.texto}"</blockquote>
        <cite className="text-accent-ink font-semibold">— {verse.referencia}</cite>
      </div>
    </div>
  );
}

function GuideSection({
  recomendacoes,
  practices,
  firstName,
}: {
  recomendacoes: string[];
  practices: string[];
  firstName: string;
}) {
  return (
    <div className="bg-card rounded-2xl shadow-sacred p-6 md:p-8 border border-border/50 mb-6">
      <SectionHeading icon={BookOpen} title={`Guide for ${firstName}`} subtitle="Personal next steps" />
      <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-accent-ink" />
        Recommendations
      </h4>
      <ul className="space-y-3 mb-8">
        {recomendacoes.map((rec, index) => (
          <li key={index} className="flex items-start gap-3 bg-secondary/30 rounded-lg p-3">
            <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold shrink-0">
              {index + 1}
            </span>
            <span className="text-foreground">{rec}</span>
          </li>
        ))}
      </ul>
      <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
        <Cross className="w-5 h-5 text-primary" />
        Spiritual practices for your level
      </h4>
      <div className="grid md:grid-cols-2 gap-3">
        {practices.map((item) => (
          <div key={item} className="flex items-center gap-3 bg-primary/5 rounded-lg p-3">
            <Heart className="w-4 h-4 text-accent-ink shrink-0" />
            <span className="text-foreground text-sm">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
