import { http, HttpResponse } from "msw/http";
import { setupServer } from "msw/node";
import {
  PRICE_RANGES,
  PRODUCTS_PAGE_SIZE,
} from "../src/app/products/_lib/constants.mjs";
import type {
  PaginatedResponse,
  Product,
  ProductDetail,
} from "../src/app/products/_lib/product";

const origin = "https://stride.test";
process.env.API_BASE_URL = origin;

type BaseProduct = Omit<ProductDetail, "images" | "skus" | "colorways"> & {
  additionalImages?: string[];
  stockBySize: Record<number, number>;
};

const baseProducts: BaseProduct[] = [
  {
    id: "aero-flow",
    styleId: "aero-flow",
    stockBySize: { 38: 10, 39: 0, 40: 8, 41: 5, 42: 12, 43: 3, 44: 0, 45: 6 },
    description:
      "Open mesh lets air move across the forefoot on longer road runs. A curved sole rolls gently from heel to toe, with a flash of orange that wraps from the toe up to the heel.",
    name: "Stride Aero Flow",
    image: "/products/aero-flow.webp",
    gender: "men",
    category: "road-running",
    color: "Ivory / Blaze Orange",
    price: 79900,
  },
  {
    id: "terra-ridge",
    styleId: "terra-ridge",
    stockBySize: { 39: 8, 40: 4, 41: 0, 42: 6, 43: 9, 44: 2, 45: 0, 46: 3 },
    description:
      "A reinforced toe and a raised rubber edge help keep loose stones off the upper. Deep lugs grip uneven ground, while the dark overlays hold the midfoot snug on winding trails.",
    name: "Stride Terra Ridge",
    image: "/products/terra-ridge.webp",
    gender: "men",
    category: "trail-running",
    color: "Black / Graphite",
    price: 89900,
  },
  {
    id: "pulse-90",
    styleId: "pulse-90",
    stockBySize: { 37: 6, 38: 8, 39: 3, 40: 0, 41: 5, 42: 4, 43: 9, 44: 2 },
    description:
      "Cobalt mesh shows through sweeping silver panels on this throwback runner. The padded collar and thick white midsole give it a soft feel for long days on foot.",
    name: "Stride Pulse 90",
    image: "/products/pulse-90.webp",
    gender: "unisex",
    category: "retro-sneakers",
    color: "Cobalt Blue / Silver",
    price: 59900,
  },
  {
    id: "court-low",
    styleId: "court-low",
    stockBySize: { 38: 4, 39: 9, 40: 8, 41: 5, 42: 0, 43: 3, 44: 1, 45: 6 },
    description:
      "Soft sand suede meets a low gum sole in this understated court shoe. Tonal stitching keeps the profile clean, and a padded heel makes it easy to wear all day.",
    name: "Stride Court Low",
    image: "/products/court-low.webp",
    additionalImages: [
      "/products/court-low-top.webp",
      "/products/court-low-heel.webp",
      "/products/court-low-sole.webp",
    ],
    gender: "unisex",
    category: "lifestyle",
    color: "Sand / Gum Brown",
    price: 49900,
  },
  {
    id: "velocity-pro",
    styleId: "velocity-pro",
    stockBySize: { 38: 0, 39: 5, 40: 4, 41: 9, 42: 6, 43: 0, 44: 2, 45: 1 },
    description:
      "A fine mesh upper keeps this racing shoe light. The thick, curved foam sole tapers to a raised toe for a smooth transition as you pick up the pace.",
    name: "Stride Velocity Pro",
    image: "/products/velocity-pro.webp",
    gender: "men",
    category: "racing",
    color: "Sunset Red / Cloud White",
    price: 99900,
  },
  {
    id: "orbit-2000",
    styleId: "orbit-2000",
    stockBySize: { 37: 2, 38: 7, 39: 8, 40: 0, 41: 5, 42: 3, 43: 6, 44: 4 },
    description:
      "Curved silver overlays trace the open white mesh of this early 2000s runner. A sculpted sole and a soft lining give it a cushioned feel for everyday wear.",
    name: "Stride Orbit 2000",
    image: "/products/orbit-2000.webp",
    gender: "unisex",
    category: "retro-sneakers",
    color: "Metallic Silver / White",
    price: 69900,
  },
  {
    id: "terra-peak",
    styleId: "terra-peak",
    stockBySize: { 39: 6, 40: 0, 41: 2, 42: 8, 43: 0, 44: 7, 45: 4, 46: 3 },
    description:
      "Built for loose gravel and rocky paths, the Terra Peak pairs a protective toe with deep rubber lugs. Bright yellow accents frame the heel against an olive mesh upper.",
    name: "Stride Terra Peak",
    image: "/products/terra-peak.webp",
    gender: "men",
    category: "trail-running",
    color: "Olive / Volt Yellow",
    price: 89900,
  },
  {
    id: "aero-soft",
    styleId: "aero-soft",
    stockBySize: { 35: 5, 36: 7, 37: 0, 38: 8, 39: 4, 40: 5, 41: 0, 42: 3 },
    description:
      "A soft knit upper flexes over the toes, and a padded collar hugs the ankle. The broad foam midsole cushions easy miles on pavement.",
    name: "Stride Aero Soft",
    image: "/products/aero-soft.webp",
    gender: "women",
    category: "road-running",
    color: "Petal Pink / Soft White",
    price: 69900,
  },
  {
    id: "court-classic",
    styleId: "court-classic",
    stockBySize: { 37: 8, 38: 1, 39: 6, 40: 3, 41: 2, 42: 0, 43: 5, 44: 0 },
    description:
      "A perforated toe and stitched white panels give this low top its classic court shape. Pine green at the heel and outsole adds just a hint of contrast.",
    name: "Stride Court Classic",
    image: "/products/court-classic.webp",
    gender: "unisex",
    category: "lifestyle",
    color: "Pearl White / Pine Green",
    price: 54900,
  },
  {
    id: "flash-lt",
    styleId: "flash-lt",
    stockBySize: { 38: 0, 39: 2, 40: 0, 41: 5, 42: 4, 43: 3, 44: 1, 45: 9 },
    description:
      "The Flash LT pairs a close-fitting mesh upper with a broad base for gym sessions. Yellow side panels follow the foot from the midsole to the heel.",
    name: "Stride Flash LT",
    image: "/products/flash-lt.webp",
    gender: "men",
    category: "training",
    color: "Charcoal / Solar Yellow",
    price: 64900,
  },
  {
    id: "pulse-sky",
    styleId: "pulse-sky",
    stockBySize: { 35: 2, 36: 0, 37: 4, 38: 6, 39: 7, 40: 0, 41: 3, 42: 5 },
    description:
      "Airy blue mesh and silver overlays wrap the foot above a cushioned sole. A heel loop makes this everyday running shoe easy to pull on before heading out.",
    name: "Stride Pulse Sky",
    image: "/products/pulse-sky.webp",
    gender: "women",
    category: "road-running",
    color: "Sky Blue / Cloud White",
    price: 74900,
  },
  {
    id: "court-low-red",
    styleId: "court-low",
    stockBySize: { 38: 6, 39: 1, 40: 8, 41: 0, 42: 12, 43: 5, 44: 2, 45: 0 },
    description:
      "Deep burgundy suede gives the Court Low a rich, matte finish. Cream laces echo the textured sole, and a soft lining cushions the heel.",
    name: "Stride Court Low",
    image: "/products/court-low-red.webp",
    additionalImages: [
      "/products/court-low-red-top.webp",
      "/products/court-low-red-heel.webp",
      "/products/court-low-red-sole.webp",
    ],
    gender: "unisex",
    category: "lifestyle",
    color: "Burgundy / Cream",
    price: 49900,
  },
  {
    id: "coast-70",
    styleId: "coast-70",
    stockBySize: { 37: 0, 38: 6, 39: 11, 40: 4, 41: 9, 42: 2, 43: 7, 44: 0 },
    description:
      "Brushed suede wraps a nylon upper on this low-profile runner. A slim wedge and waffle tread carry the look of a classic track shoe onto the street.",
    name: "Stride Coast 70",
    image: "/products/coast-70.webp",
    gender: "unisex",
    category: "retro-sneakers",
    color: "Navy / Butter Yellow",
    price: 54900,
  },
  {
    id: "drift-knit",
    styleId: "drift-knit",
    stockBySize: { 35: 8, 36: 1, 37: 0, 38: 11, 39: 4, 40: 9, 41: 2, 42: 7 },
    description:
      "Stretch knit follows the curve of the foot, with a pull loop for easy entry. A rounded foam sole softens the transition from heel to toe.",
    name: "Stride Drift Knit",
    image: "/products/drift-knit.webp",
    gender: "women",
    category: "road-running",
    color: "Mint / White",
    price: 72900,
  },
  {
    id: "summit-mid",
    styleId: "summit-mid",
    stockBySize: { 39: 3, 40: 8, 41: 1, 42: 6, 43: 0, 44: 4, 45: 9, 46: 2 },
    description:
      "A padded ankle and metal lace hooks help secure the fit on long walks. A rubber toe guard and deep tread are ready for uneven ground.",
    name: "Stride Summit Mid",
    image: "/products/summit-mid.webp",
    gender: "unisex",
    category: "hiking",
    color: "Wheat / Black",
    price: 98900,
  },
  {
    id: "tempo-race",
    styleId: "tempo-race",
    stockBySize: { 35: 11, 36: 4, 37: 9, 38: 2, 39: 7, 40: 12, 41: 0, 42: 10 },
    description:
      "A light mesh upper sits over a high, curved midsole. A thin strip of rubber under the forefoot adds grip for fast road sessions.",
    name: "Stride Tempo Race",
    image: "/products/tempo-race.webp",
    gender: "women",
    category: "racing",
    color: "Coral / Lemon",
    price: 109900,
  },
  {
    id: "court-high",
    styleId: "court-high",
    stockBySize: { 37: 6, 38: 0, 39: 4, 40: 9, 41: 2, 42: 7, 43: 12, 44: 5 },
    description:
      "A tall padded collar frames the ankle. Stitched leather panels and a flat cupsole give this high top its court-inspired shape.",
    name: "Stride Court High",
    image: "/products/court-high.webp",
    gender: "unisex",
    category: "lifestyle",
    color: "White / Royal Blue",
    price: 67900,
  },
  {
    id: "forge-tr",
    styleId: "forge-tr",
    stockBySize: { 39: 1, 40: 6, 41: 11, 42: 0, 43: 9, 44: 2, 45: 7, 46: 12 },
    description:
      "Reinforced side panels hold the midfoot over a broad rubber base. A firm heel clip supports changes of direction in the gym.",
    name: "Stride Forge TR",
    image: "/products/forge-tr.webp",
    gender: "men",
    category: "training",
    color: "Slate / Copper",
    price: 63900,
  },
  {
    id: "summit-mid-pine",
    styleId: "summit-mid",
    stockBySize: { 39: 9, 40: 2, 41: 7, 42: 12, 43: 5, 44: 0, 45: 3, 46: 8 },
    description:
      "Deep tread grips loose ground while reinforced panels protect the toe. The sand-colored collar cushions the ankle under the top lace hooks.",
    name: "Stride Summit Mid",
    image: "/products/summit-mid-pine.webp",
    gender: "unisex",
    category: "hiking",
    color: "Pine / Sand",
    price: 98900,
  },
  {
    id: "glide-foam",
    styleId: "glide-foam",
    stockBySize: { 39: 0, 40: 9, 41: 2, 42: 7, 43: 12, 44: 5, 45: 10, 46: 0 },
    description:
      "An airy mesh forefoot pairs with a structured lace cage. The thick rocker sole rolls forward with each stride on longer runs.",
    name: "Stride Glide Foam",
    image: "/products/glide-foam.webp",
    gender: "men",
    category: "road-running",
    color: "Ice Blue / Navy",
    price: 84900,
  },
  {
    id: "studio-flex",
    styleId: "studio-flex",
    stockBySize: { 35: 11, 36: 4, 37: 0, 38: 2, 39: 7, 40: 12, 41: 5, 42: 10 },
    description:
      "A flexible forefoot and low heel keep the foot close to the floor. A stitched midfoot band adds structure for studio sessions.",
    name: "Stride Studio Flex",
    image: "/products/studio-flex.webp",
    gender: "women",
    category: "training",
    color: "Lilac / Chalk",
    price: 57900,
  },
  {
    id: "metro-canvas",
    styleId: "metro-canvas",
    stockBySize: { 37: 7, 38: 12, 39: 5, 40: 10, 41: 0, 42: 8, 43: 1, 44: 6 },
    description:
      "Metal eyelets and a rubber toe cap finish a simple canvas upper. A fine stripe follows the edge of the flat sole.",
    name: "Stride Metro Canvas",
    image: "/products/metro-canvas.webp",
    gender: "unisex",
    category: "lifestyle",
    color: "Black / Ivory",
    price: 37900,
  },
  {
    id: "ridge-x",
    styleId: "ridge-x",
    stockBySize: { 35: 2, 36: 7, 37: 12, 38: 5, 39: 10, 40: 3, 41: 0, 42: 1 },
    description:
      "Quick lacing cinches the ripstop upper over the midfoot. A protected toe and pronounced lugs help on rocky trails.",
    name: "Stride Ridge X",
    image: "/products/ridge-x.webp",
    gender: "women",
    category: "trail-running",
    color: "Plum / Apricot",
    price: 86900,
  },
  {
    id: "relay-82",
    styleId: "relay-82",
    stockBySize: { 37: 9, 38: 0, 39: 7, 40: 12, 41: 5, 42: 10, 43: 3, 44: 8 },
    description:
      "Open mesh peeks through metallic overlays on this vintage runner. A contrasting heel panel and a tapered wedge complete the profile.",
    name: "Stride Relay 82",
    image: "/products/relay-82.webp",
    gender: "unisex",
    category: "retro-sneakers",
    color: "Silver / Cherry",
    price: 62900,
  },
  {
    id: "tempo-race-lime",
    styleId: "tempo-race",
    stockBySize: { 35: 5, 36: 10, 37: 3, 38: 0, 39: 1, 40: 6, 41: 11, 42: 4 },
    description:
      "A breathable upper and a tapered heel keep the profile light. The white rocker sole sweeps upward at the toe for a quick transition.",
    name: "Stride Tempo Race",
    image: "/products/tempo-race-lime.webp",
    gender: "women",
    category: "racing",
    color: "Lime / White",
    price: 109900,
  },
  {
    id: "court-high-black",
    styleId: "court-high",
    stockBySize: { 37: 12, 38: 5, 39: 10, 40: 3, 41: 8, 42: 0, 43: 6, 44: 11 },
    description:
      "A padded high collar and a stitched toe overlay bring structure to the soft upper. The flat black sole keeps the look understated.",
    name: "Stride Court High",
    image: "/products/court-high-black.webp",
    gender: "unisex",
    category: "lifestyle",
    color: "Black / Grey",
    price: 67900,
  },
  {
    id: "coast-70-clay",
    styleId: "coast-70",
    stockBySize: { 37: 0, 38: 12, 39: 5, 40: 10, 41: 3, 42: 8, 43: 1, 44: 0 },
    description:
      "Warm clay suede frames a woven nylon upper. Cream panels pick up the color of the slim foam wedge above the rubber tread.",
    name: "Stride Coast 70",
    image: "/products/coast-70-clay.webp",
    gender: "unisex",
    category: "retro-sneakers",
    color: "Clay / Cream",
    price: 54900,
  },
  {
    id: "drift-knit-black",
    styleId: "drift-knit",
    stockBySize: { 35: 3, 36: 8, 37: 0, 38: 6, 39: 11, 40: 4, 41: 9, 42: 2 },
    description:
      "A ribbed black knit upper and a sculpted graphite sole make a tonal pair. The pull loop and stretchy collar make it easy to slip on.",
    name: "Stride Drift Knit",
    image: "/products/drift-knit-black.webp",
    gender: "women",
    category: "road-running",
    color: "Black / Graphite",
    price: 72900,
  },
  {
    id: "glide-foam-oat",
    styleId: "glide-foam",
    stockBySize: { 39: 10, 40: 3, 41: 8, 42: 1, 43: 0, 44: 11, 45: 4, 46: 9 },
    description:
      "Moss accents frame the laces on a soft oatmeal upper. Rubber pads under the curved foam sole cover the main contact points.",
    name: "Stride Glide Foam",
    image: "/products/glide-foam-oat.webp",
    gender: "men",
    category: "road-running",
    color: "Oat / Moss",
    price: 84900,
  },
  {
    id: "forge-tr-blue",
    styleId: "forge-tr",
    stockBySize: { 39: 5, 40: 10, 41: 3, 42: 8, 43: 1, 44: 6, 45: 0, 46: 4 },
    description:
      "A low, wide base sits under reinforced blue mesh. A bright heel clip wraps the back of the foot for stability during lateral movements.",
    name: "Stride Forge TR",
    image: "/products/forge-tr-blue.webp",
    gender: "men",
    category: "training",
    color: "Marine Blue / Lime",
    price: 63900,
  },
  {
    id: "metro-canvas-sage",
    styleId: "metro-canvas",
    stockBySize: { 37: 1, 38: 0, 39: 11, 40: 4, 41: 9, 42: 2, 43: 7, 44: 12 },
    description:
      "Sage canvas, ivory laces and a rounded rubber toe give this low top a relaxed feel. A flat sole flexes as you walk.",
    name: "Stride Metro Canvas",
    image: "/products/metro-canvas-sage.webp",
    gender: "unisex",
    category: "lifestyle",
    color: "Sage / Ivory",
    price: 37900,
  },
  {
    id: "summit-mid-stone",
    styleId: "summit-mid",
    stockBySize: { 39: 8, 40: 1, 41: 6, 42: 0, 43: 4, 44: 9, 45: 2, 46: 7 },
    description:
      "Rust laces thread through metal hooks above a reinforced toe. A high padded collar adds comfort as the trail gets steeper.",
    name: "Stride Summit Mid",
    image: "/products/summit-mid-stone.webp",
    gender: "unisex",
    category: "hiking",
    color: "Stone / Rust",
    price: 98900,
  },
  {
    id: "ridge-x-teal",
    styleId: "ridge-x",
    stockBySize: { 35: 3, 36: 8, 37: 1, 38: 6, 39: 11, 40: 0, 41: 9, 42: 2 },
    description:
      "A ripstop upper and rubber toe guard handle brush and loose stones. Bright laces echo the deep lugs beneath the heel.",
    name: "Stride Ridge X",
    image: "/products/ridge-x-teal.webp",
    gender: "women",
    category: "trail-running",
    color: "Teal / Melon",
    price: 86900,
  },
  {
    id: "relay-82-gold",
    styleId: "relay-82",
    stockBySize: { 37: 0, 38: 4, 39: 9, 40: 2, 41: 7, 42: 12, 43: 5, 44: 0 },
    description:
      "Champagne overlays catch the light against cream mesh. A low wedge sole and soft collar keep the retro profile easy to wear.",
    name: "Stride Relay 82",
    image: "/products/relay-82-gold.webp",
    gender: "unisex",
    category: "retro-sneakers",
    color: "Gold / Cream",
    price: 62900,
  },
  {
    id: "studio-flex-peach",
    styleId: "studio-flex",
    stockBySize: { 35: 6, 36: 11, 37: 0, 38: 9, 39: 2, 40: 7, 41: 12, 42: 5 },
    description:
      "A low heel and flexible white sole let the foot bend naturally. A tonal band supports the soft peach upper across the instep.",
    name: "Stride Studio Flex",
    image: "/products/studio-flex-peach.webp",
    gender: "women",
    category: "training",
    color: "Peach / White",
    price: 57900,
  },
  {
    id: "court-high-red",
    styleId: "court-high",
    stockBySize: { 37: 1, 38: 6, 39: 11, 40: 4, 41: 0, 42: 2, 43: 7, 44: 12 },
    description:
      "Bright red panels outline the toe and collar of this leather high top. The matching rubber tread sits beneath a crisp white midsole.",
    name: "Stride Court High",
    image: "/products/court-high-red.webp",
    gender: "unisex",
    category: "lifestyle",
    color: "White / Cherry",
    price: 67900,
  },
];

