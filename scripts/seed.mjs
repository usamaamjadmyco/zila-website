// Seeds categories and sample products.
// Run: npm run seed  (uses .env.local via node --env-file)
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/zila";

const CategorySchema = new mongoose.Schema(
  { name: String, slug: { type: String, unique: true } },
  { timestamps: true },
);
const ProductSchema = new mongoose.Schema(
  {
    name: String,
    slug: { type: String, unique: true },
    description: String,
    price: Number,
    compareAtPrice: { type: Number, default: null },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", default: null },
    images: [String],
    sizes: [String],
    fabric: String,
    details: [String],
    featured: Boolean,
    inStock: Boolean,
  },
  { timestamps: true },
);
const Category = mongoose.models.Category ?? mongoose.model("Category", CategorySchema);
const Product = mongoose.models.Product ?? mongoose.model("Product", ProductSchema);

const img = (...names) => names.map((n) => `/products/${n}.jpg`);
const SIZES = ["XS", "S", "M", "L", "XL"];

const categories = [
  { name: "Pret", slug: "pret" },
  { name: "Formals", slug: "formals" },
  { name: "Unstitched", slug: "unstitched" },
  { name: "Luxury", slug: "luxury" },
];

const products = (cat) => [
  {
    name: "Zarlish Embroidered Chiffon Maxi",
    slug: "zarlish-embroidered-chiffon-maxi",
    description:
      "A floor-grazing chiffon maxi with hand-guided zardozi embroidery across the bodice and a softly flared hem. Fully lined, with delicate scalloped sleeves — made for evenings that ask for a little shimmer.",
    price: 18500,
    compareAtPrice: 22000,
    category: cat.formals,
    images: img("zila-07", "zila-09"),
    sizes: SIZES,
    fabric: "Pure chiffon with tissue lining",
    details: ["Zardozi-embroidered bodice", "Scalloped organza sleeves", "Concealed back zip", "Dry clean only"],
    featured: true,
    inStock: true,
  },
  {
    name: "Mahnoor Pearl Tissue Saree",
    slug: "mahnoor-pearl-tissue-saree",
    description:
      "Feather-light tissue saree edged in seed pearls, paired with a raw-silk blouse. Drapes like moonlight — an heirloom in the making for shendi and valima evenings.",
    price: 24900,
    category: cat.formals,
    images: img("zila-01", "zila-15"),
    sizes: SIZES,
    fabric: "Tissue with raw-silk blouse",
    details: ["Hand-applied pearl edging", "Includes stitched petticoat", "Blouse made to order", "Dry clean only"],
    featured: true,
    inStock: true,
  },
  {
    name: "Noor Jehan Organza Ensemble",
    slug: "noor-jehan-organza-ensemble",
    description:
      "Three-piece organza ensemble with gota-kinari detailing, an embroidered dupatta, and cigarette pants in matching raw silk. Regal, unhurried elegance.",
    price: 32000,
    category: cat.luxury,
    images: img("zila-04", "zila-20"),
    sizes: SIZES,
    fabric: "Organza with raw-silk trousers",
    details: ["Gota-kinari handwork", "Four-sided embroidered dupatta", "Fully lined", "Dry clean only"],
    featured: true,
    inStock: true,
  },
  {
    name: "Rania Cotton-Net Angrakha",
    slug: "rania-cotton-net-angrakha",
    description:
      "A modern angrakha silhouette in airy cotton net, tied at the waist with a silk cord and finished with block-printed trims. Effortless from mehndi to daytime dawats.",
    price: 11500,
    category: cat.pret,
    images: img("zila-12", "zila-08"),
    sizes: SIZES,
    fabric: "Cotton net with cambric slip",
    details: ["Wrap-front angrakha cut", "Hand block-printed borders", "Includes inner slip", "Gentle machine wash"],
    featured: true,
    inStock: true,
  },
  {
    name: "Sehr Silk Kurta Set",
    slug: "sehr-silk-kurta-set",
    description:
      "A washed-silk kurta with a relaxed fall, mother-of-pearl buttons, and matching straight trousers. The quiet workhorse of an elegant wardrobe.",
    price: 9800,
    category: cat.pret,
    images: img("zila-10", "zila-03"),
    sizes: SIZES,
    fabric: "Washed silk",
    details: ["Mother-of-pearl buttons", "Side slits with bar tacks", "Matching trousers included", "Cold hand wash"],
    featured: false,
    inStock: true,
  },
  {
    name: "Dilara Velvet Shawl Suit",
    slug: "dilara-velvet-shawl-suit",
    description:
      "Winter formals in deep-pile velvet with a resham-embroidered shawl. Cut generously, finished meticulously — warmth that doesn't compromise on occasion.",
    price: 28500,
    category: cat.luxury,
    images: img("zila-05", "zila-16"),
    sizes: SIZES,
    fabric: "Micro velvet with resham shawl",
    details: ["Resham-embroidered shawl", "Quilted yoke lining", "Straight-cut trousers", "Dry clean only"],
    featured: false,
    inStock: true,
  },
  {
    name: "Gulbahar Printed Lawn 3-Piece",
    slug: "gulbahar-printed-lawn-3-piece",
    description:
      "Unstitched premium lawn in a hand-drawn floral repeat, with a printed voile dupatta and dyed cambric trousers. Sew it your way — or let us stitch it to your measurements.",
    price: 6450,
    category: cat.unstitched,
    images: img("zila-21", "zila-18"),
    sizes: [],
    fabric: "Premium lawn · voile · cambric",
    details: ["Shirt: 3.0m printed lawn", "Dupatta: 2.5m printed voile", "Trouser: 2.5m dyed cambric"],
    featured: false,
    inStock: true,
  },
  {
    name: "Falak Embroidered Khaddar Suit",
    slug: "falak-embroidered-khaddar-suit",
    description:
      "Unstitched winter khaddar with a densely embroidered neckline panel and a yarn-dyed check dupatta. Cozy, textural, and quietly striking.",
    price: 7250,
    compareAtPrice: 8900,
    category: cat.unstitched,
    images: img("zila-23", "zila-22"),
    sizes: [],
    fabric: "Khaddar with yarn-dyed dupatta",
    details: ["Shirt: 3.0m embroidered khaddar", "Dupatta: 2.5m yarn-dyed check", "Trouser: 2.5m dyed khaddar"],
    featured: false,
    inStock: true,
  },
  {
    name: "Meher Jacquard Co-ord Set",
    slug: "meher-jacquard-co-ord-set",
    description:
      "Self-patterned jacquard co-ord with a boxy shirt and wide-leg trousers. Tonal, textural, and endlessly easy to dress up or down.",
    price: 8950,
    category: cat.pret,
    images: img("zila-19", "zila-22"),
    sizes: SIZES,
    fabric: "Cotton jacquard",
    details: ["Boxy cropped shirt", "Wide-leg trousers", "Self-fabric covered buttons", "Gentle machine wash"],
    featured: false,
    inStock: true,
  },
  {
    name: "Shabnam Chikankari Kurta",
    slug: "shabnam-chikankari-kurta",
    description:
      "Hand-embroidered chikankari on soft mulmul, with a delicate scalloped hem. Sheer, breathable, and made for long summer afternoons.",
    price: 7400,
    category: cat.pret,
    images: img("zila-17", "zila-11"),
    sizes: SIZES,
    fabric: "Mulmul cotton",
    details: ["Hand chikankari embroidery", "Scalloped hemline", "Includes cotton slip", "Cold hand wash"],
    featured: false,
    inStock: true,
  },
  {
    name: "Zeenat Raw-Silk Lehenga Choli",
    slug: "zeenat-raw-silk-lehenga-choli",
    description:
      "A bridal-adjacent lehenga in raw silk with a mirror-worked choli and a net dupatta scattered with sitara. Custom sizing recommended for the perfect fit.",
    price: 45000,
    category: cat.luxury,
    images: img("zila-14", "zila-06"),
    sizes: SIZES,
    fabric: "Raw silk with net dupatta",
    details: ["Mirror-worked choli", "Can-can lined lehenga", "Sitara-scattered dupatta", "Made to order — allow 3 weeks"],
    featured: false,
    inStock: true,
  },
  {
    name: "Anaya Digital-Print Lawn 2-Piece",
    slug: "anaya-digital-print-lawn-2-piece",
    description:
      "A crisp two-piece in digitally printed lawn — painterly florals on the shirt with dyed trousers. Everyday ease with an artist's touch.",
    price: 4950,
    category: cat.unstitched,
    images: img("zila-13", "zila-21"),
    sizes: [],
    fabric: "Digital-print lawn",
    details: ["Shirt: 3.0m digital-print lawn", "Trouser: 2.5m dyed cambric"],
    featured: false,
    inStock: true,
  },
];

async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to", MONGODB_URI);

  const cat = {};
  for (const c of categories) {
    const doc = await Category.findOneAndUpdate(
      { slug: c.slug },
      { $set: c },
      { returnDocument: "after", upsert: true },
    );
    cat[c.slug] = doc._id;
  }
  console.log(`Upserted ${categories.length} categories`);

  let count = 0;
  for (const p of products(cat)) {
    await Product.findOneAndUpdate({ slug: p.slug }, { $set: p }, { upsert: true });
    count++;
  }
  console.log(`Upserted ${count} products`);

  await mongoose.disconnect();
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
