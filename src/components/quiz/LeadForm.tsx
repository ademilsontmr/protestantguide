import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Phone, Mail, Lock, Loader2, ArrowRight } from "lucide-react";
import { STRIPE_FAITH_QUIZ } from "@/lib/stripeConfig";

export interface CustomerData {
  name: string;
  email: string;
  phone: string;
}

interface LeadFormProps {
  onSubmit: (data: CustomerData) => void;
  isSubmitting?: boolean;
  normalizedScore?: number;
}

export function LeadForm({ onSubmit, isSubmitting = false, normalizedScore }: LeadFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerData, string>>>({});

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 15);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    if (digits.length <= 10) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    }
    return `+${digits.slice(0, digits.length - 10)} (${digits.slice(-10, -7)}) ${digits.slice(-7, -4)}-${digits.slice(-4)}`;
  };

  const validateEmail = (value: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhone(e.target.value));
  };

  const validate = () => {
    const newErrors: Partial<Record<keyof CustomerData, string>> = {};

    if (!name.trim()) {
      newErrors.name = "Please enter your name";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      newErrors.phone = "Please enter a valid phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.replace(/\D/g, ""),
      });
    }
  };

  return (
    <div className="w-full animate-slide-up">
      <div className="bg-surface rounded-2xl shadow-soft p-6 md:p-8 border border-border/50 ring-1 ring-accent/10">
        <div className="mb-6 md:mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-ink mb-2">Final step</p>
          <h3 className="font-display text-xl md:text-2xl text-primary mb-2">
            Where should we send your full results?
          </h3>
          <p className="text-sm text-text-muted leading-relaxed">
            {typeof normalizedScore === "number" ? (
              <>
                Your score (<strong className="text-text">{normalizedScore}/100</strong>) and pillar breakdown
                unlock immediately after{" "}
                <strong className="text-text">US$ {STRIPE_FAITH_QUIZ.amountUsd.toFixed(2)}</strong> secure
                checkout.
              </>
            ) : (
              <>
                Unlock your complete faith profile for a one-time{" "}
                <strong className="text-text">US$ {STRIPE_FAITH_QUIZ.amountUsd.toFixed(2)}</strong>.
              </>
            )}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-text font-medium">
              Full name *
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <Input
                id="name"
                type="text"
                placeholder="John Smith"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={100}
                autoComplete="name"
                className="pl-10 h-12 bg-background border-border focus:border-accent focus:ring-accent"
              />
            </div>
            {errors.name && <p className="text-error text-sm">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-text font-medium">
              Email for your PDF & results *
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <Input
                id="email"
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={255}
                autoComplete="email"
                className="pl-10 h-12 bg-background border-border focus:border-accent focus:ring-accent"
              />
            </div>
            {errors.email && <p className="text-error text-sm">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-text font-medium">
              Phone number *
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <Input
                id="phone"
                type="tel"
                placeholder="(555) 123-4567"
                value={phone}
                onChange={handlePhoneChange}
                maxLength={20}
                autoComplete="tel"
                className="pl-10 h-12 bg-background border-border focus:border-accent focus:ring-accent"
              />
            </div>
            {errors.phone && <p className="text-error text-sm">{errors.phone}</p>}
          </div>

          <div className="flex items-start gap-2 text-sm text-text-muted bg-secondary/50 p-3 rounded-lg">
            <Lock className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>
              We use your details only to deliver your assessment and optional faith resources. Never sold. Unsubscribe
              anytime.
            </span>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-14 bg-gradient-accent hover:opacity-90 text-accent-foreground font-semibold text-lg shadow-glow transition-all duration-300 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Preparing checkout…
              </>
            ) : (
              <>
                Unlock my full results — US$ {STRIPE_FAITH_QUIZ.amountUsd.toFixed(2)}
                <ArrowRight className="w-5 h-5 ml-2" />
              </>
            )}
          </Button>

          <p className="text-center text-xs text-text-muted">
            By continuing you agree to our{" "}
            <a href="/terms/" className="underline hover:text-primary">
              Terms
            </a>{" "}
            and{" "}
            <a href="/privacy/" className="underline hover:text-primary">
              Privacy Policy
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  );
}