const details: Omit<ProductDetail, "colorways">[] = Array.from(
  { length: 160 },
  (_, index) => {
    const product = baseProducts[index % baseProducts.length];
    const edition = Math.floor(index / baseProducts.length) + 1;
    if (edition === 1) return product;

    return {
      ...product,
      id: `${product.id}-v${edition}`,
      styleId: `${product.styleId}-v${edition}`,
      name: `${product.name} V${edition}`,
    };
  },
).map(({ stockBySize, additionalImages = [], ...product }) => ({
  ...product,
  images: [product.image, ...additionalImages],
  skus: Object.entries(stockBySize).map(([size, stock]) => ({
    id: `${product.id}-${size}`,
    size: Number(size),
    stock,
  })),
}));

const products: Product[] = details.map(
  ({ id, name, image, gender, category, color, price }) => ({
    id,
    name,
    image,
    gender,
    category,
    color,
    price,
  }),
);

function positiveInteger(value: string | null, fallback: number) {
  const number = Number(value);
  return Number.isSafeInteger(number) && number > 0 ? number : fallback;
}

setupServer(
  http.get(`${origin}/api/products`, ({ request }) => {
    const { searchParams } = new URL(request.url);
    const page = positiveInteger(searchParams.get("page"), 1);
    const pageSize = positiveInteger(
      searchParams.get("pageSize"),
      PRODUCTS_PAGE_SIZE,
    );
    const genders = searchParams.getAll("gender");
    const categories = searchParams.getAll("category");
    const prices = searchParams.getAll("price");
    const ranges = PRICE_RANGES.filter(({ value }) => prices.includes(value));
    const filtered = products.filter(
      ({ gender, category, price }) =>
        (!genders.length || genders.includes(gender)) &&
        (!categories.length || categories.includes(category)) &&
        (!ranges.length ||
          ranges.some(({ min, max }) => price >= min && price < max)),
    );
    const sort = searchParams.get("sort");
    if (sort === "price-asc" || sort === "price-desc") {
      const direction = sort === "price-asc" ? 1 : -1;
      filtered.sort(
        (a, b) =>
          direction * (a.price - b.price) || a.id.localeCompare(b.id, "en"),
      );
    }

    const start = (page - 1) * pageSize;
    return HttpResponse.json<PaginatedResponse<Product>>({
      items: filtered.slice(start, start + pageSize),
      total: filtered.length,
      page,
      pageSize,
    });
  }),
  http.get(`${origin}/api/products/:id`, ({ params }) => {
    const product = details.find((item) => item.id === params.id);
    if (!product) return new HttpResponse(null, { status: 404 });

    const colorways = details
      .filter((item) => item.styleId === product.styleId)
      .map(({ id, color, image }) => ({ id, color, image }));

    return HttpResponse.json<ProductDetail>({ ...product, colorways });
  }),
).listen({ onUnhandledFrame: "bypass" });
