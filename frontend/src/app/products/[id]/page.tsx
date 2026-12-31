import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "../_lib/product";
import { productCategoryLabel } from "../_lib/productFilters";
import { parseProductQuery, productsPageHref } from "../_lib/productLinks";
import ColorwaySelector from "./_components/ColorwaySelector";
import ProductGallery from "./_components/ProductGallery";
import ProductOptions from "./_components/ProductOptions";

type ProductDetailPageProps = PageProps<"/products/[id]">;

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const product = await getProduct(id);
    if (product === null) return { title: "Product not found" };

    return {
      title: `${product.name} – ${product.color}`,
      description: product.description,
    };
  } catch {
    return { title: "Product unavailable" };
  }
}

export default async function ProductDetailPage({
  params,
  searchParams,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = await getProduct(id);
  if (product === null) notFound();

  const { query: source } = parseProductQuery(await searchParams);

  return (
    <main className="mx-auto max-w-360 px-4 pb-16 md:px-8 xl:px-14">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-3 py-5 text-sm md:py-8"
      >
        <Link
          href={productsPageHref(source)}
          className="text-neutral-600 underline-offset-4 hover:underline"
        >
          Shoes
        </Link>
        <span aria-hidden="true" className="text-neutral-400">
          /
        </span>
        <span aria-current="page">{product.name}</span>
      </nav>
      <div className="grid items-center gap-7 md:grid-cols-[1.2fr_1fr] md:gap-10 lg:gap-16 xl:gap-24">
        <ProductGallery
          key={product.id}
          images={product.images}
          name={product.name}
          color={product.color}
        />
        <div className="max-w-lg">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-neutral-600 uppercase">
            <span className="h-0.5 w-5 bg-[#ff501a]" />
            {productCategoryLabel(product.gender, product.category)}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight lg:text-4xl xl:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-xl font-semibold lg:text-2xl">
            ¥{product.price / 100}
          </p>
          <div className="my-6 border-y border-neutral-200 py-5 lg:my-8">
            <dl className="flex justify-between gap-4 text-sm lg:text-base">
              <dt className="font-semibold">Color</dt>
              <dd className="text-right text-neutral-700">{product.color}</dd>
            </dl>
            <ColorwaySelector
              colorways={product.colorways}
              currentProductId={product.id}
              source={source}
            />
          </div>
          <ProductOptions key={product.id} skus={product.skus} />
          <h2 className="font-semibold lg:text-lg">Product details</h2>
          <p className="mt-2 leading-7 text-neutral-600">
            {product.description}
          </p>
        </div>
      </div>
    </main>
  );
}
