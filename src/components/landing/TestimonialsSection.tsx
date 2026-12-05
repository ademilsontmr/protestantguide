import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rachel M.",
    location: "Texas, USA",
    text: "Finally a site that explains the Protestant Bible without extra books—clear and searchable.",
  },
  {
    name: "David K.",
    location: "Georgia, USA",
    text: "The Lord's Prayer breakdown helped our small group. Great for newcomers.",
  },
  {
    name: "Emily S.",
    location: "Ohio, USA",
    text: "Daily devotional articles are short enough for breakfast and still Scripture-heavy.",
  },
  {
    name: "James T.",
    location: "North Carolina, USA",
    text: "Five Solas page answered what I was googling after visiting a Reformed church.",
  },
  {
    name: "Michelle A.",
    location: "Florida, USA",
    text: "John study guide saved me hours prepping youth lesson outlines.",
  },
  {
    name: "Brian L.",
    location: "Tennessee, USA",
    text: "Christian living section on anxiety felt honest—faith plus real life.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-primary px-4 py-16 text-button-text md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-ink">Readers</p>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            What visitors are saying
          </h2>
          <p className="mt-3 text-button-text/75">
            Protestant believers using Protestant Guide for Bible search and daily growth.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="rounded-2xl border border-button-text/15 bg-button-text/5 p-6"
            >
              <Quote className="mb-3 h-6 w-6 text-gold" />
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed text-button-text/90">{item.text}</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-button-text">
                {item.name}
                <span className="mt-0.5 block text-xs font-normal text-button-text/75">
                  {item.location}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
