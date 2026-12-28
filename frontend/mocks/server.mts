import { http, HttpResponse } from "msw/http";
import { setupServer } from "msw/node";
import type { Product } from "../src/app/products/product";

const origin = "https://stride.test";
process.env.API_BASE_URL = origin;

const products: Product[] = [
  {
    id: "aero-flow",
    name: "Stride Aero Flow",
    image: "/products/aero-flow.webp",
    category: "Men's Road Running Shoes",
    color: "Ivory / Blaze Orange",
    price: 79900,
  },
  {
    id: "terra-ridge",
    name: "Stride Terra Ridge",
    image: "/products/terra-ridge.webp",
    category: "Men's Trail Running Shoes",
    color: "Black / Graphite",
    price: 89900,
  },
  {
    id: "pulse-90",
    name: "Stride Pulse 90",
    image: "/products/pulse-90.webp",
    category: "Retro Sneakers",
    color: "Cobalt Blue / Silver",
    price: 59900,
  },
  {
    id: "court-low",
    name: "Stride Court Low",
    image: "/products/court-low.webp",
    category: "Lifestyle Shoes",
    color: "Sand / Gum Brown",
    price: 49900,
  },
  {
    id: "velocity-pro",
    name: "Stride Velocity Pro",
    image: "/products/velocity-pro.webp",
    category: "Men's Racing Shoes",
    color: "Sunset Red / Cloud White",
    price: 99900,
  },
  {
    id: "orbit-2000",
    name: "Stride Orbit 2000",
    image: "/products/orbit-2000.webp",
    category: "Retro Sneakers",
    color: "Metallic Silver / White",
    price: 69900,
  },
  {
    id: "terra-peak",
    name: "Stride Terra Peak",
    image: "/products/terra-peak.webp",
    category: "Men's Trail Running Shoes",
    color: "Olive / Volt Yellow",
    price: 89900,
  },
  {
    id: "aero-soft",
    name: "Stride Aero Soft",
    image: "/products/aero-soft.webp",
    category: "Women's Road Running Shoes",
    color: "Petal Pink / Soft White",
    price: 69900,
  },
  {
    id: "court-classic",
    name: "Stride Court Classic",
    image: "/products/court-classic.webp",
    category: "Lifestyle Shoes",
    color: "Pearl White / Pine Green",
    price: 54900,
  },
  {
    id: "flash-lt",
    name: "Stride Flash LT",
    image: "/products/flash-lt.webp",
    category: "Men's Training Shoes",
    color: "Charcoal / Solar Yellow",
    price: 64900,
  },
  {
    id: "pulse-sky",
    name: "Stride Pulse Sky",
    image: "/products/pulse-sky.webp",
    category: "Women's Road Running Shoes",
    color: "Sky Blue / Cloud White",
    price: 74900,
  },
  {
    id: "court-low-red",
    name: "Stride Court Low",
    image: "/products/court-low-red.webp",
    category: "Lifestyle Shoes",
    color: "Burgundy / Cream",
    price: 49900,
  },
];

setupServer(
  http.get(`${origin}/api/products`, () => HttpResponse.json(products)),
).listen({ onUnhandledFrame: "bypass" });
