import Image from "next/image";
import Link from "next/link";
import { getCategories, getProducts, getHeroImages } from "@/lib/queries";
import { ProductCard } from "@/components/store/product-card";

const CATEGORY_TILES: Record<string, string> = {
  pret: "/products/zila-11.jpg",
  formals: "/products/zila-01.jpg",
  unstitched: "/products/zila-23.jpg",
  luxury: "/products/zila-04.jpg",
};

export default async function HomePage() {
  const [categories, featured, newArrivals, heroImages] = await Promise.all([
    getCategories(),
    getProducts({ featured: true, limit: 4 }),
    getProducts({ limit: 8 }),
    getHeroImages(),
  ]);

  return (
    <div>
      {/* ——— Hero ——— */}
      <section className="relative overflow-hidden bg-blush">
        <p
          className="pointer-events-none select-none absolute -right-6 top-8 font-urdu text-[11rem] leading-none text-gold/10"
          aria-hidden
        >
          زلہ
        </p>
        <div className="mx-auto max-w-7xl px-4 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-14 items-center">
          <div className="fade-up">
            <p className="eyebrow divider-dot max-w-xs">The First Collection</p>
            <h1 className="mt-6 font-display-alt text-4xl sm:text-5xl lg:text-6xl leading-[1.15] text-ink">
              ZILA —
              <br />
              <span className="text-gold">where elegance becomes identity</span>
            </h1>
            <p className="mt-6 max-w-md text-ink-soft leading-relaxed">
              Pret, formals and stitched pieces crafted for the modern
              Pakistani woman.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="bg-ink text-cream text-xs tracking-[0.22em] uppercase px-8 py-4 hover:bg-gold transition-colors"
              >
                Shop the Collection
              </Link>
            </div>
          </div>

          {heroImages.length > 0 && (
            <div className="relative h-[420px] sm:h-[520px] fade-in hidden sm:block">
              {heroImages[0] && (
                <div className="absolute right-0 top-0 w-[62%] aspect-[3/4] border border-gold/40 bg-parchment">
                  <Image
                    src={heroImages[0]}
                    alt="Zila formals"
                    fill
                    priority
                    sizes="(max-width: 1024px) 60vw, 30vw"
                    className="object-cover p-3"
                  />
                </div>
              )}
              {heroImages[1] && (
                <div className="absolute left-0 bottom-0 w-[48%] aspect-[3/4] border border-gold/40 bg-parchment shadow-[24px_24px_60px_rgba(59,52,48,0.12)]">
                  <Image
                    src={heroImages[1]}
                    alt="Zila bridal formals"
                    fill
                    sizes="(max-width: 1024px) 45vw, 22vw"
                    className="object-cover p-3"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ——— Categories ——— */}
      {categories.length > 0 && (
      <section className="mx-auto max-w-7xl px-4 sm:px-8 py-20">
        <p className="eyebrow divider-dot max-w-sm mx-auto justify-center text-center">
          Shop by Category
        </p>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((c, i) => (
            <Link
              key={c._id}
              href={`/products?category=${c.slug}`}
              className="group img-zoom relative aspect-[3/4] fade-up"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <Image
                src={CATEGORY_TILES[c.slug] ?? "/products/cream.svg"}
                alt={c.name}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-ink/0" />
              <span className="absolute bottom-5 left-0 right-0 text-center text-cream font-display text-2xl tracking-wide">
                {c.name}
              </span>
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-0 bg-gold group-hover:w-2/3 transition-all duration-500" />
            </Link>
          ))}
        </div>
      </section>
      )}

      {/* ——— Featured ——— */}
      {featured.length > 0 && (
        <section className="bg-parchment border-y border-blush-deep/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-8 py-20">
            <div className="text-center mb-10">
              <h2 className="font-display text-4xl text-ink">
                Classic Collection
              </h2>
              <Link
                href="/products"
                className="link-underline inline-block mt-3 text-xs tracking-[0.2em] uppercase text-ink-soft"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
              {featured.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ——— The Zila Promise ——— */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8 py-20">
        <div className="grid sm:grid-cols-3 gap-10 text-center">
          {[
            {
              title: "Made to Measure",
              text: "Share your measurements at checkout and we tailor every piece to fit you — perfectly.",
            },
            {
              title: "Cash on Delivery",
              text: "Pay at your doorstep, anywhere in Pakistan. No cards, no worries.",
            },
            {
              title: "Crafted with Care",
              text: "Hand-finished detailing and fabrics chosen to last far beyond a season.",
            },
          ].map((f, i) => (
            <div key={f.title} className="fade-up" style={{ animationDelay: `${i * 120}ms` }}>
              <p className="divider-dot text-gold w-24 mx-auto" aria-hidden />
              <h3 className="mt-5 font-display text-2xl text-ink">{f.title}</h3>
              <p className="mt-3 text-sm text-ink-soft leading-relaxed max-w-xs mx-auto">
                {f.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ——— New Arrivals ——— */}
      {newArrivals.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-8 pb-20">
          <div className="text-center mb-10">
            <p className="eyebrow">Just In</p>
            <h2 className="mt-2 font-display text-4xl text-ink">New Arrivals</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
            {newArrivals.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* ——— Story band ——— */}
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 py-24 text-center">
          <p className="font-urdu text-5xl text-gold-light" aria-hidden>
            زلہ
          </p>
          <p className="mt-8 font-display text-3xl sm:text-4xl leading-snug text-cream">
            &ldquo;Every woman deserves clothing that was made
            <em className="text-gold-light"> for her</em>.&rdquo;
          </p>
          <p className="mt-6 text-sm text-cream/60 max-w-xl mx-auto leading-relaxed">
            ZILA is a celebration of quiet elegance and timeless beauty,
            thoughtfully created for those who find confidence in simplicity,
            individuality in detail, and beauty in the art of being
            effortlessly themselves.
          </p>
          <Link
            href="/products"
            className="inline-block mt-10 border border-gold-light text-gold-light text-xs tracking-[0.22em] uppercase px-8 py-4 hover:bg-gold-light hover:text-ink transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  );
}
