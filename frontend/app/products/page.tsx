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
      <section className="px-5 grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        <Suspense
          fallback={
            <div className="flex flex-col justify-center align-center">
              <p className="text-center text-3xl font-bold">Loading...</p>
            </div>
          }
        >
          {products.map((product: Product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </Suspense>
      </section>
    </>
  );
}
