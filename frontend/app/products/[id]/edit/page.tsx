import { getProduct } from "../../product-api";
import { ProductForm } from "../../new/product-form";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);

  return <ProductForm product={product} />;
}
