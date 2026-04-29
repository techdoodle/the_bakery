import { Quote } from "lucide-react";
import { MotionInView } from "@/components/motion-in-view";
import { Section } from "@/components/section";

const quotes = [
  {
    text: "“Every bite feels like a warm hug from home. The shortbread is pure comfort.”",
    name: "Neelu",
    place: ""
  },
  {
    text: "“The chocolate cake made our family evening extra special — soft, rich, and unforgettable.”",
    name: "Sanchita",
    place: ""
  },
  {
    text: "“Fresh, heartfelt, and beautifully packed — you can taste the love in every cookie.”",
    name: "Pranab",
    place: ""
  }
] as const;

export function Testimonials() {
  return (
    <Section id="reviews" className="!py-10 sm:!py-12">
      <MotionInView>
        <h2 className="font-serif text-balance text-2xl font-semibold text-cocoa sm:text-3xl">
          Sweet words
        </h2>
      </MotionInView>
      <MotionInView delay={0.06}>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-mocha-800/75 sm:text-base">
          Kind words from lovely customers who made our baking journey even sweeter.
        </p>
      </MotionInView>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {quotes.map((q, i) => (
          <MotionInView key={q.name} delay={0.08 + i * 0.05}>
            <figure className="flex h-full flex-col rounded-2xl border border-black/10 bg-cream-50/90 p-5 shadow-sm">
              <Quote className="size-8 text-biscuit-dark/50" aria-hidden="true" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-mocha-800/85">
                {q.text}
              </blockquote>
              <figcaption className="mt-4 border-t border-black/10 pt-3 text-xs text-mocha-800/65">
                <span className="font-semibold text-mocha-800">{q.name}</span>
                <span className="text-mocha-800/50"> · {q.place}</span>
              </figcaption>
            </figure>
          </MotionInView>
        ))}
      </div>
    </Section>
  );
}
