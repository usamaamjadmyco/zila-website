import type { Metadata } from "next";
import { connectDB } from "@/lib/db";
import { Setting } from "@/models/Setting";
import { HERO_DEFAULTS } from "@/lib/utils";
import { HeroImagesForm } from "@/components/admin/hero-images-form";

export const metadata: Metadata = { title: "Appearance" };
export const dynamic = "force-dynamic";

export default async function AdminAppearancePage() {
  await connectDB();
  const hero = await Setting.findOne({ key: "hero" }).lean();
  const images = hero ? hero.images : HERO_DEFAULTS;

  return (
    <div className="max-w-2xl">
      <p className="eyebrow">Customise</p>
      <h1 className="mt-1 font-display text-4xl text-ink">Appearance</h1>

      <section className="mt-8">
        <h2 className="font-display text-2xl text-ink">Hero Images</h2>
        <p className="mt-2 text-sm text-ink-soft leading-relaxed">
          The two portrait images in the homepage hero. The first appears
          top-right, the second bottom-left. Remove both to show the hero text
          without images.
        </p>
        <div className="mt-5">
          <HeroImagesForm initial={images} />
        </div>
      </section>
    </div>
  );
}
