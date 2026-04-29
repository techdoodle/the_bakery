"use client";

import { MessageCircle, PhoneCall } from "lucide-react";
import { MotionInView } from "@/components/motion-in-view";

export function OrderCta({
  phoneLabel,
  phoneTel,
  whatsappUrl,
  hoursLine,
  areaLine
}: {
  phoneLabel: string;
  phoneTel: string;
  whatsappUrl: string;
  hoursLine: string;
  areaLine: string;
}) {
  return (
    <div className="rounded-3xl border border-black/10 bg-gradient-to-br from-white via-white to-cream-100/70 p-6 shadow-soft sm:p-8">
      <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <MotionInView>
            <h2 className="font-serif text-balance text-2xl font-semibold text-cocoa sm:text-3xl">
              Ready to order?
            </h2>
          </MotionInView>
          <MotionInView delay={0.06}>
            <p className="mt-3 max-w-prose text-pretty text-sm leading-relaxed text-mocha-800/75 sm:text-base">
              Call or message us — we’ll help you choose the perfect cookies or cake for your moment.
            </p>
          </MotionInView>
          <MotionInView delay={0.1}>
            <div className="mt-4 flex flex-col gap-2 text-sm text-mocha-800/80">
              <p>
                <span className="font-semibold text-cocoa">Hours:</span> {hoursLine}
              </p>
              <p>
                <span className="font-semibold text-cocoa">Area:</span> {areaLine}
              </p>
            </div>
          </MotionInView>
        </div>

        <MotionInView delay={0.12}>
          <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
            <p className="text-xs font-medium tracking-wide text-mocha-800/60">Phone</p>
            <p className="mt-1 text-lg font-semibold text-mocha-800">{phoneLabel}</p>
            <a
              href={`tel:${phoneTel}`}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-mocha-700 px-4 py-3 text-sm font-semibold text-cream-50 outline-none transition hover:bg-mocha-800 focus-visible:ring-2 focus-visible:ring-mocha-600/40"
              aria-label={`Call The Bakery at ${phoneLabel}`}
            >
              <PhoneCall className="size-4" aria-hidden="true" />
              Call to order
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-mocha-700/25 bg-cream-50 px-4 py-3 text-sm font-semibold text-mocha-800 outline-none transition hover:bg-cream-100 focus-visible:ring-2 focus-visible:ring-mocha-600/40"
              aria-label="Message The Bakery on WhatsApp"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
            <p className="mt-3 text-xs text-mocha-800/60">Call or message us anytime to order.</p>
          </div>
        </MotionInView>
      </div>
    </div>
  );
}
