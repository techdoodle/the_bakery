import { ListOrdered, MessageCircle, Truck } from "lucide-react";
import { MotionInView } from "@/components/motion-in-view";
import { Section } from "@/components/section";

const steps = [
  {
    step: 1,
    icon: ListOrdered,
    title: "Browse the menu",
    body: "Pick your cookies and cakes — we keep the list small on purpose."
  },
  {
    step: 2,
    icon: MessageCircle,
    title: "Call or WhatsApp us",
    body: "Tell us what you’d like, when you need it, and any allergies or notes."
  },
  {
    step: 3,
    icon: Truck,
    title: "We deliver to you",
    body: "After you contact us, we’ll confirm your order and take your delivery address."
  }
] as const;

export function HowToOrder() {
  return (
    <Section id="how" className="!py-10 sm:!py-12">
      <MotionInView>
        <h2 className="font-serif text-balance text-2xl font-semibold text-cocoa sm:text-3xl">
          How to order
        </h2>
      </MotionInView>
      <MotionInView delay={0.06}>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-mocha-800/75 sm:text-base">
          No cart, no stress — just a quick chat so we can bake exactly what you need.
        </p>
      </MotionInView>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {steps.map(({ step, icon: Icon, title, body }, i) => (
          <MotionInView key={step} delay={0.08 + i * 0.05}>
            <div className="relative h-full rounded-2xl border border-black/10 bg-white/80 p-5 shadow-sm">
              <span className="absolute right-4 top-4 font-serif text-3xl font-semibold text-biscuit-dark/40">
                {step}
              </span>
              <div className="flex size-10 items-center justify-center rounded-full bg-mocha-700 text-cream-50">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold text-cocoa">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mocha-800/75">{body}</p>
            </div>
          </MotionInView>
        ))}
      </div>
      <MotionInView delay={0.22}>
        <p className="mt-6 rounded-xl border border-biscuit-dark/25 bg-biscuit-light/40 px-4 py-3 text-center text-xs leading-relaxed text-mocha-800 sm:text-sm">
          <strong className="font-semibold text-cocoa">Lead time:</strong> cakes need about{" "}
          <strong>24 hours</strong> notice; cookies are often <strong>same-day</strong> (subject to
          availability). We’ll always confirm when you message us.
        </p>
      </MotionInView>
    </Section>
  );
}
