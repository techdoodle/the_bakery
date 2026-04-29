import Image from "next/image";
import Link from "next/link";
import { Phone, Wheat } from "lucide-react";
import { DividerWave } from "@/components/divider";
import { HowToOrder } from "@/components/how-to-order";
import { MotionInView } from "@/components/motion-in-view";
import { OrderCta } from "@/components/order-cta";
import { ProductCard, type Product } from "@/components/product-card";
import { Section } from "@/components/section";
import { Testimonials } from "@/components/testimonials";
import { TrustStrip } from "@/components/trust-strip";
import { WhyUs } from "@/components/why-us";

const PHONE_LABEL = "+91 8790326302";
const PHONE_TEL = "+918790326302";
const WHATSAPP_URL = "https://wa.me/918790326302";
const HOURS_LINE = "Tue–Sun, 10am–6pm";
const AREA_LINE = "Delivery only — we collect your address after you contact us";

const cookies: Product[] = [
  {
    kind: "cookie",
    name: "Chocolate Chip",
    description: "Buttery, golden edges with melty chocolate.",
    meta: "From ~₹350 / dozen",
    tags: ["Best seller"],
    image: "/menu/chocolate-chip.png"
  },
  {
    kind: "cookie",
    name: "Oatmeal Raisin",
    description: "Cozy spice, soft oats, and a gentle sweetness.",
    meta: "From ~₹320 / dozen",
    tags: ["Contains nuts"],
    image: "/menu/oatmeal-raisin.png"
  },
  {
    kind: "cookie",
    name: "Butter Shortbread",
    description: "Crumbly, classic, and made for chai moments.",
    meta: "From ~₹280 / box",
    image: "/menu/butter-shortbread.png"
  },
  {
    kind: "cookie",
    name: "Double Chocolate",
    description: "Rich cocoa cookie with chocolate chunks.",
    meta: "From ~₹380 / dozen",
    tags: ["Indulgent"],
    image: "/menu/double-chocolate.png"
  }
];

const cakes: Product[] = [
  {
    kind: "cake",
    name: "Classic Vanilla",
    description: "Soft sponge with a light, creamy finish.",
    meta: "6\" from ~₹900",
    tags: ["24h notice"],
    image: "/menu/classic-vanilla.png"
  },
  {
    kind: "cake",
    name: "Rich Chocolate",
    description: "Deep cocoa layers that feel like a hug.",
    meta: "6\" from ~₹950",
    tags: ["Best seller", "24h notice"],
    image: "/menu/rich-chocolate.png"
  },
  {
    kind: "cake",
    name: "Red Velvet",
    description: "Velvety crumb with a gentle tang.",
    meta: "6\" from ~₹980",
    tags: ["24h notice"],
    image: "/menu/red-velvet.png"
  },
  {
    kind: "cake",
    name: "Carrot Walnut",
    description: "Warm spices, tender bite, and crunch.",
    meta: "6\" from ~₹920",
    tags: ["Contains nuts", "24h notice"],
    image: "/menu/carrot-walnut.png"
  }
];

