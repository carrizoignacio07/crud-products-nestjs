import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductForm } from "./product-form";
import { getProduct } from "../product-api";

interface Props {
  params: {
    id: string;
  };
}

async function ProductsNewPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <section className="h-screen flex justify-center items-center">
      <Card>
        <CardHeader>
          <CardTitle>{params.id ? "Edit Product" : "Create Product"}</CardTitle>
        </CardHeader>
        <CardContent>
          <ProductForm product={product} />
        </CardContent>
      </Card>
    </section>
  );
}
export default ProductsNewPage;
