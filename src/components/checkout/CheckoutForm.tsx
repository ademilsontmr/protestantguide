import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { STRIPE_FAITH_QUIZ } from "@/lib/stripeConfig";

const INCLUDED = [
  "Your personal letter and faith portrait",
  "Your seven-day plan",
  "The 40-page PDF guide, yours to keep",
  "Ready right after payment",
];

interface CheckoutFormProps {
  name: string;
  onNameChange: (name: string) => void;
  /** Saves the name on this device; the payment page opens only when this succeeds. */
  onSave: (name: string) => Promise<boolean>;
  sessionId?: string;
}

async function createStripeSession(quizSessionId?: string): Promise<string> {
  const res = await fetch("/api/create-checkout-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quizSessionId }),
  });
  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!res.ok || !data.url) throw new Error(data.error || `Checkout failed (${res.status})`);
  return data.url;
}

export function CheckoutForm({ name, onNameChange, onSave, sessionId }: CheckoutFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [opening, setOpening] = useState(false);

  // Coming back from Stripe with the browser's back button restores this page mid-loading.
  useEffect(() => {
    const reset = (event: PageTransitionEvent) => event.persisted && setOpening(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setOpening(true);
    try {
      if (!(await onSave(name.trim()))) throw new Error("Quiz session could not be saved");
      window.location.href = await createStripeSession(sessionId);
    } catch (cause) {
      console.error(cause);
      setError("We could not open the payment page. You have not been charged. Please try again.");
      setOpening(false);
    }
  };

  return (
    <form
      id="unlock"
      onSubmit={submit}
      className="scroll-mt-6 rounded-2xl bg-surface-elevated p-6 text-text shadow-2xl md:p-8"
    >
      <h2 className="font-display text-2xl text-primary">Receive your results and guide</h2>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-3">
        <span className="text-3xl font-bold text-primary">US$ {STRIPE_FAITH_QUIZ.amountUsd.toFixed(2)}</span>
        <span className="text-text-muted">One payment. No subscription.</span>
      </p>

      <ul className="mt-5 space-y-2">
        {INCLUDED.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-ink" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-2">
        <Label htmlFor="checkout-name" className="text-base font-semibold">
          Your name <span className="font-normal text-text-muted">(optional)</span>
        </Label>
        <Input
          id="checkout-name"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          maxLength={60}
          autoComplete="name"
          aria-describedby="checkout-name-note"
          className="h-12 border-border bg-background text-base md:text-base"
        />
        <p id="checkout-name-note" className="text-sm text-text-muted">
          For the cover of your guide and your letter. It stays on this device.
        </p>
      </div>

      <Button
        type="submit"
        disabled={opening}
        className="mt-6 h-14 w-full bg-accent text-base font-semibold text-accent-foreground hover:bg-accent/90"
      >
        {opening ? <Loader2 className="animate-spin" /> : null}
        {opening ? "Opening secure payment…" : "Get my results and guide"}
        {opening ? null : <ArrowRight />}
      </Button>
      {error && (
        <p role="alert" className="mt-3 text-sm text-error">
          {error}
        </p>
      )}
      <p className="mt-4 flex items-start justify-center gap-2 text-sm text-text-muted">
        <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        Secure payment with Stripe. We never see your card number.
      </p>
      <p className="mt-2 text-center text-sm text-text-muted">
        By continuing you agree to our{" "}
        <a href="/terms/" className="underline underline-offset-2 hover:text-primary">
          Terms
        </a>{" "}
        and{" "}
        <a href="/privacy/" className="underline underline-offset-2 hover:text-primary">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