export default function Home() {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-mocha-800/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6">
          <Link
            href="#main"
            className="flex min-w-0 items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-cream-100/50"
            aria-label="The Bakery, back to top"
          >
            <Wheat
              className="hidden size-9 shrink-0 text-biscuit-light sm:block"
              aria-hidden="true"
            />
            <span>
              <span className="block font-serif text-xl font-semibold tracking-tight text-cream-50">
                The Bakery
              </span>
              <span className="block text-xs text-cream-50/75 sm:text-sm">
                Home-baked, with love
              </span>
            </span>
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
            <a
              href={`tel:${PHONE_TEL}`}
              className="hidden items-center gap-2 rounded-full border border-cream-50/20 bg-black/15 px-3 py-1.5 text-sm font-medium text-cream-50 outline-none transition hover:bg-black/25 focus-visible:ring-2 focus-visible:ring-cream-100/50 sm:inline-flex"
              aria-label={`Call ${PHONE_LABEL}`}
            >
              <Phone className="size-4 shrink-0" aria-hidden="true" />
              {PHONE_LABEL}
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex size-10 items-center justify-center rounded-full border border-cream-50/20 bg-black/15 text-cream-50 outline-none focus-visible:ring-2 focus-visible:ring-cream-100/50 sm:hidden"
              aria-label={`Call ${PHONE_LABEL}`}
            >
              <Phone className="size-4" aria-hidden="true" />
            </a>

            <nav className="flex flex-wrap items-center gap-1 text-sm">
              <Link
                href="#products"
                className="rounded-md px-2 py-2 text-cream-50/85 outline-none transition hover:text-cream-50 focus-visible:ring-2 focus-visible:ring-cream-100/50 sm:px-3"
              >
                Menu
              </Link>
              <Link
                href="#why"
                className="rounded-md px-2 py-2 text-cream-50/85 outline-none transition hover:text-cream-50 focus-visible:ring-2 focus-visible:ring-cream-100/50 sm:px-3"
              >
                Why us
              </Link>
              <Link
                href="#story"
                className="rounded-md px-2 py-2 text-cream-50/85 outline-none transition hover:text-cream-50 focus-visible:ring-2 focus-visible:ring-cream-100/50 sm:px-3"
              >
                Story
              </Link>
              <Link
                href="#how"
                className="rounded-md px-2 py-2 text-cream-50/85 outline-none transition hover:text-cream-50 focus-visible:ring-2 focus-visible:ring-cream-100/50 sm:px-3"
              >
                How
              </Link>
              <Link
                href="#reviews"
                className="rounded-md px-2 py-2 text-cream-50/85 outline-none transition hover:text-cream-50 focus-visible:ring-2 focus-visible:ring-cream-100/50 sm:px-3"
              >
                Reviews
              </Link>
              <Link
                href="#order"
                className="rounded-md bg-cream-100 px-3 py-2 font-semibold text-mocha-800 shadow-sm outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-cream-100/50"
              >
                Order
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main id="main">
        <Section className="!pb-4 !pt-8 sm:!pb-6 sm:!pt-10">
          <MotionInView>
            <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-cream-50 shadow-soft">
              <Image
                src="/hero.png"
                alt="The Bakery banner image."
                width={2400}
                height={1200}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </MotionInView>
          <div className="mt-6">
            <TrustStrip />
          </div>
        </Section>

        <DividerWave />
        <WhyUs />
        <DividerWave flip />

        <section id="story" className="relative border-y border-black/10 bg-mocha-800">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"
            }}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="rounded-3xl border border-cream-100/20 bg-black/15 p-6 shadow-soft sm:p-8">
              <MotionInView>
                <h2 className="font-serif text-balance text-2xl font-semibold text-cream-50 sm:text-3xl">
                  Baking goodness, like back then
                </h2>
              </MotionInView>
              <MotionInView delay={0.06}>
                <p className="mt-3 max-w-3xl text-pretty text-sm leading-relaxed text-cream-50/85 sm:text-base">
                  Remember the scent of warm cookies drifting through the house — and how a simple
                  slice of cake could turn an ordinary evening into a little celebration? That’s the
                  feeling we bake toward: homely, honest treats that taste like care, not a factory.
                </p>
              </MotionInView>
              <MotionInView delay={0.12}>
                <p className="mt-4 max-w-3xl text-pretty text-sm font-medium leading-relaxed text-cream-50/90 sm:text-base">
                  With love from our tiny home kitchen.
                </p>
              </MotionInView>
            </div>
          </div>
        </section>

        <DividerWave />
        <Section id="products" className="!pt-10 sm:!pt-12">
          <MotionInView>
            <h2 className="font-serif text-balance text-2xl font-semibold text-cocoa sm:text-3xl">
              Our small menu
            </h2>
          </MotionInView>
          <MotionInView delay={0.06}>
            <p className="mt-2 max-w-prose text-sm leading-relaxed text-mocha-800/75 sm:text-base">
              Limited products, made with care and priced transparently.
            </p>
          </MotionInView>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-black/10 bg-cream-50/80 p-5 shadow-soft sm:p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-lg font-semibold text-cocoa">Cookies</h3>
                <span className="text-xs font-medium text-mocha-800/60">4 types</span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {cookies.map((p) => (
                  <ProductCard key={p.name} product={p} />
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-black/10 bg-cream-50/80 p-5 shadow-soft sm:p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-lg font-semibold text-cocoa">Cakes</h3>
                <span className="text-xs font-medium text-mocha-800/60">4 types</span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {cakes.map((p) => (
                  <ProductCard key={p.name} product={p} />
                ))}
              </div>
            </div>
          </div>
        </Section>

        <DividerWave flip />
        <HowToOrder />
        <DividerWave />
        <Testimonials />

        <Section id="order" className="!pb-16 !pt-4">
          <OrderCta
            phoneLabel={PHONE_LABEL}
            phoneTel={PHONE_TEL}
            whatsappUrl={WHATSAPP_URL}
            hoursLine={HOURS_LINE}
            areaLine={AREA_LINE}
          />
        </Section>
      </main>

      <footer className="border-t border-black/10 bg-cream-50/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-mocha-800/75 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p>© {new Date().getFullYear()} The Bakery</p>
            <p className="mt-1">Made fresh daily • Made to feel like home</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
