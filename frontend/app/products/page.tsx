import Link from "next/link";
import { getProducts } from "./product-api";
import { ProductCard } from "@/components/product-card";
import { buttonVariants } from "@/components/ui/button";
import { Suspense } from "react";
import { Product } from "@/types";

export default async function ProductsPage() {
  "use cache";
  const products = await getProducts();

  return (
    <>
      <section className="flex justify-center align-center gap-7">
        <h1 className="text-4xl font-bold">CRUD Products</h1>

        <Link href="/products/new" className={buttonVariants()}>
          Create Product
        </Link>
      </section>

      <section className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        <Suspense
          fallback={
            <div className="bg-slate-200 border-2 border-dashed rounded-xl w-full h-64"></div>
          }
        >
          {products.map((product: Product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <ProductCard product={product} key={product.id} />
            </Link>
          ))}
        </Suspense>
      </section>
    </>
  );
}
