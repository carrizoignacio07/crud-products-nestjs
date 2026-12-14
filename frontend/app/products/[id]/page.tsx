import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProduct } from "../product-api";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import { Suspense } from "react";

interface Props {
  params: {
    id: string;
  };
}

export default async function ProductDetailPage({ params }: Props) {
  "use cache";
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <>
      <Suspense
        fallback={
          <div className="flex flex-col justify-center align-center">
            <p className="text-center text-3xl font-bold">Loading...</p>
          </div>
        }
      >
        <Card className="p-5 flex flex-row justify-center gap-7">
          <CardContent className="flex 1">
            <Image
              width={500}
              height={500}
              src={product.image}
              alt=""
              className="h-full w-full object-cover"
            />
          </CardContent>
          <CardContent className="flex flex-col justify-start content-center w-[25vw] flex-2">
            <CardTitle className="flex-1 text-center font-bold text-3xl">
              {product.name}
            </CardTitle>
            <p className="text-left text-[1rem] font-semi-bold flex-2">
              {product.description}
            </p>
            <h3 className="text-3xl">${product.price}</h3>
            <Link className={buttonVariants()} href="/">
              Go back
            </Link>
          </CardContent>
        </Card>
      </Suspense>
    </>
  );
}
