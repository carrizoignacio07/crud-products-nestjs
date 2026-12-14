import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductForm } from "./product-form";
import { getProduct } from "../product-api";
import { Suspense } from "react";

interface Props {
  params: {
    id: string;
  };
}

async function ProductsNewPage({ params }: Props) {
  "use cache";
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <>
      <Card className="w-[30vw]">
        <CardHeader className="text-center">
          <CardTitle>{id ? "Edit Product" : "Create Product"}</CardTitle>
        </CardHeader>
        <CardContent>
          <Suspense
            fallback={
              <div className="h-64 w-full bg-slate-200 animate-pulse rounded-md" />
            }
          >
            <ProductForm product={product} />
          </Suspense>
        </CardContent>
      </Card>
    </>
  );
}
export default ProductsNewPage;
