import { Clock, Heart, Phone } from "lucide-react";
import { MotionInView } from "@/components/motion-in-view";

const items = [
  {
    icon: Heart,
    title: "Baked fresh daily",
    body: "Small batches from a home kitchen."
  },
  {
    icon: Clock,
    title: "Delivery available",
    body: "No pickup service — we deliver your order."
  },
  {
    icon: Phone,
    title: "Order by phone or WhatsApp",
    body: "We’ll confirm your batch and collect your delivery address."
  }
] as const;

export function TrustStrip() {
  return (
    <MotionInView>
      <div className="grid gap-4 rounded-2xl border border-black/10 bg-white/70 p-4 shadow-sm sm:grid-cols-3 sm:p-5">
        {items.map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            className="flex gap-3 rounded-xl border border-black/5 bg-cream-50/80 p-4"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-biscuit/35 text-mocha-800">
              <Icon className="size-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-serif text-sm font-semibold text-cocoa">{title}</p>
              <p className="mt-1 text-xs leading-relaxed text-mocha-800/75">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </MotionInView>
  );
}
