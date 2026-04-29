import Image from "next/image";

export type Product = {
  name: string;
  description: string;
  meta?: string;
  tags?: string[];
  kind: "cookie" | "cake";
  image: string;
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white/90 shadow-sm outline-none transition hover:-translate-y-0.5 hover:shadow-md focus-within:ring-2 focus-within:ring-mocha-600/40">
      <div className="relative aspect-[4/3] overflow-hidden bg-biscuit-light/35">
        <Image
          src={product.image}
          alt={`${product.name} photo`}
          fill
          sizes="(min-width: 640px) 33vw, 100vw"
          className="object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/12 via-transparent to-white/18" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h4 className="font-serif text-base font-semibold leading-snug text-cocoa">
            {product.name}
          </h4>
        </div>
        {product.meta ? (
          <p className="mt-1 text-xs font-medium text-mocha-700">{product.meta}</p>
        ) : null}
        <p className="mt-2 flex-1 text-xs leading-relaxed text-mocha-800/75">
          {product.description}
        </p>
        {product.tags && product.tags.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-biscuit-dark/20 bg-biscuit-light/50 px-2 py-0.5 text-[10px] font-medium text-mocha-800"
              >
                {t}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
