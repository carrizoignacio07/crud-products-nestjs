import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProduct } from "../product-api";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";

interface Props {
  params: {
    id: string;
  };
}

async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex justify-between">
            {product.name}
            <Link className={buttonVariants()} href="/">
              Go back
            </Link>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>{product.description}</p>
          <h3 className="text-3xl">${product.price}</h3>
          <Image
            width={500}
            height={500}
            src={product.image}
            alt=""
            className="h-full w-full object-cover"
          />
        </CardContent>
      </Card>
    </>
  );
}

export default ProductDetailPage;
