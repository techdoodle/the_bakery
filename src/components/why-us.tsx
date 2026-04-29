import { MotionInView } from "@/components/motion-in-view";
import { Section } from "@/components/section";

const pillars = [
  {
    title: "Small batches",
    body: "We bake in small runs so every cookie and cake feels special — never mass-produced.",
    bgImage: "/whyus/small-batches.png",
    bgPosition: "bg-right-bottom"
  },
  {
    title: "Real ingredients",
    body: "Butter, good chocolate, and spices you’d find in a home pantry. Nothing fussy, just honest flavor.",
    bgImage: "/whyus/real-ingredients.png",
    bgPosition: "bg-left-bottom"
  },
  {
    title: "Recipes from home",
    body: "The kind of treats you’d smell from the kitchen as a kid — warm, familiar, and made with care.",
    bgImage: "/whyus/recipes-from-home.png",
    bgPosition: "bg-right-top"
  }
] as const;

export function WhyUs() {
  return (
    <Section id="why" className="!py-8 sm:!py-10">
      <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-cream-50/50 p-5 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-[0.38] sm:opacity-[0.44]"
          style={{ backgroundImage: "url(/whyus/section-texture.svg)" }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-cream-50/70 via-cream-50/55 to-cream-50/80" />

        <MotionInView>
          <h2 className="font-serif text-balance text-2xl font-semibold text-cocoa sm:text-3xl">
            Why The Bakery
          </h2>
        </MotionInView>
        <MotionInView delay={0.06}>
          <p className="mt-2 max-w-prose text-sm leading-relaxed text-mocha-800/75 sm:text-base">
            A cozy home-baker vibe — the opposite of a cold storefront. Just good ingredients, patience,
            and love in every tray.
          </p>
        </MotionInView>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {pillars.map(({ title, body, bgImage, bgPosition }, i) => (
            <MotionInView key={title} delay={0.08 + i * 0.05}>
              <div className="relative h-full overflow-hidden rounded-2xl border border-black/10 shadow-sm">
                <div
                  aria-hidden="true"
                  className={[
                    "pointer-events-none absolute inset-0 -z-10 bg-cover bg-no-repeat opacity-[0.35] sm:opacity-[0.4]",
                    bgPosition
                  ].join(" ")}
                  style={{ backgroundImage: `url(${bgImage})` }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-cream-50/88 via-cream-50/92 to-cream-50/96"
                />

                <div className="p-5">
                  <div className="rounded-xl bg-cream-50/70 p-4 backdrop-blur-[1px]">
                    <h3 className="font-serif text-lg font-semibold text-cocoa">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mocha-800/85">{body}</p>
                  </div>
                </div>
              </div>
            </MotionInView>
          ))}
        </div>
      </div>
    </Section>
  );
}
