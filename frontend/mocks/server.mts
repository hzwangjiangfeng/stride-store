import { http, HttpResponse } from "msw/http";
import { setupServer } from "msw/node";
import type { Product, ProductDetail } from "../src/app/products/product";

const origin = "https://stride.test";
process.env.API_BASE_URL = origin;

const details: Omit<ProductDetail, "colorways">[] = [
  {
    id: "aero-flow",
    styleId: "aero-flow",
    stockBySize: { 38: 10, 39: 0, 40: 8, 41: 5, 42: 12, 43: 3, 44: 0, 45: 6 },
    description:
      "Open mesh lets air move across the forefoot on longer road runs. A curved sole rolls gently from heel to toe, with a flash of orange that wraps from the toe up to the heel.",
    name: "Stride Aero Flow",
    image: "/products/aero-flow.webp",
    category: "Men's Road Running Shoes",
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
    category: "Men's Trail Running Shoes",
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
    category: "Retro Sneakers",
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
    category: "Lifestyle Shoes",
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
    category: "Men's Racing Shoes",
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
    category: "Retro Sneakers",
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
    category: "Men's Trail Running Shoes",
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
    category: "Women's Road Running Shoes",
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
    category: "Lifestyle Shoes",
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
    category: "Men's Training Shoes",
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
    category: "Women's Road Running Shoes",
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
    category: "Lifestyle Shoes",
    color: "Burgundy / Cream",
    price: 49900,
  },
].map(({ stockBySize, additionalImages = [], ...product }) => ({
  ...product,
  images: [product.image, ...additionalImages],
  skus: Object.entries(stockBySize).map(([size, stock]) => ({
    id: `${product.id}-${size}`,
    size: Number(size),
    stock,
  })),
}));

const products: Product[] = details.map(
  ({ id, name, image, category, color, price }) => ({
    id,
    name,
    image,
    category,
    color,
    price,
  }),
);

setupServer(
  http.get(`${origin}/api/products`, () => HttpResponse.json(products)),
  http.get(`${origin}/api/products/:id`, ({ params }) => {
    const product = details.find((item) => item.id === params.id);
    if (!product) return new HttpResponse(null, { status: 404 });

    const colorways = details
      .filter((item) => item.styleId === product.styleId)
      .map(({ id, color, image }) => ({ id, color, image }));

    return HttpResponse.json<ProductDetail>({ ...product, colorways });
  }),
).listen({ onUnhandledFrame: "bypass" });
